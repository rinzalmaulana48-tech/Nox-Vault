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
import com.nox.noxvault.ui.theme.hueColor
import com.nox.noxvault.ui.theme.resolveAccent
import com.nox.noxvault.i18n.Language
import com.nox.noxvault.i18n.plural
import com.nox.noxvault.i18n.tr
import com.nox.noxvault.settings.CoverShape
import com.nox.noxvault.settings.CoverSize
import android.os.Build
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import java.text.DateFormat
import java.util.Date
import kotlin.math.roundToInt

/** Bahasa tampilan. */
@Composable
internal fun LanguageBlock(vm: LauncherViewModel) {
    val s = vm.settings
    val language by s.language.flow.collectAsStateWithLifecycle()
    SectionLabel(tr("Bahasa", "Language"))
    Chips { Language.entries.forEach { l -> ChoiceChip(l.label, language == l) { s.language.set(l) } } }
    Note(
        tr(
            "Ikuti sistem memakai bahasa Indonesia kalau bahasa HP Indonesia, selain itu bahasa Inggris.",
            "Follow system uses Indonesian when the phone is set to Indonesian, and English otherwise.",
        ),
    )
}

/** Mode tema dan warna aksen. */
@Composable
internal fun ThemeBlock(vm: LauncherViewModel) {
    val s = vm.settings
    val context = LocalContext.current
    val theme by s.theme.flow.collectAsStateWithLifecycle()
    val accent by s.accent.flow.collectAsStateWithLifecycle()
    val hue by s.accentHue.flow.collectAsStateWithLifecycle()
    SectionLabel(tr("Tema", "Theme"))
    Chips { ThemeMode.entries.forEach { m -> ChoiceChip(m.label, theme == m) { s.theme.set(m) } } }
    Note(
        tr(
            "Hitam pekat cocok untuk layar OLED. Ikuti sistem memakai mode gelap atau terang dari pengaturan Android.",
            "Pure black suits OLED screens. Follow system uses the dark or light mode from Android settings.",
        ),
    )
    Spacer(Modifier.height(4.dp))
    SectionLabel(tr("Warna aksen", "Accent color"))
    Chips {
        Accent.entries.forEach { a ->
            val swatch = remember(a, hue) { accentSwatch(resolveAccent(context, a, hue)) }
            AccentChip(a.label, swatch, accent == a) { s.accent.set(a) }
        }
    }
    when (accent) {
        Accent.CUSTOM -> HueSlider(hue) { s.accentHue.set(it) }
        Accent.WALLPAPER -> Note(
            if (Build.VERSION.SDK_INT >= 31) {
                tr("Warna diambil dari wallpaper HP. Kalau wallpaper diganti, buka ulang NoxVault.", "The color comes from your wallpaper. Reopen NoxVault after changing the wallpaper.")
            } else {
                tr("Warna wallpaper butuh Android 12 atau lebih baru. Sampai itu, aksen memakai Amber.", "Wallpaper colors need Android 12 or newer. Until then the accent uses Amber.")
            },
        )
        else -> Unit
    }
}

@Composable
private fun AccentChip(label: String, swatch: Color, selected: Boolean, onClick: () -> Unit) {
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
        Box(Modifier.size(18.dp).background(swatch, CircleShape))
        Text(label, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = if (selected) c.bg else c.ink)
    }
}

/** Pilih rona warna aksen sendiri: pelangi di belakang slider, contoh warna di kanan. */
@Composable
private fun HueSlider(hue: Float, onChange: (Float) -> Unit) {
    val c = Nox.colors
    val rainbow = remember { Brush.horizontalGradient((0..12).map { Color(hueColor(it * 30f)) }) }
    val label = tr("Rona warna", "Hue")
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(label, fontSize = 14.sp, modifier = Modifier.width(96.dp))
        Box(Modifier.width(320.dp), contentAlignment = Alignment.Center) {
            Box(Modifier.fillMaxWidth().padding(horizontal = 10.dp).height(10.dp).clip(RoundedCornerShape(5.dp)).background(rainbow))
            Slider(
                value = hue.coerceIn(0f, 360f),
                onValueChange = onChange,
                valueRange = 0f..360f,
                colors = SliderDefaults.colors(
                    thumbColor = Color(hueColor(hue)),
                    activeTrackColor = Color.Transparent,
                    inactiveTrackColor = Color.Transparent,
                ),
                modifier = Modifier.fillMaxWidth().semantics { contentDescription = label },
            )
        }
        Box(Modifier.size(28.dp).background(c.accent, CircleShape))
    }
}

/** Bentuk, ukuran, dan cara memotong gambar sampul. */
@Composable
internal fun CoverBlock(vm: LauncherViewModel) {
    val s = vm.settings
    val shape by s.coverShape.flow.collectAsStateWithLifecycle()
    val size by s.coverSize.flow.collectAsStateWithLifecycle()
    val fill by s.coverFill.flow.collectAsStateWithLifecycle()
    SectionLabel(tr("Bentuk sampul", "Cover shape"))
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.Bottom) {
        CoverShape.entries.forEach { sh -> ShapeTile(sh, shape == sh) { s.coverShape.set(sh) } }
    }
    Note(
        tr(
            "Berlaku di Galeri, Grid, Rak, Cari, menu game, dan Detail. 2:3 sama seperti sampul di perpustakaan Steam.",
            "Used in Gallery, Grid, Shelves, Search, the game menu and Details. 2:3 matches covers in the Steam library.",
        ),
    )
    Spacer(Modifier.height(4.dp))
    SectionLabel(tr("Ukuran sampul", "Cover size"))
    Chips { CoverSize.entries.forEach { z -> ChoiceChip(z.label, size == z) { s.coverSize.set(z) } } }
    Note(tr("Untuk Grid, Rak, Gelembung, dan Cari. Galeri menyesuaikan tinggi layar.", "For Grid, Shelves, Bubbles and Search. Gallery fits the screen height."))
    Spacer(Modifier.height(4.dp))
    SectionLabel(tr("Gambar sampul", "Cover image"))
    Chips {
        ChoiceChip(tr("Penuhi bentuk (dipotong)", "Fill the shape (cropped)"), fill) { s.coverFill.set(true) }
        ChoiceChip(tr("Gambar utuh", "Whole image"), !fill) { s.coverFill.set(false) }
    }
    Note(
        tr(
            "Gambar utuh tidak memotong sampul. Sisa ruang diisi versi buram dari gambar yang sama.",
            "Whole image never crops the cover. The leftover space shows a blurred copy of the same image.",
        ),
    )
}

@Composable
private fun ShapeTile(shape: CoverShape, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    val height = 56.dp
    Column(
        Modifier
            .semantics { this.selected = selected }
            .noxClickable(role = Role.RadioButton, onClick = onClick)
            .background(if (selected) c.surface2 else Color.Transparent, RoundedCornerShape(10.dp))
            .padding(horizontal = 10.dp, vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        Box(
            Modifier
                .height(height)
                .width(height * shape.ratio)
                .border(2.dp, if (selected) c.ring else c.muted, RoundedCornerShape(6.dp)),
        )
        Text(
            shape.label, fontSize = 13.sp, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
            color = if (selected) c.ink else c.muted,
        )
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
    SectionLabel(tr("Efek gambar latar", "Background image effect"))
    Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Chips { BackgroundEffect.entries.forEach { e -> ChoiceChip(e.label, look.effect == e) { s.backgroundEffect.set(e) } } }
            Chips { BackgroundTone.entries.forEach { t -> ChoiceChip(t.label, look.tone == t) { s.backgroundTone.set(t) } } }
            LabeledSlider(
                label = tr("Gelap latar", "Background dim"),
                value = (look.dim - 0.3f) / 0.6f,
                valueText = "${(look.dim * 100).roundToInt()}%",
                onChange = { s.backgroundDim.set(0.3f + it * 0.6f) },
            )
            Chips {
                ChoiceChip(tr("Diam", "Still"), !look.motion) { s.backgroundMotion.set(false) }
                ChoiceChip(tr("Gerak pelan", "Slow motion"), look.motion) { s.backgroundMotion.set(true) }
            }
            Note(tr("Buram paling nyaman untuk membaca teks. Polos menampilkan gambar apa adanya, Piksel memberi kesan game lawas.", "Blur is easiest for reading text. Plain shows the image as is, Pixel gives a retro look."))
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
                    Text(tr("Belum ada gambar game untuk contoh.", "No game artwork for a preview yet."), fontSize = 13.sp, color = c.muted, modifier = Modifier.align(Alignment.Center).padding(12.dp))
                }
            }
            Spacer(Modifier.height(4.dp))
            Text(tr("Pratinjau", "Preview"), fontSize = 12.sp, color = c.muted)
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
    SectionLabel(tr("Judul game", "Game title"))
    Chips {
        ChoiceChip(tr("Logo game", "Game logo"), logo) { s.titleLogo.set(true) }
        ChoiceChip(tr("Teks", "Text"), !logo) { s.titleLogo.set(false) }
    }
    Note(
        if (logo) {
            tr("Judul di Galeri dan Detail memakai logo dari LaunchBox atau SteamGridDB. Game tanpa logo tetap memakai teks. ", "Titles in Gallery and Details use logos from LaunchBox or SteamGridDB. Games without a logo keep the text. ") +
                tr("Logo tiap game bisa diganti dari halaman Detail, atau dipilih dari Cari gambar online.", "Each game's logo can be changed from its Details page, or picked from Find art online.")
        } else {
            tr("Judul game memakai teks biasa.", "Game titles use plain text.")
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
    SectionLabel(tr("Video pratinjau", "Preview videos"))
    Chips {
        ChoiceChip(tr("Nyala", "On"), on) { s.videoPreview.set(true) }
        ChoiceChip(tr("Mati", "Off"), !on) { s.videoPreview.set(false) }
    }
    Chips {
        ChoiceChip(tr("Tanpa suara", "Muted"), !sound) { s.videoSound.set(false) }
        ChoiceChip(tr("Dengan suara", "With sound"), sound) { s.videoSound.set(true) }
    }
    val count = index.values.distinct().size
    Note(
        when {
            folder.isBlank() -> tr("Pilih folder berisi video (MP4, WEBM, MKV). Nama video dicocokkan dengan nama file ROM atau judul game. Video diputar di latar setelah game dipilih 1,5 detik. Video satu game juga bisa dipilih dari halaman Detail.", "Choose a folder of videos (MP4, WEBM, MKV). Video names are matched to the ROM file name or game title. A video plays in the background after a game stays selected for 1.5 seconds. You can also pick one game's video from its Details page.")
            count == 0 -> tr("Folder dipilih, tapi belum ada video yang terbaca di dalamnya.", "Folder chosen, but no readable videos were found in it.")
            else -> tr("$count video di folder. Nama video dicocokkan dengan nama file ROM atau judul game.", "$count videos in the folder. Video names are matched to the ROM file name or game title.")
        },
    )
    Chips {
        NoxButton(
            if (folder.isBlank()) tr("Pilih folder video", "Choose video folder") else tr("Ganti folder", "Change folder"),
            onClick = {
                try {
                    picker.launch(null)
                } catch (_: ActivityNotFoundException) {
                    vm.notify(tr("Perangkat ini tidak punya pemilih folder.", "This device has no folder picker."), isError = true)
                }
            },
            icon = R.drawable.ic_folder, primary = folder.isBlank() && on,
        )
        if (folder.isNotBlank()) NoxButton(tr("Lepas folder", "Remove folder"), onClick = { vm.setVideoFolder(null) })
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
        SectionLabel(tr("Koleksi baru", "New collection"))
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            NoxTextField(name, { name = it.take(40) }, tr("Nama koleksi baru", "New collection name"), Modifier.width(320.dp), placeholder = tr("Misalnya: Sedang dimainkan", "For example: Now playing"), onDone = ::create)
            NoxButton(tr("Buat", "Create"), onClick = ::create, primary = true, enabled = name.isNotBlank(), icon = R.drawable.ic_plus)
        }
        Note(tr("Koleksi muncul sebagai tab di beranda. Tambahkan game lewat menu game (tahan sampulnya), pilih Koleksi.", "Collections show up as tabs on the home screen. Add games from the game menu (hold the cover), then choose Collections."))
        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("Koleksimu", "Your collections"))
        if (collections.isEmpty()) {
            Note(tr("Belum ada koleksi.", "No collections yet."))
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
                    NoxTextField(editName, { editName = it.take(40) }, tr("Nama baru untuk ${col.name}", "New name for ${col.name}"), Modifier.width(260.dp), onDone = {
                        vm.renameCollection(col.id, editName); editing = null
                    })
                    NoxButton(tr("Simpan", "Save"), onClick = { vm.renameCollection(col.id, editName); editing = null }, primary = true, enabled = editName.isNotBlank())
                    NoxButton(tr("Batal", "Cancel"), onClick = { editing = null })
                } else if (confirmDelete == col.id) {
                    Text(tr("Hapus \"${col.name}\"? Game-nya tidak ikut terhapus.", "Delete \"${col.name}\"? Its games are not deleted."), fontSize = 15.sp, modifier = Modifier.width(320.dp))
                    NoxButton(tr("Hapus", "Delete"), onClick = { vm.deleteCollection(col.id); confirmDelete = null }, primary = true)
                    NoxButton(tr("Batal", "Cancel"), onClick = { confirmDelete = null })
                } else {
                    Column(Modifier.width(260.dp)) {
                        Text(col.name, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(if (count == 0) tr("Kosong", "Empty") else tr("$count game", "${plural(count, "game")}"), fontSize = 13.sp, color = c.muted)
                    }
                    NoxButton(tr("Buka", "Open"), onClick = { vm.openCollectionTab(col.id) })
                    NoxButton(tr("Ganti nama", "Rename"), onClick = { editName = col.name; editing = col.id; confirmDelete = null })
                    NoxButton(tr("Hapus", "Delete"), onClick = { confirmDelete = col.id; editing = null })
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
        SectionLabel(tr("Cadangkan", "Back up"))
        Note(
            tr("Menyimpan favorit, waktu main dan riwayat sesi, koleksi, sampul dan latar pilihanmu, emulator per konsol, ", "Saves favorites, play time and session history, collections, your chosen covers and backgrounds, per-console emulators, ") +
                tr("aplikasi Android yang ditampilkan, dan pengaturan tampilan ke satu file ZIP. API key tidak ikut disimpan.", "shown Android apps, and display settings to one ZIP file. API keys are not included."),
        )
        Text(
            if (last == 0L) tr("Belum pernah dicadangkan.", "Never backed up.") else tr("Cadangan terakhir: ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(last))}", "Last backup: ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(last))}"),
            fontSize = 14.sp,
        )
        Chips {
            NoxButton(
                tr("Simpan cadangan", "Save backup"),
                onClick = {
                    val day = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(Date())
                    try {
                        save.launch(tr("NoxVault-cadangan-$day.zip", "NoxVault-backup-$day.zip"))
                    } catch (_: ActivityNotFoundException) {
                        vm.notify(tr("Perangkat ini tidak punya pemilih file.", "This device has no file picker."), isError = true)
                    }
                },
                primary = true, icon = R.drawable.ic_save, enabled = !busy,
            )
            if (busy) Box(Modifier.heightIn(min = 44.dp), contentAlignment = Alignment.Center) { Spinner() }
        }
        Spacer(Modifier.height(8.dp))
        SectionLabel(tr("Pulihkan", "Restore"))
        Note(
            tr("Pilih file cadangan NoxVault. Data dicocokkan per game dari konsol dan nama file ROM, jadi aman dipakai di HP baru. ", "Choose a NoxVault backup file. Data is matched per game by console and ROM file name, so it is safe to use on a new phone. ") +
                tr("Favorit dan waktu main digabung, tidak ditimpa.", "Favorites and play time are merged, not overwritten."),
        )
        Chips {
            NoxButton(
                tr("Pilih file cadangan", "Choose backup file"),
                onClick = {
                    try {
                        open.launch(arrayOf("application/zip", "application/octet-stream"))
                    } catch (_: ActivityNotFoundException) {
                        vm.notify(tr("Perangkat ini tidak punya pemilih file.", "This device has no file picker."), isError = true)
                    }
                },
                icon = R.drawable.ic_folder, enabled = !busy,
            )
        }
        if (pending) {
            Text(
                tr("Sebagian data dari cadangan menunggu game-nya terpindai. Tambahkan folder ROM di Pengaturan > Console, nanti data itu dipasang otomatis.", "Some backup data is waiting for its games to be scanned. Add ROM folders in Settings > Console and it will be applied automatically."),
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
        SectionLabel(tr("Akun RetroAchievements", "RetroAchievements account"))
        Note(
            tr("Lihat progres achievement tiap game langsung di NoxVault. Masuk ke retroachievements.org, buka Settings, ", "See each game's achievement progress right in NoxVault. Sign in to retroachievements.org, open Settings, ") +
                tr("lalu salin Web API Key di bagian Keys. NoxVault hanya membaca progres, tidak mengubah apa pun di akunmu.", "then copy the Web API Key from the Keys section. NoxVault only reads progress and never changes anything in your account."),
        )
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text(tr("Nama pengguna", "Username"), fontSize = 14.sp, modifier = Modifier.width(130.dp))
            NoxTextField(user, { s.raUser.set(it.trim()) }, tr("Nama pengguna RetroAchievements", "RetroAchievements username"), Modifier.width(320.dp))
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("Web API Key", fontSize = 14.sp, modifier = Modifier.width(130.dp))
            NoxTextField(key, { s.raKey.set(it.trim()) }, tr("Web API Key RetroAchievements", "RetroAchievements Web API Key"), Modifier.width(320.dp), secret = true)
        }
        Chips {
            NoxButton(
                if (connected) tr("Hubungkan ulang", "Reconnect") else tr("Hubungkan", "Connect"),
                onClick = { vm.connectRa() }, primary = !connected, icon = R.drawable.ic_trophy,
                enabled = user.isNotBlank() && key.isNotBlank() && !working,
            )
            if (connected) {
                NoxButton(tr("Perbarui progres", "Refresh progress"), onClick = { vm.syncRa() }, icon = R.drawable.ic_refresh, enabled = !working)
                NoxButton(tr("Lepas akun", "Disconnect"), onClick = { vm.disconnectRa() }, enabled = !working)
            }
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            when (val a = account) {
                RaAccount.Working -> {
                    Spinner(); Text(tr("Menghubungi RetroAchievements...", "Contacting RetroAchievements..."), fontSize = 14.sp)
                }
                is RaAccount.Done -> Text(a.text, fontSize = 14.sp)
                is RaAccount.Failed -> Text(a.message, fontSize = 14.sp, color = c.err)
                RaAccount.Idle -> Text(
                    when {
                        connected -> tr("${progress.size} game cocok. Diperbarui ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(lastSync))}.", "${plural(progress.size, "game")} matched. Updated ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(lastSync))}.")
                        else -> tr("Belum terhubung.", "Not connected.")
                    },
                    fontSize = 14.sp, color = c.muted,
                )
            }
        }
        Spacer(Modifier.height(8.dp))
        Note(
            tr("Game dicocokkan dari judul dan konsol, untuk semua konsol yang didukung RetroAchievements (PS Vita, Switch, Wii U, dan PS3 belum didukung). ", "Games are matched by title and console, for every console RetroAchievements supports (PS Vita, Switch, Wii U and PS3 aren't supported yet). ") +
                tr("Progres diperbarui otomatis paling sering tiap 6 jam saat NoxVault dibuka.", "Progress refreshes automatically at most every 6 hours while NoxVault is open."),
        )
    }
}
