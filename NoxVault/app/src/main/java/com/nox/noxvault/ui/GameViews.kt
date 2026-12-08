package com.nox.noxvault.ui

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.snapping.SnapPosition
import androidx.compose.foundation.gestures.snapping.rememberSnapFlingBehavior
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.itemsIndexed
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.nox.noxvault.R
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.min
import com.nox.noxvault.i18n.tr

// Galeri: sampul besar di kiri, bisa digeser

@Composable
fun GalleryView(vm: LauncherViewModel, games: List<GameEntity>, focused: GameEntity) {
    val c = Nox.colors
    val titleColor = if (c.isDark) c.ring else c.ink
    BoxWithConstraints(Modifier.fillMaxSize()) {
        // Tinggi sampul menyesuaikan layar: ponsel landscape yang pendek tetap muat judul dan baris info.
        val style = Covers.style
        // Bentuk lebar dibatasi lebar layar supaya sampul terpilih dan tetangganya tetap terlihat.
        val big = (maxHeight - 112.dp).coerceIn(128.dp, 250.dp).coerceAtMost(maxWidth * 0.42f / style.ratio)
        val short = maxHeight < 300.dp
        val width = maxWidth
        Column(Modifier.fillMaxSize().padding(top = 2.dp)) {
            GameTitle(
                vm, focused,
                color = titleColor,
                fontSize = if (short) 26.sp else 32.sp,
                lineHeight = 34.sp,
                logoHeight = if (short) 40.dp else 52.dp,
                maxLines = 1,
                modifier = Modifier.padding(horizontal = 32.dp),
            )
            Spacer(Modifier.height(8.dp))
            Carousel(vm, games, focused.id, big, width)
            Spacer(Modifier.weight(1f))
            MetaRow(vm, focused)
            Spacer(Modifier.height(6.dp))
        }
    }
}

/**
 * Deretan sampul yang bisa digeser dengan jari dan berhenti tepat di satu game.
 * Game paling kiri adalah game terpilih dan tampil lebih besar. Pembesaran dihitung dari posisi geser
 * di tahap gambar (graphicsLayer), jadi tidak ada pengukuran ulang tata letak di tiap frame.
 */
@Composable
private fun Carousel(vm: LauncherViewModel, games: List<GameEntity>, focusedId: Long, bigHeight: Dp, viewport: Dp) {
    val context = LocalContext.current
    val density = LocalDensity.current
    val scope = rememberCoroutineScope()
    val scale = 1.4f
    val gap = 14.dp
    val smallHeight = bigHeight / scale
    val smallWidth = Covers.style.widthFor(smallHeight)
    val slotPx = with(density) { (smallWidth + gap).toPx() }
    val extraPx = with(density) { smallWidth.toPx() * (scale - 1f) }
    val loadPx = with(density) { (smallWidth * scale).roundToPx() }

    val startIndex = remember { games.indexOfFirst { it.id == focusedId }.coerceAtLeast(0) }
    val state = rememberLazyListState(initialFirstVisibleItemIndex = startIndex)
    val fling = rememberSnapFlingBehavior(state, SnapPosition.Start)
    val selectedIndex by remember(slotPx) {
        derivedStateOf {
            val i = state.firstVisibleItemIndex + if (state.firstVisibleItemScrollOffset > slotPx / 2) 1 else 0
            i.coerceIn(0, (games.size - 1).coerceAtLeast(0))
        }
    }
    LaunchedEffect(selectedIndex) { games.getOrNull(selectedIndex)?.let { vm.focus(it.id) } }
    LaunchedEffect(Unit) {
        vm.scrollTo.collect { id ->
            val i = games.indexOfFirst { it.id == id }
            if (i >= 0) state.animateScrollToItem(i)
        }
    }
    val requester = remember { FocusRequester() }
    LaunchedEffect(Unit) { runCatching { requester.requestFocus() } }

    val c = Nox.colors
    val shape = RoundedCornerShape(8.dp)
    LazyRow(
        state = state,
        flingBehavior = fling,
        modifier = Modifier.fillMaxWidth().height(bigHeight + 4.dp),
        contentPadding = PaddingValues(start = 28.dp, end = (viewport - smallWidth - 28.dp).coerceAtLeast(0.dp)),
        horizontalArrangement = Arrangement.spacedBy(gap),
    ) {
        itemsIndexed(games, key = { _, g -> g.id }) { index, game ->
            val selected = index == selectedIndex
            Box(
                Modifier
                    .size(smallWidth, bigHeight)
                    .graphicsLayer {
                        val position = state.firstVisibleItemIndex + state.firstVisibleItemScrollOffset / slotPx
                        val d = index - position
                        val t = 1f - min(abs(d), 1f)
                        val s = 1f + (scale - 1f) * t
                        scaleX = s
                        scaleY = s
                        transformOrigin = TransformOrigin(0f, 0f)
                        translationX = if (d > 0f) extraPx * min(d, 1f) else 0f
                    },
            ) {
                GameCover(
                    vm, game, compact = true, loadSizePx = loadPx,
                    modifier = Modifier
                        .size(smallWidth, smallHeight)
                        .then(if (index == startIndex) Modifier.focusRequester(requester) else Modifier)
                        .then(if (selected) Modifier.border(2.dp, c.ring, shape) else Modifier)
                        .gameTile(
                            shape, game.title,
                            onFocus = { if (index != selectedIndex) scope.launch { state.animateScrollToItem(index) } },
                            onClick = { vm.play(game, context) },
                            onLongClick = { vm.openMenu(game.id) },
                        ),
                )
            }
        }
    }
}

@Composable
private fun MetaRow(vm: LauncherViewModel, game: GameEntity) {
    val c = Nox.colors
    val achievements by vm.achievements.collectAsStateWithLifecycle()
    val ra = achievements[game.id]
    val items = remember(game, ra) { metaItems(vm, game, ra) }
    Row(
        Modifier.fillMaxWidth().padding(horizontal = 32.dp),
        horizontalArrangement = Arrangement.spacedBy(28.dp),
    ) {
        items.forEach { (label, value) ->
            Column(Modifier.widthIn(max = 220.dp)) {
                Text(label, fontSize = 12.sp, color = c.muted, maxLines = 1)
                Text(value, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
        }
    }
}

/** Info dari database gambar dulu, lalu info lokal untuk mengisi sampai empat kolom. */
private fun metaItems(vm: LauncherViewModel, game: GameEntity, ra: com.nox.noxvault.data.db.RaGameEntity?): List<Pair<String, String>> {
    val out = mutableListOf<Pair<String, String>>()
    // Progres achievement di depan: info yang berubah tiap kali main.
    ra?.let { out += tr("Achievement", "Achievements") to "${it.earned}/${it.total}" }
    releaseText(game.releaseDate)?.let { out += tr("Rilis", "Released") to it }
    game.genre?.takeIf { it.isNotBlank() }?.let { out += "Genre" to it }
    game.developer?.takeIf { it.isNotBlank() }?.let { out += "Developer" to it }
    game.publisher?.takeIf { it.isNotBlank() }?.let { out += "Publisher" to it }
    val platform = Platforms.byId(game.platformId)
    if (out.size < 4) out += "Platform" to (platform?.name ?: game.platformId)
    if (out.size < 4) out += tr("Terakhir main", "Last played") to shortPlayed(game)
    playTimeText(game.playMinutes)?.let { if (out.size < 4) out += tr("Waktu main", "Play time") to it }
    if (out.size < 4 && game.packageName == null) out += tr("Ukuran", "Size") to sizeText(game.sizeBytes)
    if (out.size < 4 && platform != null && !platform.isAndroid) out += "Emulator" to vm.emulatorFor(platform).name
    return out.take(4)
}

private fun shortPlayed(game: GameEntity) = lastPlayedText(game.lastPlayed, short = true)

/** Gulir ke game yang diminta tombol Acak. */
@Composable
private fun ScrollRequests(games: List<GameEntity>, scroll: suspend (Int) -> Unit, vm: LauncherViewModel) {
    LaunchedEffect(games) {
        vm.scrollTo.collect { id ->
            val i = games.indexOfFirst { it.id == id }
            if (i >= 0) scroll(i)
        }
    }
}

// Grid

@Composable
fun GridView(vm: LauncherViewModel, games: List<GameEntity>, focusedId: Long) {
    val context = LocalContext.current
    val start = remember { games.indexOfFirst { it.id == focusedId }.coerceAtLeast(0) }
    val state = rememberLazyGridState(initialFirstVisibleItemIndex = start)
    val requester = remember { FocusRequester() }
    LaunchedEffect(Unit) { runCatching { requester.requestFocus() } }
    ScrollRequests(games, { state.animateScrollToItem(it) }, vm)
    val c = Nox.colors
    val shape = RoundedCornerShape(8.dp)
    val style = Covers.style
    // Lebar sel mengikuti bentuk: sampul lebar butuh sel lebih lebar supaya tingginya tidak terlalu kecil.
    val cell = (if (style.wide) 150.dp * style.ratio / 1.333f else 112.dp * style.ratio / 0.75f).coerceIn(92.dp, 220.dp) * style.scale
    LazyVerticalGrid(
        state = state,
        columns = GridCells.Adaptive(cell),
        contentPadding = PaddingValues(start = 24.dp, end = 24.dp, top = 4.dp, bottom = 12.dp),
        horizontalArrangement = Arrangement.spacedBy(14.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
        modifier = Modifier.fillMaxSize(),
    ) {
        itemsIndexed(games, key = { _, g -> g.id }) { index, game ->
            val selected = game.id == focusedId
            Column {
                GameCover(
                    vm, game, compact = true,
                    modifier = Modifier
                        .fillMaxWidth()
                        .aspectRatio(style.ratio)
                        .then(if (index == start) Modifier.focusRequester(requester) else Modifier)
                        .then(if (selected) Modifier.border(3.dp, c.ring, shape) else Modifier)
                        .gameTile(shape, game.title, { vm.focus(game.id) }, { vm.play(game, context) }, { vm.openMenu(game.id) }),
                )
                Spacer(Modifier.height(5.dp))
                Text(
                    game.title, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis,
                    fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
                    color = if (selected) c.ink else c.muted,
                )
            }
        }
    }
}

// Gelembung: sampul bulat yang tersusun seperti sarang lebah

@Composable
fun BubbleView(vm: LauncherViewModel, games: List<GameEntity>, focusedId: Long) {
    val context = LocalContext.current
    val c = Nox.colors
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val bubble = 92.dp * Covers.style.scale
        val cell = bubble + 26.dp
        val columns = ((maxWidth - 48.dp) / cell).toInt().coerceAtLeast(2)
        val rows = remember(games, columns) { games.chunked(columns) }
        val startRow = remember { games.indexOfFirst { it.id == focusedId }.coerceAtLeast(0) / columns }
        val state = rememberLazyListState(initialFirstVisibleItemIndex = startRow)
        val requester = remember { FocusRequester() }
        LaunchedEffect(Unit) { runCatching { requester.requestFocus() } }
        ScrollRequests(games, { state.animateScrollToItem(it / columns) }, vm)
        LazyColumn(
            state = state,
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(start = 24.dp, end = 24.dp, top = 6.dp, bottom = 16.dp),
            verticalArrangement = Arrangement.spacedBy((-6).dp),
        ) {
            itemsIndexed(rows, key = { _, row -> row.first().id }) { rowIndex, row ->
                Row(Modifier.padding(start = if (rowIndex % 2 == 1) cell / 2 else 0.dp)) {
                    row.forEach { game ->
                        val selected = game.id == focusedId
                        val grow by animateFloatAsState(if (selected) 1.1f else 1f, tween(140), label = "gelembung")
                        Column(Modifier.width(cell), horizontalAlignment = Alignment.CenterHorizontally) {
                            GameCover(
                                vm, game, compact = true, round = true,
                                modifier = Modifier
                                    .graphicsLayer { scaleX = grow; scaleY = grow }
                                    .size(bubble)
                                    .then(if (game.id == focusedId && rowIndex == startRow) Modifier.focusRequester(requester) else Modifier)
                                    .then(if (selected) Modifier.border(3.dp, c.ring, CircleShape) else Modifier)
                                    .gameTile(CircleShape, game.title, { vm.focus(game.id) }, { vm.play(game, context) }, { vm.openMenu(game.id) }),
                            )
                            Spacer(Modifier.height(6.dp))
                            Text(
                                (if (game.isFavorite) "★ " else "") + game.title,
                                fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis,
                                textAlign = TextAlign.Center, color = if (selected) c.ink else c.muted,
                                modifier = Modifier.padding(horizontal = 4.dp),
                            )
                            Spacer(Modifier.height(10.dp))
                        }
                    }
                }
            }
        }
    }
}

// Daftar

@Composable
fun ListView(vm: LauncherViewModel, games: List<GameEntity>, focusedId: Long) {
    val context = LocalContext.current
    val c = Nox.colors
    val start = remember { games.indexOfFirst { it.id == focusedId }.coerceAtLeast(0) }
    val state = rememberLazyListState(initialFirstVisibleItemIndex = start)
    val requester = remember { FocusRequester() }
    LaunchedEffect(Unit) { runCatching { requester.requestFocus() } }
    ScrollRequests(games, { state.animateScrollToItem(it) }, vm)
    val shape = RoundedCornerShape(10.dp)
    LazyColumn(
        state = state,
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 24.dp, end = 24.dp, top = 2.dp, bottom = 12.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        itemsIndexed(games, key = { _, g -> g.id }) { index, game ->
            val selected = game.id == focusedId
            val platform = Platforms.byId(game.platformId)
            Row(
                Modifier
                    .fillMaxWidth()
                    .height(68.dp)
                    .then(if (index == start) Modifier.focusRequester(requester) else Modifier)
                    .then(if (selected) Modifier.border(2.dp, c.ring, shape) else Modifier)
                    .gameTile(shape, game.title, { vm.focus(game.id) }, { vm.play(game, context) }, { vm.openMenu(game.id) })
                    .background(if (selected) c.surface2.copy(alpha = 0.85f) else c.surface.copy(alpha = 0.55f))
                    .padding(horizontal = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(14.dp),
            ) {
                GameCover(vm, game, compact = true, thumb = true, modifier = Modifier.size(Covers.style.widthFor(56.dp).coerceAtMost(100.dp), 56.dp).background(c.surface2, RoundedCornerShape(5.dp)))
                Column(Modifier.weight(1f)) {
                    Text(game.title, fontSize = 16.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    val sub = listOfNotNull(
                        platform?.shortName,
                        shortPlayed(game),
                        playTimeText(game.playMinutes)?.let { tr("$it main", "$it played") },
                    ).joinToString("  ·  ")
                    Text(sub, fontSize = 13.sp, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
                if (game.isFavorite) NoxIcon(R.drawable.ic_star_filled, tr("Favorit", "Favorites"), tint = c.ring, size = 18.dp)
                NoxIcon(R.drawable.ic_play, null, tint = if (selected) c.ink else c.muted, size = 18.dp)
            }
        }
    }
}

// Rak: beberapa baris yang bisa digeser, dikelompokkan

@Composable
fun ShelfView(vm: LauncherViewModel, games: List<GameEntity>, focusedId: Long, tab: String) {
    val c = Nox.colors
    val context = LocalContext.current
    val shelves = remember(games, tab) { shelvesFor(games, tab) }
    val requester = remember { FocusRequester() }
    LaunchedEffect(Unit) { runCatching { requester.requestFocus() } }
    val shape = RoundedCornerShape(8.dp)
    val style = Covers.style
    val tileHeight = (if (style.wide) 96.dp else 128.dp) * style.scale
    val tileWidth = style.widthFor(tileHeight)
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(top = 2.dp, bottom = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        itemsIndexed(shelves, key = { _, s -> s.first }) { shelfIndex, (name, row) ->
            Column {
                Text(
                    "$name  ·  ${row.size}", fontFamily = NoxFonts.display, fontWeight = FontWeight.SemiBold,
                    fontSize = 16.sp, color = c.muted, modifier = Modifier.padding(start = 28.dp, bottom = 6.dp),
                )
                LazyRow(
                    contentPadding = PaddingValues(horizontal = 24.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    items(row, key = { it.id }) { game ->
                        val selected = game.id == focusedId
                        Column(Modifier.width(tileWidth)) {
                            GameCover(
                                vm, game, compact = true,
                                modifier = Modifier
                                    .size(tileWidth, tileHeight)
                                    .then(if (shelfIndex == 0 && game == row.first()) Modifier.focusRequester(requester) else Modifier)
                                    .then(if (selected) Modifier.border(3.dp, c.ring, shape) else Modifier)
                                    .gameTile(shape, game.title, { vm.focus(game.id) }, { vm.play(game, context) }, { vm.openMenu(game.id) }),
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                game.title, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis,
                                color = if (selected) c.ink else c.muted,
                            )
                        }
                    }
                }
            }
        }
    }
}

/** Tab Terbaru dan Favorit: satu rak per platform. Tab platform: favorit, pernah dimainkan, belum dimainkan. */
private fun shelvesFor(games: List<GameEntity>, tab: String): List<Pair<String, List<GameEntity>>> {
    if (tab == Platforms.RECENT_ID || tab == Platforms.FAVORITES_ID || CollectionTabs.parse(tab) != null) {
        val byPlatform = games.groupBy { it.platformId }
        return Platforms.all.mapNotNull { p -> byPlatform[p.id]?.let { p.name to it } }
    }
    return listOfNotNull(
        games.filter { it.isFavorite }.takeIf { it.isNotEmpty() }?.let { tr("Favorit", "Favorites") to it },
        games.filter { it.lastPlayed != null }.sortedByDescending { it.lastPlayed }.takeIf { it.isNotEmpty() }?.let { tr("Pernah dimainkan", "Played") to it },
        games.filter { it.lastPlayed == null }.takeIf { it.isNotEmpty() }?.let { tr("Belum dimainkan", "Not played yet") to it },
    )
}
