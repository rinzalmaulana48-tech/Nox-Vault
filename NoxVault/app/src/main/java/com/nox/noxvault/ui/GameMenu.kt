package com.nox.noxvault.ui

import androidx.annotation.DrawableRes
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.nox.noxvault.R
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.tr

/** Menu cepat untuk satu game: muncul saat game ditahan atau tombol X ditekan. */
@Composable
fun GameMenu(vm: LauncherViewModel, game: GameEntity) {
    val c = Nox.colors
    val context = LocalContext.current
    val platform = Platforms.byId(game.platformId)
    val first = remember { FocusRequester() }
    LaunchedEffect(game.id) { runCatching { first.requestFocus() } }

    Dialog(onDismissRequest = { vm.closeMenu() }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Row(
            Modifier
                .width(600.dp)
                .background(c.surface, RoundedCornerShape(16.dp))
                .padding(20.dp),
            horizontalArrangement = Arrangement.spacedBy(20.dp),
        ) {
            val (coverWidth, coverHeight) = Covers.style.fit(240.dp, 192.dp)
            GameCover(vm, game, modifier = Modifier.size(coverWidth, coverHeight).clip(RoundedCornerShape(10.dp)))
            Column(Modifier.weight(1f).verticalScroll(rememberScrollState())) {
                Text(platform?.name ?: game.platformId, fontSize = 13.sp, color = c.muted)
                Text(
                    game.title, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold,
                    fontSize = 24.sp, lineHeight = 26.sp, maxLines = 2, overflow = TextOverflow.Ellipsis,
                )
                val info = listOfNotNull(
                    lastPlayedText(game.lastPlayed),
                    playTimeText(game.playMinutes)?.let { tr("$it main", "$it played") },
                ).joinToString("  ·  ")
                Text(info, fontSize = 13.sp, color = c.muted)
                Spacer(Modifier.height(12.dp))
                MenuItem(R.drawable.ic_play, tr("Main", "Play"), primary = true, modifier = Modifier.focusRequester(first)) { vm.play(game, context) }
                MenuItem(R.drawable.ic_info, tr("Detail dan gambar", "Details and images")) { vm.menuOpen(Screen.Detail(game.id)) }
                MenuItem(
                    if (game.isFavorite) R.drawable.ic_star_filled else R.drawable.ic_star,
                    if (game.isFavorite) tr("Hapus dari favorit", "Remove from favorites") else tr("Tambah ke favorit", "Add to favorites"),
                ) { vm.toggleFavorite(game.id) }
                MenuItem(R.drawable.ic_collection, tr("Koleksi", "Collections")) { vm.openCollections(game.id) }
                MenuItem(R.drawable.ic_edit, tr("Ganti nama", "Rename")) { vm.openRename(game.id) }
                game.videoUrl?.let { url ->
                    MenuItem(R.drawable.ic_video, tr("Tonton trailer", "Watch trailer")) {
                        vm.closeMenu()
                        vm.openUrl(url, context)
                    }
                }
                if (game.packageName != null) {
                    MenuItem(R.drawable.ic_phone, tr("Info aplikasi", "App info")) {
                        vm.closeMenu()
                        vm.openAppInfo(game.packageName, context)
                    }
                } else {
                    MenuItem(R.drawable.ic_gamepad, tr("Ganti emulator", "Change emulator")) { vm.menuOpen(Screen.Setup(game.platformId)) }
                }
                MenuItem(R.drawable.ic_close, tr("Tutup", "Close")) { vm.closeMenu() }
            }
        }
    }
}

@Composable
private fun MenuItem(
    @DrawableRes icon: Int,
    label: String,
    primary: Boolean = false,
    modifier: Modifier = Modifier,
    onClick: () -> Unit,
) {
    val c = Nox.colors
    Row(
        modifier
            .fillMaxWidth()
            .heightIn(min = 46.dp)
            .noxClickable(onClick = onClick)
            .background(if (primary) c.accent else Color.Transparent)
            .padding(horizontal = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        NoxIcon(icon, null, tint = if (primary) c.accentInk else c.ink, size = 20.dp)
        Text(
            label, fontSize = 16.sp,
            fontWeight = if (primary) FontWeight.SemiBold else FontWeight.Medium,
            color = if (primary) c.accentInk else c.ink,
        )
    }
}
