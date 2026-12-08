package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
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
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.Platform
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.plural
import com.nox.noxvault.i18n.tr

/**
 * Semua konsol dalam satu halaman. Kiri: konsol yang sudah punya folder ROM, plus tombol tambah.
 * Kanan: folder dan emulator konsol yang dipilih.
 */
@Composable
fun ConsoleSetup(vm: LauncherViewModel, initial: String?) {
    val c = Nox.colors
    val folders by vm.folders.collectAsStateWithLifecycle()
    val games by vm.games.collectAsStateWithLifecycle()
    val detection by vm.detection.collectAsStateWithLifecycle()
    val counts = remember(games) { games.orEmpty().groupingBy { it.platformId }.eachCount() }
    val active = Platforms.consoles.filter { p -> folders.any { it.platformId == p.id } }

    var selectedId by rememberSaveable(initial) { mutableStateOf(initial) }
    val selected = Platforms.consoles.firstOrNull { it.id == selectedId } ?: active.firstOrNull()
    var pendingPlatform by rememberSaveable { mutableStateOf<String?>(null) }
    var chooser by remember { mutableStateOf(false) }

    val folderPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        val platform = pendingPlatform
        pendingPlatform = null
        if (uri != null && platform != null) {
            vm.addFolder(uri, platform)
            selectedId = platform
        }
    }
    val detectPicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        if (uri != null) vm.detectFolders(uri)
    }
    fun launchSafely(block: () -> Unit) = try {
        block()
    } catch (_: ActivityNotFoundException) {
        vm.notify(tr("Perangkat ini tidak punya pemilih folder.", "This device has no folder picker."), isError = true)
    }
    fun pickFolderFor(platformId: String) {
        pendingPlatform = platformId
        launchSafely { folderPicker.launch(null) }
    }

    Row(Modifier.fillMaxSize()) {
        Column(
            Modifier
                .width(232.dp)
                .fillMaxHeight()
                .verticalScroll(rememberScrollState())
                .padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            NoxButton(tr("Tambah ROM", "Add ROMs"), onClick = { chooser = true }, primary = true, icon = R.drawable.ic_plus, modifier = Modifier.fillMaxWidth())
            NoxButton(tr("Deteksi otomatis", "Auto-detect"), onClick = { launchSafely { detectPicker.launch(null) } }, icon = R.drawable.ic_folder, modifier = Modifier.fillMaxWidth())
            Spacer(Modifier.height(6.dp))
            if (active.isNotEmpty()) SectionLabel(tr("Konsol kamu", "Your consoles"))
            active.forEach { p ->
                ConsoleRow(p, counts[p.id] ?: 0, p.id == selected?.id) { selectedId = p.id }
            }
        }
        Box(Modifier.width(1.dp).fillMaxHeight().background(c.line))
        Box(Modifier.weight(1f).fillMaxHeight()) {
            if (selected == null) {
                CenterMessage(
                    tr("Belum ada ROM konsol", "No console ROMs yet"),
                    tr("Tambah ROM: pilih konsolnya, lalu folder tempat file game disimpan. ", "Add ROMs: pick the console, then the folder that holds its game files. ") +
                        tr("Deteksi otomatis: pilih folder induk (misalnya ROMs) yang berisi subfolder psp, ps2, gba, dan seterusnya.", "Auto-detect: pick a parent folder (such as ROMs) with subfolders named psp, ps2, gba and so on."),
                )
            } else {
                ConsoleDetail(vm, selected, counts[selected.id] ?: 0, onAddFolder = { pickFolderFor(selected.id) })
            }
        }
    }

    if (chooser) {
        ConsolePicker(
            counts = counts,
            onPick = {
                chooser = false
                pickFolderFor(it)
            },
            onDismiss = { chooser = false },
        )
    }
    DetectionDialog(vm, detection)
}

@Composable
private fun ConsoleRow(platform: Platform, count: Int, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    Column(
        Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .semantics { this.selected = selected }
            .noxClickable(role = Role.Tab, onClick = onClick)
            .background(if (selected) c.surface2 else Color.Transparent)
            .padding(horizontal = 12.dp, vertical = 6.dp),
        verticalArrangement = Arrangement.Center,
    ) {
        Text(platform.name, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Text(tr("$count game", "${plural(count, "game")}"), fontSize = 12.sp, color = c.muted)
    }
}

@Composable
private fun ConsoleDetail(vm: LauncherViewModel, platform: Platform, count: Int, onAddFolder: () -> Unit) {
    val c = Nox.colors
    val context = LocalContext.current
    val allFolders by vm.folders.collectAsStateWithLifecycle()
    val scanMap by vm.scanStatus.collectAsStateWithLifecycle()
    val installed by vm.installedEmulators.collectAsStateWithLifecycle()
    vm.emulatorChoices.collectAsStateWithLifecycle().value
    val folders = allFolders.filter { it.platformId == platform.id }
    val scan = scanMap[platform.id]

    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 24.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Text(platform.name, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 24.sp)
        Text(
            tr("$count game  ·  format ", "${plural(count, "game")}  ·  formats ") + platform.extensions.joinToString(" ") { ".$it" },
            fontSize = 13.sp, color = c.muted,
        )
        Spacer(Modifier.height(4.dp))
        SectionLabel(tr("Folder ROM", "ROM folders"))
        folders.forEach { folder ->
            Row(
                Modifier.fillMaxWidth().background(c.surface, RoundedCornerShape(8.dp)).padding(start = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                NoxIcon(R.drawable.ic_folder, null, tint = c.muted, size = 18.dp)
                Text(folder.label, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f))
                NoxIconButton(R.drawable.ic_close, tr("Hapus folder ${folder.label}", "Remove folder ${folder.label}"), onClick = { vm.removeFolder(folder) }, tint = c.muted)
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            NoxButton(tr("Tambah folder", "Add folder"), onClick = onAddFolder, primary = folders.isEmpty(), icon = R.drawable.ic_plus)
            NoxButton(
                tr("Pindai ulang", "Rescan"), onClick = { vm.rescan(platform.id) }, icon = R.drawable.ic_refresh,
                enabled = folders.isNotEmpty() && scan !is ScanStatus.Scanning,
            )
        }
        ScanLine(scan)
        if (platform.usesTitleId) {
            Note(
                tr(
                    "Game PS Vita dibuka lewat Title ID, jadi pasang dulu game-nya di Vita3K. Di folder ROM, taruh file .vpk " +
                        "(Title ID dan judul dibaca otomatis) atau file .psvita: file teks berisi Title ID, misalnya \"Persona 4 Golden.psvita\" " +
                        "berisi PCSE00120. Title ID di nama file juga dikenali, misalnya \"Persona 4 Golden [PCSE00120].psvita\".",
                    "PS Vita games open by Title ID, so install the game in Vita3K first. In the ROM folder, put .vpk files " +
                        "(the Title ID and title are read automatically) or .psvita files: text files holding the Title ID, for example \"Persona 4 Golden.psvita\" " +
                        "containing PCSE00120. A Title ID in the file name also works, for example \"Persona 4 Golden [PCSE00120].psvita\".",
                ),
            )
        }
        if (folders.isEmpty()) Note(tr("Semua folder ${platform.shortName} sudah dihapus. Konsol ini hilang dari daftar setelah kamu pindah halaman.", "All ${platform.shortName} folders were removed. This console leaves the list once you change pages."))

        Spacer(Modifier.height(8.dp))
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
        Note(tr("Kalau game tidak terbuka, pilih \"Pilih aplikasi tiap kali main\" lalu pilih emulatornya sendiri.", "If a game will not open, choose \"Choose an app every time\" and pick the emulator yourself."))
    }
}

@Composable
internal fun NoxDialog(title: String, onDismiss: () -> Unit, content: @Composable () -> Unit) {
    val c = Nox.colors
    Dialog(onDismissRequest = onDismiss) {
        Column(
            Modifier
                .widthIn(max = 640.dp)
                .background(c.surface, RoundedCornerShape(16.dp))
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            Text(title, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 21.sp)
            content()
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ConsolePicker(counts: Map<String, Int>, onPick: (String) -> Unit, onDismiss: () -> Unit) {
    val c = Nox.colors
    NoxDialog(tr("ROM konsol apa?", "Which console?"), onDismiss) {
        Text(tr("Setelah memilih, tentukan folder tempat file game-nya disimpan.", "Next, choose the folder that holds its game files."), fontSize = 14.sp, color = c.muted)
        FlowRow(
            Modifier.heightIn(max = 250.dp).verticalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Platforms.consoles.forEach { p ->
                Column(
                    Modifier
                        .width(140.dp)
                        .heightIn(min = 60.dp)
                        .noxClickable(onClick = { onPick(p.id) })
                        .background(c.surface2)
                        .padding(horizontal = 12.dp, vertical = 8.dp),
                    verticalArrangement = Arrangement.Center,
                ) {
                    Text(p.shortName, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                    val n = counts[p.id] ?: 0
                    Text(if (n > 0) tr("$n game", "${plural(n, "game")}") else p.name, fontSize = 12.sp, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
            }
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            NoxButton(tr("Batal", "Cancel"), onClick = onDismiss)
        }
    }
}

@Composable
private fun DetectionDialog(vm: LauncherViewModel, detection: Detection?) {
    val c = Nox.colors
    when (detection) {
        null -> Unit
        Detection.Running -> NoxDialog(tr("Membaca folder", "Reading folder"), onDismiss = {}) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Spinner(20.dp)
                Text(tr("Mencari subfolder bernama konsol...", "Looking for subfolders named after consoles..."), fontSize = 15.sp)
            }
        }
        is Detection.Found -> NoxDialog(tr("Ditemukan ${detection.folders.size} konsol", "Found ${detection.folders.size} consoles"), onDismiss = { vm.dismissDetection() }) {
            Column(Modifier.heightIn(max = 220.dp).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                detection.folders.forEach { d ->
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        NoxIcon(R.drawable.ic_folder, null, tint = c.muted, size = 18.dp)
                        Text(d.name, fontSize = 15.sp, modifier = Modifier.width(160.dp), maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(Platforms.byId(d.platformId)?.name ?: d.platformId, fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.End)) {
                NoxButton(tr("Batal", "Cancel"), onClick = { vm.dismissDetection() })
                NoxButton(tr("Tambahkan semua", "Add all"), onClick = { vm.confirmDetection() }, primary = true)
            }
        }
        Detection.Empty -> NoxDialog(tr("Tidak ada folder konsol", "No console folders"), onDismiss = { vm.dismissDetection() }) {
            Text(
                tr("Tidak ada subfolder dengan nama konsol yang dikenali, misalnya psx, ps2, psp, snes, gba, nds, n64, gc, wii, dc, atau 3ds. ", "No subfolder has a known console name, such as psx, ps2, psp, snes, gba, nds, n64, gc, wii, dc, switch or 3ds. ") +
                    tr("Pakai Tambah ROM untuk memilih konsolnya sendiri.", "Use Add ROMs to pick the console yourself."),
                fontSize = 14.sp, color = c.muted,
            )
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                NoxButton(tr("Mengerti", "Got it"), onClick = { vm.dismissDetection() }, primary = true)
            }
        }
        is Detection.Error -> NoxDialog(tr("Gagal membaca folder", "Could not read the folder"), onDismiss = { vm.dismissDetection() }) {
            Text(detection.message, fontSize = 14.sp, color = c.err)
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                NoxButton(tr("Tutup", "Close"), onClick = { vm.dismissDetection() }, primary = true)
            }
        }
    }
}

/** Halaman Tentang: versi, sumber data, dan lisensi. */
@Composable
fun AboutSetup() {
    val c = Nox.colors
    val context = LocalContext.current
    val version = remember {
        runCatching { context.packageManager.getPackageInfo(context.packageName, 0).versionName }.getOrNull() ?: ""
    }
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 28.dp, vertical = 18.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            LogoMark(44.dp)
            Column {
                Text("NoxVault", fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 24.sp)
                Text(tr("Versi $version", "Version $version"), fontSize = 13.sp, color = c.muted)
            }
        }
        Spacer(Modifier.height(6.dp))
        SectionLabel(tr("Sumber", "Credits"))
        AboutLine(tr("Sampul", "Covers"), "libretro-thumbnails, GameTDB, LaunchBox, SteamGridDB, IGDB")
        AboutLine(tr("Cara buka emulator", "Emulator launch rules"), tr("Aturan peluncuran Android dari ES-DE (MIT)", "Android launch rules from ES-DE (MIT)"))
        AboutLine(tr("Efek suara", "Sound effects"), "Kenney Interface Sounds (CC0)")
        AboutLine(tr("Musik", "Music"), tr("Nox Ambient, dibuat untuk NoxVault", "Nox Ambient, made for NoxVault"))
        AboutLine("Font", tr("Barlow dan Barlow Semi Condensed (SIL OFL 1.1)", "Barlow and Barlow Semi Condensed (SIL OFL 1.1)"))
        Spacer(Modifier.height(6.dp))
        Note(tr("Gambar sampul tetap milik pemegang hak ciptanya dan hanya diunduh untuk ditampilkan di perangkat ini. NoxVault tidak menyertakan game atau BIOS.", "Cover art belongs to its copyright holders and is only downloaded to show on this device. NoxVault does not include any games or BIOS files."))
        Spacer(Modifier.size(4.dp))
    }
}

@Composable
private fun AboutLine(label: String, value: String) {
    Row {
        Text(label, fontSize = 14.sp, color = Nox.colors.muted, modifier = Modifier.width(170.dp))
        Text(value, fontSize = 14.sp)
    }
}
