package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.fillMaxWidth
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
    val videoPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null && game != null) vm.setCustomVideo(game, uri)
    }
    val achievements by vm.achievements.collectAsStateWithLifecycle()
    val videoIndex by vm.videoIndex.collectAsStateWithLifecycle()
    val backgroundPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null && game != null) vm.setCustomImage(game, uri, background = true)
    }
    val logoPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null && game != null) vm.setLogo(game, uri.toString())
    }
    val titleLogo by vm.settings.titleLogo.flow.collectAsStateWithLifecycle()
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
            GameTitle(vm, game, fontSize = 30.sp, lineHeight = 32.sp, logoHeight = 72.dp, maxLines = 2)
            Spacer(Modifier.height(10.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton("Main", onClick = { vm.play(game, context) }, primary = true, icon = R.drawable.ic_play, modifier = Modifier.focusRequester(playFocus))
                NoxButton(
                    if (game.isFavorite) "Hapus favorit" else "Favorit",
                    onClick = { vm.toggleFavorite(game.id) },
                    icon = if (game.isFavorite) R.drawable.ic_star_filled else R.drawable.ic_star,
                )
                NoxButton("Koleksi", onClick = { vm.openCollections(game.id) }, icon = R.drawable.ic_collection)
                game.videoUrl?.let { url ->
                    NoxButton("Tonton trailer", onClick = { vm.openUrl(url, context) }, icon = R.drawable.ic_video)
                }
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
            val ra = achievements[game.id]
            ra?.let { InfoRow("Achievement", "${it.earned} dari ${it.total} terbuka") }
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
                NoxButton("Cari gambar online", onClick = { vm.openOnlineImages(game) }, icon = R.drawable.ic_search)
                NoxButton("Cari ulang gambar", onClick = { vm.refetchArt(game) }, icon = R.drawable.ic_refresh)
            }

            Spacer(Modifier.height(18.dp))
            SectionLabel("Logo judul")
            Text(
                when {
                    !titleLogo -> "Judul memakai teks untuk semua game. Logo bisa dinyalakan di Pengaturan, Tampilan."
                    game.hideLogo -> "Game ini memakai judul teks."
                    game.customLogo != null -> "Logo dipilih sendiri."
                    game.logoUrl != null -> "Logo ditemukan otomatis."
                    game.artCheckedAt != null -> "Logo tidak ditemukan. Pilih gambar PNG transparan sendiri, atau cari online."
                    else -> "Logo sedang dicari."
                },
                fontSize = 13.sp, color = c.muted,
            )
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton("Ganti logo", onClick = { pick { logoPicker.launch(arrayOf("image/*")) } }, icon = R.drawable.ic_image)
                if (game.customLogo != null) {
                    NoxButton("Pakai logo otomatis", onClick = { vm.setLogo(game, null) })
                }
                if (game.customLogo != null || game.logoUrl != null) {
                    if (game.hideLogo) {
                        NoxButton("Pakai logo", onClick = { vm.setTextTitle(game, false) })
                    } else {
                        NoxButton("Pakai teks", onClick = { vm.setTextTitle(game, true) })
                    }
                }
            }

            Spacer(Modifier.height(18.dp))
            SectionLabel("Video pratinjau")
            val folderVideo = remember(videoIndex, game.fileName, game.title) { videoIndex.isNotEmpty() && vm.videoFor(game.copy(customVideo = null)) != null }
            Text(
                when {
                    game.customVideo != null -> "Video dipilih sendiri. Diputar di latar saat game ini dipilih."
                    folderVideo -> "Video ditemukan di folder video. Diputar di latar saat game ini dipilih."
                    else -> "Belum ada video. Pilih file video, atau atur folder video di Pengaturan > Tampilan."
                },
                fontSize = 13.sp, color = c.muted,
            )
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton(
                    if (game.customVideo == null) "Pilih video" else "Ganti video",
                    onClick = {
                        try {
                            videoPicker.launch(arrayOf("video/*"))
                        } catch (_: ActivityNotFoundException) {
                            vm.notify("Perangkat ini tidak punya pemilih file.", isError = true)
                        }
                    },
                    icon = R.drawable.ic_video,
                )
                if (game.customVideo != null) NoxButton("Hapus video", onClick = { vm.setCustomVideo(game, null) })
            }

            if (ra != null) {
                Spacer(Modifier.height(18.dp))
                AchievementSection(vm, ra)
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

/** Progres RetroAchievements satu game, dengan daftar lencana yang dimuat saat dibuka. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AchievementSection(vm: LauncherViewModel, ra: com.nox.noxvault.data.db.RaGameEntity) {
    val c = Nox.colors
    val context = LocalContext.current
    val detail by vm.raDetail.collectAsStateWithLifecycle()
    LaunchedEffect(ra.raId) { vm.loadRaDetail(ra.raId) }
    SectionLabel("Achievement")
    val share = if (ra.total == 0) 0f else ra.earned.toFloat() / ra.total
    Row(verticalAlignment = androidx.compose.ui.Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        androidx.compose.foundation.layout.Box(
            Modifier.width(220.dp).height(6.dp).clip(RoundedCornerShape(3.dp)).background(c.line),
        ) {
            androidx.compose.foundation.layout.Box(
                Modifier.fillMaxHeight().fillMaxWidth(share.coerceIn(0f, 1f)).clip(RoundedCornerShape(3.dp)).background(c.ring),
            )
        }
        Text(
            "${ra.earned} dari ${ra.total}" + if (ra.earnedHardcore > 0) ", ${ra.earnedHardcore} hardcore" else "",
            fontSize = 14.sp,
        )
    }
    Spacer(Modifier.height(8.dp))
    when (val state = detail?.takeIf { it.first == ra.raId }?.second) {
        null, RaDetailState.Loading -> Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Spinner(); Text("Memuat daftar achievement...", fontSize = 13.sp, color = c.muted)
        }
        is RaDetailState.Failed -> Text(state.message, fontSize = 13.sp, color = c.muted)
        is RaDetailState.Loaded -> {
            FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                state.detail.achievements.take(48).forEach { a ->
                    coil.compose.AsyncImage(
                        model = a.badgeUrl,
                        contentDescription = "${a.title}${if (a.earned) ", terbuka" else ", terkunci"}. ${a.description}",
                        modifier = Modifier.width(44.dp).aspectRatio(1f).clip(RoundedCornerShape(6.dp)),
                    )
                }
            }
            if (state.detail.achievements.size > 48) {
                Text("dan ${state.detail.achievements.size - 48} lagi", fontSize = 13.sp, color = c.muted)
            }
            Spacer(Modifier.height(8.dp))
            NoxButton("Buka di RetroAchievements", onClick = { vm.openUrl(state.detail.page, context) }, icon = R.drawable.ic_trophy)
        }
    }
}
