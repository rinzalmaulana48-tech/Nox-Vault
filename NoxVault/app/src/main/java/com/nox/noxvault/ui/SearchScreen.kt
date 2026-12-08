package com.nox.noxvault.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.style.TextOverflow
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.plural
import com.nox.noxvault.i18n.tr

@Composable
fun SearchScreen(vm: LauncherViewModel) {
    val c = Nox.colors
    val all by vm.games.collectAsStateWithLifecycle()
    val query by vm.query.collectAsStateWithLifecycle()
    val results = remember(all, query) { vm.search(all.orEmpty(), query) }
    val field = remember { FocusRequester() }
    val keyboard = LocalSoftwareKeyboardController.current
    LaunchedEffect(Unit) { runCatching { field.requestFocus() } }

    Column(Modifier.fillMaxSize()) {
        ScreenHeader(vm, tr("Cari game", "Search games"))
        Row(
            Modifier
                .padding(horizontal = 24.dp)
                .fillMaxWidth()
                .height(48.dp)
                .background(c.surface2, RoundedCornerShape(10.dp))
                .padding(horizontal = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            NoxIcon(R.drawable.ic_search, null, tint = c.muted)
            Box(Modifier.weight(1f)) {
                if (query.isEmpty()) Text(tr("Ketik judul atau nama file", "Type a title or file name"), color = c.muted, fontSize = 16.sp)
                BasicTextField(
                    value = query,
                    onValueChange = { vm.query.value = it },
                    singleLine = true,
                    textStyle = TextStyle(color = c.ink, fontSize = 16.sp, fontFamily = NoxFonts.body),
                    cursorBrush = SolidColor(c.ring),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                    keyboardActions = KeyboardActions(onSearch = { keyboard?.hide() }),
                    modifier = Modifier.fillMaxWidth().focusRequester(field).semantics { contentDescription = tr("Kolom pencarian", "Search field") },
                )
            }
            if (query.isNotEmpty()) {
                NoxIconButton(R.drawable.ic_close, tr("Hapus teks", "Clear text"), onClick = { vm.query.value = "" }, tint = c.muted)
            }
        }
        Box(Modifier.weight(1f).fillMaxWidth()) {
            when {
                all == null -> CenterMessage(tr("Memuat koleksi", "Loading library"), loading = true)
                query.isBlank() -> CenterMessage(tr("Cari di semua platform", "Search every platform"), tr("Hasilnya muncul sambil kamu mengetik. Ketuk game untuk main, tahan untuk menu.", "Results appear as you type. Tap a game to play, long-press for its menu."))
                results.isEmpty() -> CenterMessage(tr("Tidak ada yang cocok", "No matches"), tr("Tidak ada game dengan judul \"${query.trim()}\".", "No game is titled \"${query.trim()}\"."))
                else -> Column {
                    Text(
                        tr("${results.size} game ditemukan", "${plural(results.size, "game")} found"),
                        color = c.muted, fontSize = 13.sp,
                        modifier = Modifier.padding(start = 24.dp, top = 12.dp),
                    )
                    LazyVerticalGrid(
                        columns = GridCells.Adaptive(Covers.style.let { it.widthFor((if (it.wide) 100.dp else 144.dp) * it.scale) } + 8.dp),
                        contentPadding = PaddingValues(horizontal = 20.dp, vertical = 10.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        items(results, key = { it.id }) { game ->
                            SearchResult(vm, game)
                        }
                    }
                }
            }
        }
    }
}

/** Hasil pencarian: ketuk untuk main, tahan untuk menu game. */
@Composable
private fun SearchResult(vm: LauncherViewModel, game: GameEntity) {
    val context = LocalContext.current
    val shape = RoundedCornerShape(8.dp)
    val style = Covers.style
    val height = (if (style.wide) 100.dp else 144.dp) * style.scale
    val width = style.widthFor(height)
    Column(Modifier.width(width)) {
        GameCover(
            vm, game, compact = true,
            modifier = Modifier.size(width, height).gameTile(shape, game.title, { vm.focus(game.id) }, { vm.play(game, context) }, { vm.openMenu(game.id) }),
        )
        Spacer(Modifier.height(4.dp))
        Text(game.title, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Text(Platforms.byId(game.platformId)?.shortName ?: "", fontSize = 12.sp, color = Nox.colors.muted, maxLines = 1)
    }
}
