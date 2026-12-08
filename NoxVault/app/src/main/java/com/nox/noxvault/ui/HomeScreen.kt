package com.nox.noxvault.ui

import androidx.annotation.DrawableRes
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.settings.GameView
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.tr

@DrawableRes
fun GameView.icon(): Int = when (this) {
    GameView.GALLERY -> R.drawable.ic_view_gallery
    GameView.GRID -> R.drawable.ic_view_grid
    GameView.BUBBLES -> R.drawable.ic_view_bubbles
    GameView.LIST -> R.drawable.ic_view_list
    GameView.SHELF -> R.drawable.ic_view_shelf
}

@Composable
fun HomeScreen(vm: LauncherViewModel) {
    val all by vm.games.collectAsStateWithLifecycle()
    val tabs by vm.tabs.collectAsStateWithLifecycle()
    val storedTab by vm.settings.tab.flow.collectAsStateWithLifecycle()
    val sort by vm.settings.sort.flow.collectAsStateWithLifecycle()
    val view by vm.settings.view.flow.collectAsStateWithLifecycle()
    val focusedId by vm.focusedGameId.collectAsStateWithLifecycle()
    val members by vm.members.collectAsStateWithLifecycle()
    val tab = vm.activeTab(tabs, storedTab)
    val context = LocalContext.current

    val list = all
    val visible = remember(list, tab, sort, members) { list?.let { vm.visibleGames(it, tab, sort, members) }.orEmpty() }
    val focused = visible.firstOrNull { it.id == focusedId } ?: visible.firstOrNull()
    LaunchedEffect(focused?.id) { focused?.let { if (focusedId != it.id) vm.focus(it.id) } }

    Column(Modifier.fillMaxSize()) {
        TopTabs(vm, tabs, tab, view)
        Box(Modifier.weight(1f).fillMaxWidth()) {
            when {
                list == null -> CenterMessage(tr("Memuat koleksi", "Loading library"), loading = true)
                list.isEmpty() -> EmptyCollection(vm)
                focused == null && CollectionTabs.parse(tab) != null -> CenterMessage(
                    tr("Koleksi ini masih kosong", "This collection is empty"),
                    tr("Tahan sampul game di tab lain, lalu pilih Koleksi untuk menambahkannya ke sini.", "Long-press a game cover in another tab, then choose Collections to add it here."),
                )
                focused == null -> CenterMessage(tr("Belum ada game di sini", "No games here yet"), tr("Pilih tab lain dengan L1 atau R1.", "Switch tabs with L1 or R1."))
                // Kunci per tab dan tampilan: posisi gulir mulai dari game terpilih, bukan sisa tab sebelumnya.
                else -> key(tab, view) {
                    when (view) {
                        GameView.GALLERY -> GalleryView(vm, visible, focused)
                        GameView.GRID -> GridView(vm, visible, focused.id)
                        GameView.BUBBLES -> BubbleView(vm, visible, focused.id)
                        GameView.LIST -> ListView(vm, visible, focused.id)
                        GameView.SHELF -> ShelfView(vm, visible, focused.id, tab)
                    }
                }
            }
        }
        HintBar {
            if (focused != null) {
                HintButton("X", tr("Menu", "Menu"), onClick = { vm.openMenu(focused.id) })
                HintButton("Y", if (focused.isFavorite) tr("Hapus favorit", "Unfavorite") else tr("Favorit", "Favorite"), onClick = { vm.toggleFavorite(focused.id) })
                HintButton("", tr("Acak", "Random"), onClick = { vm.randomGame(visible) }, icon = R.drawable.ic_shuffle)
            }
            HintButton("Start", tr("Pengaturan", "Settings"), onClick = { vm.open(Screen.Setup(vm.setupTargetFor(tab))) }, icon = R.drawable.ic_settings)
            Spacer(Modifier.weight(1f))
            if (focused != null) {
                NoxButton(tr("Main", "Play"), onClick = { vm.play(focused, context) }, primary = true, icon = R.drawable.ic_play)
            }
        }
    }
}

@Composable
private fun TopTabs(vm: LauncherViewModel, tabs: List<HomeTab>, active: String, view: GameView) {
    val c = Nox.colors
    val state = rememberLazyListState()
    val index = tabs.indexOfFirst { it.id == active }.coerceAtLeast(0)
    LaunchedEffect(index) { state.animateScrollToItem((index - 1).coerceAtLeast(0)) }
    fun step(d: Int) = vm.selectTab(tabs[(index + d + tabs.size) % tabs.size].id)
    var viewMenu by remember { mutableStateOf(false) }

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
                        tabLabel(t).uppercase(),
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
        Box {
            NoxIconButton(view.icon(), tr("Tampilan: ${view.label}. Ganti tampilan", "View: ${view.label}. Change view"), onClick = { viewMenu = true })
            DropdownMenu(
                expanded = viewMenu,
                onDismissRequest = { viewMenu = false },
                containerColor = c.surface,
            ) {
                GameView.entries.forEach { v ->
                    DropdownMenuItem(
                        text = {
                            Text(
                                v.label, fontSize = 15.sp,
                                fontWeight = if (v == view) FontWeight.Bold else FontWeight.Normal,
                                color = if (v == view) c.ring else c.ink,
                            )
                        },
                        leadingIcon = { NoxIcon(v.icon(), null, tint = if (v == view) c.ring else c.ink) },
                        onClick = {
                            viewMenu = false
                            vm.setView(v)
                        },
                    )
                }
            }
        }
        NoxIconButton(R.drawable.ic_chart, tr("Statistik main", "Play stats"), onClick = { vm.open(Screen.Stats) })
        NoxIconButton(R.drawable.ic_search, tr("Cari game", "Search games"), onClick = { vm.open(Screen.Search) })
        Spacer(Modifier.width(4.dp))
        ClockBattery()
    }
}

@Composable
private fun EmptyCollection(vm: LauncherViewModel) {
    val scan by vm.scanStatus.collectAsStateWithLifecycle()
    if (scan.values.any { it is ScanStatus.Scanning }) {
        CenterMessage(tr("Memindai folder ROM", "Scanning ROM folders"), loading = true)
        return
    }
    CenterMessage(
        tr("Koleksi masih kosong", "Your library is empty"),
        tr("Tambahkan ROM konsol, atau pilih game Android yang ingin ditampilkan. Tab platform muncul sendiri begitu ada game-nya.", "Add console ROMs, or pick the Android games to show. A platform tab appears as soon as it has games."),
    ) {
        NoxButton(tr("Tambah ROM", "Add ROMs"), onClick = { vm.open(Screen.Setup(SetupSection.CONSOLE)) }, primary = true, icon = R.drawable.ic_folder)
        NoxButton(tr("Pilih game Android", "Choose Android games"), onClick = { vm.open(Screen.Setup(Platforms.ANDROID_ID)) })
    }
}

/** Tab bawaan diterjemahkan saat digambar; nama platform dan koleksi tetap seperti aslinya. */
private fun tabLabel(t: HomeTab): String = when (t.id) {
    Platforms.RECENT_ID -> tr("Terbaru", "Recent")
    Platforms.FAVORITES_ID -> tr("Favorit", "Favorites")
    else -> t.label
}
