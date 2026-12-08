package com.nox.noxvault.ui

import android.content.ActivityNotFoundException
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.settings.Accent
import com.nox.noxvault.settings.BackgroundEffect
import com.nox.noxvault.settings.BackgroundTone
import com.nox.noxvault.settings.ThemeMode
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.accentSwatch
import java.text.DateFormat
import java.util.Date
import kotlin.math.roundToInt

/** Mode tema dan warna aksen. */
@Composable
internal fun ThemeBlock(vm: LauncherViewModel) {
    val s = vm.settings
    val theme by s.theme.flow.collectAsStateWithLifecycle()
    val accent by s.accent.flow.collectAsStateWithLifecycle()
    SectionLabel("Tema")
    Chips { ThemeMode.entries.forEach { m -> ChoiceChip(m.label, theme == m) { s.theme.set(m) } } }
    Note("Hitam pekat cocok untuk layar OLED. Ikuti sistem memakai mode gelap atau terang dari pengaturan Android.")
    Spacer(Modifier.height(4.dp))
    SectionLabel("Warna aksen")
    Chips { Accent.entries.forEach { a -> AccentChip(a, accent == a) { s.accent.set(a) } } }
}

@Composable
private fun AccentChip(accent: Accent, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    Row(
        Modifier
            .heightIn(min = 40.dp)
            .semantics { this.selected = selected }
            .noxClickable(role = Role.RadioButton, onClick = onClick)
            .background(if (selected) c.ink else c.surface2)
            .padding(start = 10.dp, end = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Box(Modifier.size(18.dp).background(accentSwatch(accent), CircleShape))
        Text(accent.label, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = if (selected) c.bg else c.ink)
    }
}

/** Efek, warna, kegelapan, dan gerak gambar latar, dengan pratinjau langsung. */
@Composable
internal fun BackgroundEffectBlock(vm: LauncherViewModel) {
    val c = Nox.colors
    val s = vm.settings
    val look = rememberBackgroundLook(vm)
    val games by vm.games.collectAsStateWithLifecycle()
    val focused by vm.focusedGameId.collectAsStateWithLifecycle()
    val sample = remember(games, focused) {
        val list = games.orEmpty()
        val g = list.firstOrNull { it.id == focused } ?: list.firstOrNull { (it.customBackground ?: it.artUrl ?: it.cover) != null }
        g?.let { (it.customBackground ?: it.artUrl ?: it.cover)?.let { url -> url to it.title } }
    }
    SectionLabel("Efek gambar latar")
    Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Chips { BackgroundEffect.entries.forEach { e -> ChoiceChip(e.label, look.effect == e) { s.backgroundEffect.set(e) } } }
            Chips { BackgroundTone.entries.forEach { t -> ChoiceChip(t.label, look.tone == t) { s.backgroundTone.set(t) } } }
            LabeledSlider(
                label = "Gelap latar",
                value = (look.dim - 0.3f) / 0.6f,
                valueText = "${(look.dim * 100).roundToInt()}%",
                onChange = { s.backgroundDim.set(0.3f + it * 0.6f) },
            )
            Chips {
                ChoiceChip("Diam", !look.motion) { s.backgroundMotion.set(false) }
                ChoiceChip("Gerak pelan", look.motion) { s.backgroundMotion.set(true) }
            }
            Note("Buram paling nyaman untuk membaca teks. Polos menampilkan gambar apa adanya, Piksel memberi kesan game lawas.")
        }
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(Modifier.size(240.dp, 136.dp).clip(RoundedCornerShape(10.dp)).background(c.bg)) {
                if (sample != null) {
                    BackgroundImage(sample.first, look, Modifier.fillMaxSize())
                    Scrim(look.dim, extra = false)
                    Text(
                        sample.second, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.align(Alignment.BottomStart).padding(10.dp),
                    )
                } else {
                    Text("Belum ada gambar game untuk contoh.", fontSize = 13.sp, color = c.muted, modifier = Modifier.align(Alignment.Center).padding(12.dp))
                }
            }
            Spacer(Modifier.height(4.dp))
            Text("Pratinjau", fontSize = 12.sp, color = c.muted)
        }
    }
}

@Composable
internal fun LabeledSlider(label: String, value: Float, valueText: String, onChange: (Float) -> Unit) {
    val c = Nox.colors
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(label, fontSize = 14.sp, modifier = Modifier.width(96.dp))
        Slider(
            value = value.coerceIn(0f, 1f),
            onValueChange = onChange,
            colors = SliderDefaults.colors(thumbColor = c.ring, activeTrackColor = c.ring, inactiveTrackColor = c.line),
            modifier = Modifier.width(240.dp).semantics { contentDescription = label },
        )
        Text(valueText, fontSize = 14.sp, color = c.muted, modifier = Modifier.width(48.dp))
    }
}

/** Judul game: teks biasa atau logo game. */
@Composable
internal fun TitleBlock(vm: LauncherViewModel) {
    val s = vm.settings
    val logo by s.titleLogo.flow.collectAsStateWithLifecycle()
    SectionLabel("Judul game")
    Chips {
        ChoiceChip("Logo game", logo) { s.titleLogo.set(true) }
        ChoiceChip("Teks", !logo) { s.titleLogo.set(false) }
    }
    Note(
        if (logo) {
            "Judul di Galeri dan Detail memakai logo dari LaunchBox atau SteamGridDB. Game tanpa logo tetap memakai teks. " +
                "Logo tiap game bisa diganti dari halaman Detail, atau dipilih dari Cari gambar online."
        } else {
            "Judul game memakai teks biasa."
        },
    )
}

/** Video pratinjau: nyala/mati, suara, dan folder video. */
@Composable
internal fun VideoBlock(vm: LauncherViewModel) {
    val s = vm.settings
    val on by s.videoPreview.flow.collectAsStateWithLifecycle()
    val sound by s.videoSound.flow.collectAsStateWithLifecycle()
    val folder by s.videoFolder.flow.collectAsStateWithLifecycle()
    val index by vm.videoIndex.collectAsStateWithLifecycle()
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        if (uri != null) vm.setVideoFolder(uri)
    }
    SectionLabel("Video pratinjau")
    Chips {
        ChoiceChip("Nyala", on) { s.videoPreview.set(true) }
        ChoiceChip("Mati", !on) { s.videoPreview.set(false) }
    }
    Chips {
        ChoiceChip("Tanpa suara", !sound) { s.videoSound.set(false) }
        ChoiceChip("Dengan suara", sound) { s.videoSound.set(true) }
    }
    val count = index.values.distinct().size
    Note(
        when {
            folder.isBlank() -> "Pilih folder berisi video (MP4, WEBM, MKV). Nama video dicocokkan dengan nama file ROM atau judul game. Video diputar di latar setelah game dipilih 1,5 detik. Video satu game juga bisa dipilih dari halaman Detail."
            count == 0 -> "Folder dipilih, tapi belum ada video yang terbaca di dalamnya."
            else -> "$count video di folder. Nama video dicocokkan dengan nama file ROM atau judul game."
        },
    )
    Chips {
        NoxButton(
            if (folder.isBlank()) "Pilih folder video" else "Ganti folder",
            onClick = {
                try {
                    picker.launch(null)
                } catch (_: ActivityNotFoundException) {
                    vm.notify("Perangkat ini tidak punya pemilih folder.", isError = true)
                }
            },
            icon = R.drawable.ic_folder, primary = folder.isBlank() && on,
        )
        if (folder.isNotBlank()) NoxButton("Lepas folder", onClick = { vm.setVideoFolder(null) })
    }
}

/** Halaman Koleksi: buat, ganti nama, hapus. */
@Composable
internal fun CollectionsSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val collections by vm.collections.collectAsStateWithLifecycle()
    val members by vm.members.collectAsStateWithLifecycle()
    var name by remember { mutableStateOf("") }
    var editing by remember { mutableStateOf<Long?>(null) }
    var editName by remember { mutableStateOf("") }
    var confirmDelete by remember { mutableStateOf<Long?>(null) }
    fun create() {
        if (name.isNotBlank()) {
            vm.createCollection(name)
            name = ""
        }
    }
    SettingsColumn {
        SectionLabel("Koleksi baru")
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            NoxTextField(name, { name = it.take(40) }, "Nama koleksi baru", Modifier.width(320.dp), placeholder = "Misalnya: Sedang dimainkan", onDone = ::create)
            NoxButton("Buat", onClick = ::create, primary = true, enabled = name.isNotBlank(), icon = R.drawable.ic_plus)
        }
        Note("Koleksi muncul sebagai tab di beranda. Tambahkan game lewat menu game (tahan sampulnya), pilih Koleksi.")
        Spacer(Modifier.height(8.dp))
        SectionLabel("Koleksimu")
        if (collections.isEmpty()) {
            Note("Belum ada koleksi.")
        }
        collections.forEach { col ->
            val count = members[col.id]?.size ?: 0
            Row(
                Modifier.heightIn(min = 52.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                NoxIcon(R.drawable.ic_collection, null, tint = c.muted)
                if (editing == col.id) {
                    NoxTextField(editName, { editName = it.take(40) }, "Nama baru untuk ${col.name}", Modifier.width(260.dp), onDone = {
                        vm.renameCollection(col.id, editName); editing = null
                    })
                    NoxButton("Simpan", onClick = { vm.renameCollection(col.id, editName); editing = null }, primary = true, enabled = editName.isNotBlank())
                    NoxButton("Batal", onClick = { editing = null })
                } else if (confirmDelete == col.id) {
                    Text("Hapus \"${col.name}\"? Game-nya tidak ikut terhapus.", fontSize = 15.sp, modifier = Modifier.width(320.dp))
                    NoxButton("Hapus", onClick = { vm.deleteCollection(col.id); confirmDelete = null }, primary = true)
                    NoxButton("Batal", onClick = { confirmDelete = null })
                } else {
                    Column(Modifier.width(260.dp)) {
                        Text(col.name, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(if (count == 0) "Kosong" else "$count game", fontSize = 13.sp, color = c.muted)
                    }
                    NoxButton("Buka", onClick = { vm.openCollectionTab(col.id) })
                    NoxButton("Ganti nama", onClick = { editName = col.name; editing = col.id; confirmDelete = null })
                    NoxButton("Hapus", onClick = { confirmDelete = col.id; editing = null })
                }
            }
        }
    }
}

/** Halaman Data: cadangkan dan pulihkan. */
@Composable
internal fun DataSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val busy by vm.backupBusy.collectAsStateWithLifecycle()
    val last by vm.settings.lastBackupAt.flow.collectAsStateWithLifecycle()
    val pending = remember(busy) { vm.hasPendingRestore }
    val save = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/zip")) { uri ->
        if (uri != null) vm.exportBackup(uri)
    }
    val open = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) vm.restoreBackup(uri)
    }
    SettingsColumn {
        SectionLabel("Cadangkan")
        Note(
            "Menyimpan favorit, waktu main dan riwayat sesi, koleksi, sampul dan latar pilihanmu, emulator per konsol, " +
                "aplikasi Android yang ditampilkan, dan pengaturan tampilan ke satu file ZIP. API key tidak ikut disimpan.",
        )
        Text(
            if (last == 0L) "Belum pernah dicadangkan." else "Cadangan terakhir: ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(last))}",
            fontSize = 14.sp,
        )
        Chips {
            NoxButton(
                "Simpan cadangan",
                onClick = {
                    val day = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(Date())
                    try {
                        save.launch("NoxVault-cadangan-$day.zip")
                    } catch (_: ActivityNotFoundException) {
                        vm.notify("Perangkat ini tidak punya pemilih file.", isError = true)
                    }
                },
                primary = true, icon = R.drawable.ic_save, enabled = !busy,
            )
            if (busy) Box(Modifier.heightIn(min = 44.dp), contentAlignment = Alignment.Center) { Spinner() }
        }
        Spacer(Modifier.height(8.dp))
        SectionLabel("Pulihkan")
        Note(
            "Pilih file cadangan NoxVault. Data dicocokkan per game dari konsol dan nama file ROM, jadi aman dipakai di HP baru. " +
                "Favorit dan waktu main digabung, tidak ditimpa.",
        )
        Chips {
            NoxButton(
                "Pilih file cadangan",
                onClick = {
                    try {
                        open.launch(arrayOf("application/zip", "application/octet-stream"))
                    } catch (_: ActivityNotFoundException) {
                        vm.notify("Perangkat ini tidak punya pemilih file.", isError = true)
                    }
                },
                icon = R.drawable.ic_folder, enabled = !busy,
            )
        }
        if (pending) {
            Text(
                "Sebagian data dari cadangan menunggu game-nya terpindai. Tambahkan folder ROM di Pengaturan > Console, nanti data itu dipasang otomatis.",
                fontSize = 14.sp, color = c.ring,
                modifier = Modifier.padding(top = 4.dp),
            )
        }
    }
}

/** Halaman Achievement: akun RetroAchievements. */
@Composable
internal fun AchievementsSetup(vm: LauncherViewModel) {
    val c = Nox.colors
    val s = vm.settings
    val user by s.raUser.flow.collectAsStateWithLifecycle()
    val key by s.raKey.flow.collectAsStateWithLifecycle()
    val lastSync by s.raLastSync.flow.collectAsStateWithLifecycle()
    val account by vm.raAccount.collectAsStateWithLifecycle()
    val progress by vm.achievements.collectAsStateWithLifecycle()
    val connected = user.isNotBlank() && key.isNotBlank() && lastSync > 0
    val working = account is RaAccount.Working
    SettingsColumn {
        SectionLabel("Akun RetroAchievements")
        Note(
            "Lihat progres achievement tiap game langsung di NoxVault. Masuk ke retroachievements.org, buka Settings, " +
                "lalu salin Web API Key di bagian Keys. NoxVault hanya membaca progres, tidak mengubah apa pun di akunmu.",
        )
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("Nama pengguna", fontSize = 14.sp, modifier = Modifier.width(130.dp))
            NoxTextField(user, { s.raUser.set(it.trim()) }, "Nama pengguna RetroAchievements", Modifier.width(320.dp))
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("Web API Key", fontSize = 14.sp, modifier = Modifier.width(130.dp))
            NoxTextField(key, { s.raKey.set(it.trim()) }, "Web API Key RetroAchievements", Modifier.width(320.dp), secret = true)
        }
        Chips {
            NoxButton(
                if (connected) "Hubungkan ulang" else "Hubungkan",
                onClick = { vm.connectRa() }, primary = !connected, icon = R.drawable.ic_trophy,
                enabled = user.isNotBlank() && key.isNotBlank() && !working,
            )
            if (connected) {
                NoxButton("Perbarui progres", onClick = { vm.syncRa() }, icon = R.drawable.ic_refresh, enabled = !working)
                NoxButton("Lepas akun", onClick = { vm.disconnectRa() }, enabled = !working)
            }
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            when (val a = account) {
                RaAccount.Working -> {
                    Spinner(); Text("Menghubungi RetroAchievements...", fontSize = 14.sp)
                }
                is RaAccount.Done -> Text(a.text, fontSize = 14.sp)
                is RaAccount.Failed -> Text(a.message, fontSize = 14.sp, color = c.err)
                RaAccount.Idle -> Text(
                    when {
                        connected -> "${progress.size} game cocok. Diperbarui ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(lastSync))}."
                        else -> "Belum terhubung."
                    },
                    fontSize = 14.sp, color = c.muted,
                )
            }
        }
        Spacer(Modifier.height(8.dp))
        Note(
            "Game dicocokkan dari judul dan konsol: PS1, PS2, PSP, SNES, GBA, NDS, N64, GameCube, Wii, Dreamcast, dan 3DS. " +
                "Progres diperbarui otomatis paling sering tiap 6 jam saat NoxVault dibuka.",
        )
    }
}
