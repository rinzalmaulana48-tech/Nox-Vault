package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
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
import com.nox.noxvault.settings.BackgroundPreset
import com.nox.noxvault.settings.MusicMode
import com.nox.noxvault.settings.SortOrder
import kotlin.math.roundToInt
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

private data class SetupTab(val id: String, val label: String)

@Composable
fun SetupScreen(vm: LauncherViewModel, section: String) {
    val c = Nox.colors
    val general = remember {
        listOf(
            SetupTab(SetupSection.DISPLAY, "Tampilan"),
            SetupTab(SetupSection.AUDIO, "Audio"),
            SetupTab(SetupSection.ART, "Sampul"),
        )
    }
    val platformTabs = remember { Platforms.all.map { SetupTab(it.id, it.shortName) } }
    val current = (general + platformTabs).firstOrNull { it.id == section } ?: general.first()
    val tabState = rememberLazyListState()
    LaunchedEffect(current.id) {
        val i = platformTabs.indexOf(current)
        if (i >= 0) tabState.animateScrollToItem((i - 1).coerceAtLeast(0))
    }
    Column(Modifier.fillMaxSize()) {
        Row(
            Modifier
                .fillMaxWidth()
                .drawBehind { drawLine(c.line, Offset(0f, size.height), Offset(size.width, size.height), 1.dp.toPx()) }
                .padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(2.dp),
        ) {
            NoxIconButton(R.drawable.ic_back, "Kembali", onClick = { vm.back() })
            Text("Pengaturan", fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 18.sp)
            Spacer(Modifier.size(10.dp))
            general.forEach { t -> SetupTabButton(vm, t, t.id == current.id) }
            // Pemisah antara pengaturan umum dan pengaturan per platform.
            Box(Modifier.padding(horizontal = 8.dp).size(1.dp, 24.dp).background(c.line))
            LazyRow(state = tabState, modifier = Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                items(platformTabs, key = { it.id }) { t -> SetupTabButton(vm, t, t.id == current.id) }
            }
        }
        Box(Modifier.weight(1f).fillMaxWidth()) {
            when (current.id) {
                SetupSection.DISPLAY -> DisplaySetup(vm)
                SetupSection.AUDIO -> AudioSetup(vm)
                SetupSection.ART -> ArtSetup(vm)
                else -> {
                    val platform = Platforms.byId(current.id) ?: Platforms.android
                    if (platform.isAndroid) AndroidAppsSetup(vm) else ConsoleSetup(vm, platform)
                }
            }
        }
    }
}

@Composable
private fun SetupTabButton(vm: LauncherViewModel, t: SetupTab, selected: Boolean) {
    val c = Nox.colors
    Box(
        Modifier
            .heightIn(min = 44.dp)
            .semantics { this.selected = selected }
            .noxClickable(role = Role.Tab, onClick = { vm.open(Screen.Setup(t.id)) })
            .background(if (selected) c.surface2 else Color.Transparent)
            .padding(horizontal = 12.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text(
            t.label,
            fontFamily = NoxFonts.display, fontWeight = FontWeight.SemiBold, fontSize = 15.sp,
            color = if (selected) c.ink else c.muted,
        )
    }
}

@Composable
private fun SettingsColumn(content: @Composable ColumnScope.() -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 28.dp, vertical = 16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
        content = content,
    )
}

@Composable
private fun Note(text: String) {
    Text(text, fontSize = 13.sp, lineHeight = 18.sp, color = Nox.colors.muted, modifier = Modifier.widthIn(max = 640.dp))
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun Chips(content: @Composable () -> Unit) {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) { content() }
}

@Composable
private fun DisplaySetup(vm: LauncherViewModel) {
    val s = vm.settings
    val dark by s.dark.flow.collectAsStateWithLifecycle()
    val sort by s.sort.flow.collectAsStateWithLifecycle()
    val mode by s.backgroundMode.flow.collectAsStateWithLifecycle()
    val preset by s.backgroundPreset.flow.collectAsStateWithLifecycle()
    val bgUri by s.backgroundUri.flow.collectAsStateWithLifecycle()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) vm.setBackgroundImage(uri)
    }
    SettingsColumn {
        SectionLabel("Tema")
        Chips {
            ChoiceChip("Gelap", dark) { s.dark.set(true) }
            ChoiceChip("Terang", !dark) { s.dark.set(false) }
        }
        Spacer(Modifier.height(8.dp))
        SectionLabel("Urutan game di tab platform")
        Chips { SortOrder.entries.forEach { o -> ChoiceChip(o.label, sort == o) { s.sort.set(o) } } }
        Note("Tab Terbaru selalu diurutkan dari yang terakhir dimainkan.")
        Spacer(Modifier.height(8.dp))
        SectionLabel("Latar belakang")
        Chips { BackgroundMode.entries.forEach { m -> ChoiceChip(m.label, mode == m) { s.backgroundMode.set(m) } } }
        when (mode) {
            BackgroundMode.GAME -> Note(
                "Latar memakai artwork game yang sedang dipilih. Latar tiap game bisa diganti sendiri dari halaman Detail. " +
                    "Game yang belum punya gambar memakai latar di bawah.",
            )
            BackgroundMode.PRESET -> Note("Satu latar buatan NoxVault untuk semua game. Latar yang kamu pilih per game tetap dipakai.")
            BackgroundMode.CUSTOM -> {
                Note(if (bgUri.isBlank()) "Belum ada gambar. Sampai dipilih, latar di bawah yang dipakai." else "Gambar sendiri sedang dipakai untuk semua game.")
                Chips {
                    NoxButton(
                        if (bgUri.isBlank()) "Pilih gambar" else "Ganti gambar",
                        onClick = {
                            try {
                                picker.launch(arrayOf("image/*"))
                            } catch (_: ActivityNotFoundException) {
                                vm.notify("Perangkat ini tidak punya pemilih gambar.", isError = true)
                            }
                        },
                        primary = bgUri.isBlank(), icon = R.drawable.ic_image,
                    )
                    if (bgUri.isNotBlank()) NoxButton("Hapus gambar", onClick = { vm.setBackgroundImage(null) })
                }
            }
        }
        Spacer(Modifier.height(4.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            BackgroundPreset.entries.forEach { p ->
                PresetTile(p, p == preset) { s.backgroundPreset.set(p) }
            }
        }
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
        SectionLabel("Efek suara menu")
        Chips {
            ChoiceChip("Nyala", sfxOn) { s.sfxOn.set(true); vm.sfx(Sfx.SELECT) }
            ChoiceChip("Mati", !sfxOn) { s.sfxOn.set(false) }
            NoxButton("Coba suara", onClick = { vm.sfx(Sfx.LAUNCH) }, enabled = sfxOn)
        }
        VolumeSlider("Volume", sfxVolume, sfxOn, onChange = { s.sfxVolume.set(it) }, onDone = { vm.sfx(Sfx.MOVE) })
        Note("Bunyi saat geser game, ganti tab, buka, kembali, dan main.")
        Spacer(Modifier.height(8.dp))
        SectionLabel("Musik latar")
        Chips { MusicMode.entries.forEach { m -> ChoiceChip(m.label, musicMode == m) { s.musicMode.set(m) } } }
        if (musicMode == MusicMode.CUSTOM) {
            Note(if (musicUri.isBlank()) "Belum ada file. Pilih file MP3, OGG, M4A, atau WAV." else "Diputar berulang: $musicName")
            Chips {
                NoxButton(
                    if (musicUri.isBlank()) "Pilih file musik" else "Ganti file",
                    onClick = {
                        try {
                            picker.launch(arrayOf("audio/*"))
                        } catch (_: ActivityNotFoundException) {
                            vm.notify("Perangkat ini tidak punya pemilih file.", isError = true)
                        }
                    },
                    primary = musicUri.isBlank(),
                )
            }
        }
        VolumeSlider("Volume", musicVolume, musicMode != MusicMode.OFF, onChange = { s.musicVolume.set(it) })
        Note("Musik berhenti saat game dibuka dan lanjut lagi saat kamu kembali ke NoxVault.")
        Spacer(Modifier.height(8.dp))
        Note("Efek suara: Kenney Interface Sounds (lisensi CC0). Nox Ambient dibuat khusus untuk NoxVault.")
    }
}

@Composable
private fun ArtSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val s = vm.settings
    val status by vm.artStatus.collectAsStateWithLifecycle()
    val libretro by s.libretroOn.flow.collectAsStateWithLifecycle()
    val sgdb by s.steamGridKey.flow.collectAsStateWithLifecycle()
    val igdbId by s.igdbClientId.flow.collectAsStateWithLifecycle()
    val igdbSecret by s.igdbSecret.flow.collectAsStateWithLifecycle()
    SettingsColumn {
        SectionLabel("Status")
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            if (status.running) Spinner()
            Text(
                when {
                    status.running && status.total > 0 -> "Mencari gambar: ${status.done} dari ${status.total} game."
                    status.running -> "Mencari gambar..."
                    status.pending > 0 -> "${status.pending} game belum dicek. Pencarian jalan saat ada internet."
                    else -> "Semua game sudah dicek."
                },
                fontSize = 14.sp,
            )
        }
        Chips {
            NoxButton("Cari sekarang", onClick = { vm.fetchArtNow() }, primary = status.pending > 0, icon = R.drawable.ic_refresh, enabled = !status.running)
            NoxButton("Cari ulang semua", onClick = { vm.refetchAllArt() }, enabled = !status.running)
        }
        Note("Sampul dan latar yang kamu pilih sendiri tidak ikut diganti.")

        Spacer(Modifier.height(8.dp))
        SectionLabel("1. Libretro Thumbnails")
        Note("Gratis, tanpa akun. Sampul kotak dan screenshot game konsol dari proyek libretro-thumbnails di GitHub. Paling cocok untuk ROM bernama No-Intro atau Redump.")
        Chips {
            ChoiceChip("Nyala", libretro) { s.libretroOn.set(true) }
            ChoiceChip("Mati", !libretro) { s.libretroOn.set(false) }
        }

        Spacer(Modifier.height(8.dp))
        SectionLabel("2. SteamGridDB")
        Note("Gratis, perlu akun Steam. Masuk ke steamgriddb.com, buka Preferences lalu API, salin API key ke sini. Bisa untuk game Android juga.")
        KeyField("API key SteamGridDB", sgdb, secret = true) { s.steamGridKey.set(it.trim()) }

        Spacer(Modifier.height(8.dp))
        SectionLabel("3. IGDB")
        Note("Gratis lewat akun Twitch. Buat aplikasi di dev.twitch.tv/console (kategori bebas, OAuth redirect http://localhost), lalu salin Client ID dan Client Secret. Memberi tanggal rilis, genre, developer, publisher, dan ringkasan.")
        KeyField("Client ID", igdbId, secret = false) {
            s.igdbClientId.set(it.trim()); s.igdbToken.set("")
        }
        KeyField("Client Secret", igdbSecret, secret = true) {
            s.igdbSecret.set(it.trim()); s.igdbToken.set("")
        }

        Spacer(Modifier.height(8.dp))
        SectionLabel("4. Gambar sendiri")
        Note("Buka Detail sebuah game, lalu pilih Ganti sampul atau Ganti latar untuk memakai gambar dari galeri.")
        Spacer(Modifier.height(4.dp))
        Text(
            "Gambar diambil dari tiap sumber hanya untuk ditampilkan di perangkatmu. Hak cipta tetap milik pemiliknya.",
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
            if (value.isEmpty()) Text("Belum diisi", fontSize = 14.sp, color = c.muted)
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
        if (value.isNotEmpty()) Text("Tersimpan", fontSize = 13.sp, color = c.muted)
    }
}

@Composable
private fun ConsoleSetup(vm: LauncherViewModel, platform: Platform) {
    val c = Nox.colors
    val context = LocalContext.current
    val allFolders by vm.folders.collectAsStateWithLifecycle()
    val scanMap by vm.scanStatus.collectAsStateWithLifecycle()
    val installed by vm.installedEmulators.collectAsStateWithLifecycle()
    vm.emulatorChoices.collectAsStateWithLifecycle().value
    val folders = allFolders.filter { it.platformId == platform.id }
    val scan = scanMap[platform.id]
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        if (uri != null) vm.addFolder(uri, platform.id)
    }

    Row(Modifier.fillMaxSize().padding(16.dp), horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        Column(Modifier.weight(1.1f).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            SectionLabel("Folder ROM ${platform.shortName}")
            if (folders.isEmpty()) {
                Text(
                    "Belum ada folder. Pilih folder tempat file ${platform.shortName} disimpan, misalnya ROMs/${platform.id}.",
                    fontSize = 14.sp, color = c.muted,
                )
            }
            folders.forEach { folder ->
                Row(
                    Modifier.fillMaxWidth().background(c.surface, RoundedCornerShape(8.dp)).padding(start = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    NoxIcon(R.drawable.ic_folder, null, tint = c.muted, size = 18.dp)
                    Text(folder.label, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f))
                    NoxIconButton(R.drawable.ic_close, "Hapus folder ${folder.label}", onClick = { vm.removeFolder(folder) }, tint = c.muted)
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxButton(
                    "Tambah folder",
                    onClick = {
                        try {
                            picker.launch(null)
                        } catch (_: ActivityNotFoundException) {
                            vm.notify("Perangkat ini tidak punya pemilih folder.", isError = true)
                        }
                    },
                    primary = folders.isEmpty(),
                    icon = R.drawable.ic_plus,
                )
                NoxButton(
                    "Pindai ulang",
                    onClick = { vm.rescan(platform.id) },
                    icon = R.drawable.ic_refresh,
                    enabled = folders.isNotEmpty() && scan !is ScanStatus.Scanning,
                )
            }
            ScanLine(scan)
            Text(
                "Format yang dikenali: " + platform.extensions.joinToString(", ") { ".$it" },
                fontSize = 12.sp, color = c.muted,
            )
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            SectionLabel("Emulator")
            val selectedId = vm.emulatorFor(platform).id
            platform.emulatorIds.mapNotNull(Emulators::byId).forEach { emulator ->
                EmulatorRow(
                    emulator = emulator,
                    installedPackage = installed[emulator.id],
                    selected = emulator.id == selectedId,
                    onSelect = { vm.setEmulator(platform.id, emulator.id) },
                    onInstall = { emulator.packages.firstOrNull()?.let { vm.openStore(it, context) } },
                )
            }
            Text(
                "Cara membuka game di tiap emulator belum diuji di semua versi. Kalau gagal, pilih \"Pilih aplikasi tiap kali main\".",
                fontSize = 12.sp, color = c.muted,
            )
        }
    }
}

@Composable
private fun ScanLine(scan: ScanStatus?) {
    val c = Nox.colors
    when (scan) {
        null -> Unit
        ScanStatus.Scanning -> Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Spinner()
            Text("Memindai folder...", fontSize = 14.sp, color = c.muted)
        }
        is ScanStatus.Done -> Column {
            Text("Selesai. Ditemukan ${scan.found} game.", fontSize = 14.sp)
            scan.failedFolders.forEach {
                Text("Folder \"$it\" tidak bisa dibaca. Hapus lalu tambahkan lagi.", fontSize = 13.sp, color = c.err)
            }
        }
        is ScanStatus.Error -> Text(scan.message, fontSize = 14.sp, color = c.err)
    }
}

@Composable
private fun EmulatorRow(
    emulator: Emulator,
    installedPackage: String?,
    selected: Boolean,
    onSelect: () -> Unit,
    onInstall: () -> Unit,
) {
    val c = Nox.colors
    val isChooser = emulator.packages.isEmpty()
    val status = when {
        isChooser -> "Selalu tersedia"
        installedPackage != null -> "Terpasang"
        else -> "Belum terpasang"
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
            NoxButton("Pasang", onClick = onInstall, container = if (selected) c.bg else c.surface2)
        }
    }
}

@Composable
private fun AndroidAppsSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val state by vm.apps.collectAsStateWithLifecycle()
    LaunchedEffect(Unit) { vm.loadApps() }
    when (val s = state) {
        AppsState.Loading -> CenterMessage("Membaca aplikasi", loading = true)
        is AppsState.Error -> CenterMessage(s.message) {
            NoxButton("Coba lagi", onClick = { vm.loadApps() }, primary = true)
        }
        is AppsState.Loaded -> if (s.apps.isEmpty()) {
            CenterMessage("Tidak ada aplikasi", "Tidak ada aplikasi lain yang bisa ditampilkan.")
        } else {
            Column(Modifier.fillMaxSize()) {
                Text(
                    "Centang aplikasi yang ingin tampil di tab Android. Yang bertanda Game terdeteksi otomatis.",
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
            .semantics { stateDescription = if (checked) "Ditampilkan" else "Disembunyikan" }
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
