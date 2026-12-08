package com.nox.noxvault.settings

import android.content.Context
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import com.nox.noxvault.i18n.Lang
import com.nox.noxvault.i18n.Language
import com.nox.noxvault.i18n.tr

enum class SortOrder(private val id: String, private val en: String) {
    RECENT("Terakhir dimainkan", "Last played"), AZ("Judul A–Z", "Title A–Z"), ADDED("Baru ditambah", "Recently added"),
    ;
    val label: String get() = tr(id, en)
}

enum class BackgroundMode(private val id: String, private val en: String) {
    GAME("Gambar game", "Game art"), PRESET("Latar NoxVault", "NoxVault backdrop"), CUSTOM("Gambar sendiri", "Your own image"),
    ;
    val label: String get() = tr(id, en)
}

enum class BackgroundPreset(private val id: String, private val en: String) {
    VAULT("Pintu brankas", "Vault door"), NIGHT("Langit malam", "Night sky"), SCANLINE("Garis CRT", "CRT lines"), PLAIN("Polos", "Plain"),
    ;
    val label: String get() = tr(id, en)
}

/** Cara game ditampilkan di beranda. */
enum class GameView(private val id: String, private val en: String) {
    GALLERY("Galeri", "Gallery"), GRID("Grid", "Grid"), BUBBLES("Gelembung", "Bubbles"), LIST("Daftar", "List"), SHELF("Rak", "Shelves"),
    ;
    val label: String get() = tr(id, en)
}

enum class MusicMode(private val id: String, private val en: String) {
    OFF("Mati", "Off"), BUILTIN("Nox Ambient (bawaan)", "Nox Ambient (built in)"), CUSTOM("File musik sendiri", "Your own music file"),
    ;
    val label: String get() = tr(id, en)
}

enum class ThemeMode(private val id: String, private val en: String) {
    DARK("Gelap", "Dark"), LIGHT("Terang", "Light"), BLACK("Hitam pekat", "Pure black"), SYSTEM("Ikuti sistem", "Follow system"),
    ;
    val label: String get() = tr(id, en)
}

/** Warna aksen. Nilai warnanya ada di NoxTheme. WALLPAPER mengikuti warna wallpaper (Android 12+), CUSTOM memakai accentHue. */
enum class Accent(private val id: String, private val en: String) {
    AMBER("Amber", "Amber"), ORANGE("Oranye", "Orange"), YELLOW("Kuning", "Yellow"), LIME("Hijau muda", "Lime"),
    GREEN("Hijau", "Green"), TEAL("Toska", "Teal"), CYAN("Biru muda", "Cyan"), BLUE("Biru", "Blue"),
    INDIGO("Nila", "Indigo"), PURPLE("Ungu", "Purple"), PINK("Merah muda", "Pink"), RED("Merah", "Red"),
    SILVER("Perak", "Silver"), WALLPAPER("Ikuti wallpaper", "Match wallpaper"), CUSTOM("Pilih sendiri", "Custom"),
    ;
    val label: String get() = tr(id, en)
}

/** Bentuk gambar sampul: lebar dibagi tinggi. */
enum class CoverShape(val ratio: Float, private val id: String, private val en: String) {
    BOX(3f / 4f, "Kotak game 3:4", "Game box 3:4"),
    STEAM(2f / 3f, "Steam 2:3", "Steam 2:3"),
    SQUARE(1f, "Persegi 1:1", "Square 1:1"),
    WIDE(4f / 3f, "Lebar 4:3", "Wide 4:3"),
    SCREEN(16f / 9f, "Layar 16:9", "Screen 16:9"),
    ;
    val label: String get() = tr(id, en)
}

/** Ukuran sampul di Grid, Rak, Gelembung, dan Cari. */
enum class CoverSize(val scale: Float, private val id: String, private val en: String) {
    SMALL(0.8f, "Kecil", "Small"), MEDIUM(1f, "Sedang", "Medium"), LARGE(1.25f, "Besar", "Large"), HUGE(1.5f, "Sangat besar", "Extra large"),
    ;
    val label: String get() = tr(id, en)
}

/** Bentuk gambar latar. */
enum class BackgroundEffect(private val id: String, private val en: String) {
    BLUR("Buram", "Blurred"), SHARP("Polos", "Sharp"), PIXEL("Piksel", "Pixel"),
    ;
    val label: String get() = tr(id, en)
}

/** Warna gambar latar. */
enum class BackgroundTone(private val id: String, private val en: String) {
    ORIGINAL("Warna asli", "Original colors"), MONO("Hitam putih", "Black and white"), SEPIA("Sepia", "Sepia"), ACCENT("Warna aksen", "Accent color"),
    ;
    val label: String get() = tr(id, en)
}

/** Semua pilihan pengguna, disimpan di SharedPreferences dan dibuka sebagai StateFlow. */
class AppSettings(context: Context) {
    private val prefs = context.getSharedPreferences("noxvault", Context.MODE_PRIVATE)
    private val all = mutableListOf<Pref<*>>()

    init {
        // Pengguna lama (sebelum 0.5.1) sudah terbiasa dengan bahasa Indonesia. Pengguna baru mengikuti bahasa HP.
        if (!prefs.contains("language")) {
            prefs.edit().putString("language", if (prefs.all.isEmpty()) Language.SYSTEM.name else Language.INDONESIAN.name).apply()
        }
    }

    private fun bool(key: String, def: Boolean) = Pref(key, { prefs.getBoolean(key, def) }) { e, v -> e.putBoolean(key, v) }
    private fun float(key: String, def: Float) = Pref(key, { prefs.getFloat(key, def) }) { e, v -> e.putFloat(key, v) }
    private fun long(key: String, def: Long) = Pref(key, { prefs.getLong(key, def) }) { e, v -> e.putLong(key, v) }
    private fun string(key: String, def: String) = Pref(key, { prefs.getString(key, def) ?: def }) { e, v -> e.putString(key, v) }
    private inline fun <reified T : Enum<T>> enum(key: String, crossinline def: () -> T): Pref<T> = Pref(
        key,
        { prefs.getString(key, null)?.let { s -> enumValues<T>().firstOrNull { it.name == s } } ?: def() },
    ) { e, v -> e.putString(key, v.name) }

    inner class Pref<T>(
        val key: String,
        private val read: () -> T,
        private val write: (android.content.SharedPreferences.Editor, T) -> Unit,
    ) {
        private val state = MutableStateFlow(read())
        val flow: StateFlow<T> = state.asStateFlow()
        val value: T get() = state.value
        fun set(v: T) {
            state.value = v
            prefs.edit().also { write(it, v) }.apply()
        }
        internal fun reload() { state.value = read() }

        init { all += this }
    }

    val tab = string("tab", "recent")
    val sort = enum("sort") { SortOrder.RECENT }
    val view = enum("view") { GameView.GALLERY }
    // Sebelum 0.4 tema disimpan sebagai "dark" true/false.
    val theme = enum("theme") { if (prefs.getBoolean("dark", true)) ThemeMode.DARK else ThemeMode.LIGHT }
    val accent = enum("accent") { Accent.AMBER }
    /** Rona warna aksen pilihan sendiri, 0 sampai 360. */
    val accentHue = float("accent_hue", 200f)

    val coverShape = enum("cover_shape") { CoverShape.BOX }
    val coverSize = enum("cover_size") { CoverSize.MEDIUM }
    /** true: gambar dipotong supaya memenuhi bentuk sampul. false: gambar utuh, sisanya diberi latar. */
    val coverFill = bool("cover_fill", true)

    val language = enum("language") { Language.SYSTEM }

    init {
        Lang.apply(language.value)
    }

    val backgroundMode = enum("bg_mode") { BackgroundMode.GAME }
    val backgroundPreset = enum("bg_preset") { BackgroundPreset.VAULT }
    val backgroundUri = string("bg_uri", "")
    val backgroundEffect = enum("bg_effect") { BackgroundEffect.BLUR }
    val backgroundTone = enum("bg_tone") { BackgroundTone.ORIGINAL }
    /** Seberapa gelap lapisan di atas latar, 0.3 sampai 0.9. */
    val backgroundDim = float("bg_dim", 0.66f)
    /** Latar bergerak pelan (zoom dan geser halus). */
    val backgroundMotion = bool("bg_motion", false)

    val videoPreview = bool("video_preview", true)
    /** Judul game ditampilkan sebagai logo kalau logonya ada. */
    val titleLogo = bool("title_logo", true)
    val videoSound = bool("video_sound", false)
    /** Folder berisi video pratinjau, dicocokkan dengan nama file ROM. */
    val videoFolder = string("video_folder", "")

    val sfxOn = bool("sfx_on", true)
    val sfxVolume = float("sfx_volume", 0.9f)
    val musicMode = enum("music_mode") { MusicMode.OFF }
    val musicUri = string("music_uri", "")
    val musicName = string("music_name", "")
    val musicVolume = float("music_volume", 0.4f)

    val libretroOn = bool("art_libretro", true)
    val gametdbOn = bool("art_gametdb", true)
    val launchboxOn = bool("art_launchbox", true)
    val steamGridKey = string("art_sgdb_key", "")
    val igdbClientId = string("art_igdb_id", "")
    val igdbSecret = string("art_igdb_secret", "")
    val igdbToken = string("art_igdb_token", "")
    val igdbTokenExpiry = long("art_igdb_token_exp", 0L)

    val raUser = string("ra_user", "")
    val raKey = string("ra_key", "")
    val raLastSync = long("ra_last_sync", 0L)

    val lastScanAt = long("last_scan_at", 0L)
    val lastBackupAt = long("last_backup_at", 0L)

    /** Game yang sedang dimainkan dan kapan dibuka, untuk menghitung waktu main saat kembali. */
    val sessionGame = long("session_game", 0L)
    val sessionStart = long("session_start", 0L)

    /**
     * Kunci yang ikut cadangan. Kunci API, token, URI file (izinnya tidak ikut pindah), dan status sesi tidak disimpan.
     */
    private val backupKeys = setOf(
        "tab", "sort", "view", "theme", "accent", "accent_hue", "cover_shape", "cover_size", "cover_fill", "language", "bg_mode", "bg_preset", "bg_effect", "bg_tone", "bg_dim", "bg_motion",
        "video_preview", "video_sound", "title_logo", "sfx_on", "sfx_volume", "music_mode", "music_volume",
        "art_libretro", "art_gametdb", "art_launchbox", "ra_user",
    )

    fun exportValues(): Map<String, Any?> = prefs.all.filterKeys { it in backupKeys }

    fun importValues(values: Map<String, Any?>) {
        val e = prefs.edit()
        values.filterKeys { it in backupKeys }.forEach { (k, v) ->
            when (v) {
                is Boolean -> e.putBoolean(k, v)
                is Float -> e.putFloat(k, v)
                is Double -> e.putFloat(k, v.toFloat())
                is Int -> e.putLong(k, v.toLong())
                is Long -> e.putLong(k, v)
                is String -> e.putString(k, v)
            }
        }
        e.commit()
        all.forEach { it.reload() }
    }
}
