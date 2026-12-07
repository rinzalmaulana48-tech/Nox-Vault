package com.nox.noxvault.ui

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.DarkNox
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts

@Composable
fun HomeScreen(vm: LauncherViewModel) {
    val all by vm.games.collectAsStateWithLifecycle()
    val tabs by vm.tabs.collectAsStateWithLifecycle()
    val storedTab by vm.settings.tab.flow.collectAsStateWithLifecycle()
    val sort by vm.settings.sort.flow.collectAsStateWithLifecycle()
    val focusedId by vm.focusedGameId.collectAsStateWithLifecycle()
    val tab = vm.activeTab(tabs, storedTab)
    val context = LocalContext.current

    val list = all
    val visible = remember(list, tab, sort) { list?.let { vm.visibleGames(it, tab, sort) }.orEmpty() }
    val focused = visible.firstOrNull { it.id == focusedId } ?: visible.firstOrNull()
    LaunchedEffect(focused?.id) { focused?.let { if (focusedId != it.id) vm.focus(it.id) } }

    Column(Modifier.fillMaxSize()) {
        TopTabs(vm, tabs, tab)
        Box(Modifier.weight(1f).fillMaxWidth()) {
            when {
                list == null -> CenterMessage("Memuat koleksi", loading = true)
                list.isEmpty() -> EmptyCollection(vm)
                focused == null -> CenterMessage("Belum ada game di sini", "Pilih tab lain dengan L1 atau R1.")
                else -> Showcase(vm, visible, focused, tab)
            }
        }
        HintBar {
            if (focused != null) {
                HintButton("X", "Detail", onClick = { vm.open(Screen.Detail(focused.id)) })
                HintButton("Y", if (focused.isFavorite) "Hapus favorit" else "Favorit", onClick = { vm.toggleFavorite(focused.id) })
            }
            HintButton("Select", "Cari", onClick = { vm.open(Screen.Search) }, icon = R.drawable.ic_search)
            HintButton("Start", "Pengaturan", onClick = { vm.open(Screen.Setup(vm.setupTargetFor(tab))) }, icon = R.drawable.ic_settings)
            Spacer(Modifier.weight(1f))
            if (focused != null) {
                NoxButton("Main", onClick = { vm.play(focused, context) }, primary = true, icon = R.drawable.ic_play)
            }
        }
    }
}

@Composable
private fun TopTabs(vm: LauncherViewModel, tabs: List<HomeTab>, active: String) {
    val c = Nox.colors
    val state = rememberLazyListState()
    val index = tabs.indexOfFirst { it.id == active }.coerceAtLeast(0)
    LaunchedEffect(index) { state.animateScrollToItem((index - 1).coerceAtLeast(0)) }
    fun step(d: Int) = vm.selectTab(tabs[(index + d + tabs.size) % tabs.size].id)

    Row(
        Modifier.fillMaxWidth().height(60.dp).padding(start = 16.dp, end = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        Box(Modifier.heightIn(min = 44.dp).noxClickable(onClick = { step(-1) }).padding(6.dp), contentAlignment = Alignment.Center) {
            PadGlyph("L1")
        }
        LazyRow(
            state = state,
            modifier = Modifier.weight(1f, fill = false),
            horizontalArrangement = Arrangement.spacedBy(2.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            itemsIndexed(tabs, key = { _, t -> t.id }) { _, t ->
                val selected = t.id == active
                Box(
                    Modifier
                        .heightIn(min = 44.dp)
                        .semantics { this.selected = selected }
                        .noxClickable(role = Role.Tab, onClick = { vm.selectTab(t.id) })
                        .drawBehind {
                            if (selected) {
                                val y = size.height - 6.dp.toPx()
                                drawLine(c.ring, Offset(14.dp.toPx(), y), Offset(size.width - 14.dp.toPx(), y), 3.dp.toPx())
                            }
                        }
                        .padding(horizontal = 14.dp),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        t.label.uppercase(),
                        fontFamily = NoxFonts.display,
                        fontWeight = FontWeight.Bold,
                        fontSize = 17.sp,
                        letterSpacing = 0.6.sp,
                        color = if (selected) c.ink else c.muted,
                        maxLines = 1,
                    )
                }
            }
        }
        Box(Modifier.heightIn(min = 44.dp).noxClickable(onClick = { step(1) }).padding(6.dp), contentAlignment = Alignment.Center) {
            PadGlyph("R1")
        }
        Spacer(Modifier.weight(0.001f))
        NoxIconButton(R.drawable.ic_search, "Cari game", onClick = { vm.open(Screen.Search) })
        Spacer(Modifier.width(4.dp))
        ClockBattery()
    }
}

@Composable
private fun Showcase(vm: LauncherViewModel, games: List<GameEntity>, focused: GameEntity, tab: String) {
    val c = Nox.colors
    val titleColor = if (c == DarkNox) c.ring else c.ink
    BoxWithConstraints(Modifier.fillMaxSize()) {
        // Tinggi sampul menyesuaikan layar: ponsel landscape yang pendek tetap muat judul dan baris info.
        val big = (maxHeight - 112.dp).coerceIn(128.dp, 250.dp)
        val short = maxHeight < 300.dp
        Column(Modifier.fillMaxSize().padding(top = 2.dp)) {
            Text(
                focused.title,
                color = titleColor,
                fontFamily = NoxFonts.display,
                fontWeight = FontWeight.Bold,
                fontSize = if (short) 26.sp else 32.sp,
                lineHeight = 34.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier.padding(horizontal = 32.dp),
            )
            Spacer(Modifier.height(8.dp))
            CoverCarousel(vm, games, focused.id, tab, big)
            Spacer(Modifier.weight(1f))
            MetaRow(vm, focused)
            Spacer(Modifier.height(6.dp))
        }
    }
}

@Composable
private fun CoverCarousel(vm: LauncherViewModel, games: List<GameEntity>, selectedId: Long, tab: String, bigHeight: Dp) {
    val context = LocalContext.current
    val state = rememberLazyListState()
    val requester = remember { FocusRequester() }
    val selectedIndex = games.indexOfFirst { it.id == selectedId }.coerceAtLeast(0)
    LaunchedEffect(tab) {
        state.scrollToItem(selectedIndex)
        runCatching { requester.requestFocus() }
    }
    // Game terpilih selalu duduk paling kiri, seperti layar utama konsol.
    LaunchedEffect(selectedIndex) { state.animateScrollToItem(selectedIndex) }
    val smallHeight = bigHeight * 0.72f
    LazyRow(
        state = state,
        modifier = Modifier.fillMaxWidth().height(bigHeight + 8.dp),
        contentPadding = PaddingValues(start = 28.dp, end = 400.dp),
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        verticalAlignment = Alignment.Top,
    ) {
        itemsIndexed(games, key = { _, g -> g.id }) { _, game ->
            val selected = game.id == selectedId
            val h by animateDpAsState(if (selected) bigHeight else smallHeight, tween(180), label = "tinggi sampul")
            CarouselCover(
                vm, game, selected, h,
                modifier = if (selected) Modifier.focusRequester(requester) else Modifier,
                onFocus = { vm.focus(game.id) },
                onClick = { if (selected) vm.play(game, context) else vm.focus(game.id) },
            )
        }
    }
}

@Composable
private fun CarouselCover(
    vm: LauncherViewModel,
    game: GameEntity,
    selected: Boolean,
    height: Dp,
    modifier: Modifier,
    onFocus: () -> Unit,
    onClick: () -> Unit,
) {
    val c = Nox.colors
    val outer = RoundedCornerShape(12.dp)
    val inner = RoundedCornerShape(9.dp)
    // Rasio 3:4 seperti kotak game.
    Box(
        Modifier
            .size(height * 0.75f, height)
            .then(if (selected) Modifier.border(3.dp, c.ring, outer) else Modifier)
            .padding(4.dp),
    ) {
        GameCover(
            vm, game,
            compact = !selected,
            modifier = modifier
                .fillMaxSize()
                .semantics { this.selected = selected }
                .onFocusChanged { if (it.isFocused) onFocus() }
                .clip(inner)
                .clickable(onClickLabel = if (selected) "Main" else "Pilih", onClick = onClick),
        )
    }
}

@Composable
private fun MetaRow(vm: LauncherViewModel, game: GameEntity) {
    val c = Nox.colors
    val items = remember(game) { metaItems(vm, game) }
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

/** Info yang ada dari database gambar dulu, lalu info lokal untuk mengisi sampai empat kolom. */
private fun metaItems(vm: LauncherViewModel, game: GameEntity): List<Pair<String, String>> {
    val out = mutableListOf<Pair<String, String>>()
    releaseText(game.releaseDate)?.let { out += "Rilis" to it }
    game.genre?.takeIf { it.isNotBlank() }?.let { out += "Genre" to it }
    game.developer?.takeIf { it.isNotBlank() }?.let { out += "Developer" to it }
    game.publisher?.takeIf { it.isNotBlank() }?.let { out += "Publisher" to it }
    val platform = Platforms.byId(game.platformId)
    if (out.size < 4) out += "Platform" to (platform?.name ?: game.platformId)
    if (out.size < 4) {
        val played = lastPlayedText(game.lastPlayed).removePrefix("Terakhir dimainkan ").replaceFirstChar { it.uppercase() }
        out += "Terakhir main" to played
    }
    if (out.size < 4 && game.packageName == null) out += "Ukuran" to sizeText(game.sizeBytes)
    if (out.size < 4 && platform != null && !platform.isAndroid) out += "Emulator" to vm.emulatorFor(platform).name
    return out.take(4)
}

@Composable
private fun EmptyCollection(vm: LauncherViewModel) {
    val scan by vm.scanStatus.collectAsStateWithLifecycle()
    if (scan.values.any { it is ScanStatus.Scanning }) {
        CenterMessage("Memindai folder ROM", loading = true)
        return
    }
    CenterMessage(
        "Koleksi masih kosong",
        "Tambahkan folder ROM untuk game konsol, atau pilih game Android yang ingin ditampilkan. Tab platform muncul sendiri begitu ada game-nya.",
    ) {
        NoxButton("Atur folder ROM", onClick = { vm.open(Screen.Setup(Platforms.consoles.first().id)) }, primary = true, icon = R.drawable.ic_folder)
        NoxButton("Pilih game Android", onClick = { vm.open(Screen.Setup(Platforms.ANDROID_ID)) })
    }
}

/** Dipakai layar pencarian juga: satu sampul kecil yang bisa diketuk. */
@Composable
fun SmallCover(vm: LauncherViewModel, game: GameEntity, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Column(modifier.width(108.dp)) {
        GameCover(
            vm, game, compact = true,
            modifier = Modifier.size(108.dp, 144.dp).noxClickable(shape = RoundedCornerShape(8.dp), onClick = onClick),
        )
        Spacer(Modifier.height(4.dp))
        Text(game.title, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Text(Platforms.byId(game.platformId)?.shortName ?: "", fontSize = 12.sp, color = Nox.colors.muted, maxLines = 1)
    }
}
