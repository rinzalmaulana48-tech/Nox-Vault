package com.nox.noxvault.settings

import android.content.Context
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

enum class SortOrder(val label: String) { RECENT("Terakhir dimainkan"), AZ("Judul A–Z"), ADDED("Baru ditambah") }

enum class BackgroundMode(val label: String) { GAME("Gambar game"), PRESET("Latar NoxVault"), CUSTOM("Gambar sendiri") }

enum class BackgroundPreset(val label: String) { VAULT("Pintu brankas"), NIGHT("Langit malam"), SCANLINE("Garis CRT"), PLAIN("Polos") }

/** Cara game ditampilkan di beranda. */
enum class GameView(val label: String) {
    GALLERY("Galeri"), GRID("Grid"), BUBBLES("Gelembung"), LIST("Daftar"), SHELF("Rak"),
}

enum class MusicMode(val label: String) { OFF("Mati"), BUILTIN("Nox Ambient (bawaan)"), CUSTOM("File musik sendiri") }

enum class ThemeMode(val label: String) { DARK("Gelap"), LIGHT("Terang"), BLACK("Hitam pekat"), SYSTEM("Ikuti sistem") }

/** Warna aksen. Nilai warnanya ada di NoxTheme. */
enum class Accent(val label: String) { AMBER("Amber"), BLUE("Biru"), GREEN("Hijau"), PINK("Merah muda"), PURPLE("Ungu"), RED("Merah") }

/** Bentuk gambar latar. */
enum class BackgroundEffect(val label: String) { BLUR("Buram"), SHARP("Polos"), PIXEL("Piksel") }

/** Warna gambar latar. */
enum class BackgroundTone(val label: String) { ORIGINAL("Warna asli"), MONO("Hitam putih"), SEPIA("Sepia"), ACCENT("Warna aksen") }

/** Semua pilihan pengguna, disimpan di SharedPreferences dan dibuka sebagai StateFlow. */
class AppSettings(context: Context) {
    private val prefs = context.getSharedPreferences("noxvault", Context.MODE_PRIVATE)
    private val all = mutableListOf<Pref<*>>()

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
        "tab", "sort", "view", "theme", "accent", "bg_mode", "bg_preset", "bg_effect", "bg_tone", "bg_dim", "bg_motion",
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
