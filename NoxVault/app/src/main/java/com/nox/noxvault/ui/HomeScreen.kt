package com.nox.noxvault.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts

@Composable
fun HomeScreen(vm: LauncherViewModel) {
    val all by vm.games.collectAsStateWithLifecycle()
    val platformId by vm.platform.collectAsStateWithLifecycle()
    val focusedId by vm.focusedGameId.collectAsStateWithLifecycle()

    Row(Modifier.fillMaxSize()) {
        PlatformRail(all.orEmpty(), platformId, vm::selectPlatform)
        Box(Modifier.weight(1f).fillMaxHeight()) {
            val list = all
            if (list == null) {
                CenterMessage("Memuat koleksi", loading = true)
            } else {
                val visible = remember(list, platformId) { vm.visibleGames(list, platformId) }
                if (visible.isEmpty()) {
                    EmptyHome(vm, platformId)
                } else {
                    val focused = visible.firstOrNull { it.id == focusedId } ?: visible.first()
                    LaunchedEffect(focused.id) { if (focusedId != focused.id) vm.focus(focused.id) }
                    Column(Modifier.fillMaxSize()) {
                        Hero(vm, focused, Modifier.weight(1f))
                        CoverRow(vm, visible, focused.id)
                    }
                }
            }
        }
    }
}

@Composable
private fun PlatformRail(games: List<GameEntity>, selectedId: String, onSelect: (String) -> Unit) {
    val c = Nox.colors
    val counts = remember(games) { games.groupingBy { it.platformId }.eachCount() }
    val entries = listOf(Triple(Platforms.ALL_ID, "Semua", games.size)) +
        Platforms.all.map { Triple(it.id, it.shortName, counts[it.id] ?: 0) }
    Column(
        Modifier
            .width(96.dp)
            .fillMaxHeight()
            .background(c.surface)
            .verticalScroll(rememberScrollState())
            .padding(6.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        entries.forEach { (id, label, count) ->
            val selected = id == selectedId
            Column(
                Modifier
                    .fillMaxWidth()
                    .heightIn(min = 48.dp)
                    .semantics { this.selected = selected }
                    .noxClickable(onClick = { onSelect(id) })
                    .background(if (selected) c.surface2 else c.surface)
                    .padding(horizontal = 10.dp, vertical = 6.dp),
                verticalArrangement = Arrangement.Center,
            ) {
                Text(
                    label,
                    fontFamily = NoxFonts.display,
                    fontWeight = if (selected) FontWeight.Bold else FontWeight.SemiBold,
                    fontSize = 15.sp,
                    color = if (selected) c.ink else c.muted,
                    maxLines = 1,
                )
                Text("$count game", fontSize = 11.sp, color = c.muted)
            }
        }
    }
}

@Composable
private fun Hero(vm: LauncherViewModel, game: GameEntity, modifier: Modifier) {
    val c = Nox.colors
    val context = LocalContext.current
    val platform = Platforms.byId(game.platformId)
    val meta = buildString {
        append(platform?.shortName ?: game.platformId)
        if (game.fileName != null) append("  ·  ").append(game.fileName)
        if (game.isFavorite) append("  ·  Favorit")
    }
    // Layar landscape yang pendek (sekitar 360dp) hanya muat judul satu baris.
    BoxWithConstraints(modifier.fillMaxWidth()) {
    val compact = maxHeight < 170.dp
    Row(
        Modifier.fillMaxSize().padding(start = 20.dp, end = 20.dp, top = if (compact) 8.dp else 14.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(meta, fontSize = 13.sp, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(
                game.title,
                fontFamily = NoxFonts.display,
                fontWeight = FontWeight.Bold,
                fontSize = if (compact) 26.sp else 30.sp,
                lineHeight = 32.sp,
                maxLines = if (compact) 1 else 2,
                overflow = TextOverflow.Ellipsis,
            )
            if (!compact) Text(lastPlayedText(game.lastPlayed), fontSize = 13.sp, color = c.muted)
            Spacer(Modifier.height(if (compact) 8.dp else 12.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton("Main", onClick = { vm.play(game, context) }, primary = true, icon = R.drawable.ic_play)
                NoxButton("Detail", onClick = { vm.open(Screen.Detail(game.id)) })
                NoxButton(
                    if (game.isFavorite) "Hapus favorit" else "Favorit",
                    onClick = { vm.toggleFavorite(game.id) },
                    icon = if (game.isFavorite) R.drawable.ic_star_filled else R.drawable.ic_star,
                )
            }
        }
        if (game.packageName != null) {
            Spacer(Modifier.width(16.dp))
            AppIconImage(vm.icons, game.packageName, if (compact) 72.dp else 96.dp, contentDescription = null)
        }
    }
    }
}

@Composable
private fun CoverRow(vm: LauncherViewModel, games: List<GameEntity>, selectedId: Long) {
    val context = LocalContext.current
    val state = rememberLazyListState()
    val requester = remember { FocusRequester() }
    LaunchedEffect(Unit) {
        val index = games.indexOfFirst { it.id == selectedId }
        if (index > 0) state.scrollToItem(index)
        runCatching { requester.requestFocus() }
    }
    LazyRow(
        state = state,
        modifier = Modifier.fillMaxWidth().height(150.dp),
        contentPadding = PaddingValues(horizontal = 17.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        items(games, key = { it.id }) { game ->
            val selected = game.id == selectedId
            Cover(
                vm, game, selected,
                modifier = if (selected) Modifier.focusRequester(requester) else Modifier,
                onFocus = { vm.focus(game.id) },
                onClick = { if (selected) vm.play(game, context) else vm.focus(game.id) },
            )
        }
    }
}

@Composable
private fun Cover(
    vm: LauncherViewModel,
    game: GameEntity,
    selected: Boolean,
    modifier: Modifier,
    onFocus: () -> Unit,
    onClick: () -> Unit,
) {
    val c = Nox.colors
    val outer = RoundedCornerShape(11.dp)
    val inner = RoundedCornerShape(8.dp)
    Box(
        Modifier
            .size(98.dp, 128.dp)
            .then(if (selected) Modifier.border(3.dp, c.ring, outer) else Modifier)
            .padding(3.dp),
    ) {
        Box(
            modifier
                .fillMaxSize()
                .semantics { this.selected = selected }
                .onFocusChanged { if (it.isFocused) onFocus() }
                .clip(inner)
                .clickable(onClickLabel = if (selected) "Main" else "Pilih", onClick = onClick)
                .background(c.surface2),
        ) {
            if (game.packageName != null) {
                Column(
                    Modifier.fillMaxSize().padding(8.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Spacer(Modifier.weight(1f))
                    AppIconImage(vm.icons, game.packageName, 52.dp)
                    Spacer(Modifier.weight(1f))
                    Text(
                        game.title, fontSize = 12.sp, lineHeight = 14.sp, maxLines = 2,
                        overflow = TextOverflow.Ellipsis, textAlign = TextAlign.Center,
                    )
                }
            } else {
                Text(
                    Platforms.byId(game.platformId)?.shortName ?: "",
                    fontSize = 10.sp, color = c.muted, fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.align(Alignment.TopStart).padding(8.dp),
                )
                Text(
                    game.title,
                    fontFamily = NoxFonts.display, fontWeight = FontWeight.SemiBold,
                    fontSize = 14.sp, lineHeight = 15.sp, maxLines = 4, overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.align(Alignment.BottomStart).padding(8.dp),
                )
            }
            if (game.isFavorite) {
                Box(Modifier.align(Alignment.TopEnd).padding(6.dp)) {
                    NoxIcon(R.drawable.ic_star_filled, "Favorit", tint = c.ring, size = 14.dp)
                }
            }
        }
    }
}

@Composable
private fun EmptyHome(vm: LauncherViewModel, platformId: String) {
    val folders by vm.folders.collectAsStateWithLifecycle()
    val scan by vm.scanStatus.collectAsStateWithLifecycle()
    val platform = Platforms.byId(platformId)
    when {
        platform == null -> CenterMessage(
            "Koleksi masih kosong",
            "Tambahkan folder ROM untuk game konsol, atau pilih game Android yang ingin ditampilkan.",
        ) {
            NoxButton("Atur folder ROM", onClick = { vm.open(Screen.Setup(Platforms.psp.id)) }, primary = true, icon = R.drawable.ic_folder)
            NoxButton("Pilih game Android", onClick = { vm.open(Screen.Setup(Platforms.ANDROID_ID)) })
        }
        platform.isAndroid -> CenterMessage(
            "Tidak ada game Android terdeteksi",
            "Sebagian game tidak menandai dirinya sebagai game. Pilih sendiri dari daftar aplikasi.",
        ) {
            NoxButton("Pilih aplikasi", onClick = { vm.open(Screen.Setup(Platforms.ANDROID_ID)) }, primary = true)
        }
        scan[platform.id] is ScanStatus.Scanning -> CenterMessage("Memindai folder ${platform.shortName}", loading = true)
        folders.none { it.platformId == platform.id } -> CenterMessage(
            "Belum ada game ${platform.shortName}",
            "Pilih folder tempat file ${platform.shortName} kamu disimpan. NoxVault akan memindainya.",
        ) {
            NoxButton("Atur folder ROM", onClick = { vm.open(Screen.Setup(platform.id)) }, primary = true, icon = R.drawable.ic_folder)
        }
        else -> CenterMessage(
            "Tidak ada file ${platform.shortName} di folder ini",
            "Format yang dikenali: " + platform.extensions.joinToString(", ") { ".$it" } + ".",
        ) {
            NoxButton("Pindai ulang", onClick = { vm.rescan(platform.id) }, primary = true, icon = R.drawable.ic_refresh)
            NoxButton("Atur folder", onClick = { vm.open(Screen.Setup(platform.id)) })
        }
    }
}
