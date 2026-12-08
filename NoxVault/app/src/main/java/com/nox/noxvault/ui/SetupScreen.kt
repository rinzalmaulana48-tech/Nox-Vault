package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.annotation.DrawableRes
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import com.nox.noxvault.audio.Sfx
import com.nox.noxvault.settings.BackgroundMode
import com.nox.noxvault.settings.GameView
import com.nox.noxvault.settings.BackgroundPreset
import com.nox.noxvault.settings.MusicMode
import com.nox.noxvault.settings.SortOrder
import kotlin.math.roundToInt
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
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.data.InstalledApp
import com.nox.noxvault.model.Emulator
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.Platform
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.plural
import com.nox.noxvault.i18n.tr

private data class NavItem(val id: String, val label: String, @DrawableRes val icon: Int)

private val navItems get() = listOf(
    NavItem(SetupSection.DISPLAY, tr("Tampilan", "Display"), R.drawable.ic_display),
    NavItem(SetupSection.AUDIO, "Audio", R.drawable.ic_volume),
    NavItem(SetupSection.ART, tr("Sampul", "Artwork"), R.drawable.ic_image),
    NavItem(SetupSection.CONSOLE, "Console", R.drawable.ic_gamepad),
    NavItem(SetupSection.ANDROID, "Android", R.drawable.ic_phone),
    NavItem(SetupSection.COLLECTIONS, tr("Koleksi", "Collections"), R.drawable.ic_collection),
    NavItem(SetupSection.ACHIEVEMENTS, tr("Achievement", "Achievements"), R.drawable.ic_trophy),
    NavItem(SetupSection.DATA, "Data", R.drawable.ic_save),
    NavItem(SetupSection.ABOUT, tr("Tentang", "About"), R.drawable.ic_info),
)

/** [section] boleh berisi ID konsol: halaman Console terbuka dengan konsol itu terpilih. */
@Composable
fun SetupScreen(vm: LauncherViewModel, section: String) {
    val c = Nox.colors
    val console = Platforms.consoles.firstOrNull { it.id == section }
    val current = when {
        console != null -> SetupSection.CONSOLE
        navItems.any { it.id == section } -> section
        else -> SetupSection.DISPLAY
    }
    Row(Modifier.fillMaxSize()) {
        Column(
            Modifier
                .width(200.dp)
                .fillMaxHeight()
                .background(c.surface.copy(alpha = 0.7f))
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 10.dp, vertical = 6.dp),
            verticalArrangement = Arrangement.spacedBy(2.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                NoxIconButton(R.drawable.ic_back, tr("Kembali", "Back"), onClick = { vm.back() })
                Text(tr("Pengaturan", "Settings"), fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 19.sp)
            }
            Spacer(Modifier.height(6.dp))
            navItems.forEach { item ->
                val selected = item.id == current
                Row(
                    Modifier
                        .fillMaxWidth()
                        .heightIn(min = 46.dp)
                        .semantics { this.selected = selected }
                        .noxClickable(role = Role.Tab, onClick = { vm.open(Screen.Setup(item.id)) })
                        .background(if (selected) c.surface2 else Color.Transparent)
                        .padding(horizontal = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    NoxIcon(item.icon, null, tint = if (selected) c.ring else c.muted)
                    Text(
                        item.label, fontSize = 15.sp,
                        fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                        color = if (selected) c.ink else c.muted,
                    )
                }
            }
        }
        Box(Modifier.weight(1f).fillMaxHeight()) {
            when (current) {
                SetupSection.DISPLAY -> DisplaySetup(vm)
                SetupSection.AUDIO -> AudioSetup(vm)
                SetupSection.ART -> ArtSetup(vm)
                SetupSection.CONSOLE -> ConsoleSetup(vm, console?.id)
                SetupSection.ANDROID -> AndroidAppsSetup(vm)
                SetupSection.COLLECTIONS -> CollectionsSetup(vm)
                SetupSection.ACHIEVEMENTS -> AchievementsSetup(vm)
                SetupSection.DATA -> DataSetup(vm)
                else -> AboutSetup()
            }
        }
    }
}

@Composable
internal fun SettingsColumn(content: @Composable ColumnScope.() -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 28.dp, vertical = 16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
        content = content,
    )
}

@Composable
internal fun Note(text: String) {
    Text(text, fontSize = 13.sp, lineHeight = 18.sp, color = Nox.colors.muted, modifier = Modifier.widthIn(max = 640.dp))
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun Chips(content: @Composable () -> Unit) {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) { content() }
}

@Composable
private fun DisplaySetup(vm: LauncherViewModel) {
    val s = vm.settings
    val view by s.view.flow.collectAsStateWithLifecycle()
    val sort by s.sort.flow.collectAsStateWithLifecycle()
    val mode by s.backgroundMode.flow.collectAsStateWithLifecycle()
    val preset by s.backgroundPreset.flow.collectAsStateWithLifecycle()
    val bgUri by s.backgroundUri.flow.collectAsStateWithLifecycle()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) vm.setBackgroundImage(uri)
    }
    SettingsColumn {
        LanguageBlock(vm)
        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("Tampilan game di beranda", "Home game view"))
        Chips { GameView.entries.forEach { v -> ViewChip(v, view == v) { vm.setView(v) } } }
        Note(tr("Bisa juga diganti dari tombol di bar atas beranda, atau tombol R3 di gamepad.", "You can also change it from the button in the home top bar, or with R3 on a gamepad."))
        Spacer(Modifier.height(8.dp))
        CoverBlock(vm)
        Spacer(Modifier.height(8.dp))
        TitleBlock(vm)
        Spacer(Modifier.height(8.dp))
        ThemeBlock(vm)
        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("Urutan game di tab platform", "Game order in platform tabs"))
        Chips { SortOrder.entries.forEach { o -> ChoiceChip(o.label, sort == o) { s.sort.set(o) } } }
        Note(tr("Tab Terbaru selalu diurutkan dari yang terakhir dimainkan.", "The Recent tab is always sorted by last played."))
        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("Latar belakang", "Background"))
        Chips { BackgroundMode.entries.forEach { m -> ChoiceChip(m.label, mode == m) { s.backgroundMode.set(m) } } }
        when (mode) {
            BackgroundMode.GAME -> Note(
                tr("Latar memakai artwork game yang sedang dipilih. Latar tiap game bisa diganti sendiri dari halaman Detail. ", "The background uses artwork from the selected game. You can change each game's background from its Details page. ") +
                    tr("Game yang belum punya gambar memakai latar di bawah.", "Games without artwork use the background below."),
            )
            BackgroundMode.PRESET -> Note(tr("Satu latar buatan NoxVault untuk semua game. Latar yang kamu pilih per game tetap dipakai.", "One NoxVault background for every game. Backgrounds you picked per game are still used."))
            BackgroundMode.CUSTOM -> {
                Note(if (bgUri.isBlank()) tr("Belum ada gambar. Sampai dipilih, latar di bawah yang dipakai.", "No image yet. Until you pick one, the background below is used.") else tr("Gambar sendiri sedang dipakai untuk semua game.", "Your own image is used for every game."))
                Chips {
                    NoxButton(
                        if (bgUri.isBlank()) tr("Pilih gambar", "Choose image") else tr("Ganti gambar", "Change image"),
                        onClick = {
                            try {
                                picker.launch(arrayOf("image/*"))
                            } catch (_: ActivityNotFoundException) {
                                vm.notify(tr("Perangkat ini tidak punya pemilih gambar.", "This device has no image picker."), isError = true)
                            }
                        },
                        primary = bgUri.isBlank(), icon = R.drawable.ic_image,
                    )
                    if (bgUri.isNotBlank()) NoxButton(tr("Hapus gambar", "Remove image"), onClick = { vm.setBackgroundImage(null) })
                }
            }
        }
        Spacer(Modifier.height(4.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            BackgroundPreset.entries.forEach { p ->
                PresetTile(p, p == preset) { s.backgroundPreset.set(p) }
            }
        }
        Spacer(Modifier.height(8.dp))
        BackgroundEffectBlock(vm)
        Spacer(Modifier.height(8.dp))
        VideoBlock(vm)
    }
}

@Composable
private fun ViewChip(view: GameView, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    Row(
        Modifier
            .heightIn(min = 44.dp)
            .semantics { this.selected = selected }
            .noxClickable(role = Role.RadioButton, onClick = onClick)
            .background(if (selected) c.ink else c.surface2)
            .padding(horizontal = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        NoxIcon(view.icon(), null, tint = if (selected) c.bg else c.ink, size = 18.dp)
        Text(view.label, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = if (selected) c.bg else c.ink)
    }
}

@Composable
private fun PresetTile(preset: BackgroundPreset, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(
            Modifier
                .size(132.dp, 76.dp)
                .then(if (selected) Modifier.border(3.dp, c.ring, RoundedCornerShape(10.dp)) else Modifier.border(1.dp, c.line, RoundedCornerShape(10.dp)))
                .padding(3.dp)
                .semantics { this.selected = selected }
                .noxClickable(shape = RoundedCornerShape(7.dp), role = Role.RadioButton, onClick = onClick),
        ) { PresetBackground(preset, Modifier.fillMaxSize()) }
        Spacer(Modifier.height(4.dp))
        Text(preset.label, fontSize = 13.sp, color = if (selected) c.ink else c.muted)
    }
}

@Composable
private fun VolumeSlider(label: String, value: Float, enabled: Boolean, onChange: (Float) -> Unit, onDone: () -> Unit = {}) {
    val c = Nox.colors
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(label, fontSize = 14.sp, modifier = Modifier.width(72.dp), color = if (enabled) c.ink else c.muted)
        Slider(
            value = value,
            onValueChange = onChange,
            onValueChangeFinished = onDone,
            enabled = enabled,
            colors = SliderDefaults.colors(
                thumbColor = c.ring, activeTrackColor = c.ring, inactiveTrackColor = c.line,
                disabledThumbColor = c.muted, disabledActiveTrackColor = c.line, disabledInactiveTrackColor = c.line,
            ),
            modifier = Modifier.width(280.dp).semantics { contentDescription = label },
        )
        Text("${(value * 100).roundToInt()}%", fontSize = 14.sp, color = c.muted, modifier = Modifier.width(48.dp))
    }
}

@Composable
private fun AudioSetup(vm: LauncherViewModel) {
    val s = vm.settings
    val sfxOn by s.sfxOn.flow.collectAsStateWithLifecycle()
    val sfxVolume by s.sfxVolume.flow.collectAsStateWithLifecycle()
    val musicMode by s.musicMode.flow.collectAsStateWithLifecycle()
    val musicName by s.musicName.flow.collectAsStateWithLifecycle()
    val musicUri by s.musicUri.flow.collectAsStateWithLifecycle()
    val musicVolume by s.musicVolume.flow.collectAsStateWithLifecycle()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) vm.setMusicFile(uri)
    }
    SettingsColumn {
        SectionLabel(tr("Efek suara menu", "Menu sound effects"))
        Chips {
            ChoiceChip(tr("Nyala", "On"), sfxOn) { s.sfxOn.set(true); vm.sfx(Sfx.SELECT) }
            ChoiceChip(tr("Mati", "Off"), !sfxOn) { s.sfxOn.set(false) }
            NoxButton(tr("Coba suara", "Test sound"), onClick = { vm.sfx(Sfx.LAUNCH) }, enabled = sfxOn)
        }
        VolumeSlider("Volume", sfxVolume, sfxOn, onChange = { s.sfxVolume.set(it) }, onDone = { vm.sfx(Sfx.MOVE) })
        Note(tr("Bunyi saat geser game, ganti tab, buka, kembali, dan main.", "Plays when you move between games, switch tabs, open, go back, and launch."))
        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("Musik latar", "Background music"))
        Chips { MusicMode.entries.forEach { m -> ChoiceChip(m.label, musicMode == m) { s.musicMode.set(m) } } }
        if (musicMode == MusicMode.CUSTOM) {
            Note(if (musicUri.isBlank()) tr("Belum ada file. Pilih file MP3, OGG, M4A, atau WAV.", "No file yet. Choose an MP3, OGG, M4A, or WAV file.") else tr("Diputar berulang: $musicName", "Looping: $musicName"))
            Chips {
                NoxButton(
                    if (musicUri.isBlank()) tr("Pilih file musik", "Choose music file") else tr("Ganti file", "Change file"),
                    onClick = {
                        try {
                            picker.launch(arrayOf("audio/*"))
                        } catch (_: ActivityNotFoundException) {
                            vm.notify(tr("Perangkat ini tidak punya pemilih file.", "This device has no file picker."), isError = true)
                        }
                    },
                    primary = musicUri.isBlank(),
                )
            }
        }
        VolumeSlider("Volume", musicVolume, musicMode != MusicMode.OFF, onChange = { s.musicVolume.set(it) })
        Note(tr("Musik berhenti saat game dibuka dan lanjut lagi saat kamu kembali ke NoxVault.", "Music stops when a game opens and resumes when you come back to NoxVault."))
        Spacer(Modifier.height(8.dp))
        Note(tr("Efek suara: Kenney Interface Sounds (lisensi CC0). Nox Ambient dibuat khusus untuk NoxVault.", "Sound effects: Kenney Interface Sounds (CC0 license). Nox Ambient was made for NoxVault."))
    }
}

@Composable
private fun ArtSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val s = vm.settings
    val status by vm.artStatus.collectAsStateWithLifecycle()
    val libretro by s.libretroOn.flow.collectAsStateWithLifecycle()
    val gametdb by s.gametdbOn.flow.collectAsStateWithLifecycle()
    val launchbox by s.launchboxOn.flow.collectAsStateWithLifecycle()
    val sgdb by s.steamGridKey.flow.collectAsStateWithLifecycle()
    val igdbId by s.igdbClientId.flow.collectAsStateWithLifecycle()
    val igdbSecret by s.igdbSecret.flow.collectAsStateWithLifecycle()
    SettingsColumn {
        SectionLabel("Status")
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            if (status.running) Spinner()
            Text(
                when {
                    status.running && status.total > 0 -> tr("Mencari gambar: ${status.done} dari ${status.total} game.", "Finding artwork: ${status.done} of ${plural(status.total, "game")}.")
                    status.running -> tr("Mencari gambar...", "Finding artwork...")
                    status.pending > 0 -> tr("${status.pending} game belum dicek. Pencarian jalan saat ada internet.", "${plural(status.pending, "game")} not checked yet. The search runs when you are online.")
                    else -> tr("Semua game sudah dicek.", "All games have been checked.")
                },
                fontSize = 14.sp,
            )
        }
        Chips {
            NoxButton(tr("Cari sekarang", "Search now"), onClick = { vm.fetchArtNow() }, primary = status.pending > 0, icon = R.drawable.ic_refresh, enabled = !status.running)
            NoxButton(tr("Cari ulang semua", "Search all again"), onClick = { vm.refetchAllArt() }, enabled = !status.running)
        }
        Note(tr("Sampul dan latar yang kamu pilih sendiri tidak ikut diganti.", "Covers and backgrounds you picked yourself are not replaced."))

        Spacer(Modifier.height(8.dp))
        SectionLabel("1. Libretro Thumbnails")
        Note(tr("Gratis, tanpa akun. Sampul kotak dan screenshot game konsol dari proyek libretro-thumbnails di GitHub. Paling cocok untuk ROM bernama No-Intro atau Redump.", "Free, no account. Box art and screenshots of console games from the libretro-thumbnails project on GitHub. Works best with No-Intro or Redump ROM names."))
        Chips {
            ChoiceChip(tr("Nyala", "On"), libretro) { s.libretroOn.set(true) }
            ChoiceChip(tr("Mati", "Off"), !libretro) { s.libretroOn.set(false) }
        }

        Spacer(Modifier.height(8.dp))
        SectionLabel("2. GameTDB")
        Note(tr("Gratis, tanpa akun. Sampul resmi untuk GameCube, Wii, NDS, dan 3DS, dicocokkan dari ID di header ROM jadi hasilnya tepat walau nama file berantakan.", "Free, no account. Official covers for GameCube, Wii, NDS, and 3DS, matched by the ID in the ROM header, so results are exact even with messy file names."))
        Chips {
            ChoiceChip(tr("Nyala", "On"), gametdb) { s.gametdbOn.set(true) }
            ChoiceChip(tr("Mati", "Off"), !gametdb) { s.gametdbOn.set(false) }
        }

        Spacer(Modifier.height(8.dp))
        SectionLabel("3. LaunchBox Games Database")
        Note(tr("Gratis, tanpa akun. Sampul, fanart, screenshot, logo, tanggal rilis, developer, genre, ringkasan, dan tautan trailer YouTube untuk semua konsol. Di halaman Detail ada tombol Cari gambar online untuk memilih sendiri dari LaunchBox dan GameTDB.", "Free, no account. Covers, fanart, screenshots, logos, release dates, developers, genres, summaries, and YouTube trailer links for every console. The Details page has a Find art online button to pick from LaunchBox and GameTDB yourself."))
        Chips {
            ChoiceChip(tr("Nyala", "On"), launchbox) { s.launchboxOn.set(true) }
            ChoiceChip(tr("Mati", "Off"), !launchbox) { s.launchboxOn.set(false) }
        }

        Spacer(Modifier.height(8.dp))
        SectionLabel("4. SteamGridDB")
        Note(tr("Gratis, perlu akun Steam. Masuk ke steamgriddb.com, buka Preferences lalu API, salin API key ke sini. Bisa untuk game Android juga.", "Free, needs a Steam account. Sign in to steamgriddb.com, open Preferences then API, and paste the API key here. Works for Android games too."))
        KeyField("API key SteamGridDB", sgdb, secret = true) { s.steamGridKey.set(it.trim()) }

        Spacer(Modifier.height(8.dp))
        SectionLabel("5. IGDB")
        Note(tr("Gratis lewat akun Twitch. Buat aplikasi di dev.twitch.tv/console (kategori bebas, OAuth redirect http://localhost), lalu salin Client ID dan Client Secret. Memberi tanggal rilis, genre, developer, publisher, dan ringkasan.", "Free with a Twitch account. Create an app at dev.twitch.tv/console (any category, OAuth redirect http://localhost), then copy the Client ID and Client Secret. Provides release dates, genres, developers, publishers, and summaries."))
        KeyField("Client ID", igdbId, secret = false) {
            s.igdbClientId.set(it.trim()); s.igdbToken.set("")
        }
        KeyField("Client Secret", igdbSecret, secret = true) {
            s.igdbSecret.set(it.trim()); s.igdbToken.set("")
        }

        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("6. Gambar sendiri", "6. Your own images"))
        Note(tr("Buka Detail sebuah game, lalu pilih Ganti sampul atau Ganti latar untuk memakai gambar dari galeri.", "Open a game's Details, then choose Change cover or Change background to use an image from your gallery."))
        Spacer(Modifier.height(4.dp))
        Text(
            tr("Gambar diambil dari tiap sumber hanya untuk ditampilkan di perangkatmu. Hak cipta tetap milik pemiliknya.", "Images are fetched from each source only for display on your device. Copyright stays with its owners."),
            fontSize = 12.sp, color = c.muted,
        )
    }
}

@Composable
private fun KeyField(label: String, value: String, secret: Boolean, onChange: (String) -> Unit) {
    val c = Nox.colors
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(label, fontSize = 14.sp, modifier = Modifier.width(150.dp))
        Box(
            Modifier
                .width(360.dp)
                .heightIn(min = 44.dp)
                .background(c.surface2, RoundedCornerShape(8.dp))
                .padding(horizontal = 12.dp),
            contentAlignment = Alignment.CenterStart,
        ) {
            if (value.isEmpty()) Text(tr("Belum diisi", "Not set"), fontSize = 14.sp, color = c.muted)
            BasicTextField(
                value = value,
                onValueChange = onChange,
                singleLine = true,
                textStyle = TextStyle(color = c.ink, fontSize = 14.sp, fontFamily = NoxFonts.body),
                cursorBrush = SolidColor(c.ring),
                visualTransformation = if (secret) PasswordVisualTransformation() else VisualTransformation.None,
                keyboardOptions = KeyboardOptions(autoCorrectEnabled = false, keyboardType = if (secret) KeyboardType.Password else KeyboardType.Ascii),
                modifier = Modifier.fillMaxWidth().semantics { contentDescription = label },
            )
        }
        if (value.isNotEmpty()) Text(tr("Tersimpan", "Saved"), fontSize = 13.sp, color = c.muted)
    }
}

@Composable
internal fun ScanLine(scan: ScanStatus?) {
    val c = Nox.colors
    when (scan) {
        null -> Unit
        ScanStatus.Scanning -> Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Spinner()
            Text(tr("Memindai folder...", "Scanning folders..."), fontSize = 14.sp, color = c.muted)
        }
        is ScanStatus.Done -> Column {
            Text(tr("Selesai. Ditemukan ${scan.found} game.", "Done. Found ${plural(scan.found, "game")}."), fontSize = 14.sp)
            scan.failedFolders.forEach {
                Text(tr("Folder \"$it\" tidak bisa dibaca. Hapus lalu tambahkan lagi.", "Folder \"$it\" can't be read. Remove it and add it again."), fontSize = 13.sp, color = c.err)
            }
        }
        is ScanStatus.Error -> Text(scan.message, fontSize = 14.sp, color = c.err)
    }
}

@Composable
internal fun EmulatorRow(
    emulator: Emulator,
    installedPackage: String?,
    selected: Boolean,
    onSelect: () -> Unit,
    onInstall: () -> Unit,
) {
    val c = Nox.colors
    val isChooser = emulator.packages.isEmpty()
    val status = when {
        isChooser -> tr("Selalu tersedia", "Always available")
        installedPackage != null -> tr("Terpasang", "Installed")
        else -> tr("Belum terpasang", "Not installed")
    }
    Row(
        Modifier
            .fillMaxWidth()
            .heightIn(min = 56.dp)
            .semantics { this.selected = selected; stateDescription = status }
            .noxClickable(role = Role.RadioButton, onClick = onSelect)
            .background(if (selected) c.surface2 else c.surface)
            .padding(horizontal = 12.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        Box(
            Modifier.size(18.dp).border(2.dp, if (selected) c.ring else c.muted, CircleShape),
            contentAlignment = Alignment.Center,
        ) { if (selected) Dot(8.dp, c.ring) }
        Column(Modifier.weight(1f)) {
            Text(emulator.name, fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
            Text(status, fontSize = 12.sp, color = if (isChooser || installedPackage != null) c.muted else c.err)
            emulator.note?.let { Text(it, fontSize = 12.sp, color = c.muted) }
        }
        if (!isChooser && installedPackage == null && emulator.onPlayStore) {
            NoxButton(tr("Pasang", "Install"), onClick = onInstall, container = if (selected) c.bg else c.surface2)
        }
    }
}

@Composable
internal fun AndroidAppsSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val state by vm.apps.collectAsStateWithLifecycle()
    LaunchedEffect(Unit) { vm.loadApps() }
    when (val s = state) {
        AppsState.Loading -> CenterMessage(tr("Membaca aplikasi", "Reading apps"), loading = true)
        is AppsState.Error -> CenterMessage(s.message) {
            NoxButton(tr("Coba lagi", "Try again"), onClick = { vm.loadApps() }, primary = true)
        }
        is AppsState.Loaded -> if (s.apps.isEmpty()) {
            CenterMessage(tr("Tidak ada aplikasi", "No apps"), tr("Tidak ada aplikasi lain yang bisa ditampilkan.", "There are no other apps to show."))
        } else {
            Column(Modifier.fillMaxSize()) {
                Text(
                    tr("Centang aplikasi yang ingin tampil di tab Android. Yang bertanda Game terdeteksi otomatis.", "Check the apps you want in the Android tab. Ones marked Game were detected automatically."),
                    fontSize = 14.sp, color = c.muted,
                    modifier = Modifier.padding(start = 16.dp, end = 16.dp, top = 12.dp),
                )
                LazyVerticalGrid(
                    columns = GridCells.Adaptive(300.dp),
                    contentPadding = PaddingValues(12.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalArrangement = Arrangement.spacedBy(4.dp),
                    modifier = Modifier.weight(1f),
                ) {
                    items(s.apps, key = { it.packageName }) { app ->
                        val checked = app.packageName in s.included
                        AppRow(vm, app, checked) { vm.setAppIncluded(app.packageName, !checked) }
                    }
                }
            }
        }
    }
}

@Composable
private fun AppRow(vm: LauncherViewModel, app: InstalledApp, checked: Boolean, onToggle: () -> Unit) {
    val c = Nox.colors
    Row(
        Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .semantics { stateDescription = if (checked) tr("Ditampilkan", "Shown") else tr("Disembunyikan", "Hidden") }
            .noxClickable(role = Role.Checkbox, onClick = onToggle)
            .background(c.surface)
            .padding(horizontal = 12.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        AppIconImage(vm.icons, app.packageName, 32.dp)
        Column(Modifier.weight(1f)) {
            Text(app.label, fontSize = 15.sp, fontWeight = FontWeight.Medium, maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (app.isGame) Text("Game", fontSize = 12.sp, color = c.muted)
        }
        Box(
            Modifier
                .size(22.dp)
                .then(
                    if (checked) Modifier.background(c.accent, RoundedCornerShape(5.dp))
                    else Modifier.border(2.dp, c.muted, RoundedCornerShape(5.dp)),
                ),
            contentAlignment = Alignment.Center,
        ) { if (checked) NoxIcon(R.drawable.ic_check, null, tint = c.accentInk, size = 16.dp) }
        Spacer(Modifier.height(0.dp))
    }
}
