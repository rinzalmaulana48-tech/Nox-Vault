package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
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

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun DetailScreen(vm: LauncherViewModel, gameId: Long) {
    val games by vm.games.collectAsStateWithLifecycle()
    val folders by vm.folders.collectAsStateWithLifecycle()
    val installed by vm.installedEmulators.collectAsStateWithLifecycle()
    vm.emulatorChoices.collectAsStateWithLifecycle().value
    val c = Nox.colors
    val context = LocalContext.current

    val list = games
    val game = list?.firstOrNull { it.id == gameId }
    val coverPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null && game != null) vm.setCustomImage(game, uri, background = false)
    }
    val backgroundPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null && game != null) vm.setCustomImage(game, uri, background = true)
    }
    fun pick(launch: () -> Unit) = try {
        launch()
    } catch (_: ActivityNotFoundException) {
        vm.notify("Perangkat ini tidak punya pemilih gambar.", isError = true)
    }

    if (list == null) {
        CenterMessage("Memuat", loading = true)
        return
    }
    if (game == null) {
        CenterMessage("Game tidak ditemukan", "File atau aplikasinya mungkin sudah dihapus.") {
            NoxButton("Kembali", onClick = { vm.back() }, primary = true)
        }
        return
    }
    val platform = Platforms.byId(game.platformId)
    val playFocus = remember { FocusRequester() }
    LaunchedEffect(gameId) { runCatching { playFocus.requestFocus() } }

    Row(Modifier.fillMaxSize().padding(start = 12.dp, end = 24.dp, top = 8.dp, bottom = 16.dp)) {
        Column {
            NoxIconButton(R.drawable.ic_back, "Kembali", onClick = { vm.back() })
            Spacer(Modifier.height(4.dp))
        }
        Spacer(Modifier.width(8.dp))
        GameCover(
            vm, game,
            modifier = Modifier.fillMaxHeight(0.92f).aspectRatio(0.75f).clip(RoundedCornerShape(12.dp)),
        )
        Spacer(Modifier.width(24.dp))
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState())) {
            Text(platform?.name ?: game.platformId, fontSize = 13.sp, color = c.muted)
            Text(
                game.title, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold,
                fontSize = 30.sp, lineHeight = 32.sp, maxLines = 2, overflow = TextOverflow.Ellipsis,
            )
            Spacer(Modifier.height(10.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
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
            }
            Spacer(Modifier.height(14.dp))
            releaseText(game.releaseDate)?.let { InfoRow("Rilis", it) }
            game.genre?.let { InfoRow("Genre", it) }
            game.developer?.let { InfoRow("Developer", it) }
            game.publisher?.let { InfoRow("Publisher", it) }
            if (game.packageName != null) {
                InfoRow("Paket", game.packageName)
            } else {
                InfoRow("File", game.fileName ?: "")
                InfoRow("Ukuran", sizeText(game.sizeBytes))
                InfoRow("Folder", folders.firstOrNull { it.treeUri == game.folderUri && it.platformId == game.platformId }?.label ?: "Tidak diketahui")
                if (platform != null) {
                    val emulator = vm.emulatorFor(platform)
                    val missing = emulator.packages.isNotEmpty() && installed[emulator.id] == null
                    InfoRow("Emulator", emulator.name + if (missing) " (belum terpasang)" else "")
                }
            }
            InfoRow("Riwayat", lastPlayedText(game.lastPlayed))
            playTimeText(game.playMinutes)?.let { InfoRow("Waktu main", "$it, dibuka ${game.playCount} kali") }
            game.summary?.takeIf { it.isNotBlank() }?.let {
                Spacer(Modifier.height(10.dp))
                Text(it, fontSize = 14.sp, lineHeight = 20.sp, color = c.ink, maxLines = 6, overflow = TextOverflow.Ellipsis)
            }

            Spacer(Modifier.height(18.dp))
            SectionLabel("Gambar")
            Text(
                when {
                    game.customCover != null -> "Sampul dipilih sendiri."
                    game.coverUrl != null -> "Sampul ditemukan otomatis."
                    game.artCheckedAt != null -> "Sampul tidak ditemukan. Kamu bisa pilih gambar sendiri."
                    else -> "Sampul sedang dicari."
                },
                fontSize = 13.sp, color = c.muted,
            )
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton("Ganti sampul", onClick = { pick { coverPicker.launch(arrayOf("image/*")) } }, icon = R.drawable.ic_image)
                NoxButton("Ganti latar", onClick = { pick { backgroundPicker.launch(arrayOf("image/*")) } }, icon = R.drawable.ic_image)
                if (game.customCover != null) {
                    NoxButton("Pakai sampul otomatis", onClick = { vm.setCustomImage(game, null, background = false) })
                }
                if (game.customBackground != null) {
                    NoxButton("Pakai latar otomatis", onClick = { vm.setCustomImage(game, null, background = true) })
                }
                NoxButton("Cari ulang gambar", onClick = { vm.refetchArt(game) }, icon = R.drawable.ic_refresh)
            }
        }
    }
}

@Composable
private fun InfoRow(label: String, value: String) {
    val c = Nox.colors
    Row(Modifier.padding(vertical = 3.dp)) {
        Text(label, fontSize = 13.sp, color = c.muted, modifier = Modifier.width(88.dp))
        Text(value, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}
