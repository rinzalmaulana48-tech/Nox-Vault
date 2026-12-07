package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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

@Composable
fun SetupScreen(vm: LauncherViewModel, platformId: String) {
    val c = Nox.colors
    val platform = Platforms.byId(platformId) ?: Platforms.psp
    Column(Modifier.fillMaxSize()) {
        Row(
            Modifier
                .fillMaxWidth()
                .drawBehind { drawLine(c.line, Offset(0f, size.height), Offset(size.width, size.height), 1.dp.toPx()) }
                .padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp),
        ) {
            NoxIconButton(R.drawable.ic_back, "Kembali", onClick = { vm.back() })
            Text("Pengaturan", fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 18.sp)
            Spacer(Modifier.size(12.dp))
            Platforms.all.forEach { p ->
                val selected = p.id == platform.id
                Box(
                    Modifier
                        .heightIn(min = 40.dp)
                        .semantics { this.selected = selected }
                        .noxClickable(role = Role.Tab, onClick = { vm.open(Screen.Setup(p.id)) })
                        .background(if (selected) c.surface2 else c.bg)
                        .padding(horizontal = 14.dp),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        p.shortName,
                        fontFamily = NoxFonts.display, fontWeight = FontWeight.SemiBold, fontSize = 15.sp,
                        color = if (selected) c.ink else c.muted,
                    )
                }
            }
        }
        Box(Modifier.weight(1f).fillMaxWidth()) {
            if (platform.isAndroid) AndroidAppsSetup(vm) else ConsoleSetup(vm, platform)
        }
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
                    "Centang aplikasi yang ingin tampil di rail Android. Yang bertanda Game terdeteksi otomatis.",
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
