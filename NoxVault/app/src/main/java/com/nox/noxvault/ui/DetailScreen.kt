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
import androidx.compose.foundation.layout.widthIn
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
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.tr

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
        vm.notify(tr("Perangkat ini tidak punya pemilih gambar.", "This device has no image picker."), isError = true)
    }

    if (list == null) {
        CenterMessage(tr("Memuat", "Loading"), loading = true)
        return
    }
    if (game == null) {
        CenterMessage(tr("Game tidak ditemukan", "Game not found"), tr("File atau aplikasinya mungkin sudah dihapus.", "Its file or app may have been removed.")) {
            NoxButton(tr("Kembali", "Back"), onClick = { vm.back() }, primary = true)
        }
        return
    }
    val platform = Platforms.byId(game.platformId)
    val playFocus = remember { FocusRequester() }
    LaunchedEffect(gameId) { runCatching { playFocus.requestFocus() } }

    Row(Modifier.fillMaxSize().padding(start = 12.dp, end = 24.dp, top = 8.dp, bottom = 16.dp)) {
        Column {
            NoxIconButton(R.drawable.ic_back, tr("Kembali", "Back"), onClick = { vm.back() })
            Spacer(Modifier.height(4.dp))
        }
        Spacer(Modifier.width(8.dp))
        GameCover(
            vm, game,
            modifier = Modifier
                .widthIn(max = 400.dp)
                .fillMaxHeight(0.92f)
                .aspectRatio(Covers.style.ratio, matchHeightConstraintsFirst = true)
                .clip(RoundedCornerShape(12.dp)),
        )
        Spacer(Modifier.width(24.dp))
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState())) {
            Text(platform?.name ?: game.platformId, fontSize = 13.sp, color = c.muted)
            GameTitle(vm, game, fontSize = 30.sp, lineHeight = 32.sp, logoHeight = 72.dp, maxLines = 2)
            Spacer(Modifier.height(10.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton(tr("Main", "Play"), onClick = { vm.play(game, context) }, primary = true, icon = R.drawable.ic_play, modifier = Modifier.focusRequester(playFocus))
                NoxButton(
                    if (game.isFavorite) tr("Hapus favorit", "Unfavorite") else tr("Favorit", "Favorite"),
                    onClick = { vm.toggleFavorite(game.id) },
                    icon = if (game.isFavorite) R.drawable.ic_star_filled else R.drawable.ic_star,
                )
                NoxButton(tr("Koleksi", "Collections"), onClick = { vm.openCollections(game.id) }, icon = R.drawable.ic_collection)
                NoxButton(tr("Ganti nama", "Rename"), onClick = { vm.openRename(game.id) }, icon = R.drawable.ic_edit)
                game.videoUrl?.let { url ->
                    NoxButton(tr("Tonton trailer", "Watch trailer"), onClick = { vm.openUrl(url, context) }, icon = R.drawable.ic_video)
                }
                if (game.packageName != null) {
                    NoxButton(tr("Info aplikasi", "App info"), onClick = { vm.openAppInfo(game.packageName, context) }, icon = R.drawable.ic_info)
                } else {
                    NoxButton(tr("Ganti emulator", "Change emulator"), onClick = { vm.open(Screen.Setup(game.platformId)) })
                }
            }
            Spacer(Modifier.height(14.dp))
            releaseText(game.releaseDate)?.let { InfoRow(tr("Rilis", "Released"), it) }
            game.genre?.let { InfoRow("Genre", it) }
            game.developer?.let { InfoRow("Developer", it) }
            game.publisher?.let { InfoRow("Publisher", it) }
            if (game.packageName != null) {
                InfoRow(tr("Paket", "Package"), game.packageName)
            } else {
                InfoRow("File", game.fileName ?: "")
                InfoRow(tr("Ukuran", "Size"), sizeText(game.sizeBytes))
                InfoRow("Folder", folders.firstOrNull { it.treeUri == game.folderUri && it.platformId == game.platformId }?.label ?: tr("Tidak diketahui", "Unknown"))
                if (platform != null) {
                    val emulator = vm.emulatorFor(platform)
                    val missing = emulator.packages.isNotEmpty() && installed[emulator.id] == null
                    InfoRow("Emulator", emulator.name + if (missing) tr(" (belum terpasang)", " (not installed)") else "")
                }
            }
            InfoRow(tr("Riwayat", "History"), lastPlayedText(game.lastPlayed))
            playTimeText(game.playMinutes)?.let { InfoRow(tr("Waktu main", "Play time"), tr("$it, dibuka ${game.playCount} kali", "$it, opened ${game.playCount} times")) }
            val ra = achievements[game.id]
            ra?.let { InfoRow(tr("Achievement", "Achievements"), tr("${it.earned} dari ${it.total} terbuka", "${it.earned} of ${it.total} unlocked")) }
            game.summary?.takeIf { it.isNotBlank() }?.let {
                Spacer(Modifier.height(10.dp))
                Text(it, fontSize = 14.sp, lineHeight = 20.sp, color = c.ink, maxLines = 6, overflow = TextOverflow.Ellipsis)
            }

            Spacer(Modifier.height(18.dp))
            SectionLabel(tr("Gambar", "Images"))
            Text(
                when {
                    game.customCover != null -> tr("Sampul dipilih sendiri.", "Cover picked by you.")
                    game.coverUrl != null -> tr("Sampul ditemukan otomatis.", "Cover found automatically.")
                    game.artCheckedAt != null -> tr("Sampul tidak ditemukan. Kamu bisa pilih gambar sendiri.", "No cover found. You can pick your own image.")
                    else -> tr("Sampul sedang dicari.", "Searching for a cover.")
                },
                fontSize = 13.sp, color = c.muted,
            )
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton(tr("Ganti sampul", "Change cover"), onClick = { pick { coverPicker.launch(arrayOf("image/*")) } }, icon = R.drawable.ic_image)
                NoxButton(tr("Ganti latar", "Change background"), onClick = { pick { backgroundPicker.launch(arrayOf("image/*")) } }, icon = R.drawable.ic_image)
                if (game.customCover != null) {
                    NoxButton(tr("Pakai sampul otomatis", "Use automatic cover"), onClick = { vm.setCustomImage(game, null, background = false) })
                }
                if (game.customBackground != null) {
                    NoxButton(tr("Pakai latar otomatis", "Use automatic background"), onClick = { vm.setCustomImage(game, null, background = true) })
                }
                if (game.cover != null) {
                    NoxButton(tr("Atur sampul", "Adjust cover"), onClick = { vm.openFrameEditor(game.id, FrameKind.COVER) }, icon = R.drawable.ic_crop)
                }
                if (backgroundOf(game) != null) {
                    NoxButton(tr("Atur latar", "Adjust background"), onClick = { vm.openFrameEditor(game.id, FrameKind.BACKGROUND) }, icon = R.drawable.ic_crop)
                }
                NoxButton(tr("Cari gambar online", "Find images online"), onClick = { vm.openOnlineImages(game) }, icon = R.drawable.ic_search)
                NoxButton(tr("Cari ulang gambar", "Search images again"), onClick = { vm.refetchArt(game) }, icon = R.drawable.ic_refresh)
            }

            Spacer(Modifier.height(18.dp))
            SectionLabel(tr("Logo judul", "Title logo"))
            Text(
                when {
                    !titleLogo -> tr("Judul memakai teks untuk semua game. Logo bisa dinyalakan di Pengaturan, Tampilan.", "Titles use text for every game. Logos can be turned on in Settings, Display.")
                    game.hideLogo -> tr("Game ini memakai judul teks.", "This game uses a text title.")
                    game.customLogo != null -> tr("Logo dipilih sendiri.", "Logo picked by you.")
                    game.logoUrl != null -> tr("Logo ditemukan otomatis.", "Logo found automatically.")
                    game.artCheckedAt != null -> tr("Logo tidak ditemukan. Pilih gambar PNG transparan sendiri, atau cari online.", "No logo found. Pick your own transparent PNG, or search online.")
                    else -> tr("Logo sedang dicari.", "Searching for a logo.")
                },
                fontSize = 13.sp, color = c.muted,
            )
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton(tr("Ganti logo", "Change logo"), onClick = { pick { logoPicker.launch(arrayOf("image/*")) } }, icon = R.drawable.ic_image)
                if (game.customLogo != null) {
                    NoxButton(tr("Pakai logo otomatis", "Use automatic logo"), onClick = { vm.setLogo(game, null) })
                }
                if (game.logo != null && titleLogo) {
                    NoxButton(tr("Atur logo", "Adjust logo"), onClick = { vm.openFrameEditor(game.id, FrameKind.LOGO) }, icon = R.drawable.ic_crop)
                }
                if (game.customLogo != null || game.logoUrl != null) {
                    if (game.hideLogo) {
                        NoxButton(tr("Pakai logo", "Use logo"), onClick = { vm.setTextTitle(game, false) })
                    } else {
                        NoxButton(tr("Pakai teks", "Use text"), onClick = { vm.setTextTitle(game, true) })
                    }
                }
            }

            Spacer(Modifier.height(18.dp))
            SectionLabel(tr("Video pratinjau", "Preview video"))
            val folderVideo = remember(videoIndex, game.fileName, game.title) { videoIndex.isNotEmpty() && vm.videoFor(game.copy(customVideo = null)) != null }
            Text(
                when {
                    game.customVideo != null -> tr("Video dipilih sendiri. Diputar di latar saat game ini dipilih.", "Video picked by you. It plays in the background while this game is selected.")
                    folderVideo -> tr("Video ditemukan di folder video. Diputar di latar saat game ini dipilih.", "Video found in your video folder. It plays in the background while this game is selected.")
                    else -> tr("Belum ada video. Pilih file video, atau atur folder video di Pengaturan > Tampilan.", "No video yet. Pick a video file, or set a video folder in Settings > Display.")
                },
                fontSize = 13.sp, color = c.muted,
            )
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton(
                    if (game.customVideo == null) tr("Pilih video", "Pick video") else tr("Ganti video", "Change video"),
                    onClick = {
                        try {
                            videoPicker.launch(arrayOf("video/*"))
                        } catch (_: ActivityNotFoundException) {
                            vm.notify(tr("Perangkat ini tidak punya pemilih file.", "This device has no file picker."), isError = true)
                        }
                    },
                    icon = R.drawable.ic_video,
                )
                if (game.customVideo != null) NoxButton(tr("Hapus video", "Remove video"), onClick = { vm.setCustomVideo(game, null) })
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
    SectionLabel(tr("Achievement", "Achievements"))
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
            tr("${ra.earned} dari ${ra.total}", "${ra.earned} of ${ra.total}") + if (ra.earnedHardcore > 0) ", ${ra.earnedHardcore} hardcore" else "",
            fontSize = 14.sp,
        )
    }
    Spacer(Modifier.height(8.dp))
    when (val state = detail?.takeIf { it.first == ra.raId }?.second) {
        null, RaDetailState.Loading -> Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Spinner(); Text(tr("Memuat daftar achievement...", "Loading achievements..."), fontSize = 13.sp, color = c.muted)
        }
        is RaDetailState.Failed -> Text(state.message, fontSize = 13.sp, color = c.muted)
        is RaDetailState.Loaded -> {
            FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                state.detail.achievements.take(48).forEach { a ->
                    coil.compose.AsyncImage(
                        model = a.badgeUrl,
                        contentDescription = "${a.title}${if (a.earned) tr(", terbuka", ", unlocked") else tr(", terkunci", ", locked")}. ${a.description}",
                        modifier = Modifier.width(44.dp).aspectRatio(1f).clip(RoundedCornerShape(6.dp)),
                    )
                }
            }
            if (state.detail.achievements.size > 48) {
                Text(tr("dan ${state.detail.achievements.size - 48} lagi", "and ${state.detail.achievements.size - 48} more"), fontSize = 13.sp, color = c.muted)
            }
            Spacer(Modifier.height(8.dp))
            NoxButton(tr("Buka di RetroAchievements", "Open on RetroAchievements"), onClick = { vm.openUrl(state.detail.page, context) }, icon = R.drawable.ic_trophy)
        }
    }
}
