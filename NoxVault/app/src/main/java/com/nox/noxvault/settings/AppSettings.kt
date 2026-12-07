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

/** Semua pilihan pengguna, disimpan di SharedPreferences dan dibuka sebagai StateFlow. */
class AppSettings(context: Context) {
    private val prefs = context.getSharedPreferences("noxvault", Context.MODE_PRIVATE)

    private fun bool(key: String, def: Boolean) = Pref(key, prefs.getBoolean(key, def)) { e, v -> e.putBoolean(key, v) }
    private fun float(key: String, def: Float) = Pref(key, prefs.getFloat(key, def)) { e, v -> e.putFloat(key, v) }
    private fun long(key: String, def: Long) = Pref(key, prefs.getLong(key, def)) { e, v -> e.putLong(key, v) }
    private fun string(key: String, def: String) = Pref(key, prefs.getString(key, def) ?: def) { e, v -> e.putString(key, v) }
    private inline fun <reified T : Enum<T>> enum(key: String, def: T): Pref<T> {
        val stored = prefs.getString(key, null)?.let { s -> enumValues<T>().firstOrNull { it.name == s } } ?: def
        return Pref(key, stored) { e, v -> e.putString(key, v.name) }
    }

    inner class Pref<T>(val key: String, initial: T, private val write: (android.content.SharedPreferences.Editor, T) -> Unit) {
        private val state = MutableStateFlow(initial)
        val flow: StateFlow<T> = state.asStateFlow()
        val value: T get() = state.value
        fun set(v: T) {
            state.value = v
            prefs.edit().also { write(it, v) }.apply()
        }
    }

    val dark = bool("dark", true)
    val tab = string("tab", "recent")
    val sort = enum("sort", SortOrder.RECENT)
    val view = enum("view", GameView.GALLERY)

    val backgroundMode = enum("bg_mode", BackgroundMode.GAME)
    val backgroundPreset = enum("bg_preset", BackgroundPreset.VAULT)
    val backgroundUri = string("bg_uri", "")

    val sfxOn = bool("sfx_on", true)
    val sfxVolume = float("sfx_volume", 0.9f)
    val musicMode = enum("music_mode", MusicMode.OFF)
    val musicUri = string("music_uri", "")
    val musicName = string("music_name", "")
    val musicVolume = float("music_volume", 0.4f)

    val libretroOn = bool("art_libretro", true)
    val steamGridKey = string("art_sgdb_key", "")
    val igdbClientId = string("art_igdb_id", "")
    val igdbSecret = string("art_igdb_secret", "")
    val igdbToken = string("art_igdb_token", "")
    val igdbTokenExpiry = long("art_igdb_token_exp", 0L)

    val lastScanAt = long("last_scan_at", 0L)

    /** Game yang sedang dimainkan dan kapan dibuka, untuk menghitung waktu main saat kembali. */
    val sessionGame = long("session_game", 0L)
    val sessionStart = long("session_start", 0L)
}
