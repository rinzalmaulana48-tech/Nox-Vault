package com.nox.noxvault.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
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
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts

@Composable
fun DetailScreen(vm: LauncherViewModel, gameId: Long) {
    val games by vm.games.collectAsStateWithLifecycle()
    val folders by vm.folders.collectAsStateWithLifecycle()
    val installed by vm.installedEmulators.collectAsStateWithLifecycle()
    vm.emulatorChoices.collectAsStateWithLifecycle().value
    val c = Nox.colors
    val context = LocalContext.current

    val list = games
    if (list == null) {
        CenterMessage("Memuat", loading = true)
        return
    }
    val game = list.firstOrNull { it.id == gameId }
    if (game == null) {
        CenterMessage("Game tidak ditemukan", "File atau aplikasinya mungkin sudah dihapus.") {
            NoxButton("Kembali", onClick = { vm.back() }, primary = true)
        }
        return
    }
    val platform = Platforms.byId(game.platformId)
    val playFocus = remember { FocusRequester() }
    LaunchedEffect(gameId) { runCatching { playFocus.requestFocus() } }

    Row(Modifier.fillMaxSize().padding(20.dp), horizontalArrangement = Arrangement.spacedBy(24.dp)) {
        Box(
            Modifier.size(150.dp, 200.dp).background(c.surface2, RoundedCornerShape(12.dp)),
            contentAlignment = Alignment.Center,
        ) {
            if (game.packageName != null) {
                AppIconImage(vm.icons, game.packageName, 96.dp)
            } else {
                Text(platform?.shortName ?: "", fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 28.sp, color = c.muted)
            }
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState())) {
            Text(platform?.name ?: game.platformId, fontSize = 13.sp, color = c.muted)
            Text(
                game.title, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold,
                fontSize = 28.sp, lineHeight = 30.sp, maxLines = 2, overflow = TextOverflow.Ellipsis,
            )
            Spacer(Modifier.height(10.dp))
            if (game.packageName != null) {
                InfoRow("Paket", game.packageName)
            } else {
                InfoRow("File", game.fileName ?: "")
                InfoRow("Ukuran", sizeText(game.sizeBytes))
                InfoRow("Folder", folders.firstOrNull { it.treeUri == game.folderUri && it.platformId == game.platformId }?.label ?: "Tidak diketahui")
                if (platform != null) {
                    val emulator = vm.emulatorFor(platform)
                    val status = when {
                        emulator.packages.isEmpty() -> ""
                        installed[emulator.id] != null -> ""
                        else -> " (belum terpasang)"
                    }
                    InfoRow("Emulator", emulator.name + status)
                }
            }
            InfoRow("Riwayat", lastPlayedText(game.lastPlayed))
            Spacer(Modifier.height(14.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton("Main", onClick = { vm.play(game, context) }, primary = true, icon = R.drawable.ic_play, modifier = Modifier.focusRequester(playFocus))
                NoxButton(
                    if (game.isFavorite) "Hapus favorit" else "Favorit",
                    onClick = { vm.toggleFavorite(game.id) },
                    icon = if (game.isFavorite) R.drawable.ic_star_filled else R.drawable.ic_star,
                )
                if (game.packageName != null) {
                    NoxButton("Info aplikasi", onClick = { vm.openAppInfo(game.packageName, context) }, icon = R.drawable.ic_info)
                } else {
                    NoxButton("Ganti emulator", onClick = { vm.open(Screen.Setup(game.platformId)) })
                }
                NoxButton("Kembali", onClick = { vm.back() }, icon = R.drawable.ic_back)
            }
        }
    }
}

@Composable
private fun InfoRow(label: String, value: String) {
    val c = Nox.colors
    Row(Modifier.padding(vertical = 3.dp)) {
        Text(label, fontSize = 13.sp, color = c.muted, modifier = Modifier.width(80.dp))
        Text(value, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}
