package com.nox.noxvault.model

/** Satu platform. Konsol memakai ekstensi file untuk mengenali ROM. */
data class Platform(
    val id: String,
    val name: String,
    val shortName: String,
    val extensions: Set<String>,
    val emulatorIds: List<String>,
    /** Nama repo di github.com/libretro-thumbnails, null kalau tidak ada. */
    val libretroRepo: String? = null,
) {
    val isAndroid: Boolean get() = id == Platforms.ANDROID_ID
    /** Platform yang memakai daftar disk .m3u: file disk yang disebut di dalamnya disembunyikan. */
    val usesM3u: Boolean get() = "m3u" in extensions
}

object Platforms {
    const val RECENT_ID = "recent"
    const val FAVORITES_ID = "favorites"
    const val ANDROID_ID = "android"

    val android = Platform(ANDROID_ID, "Game Android", "Android", emptySet(), emptyList())

    val consoles = listOf(
        Platform(
            "psx", "PlayStation", "PS1",
            setOf("cue", "chd", "pbp", "m3u", "iso", "img", "ecm"),
            listOf("duckstation", "retroarch_psx", "chooser"),
            "Sony_-_PlayStation",
        ),
        Platform(
            "ps2", "PlayStation 2", "PS2",
            // .bin sengaja tidak dihitung: game bin/cue cukup diwakili file .cue.
            setOf("iso", "chd", "cso", "gz", "cue", "m3u"),
            listOf("nethersx2", "armsx2", "chooser"),
            "Sony_-_PlayStation_2",
        ),
        Platform(
            "psp", "PlayStation Portable", "PSP",
            setOf("iso", "cso", "chd", "pbp"),
            listOf("ppsspp", "chooser"),
            "Sony_-_PlayStation_Portable",
        ),
        Platform(
            "snes", "Super Nintendo", "SNES",
            setOf("sfc", "smc", "fig", "swc", "bs", "zip"),
            listOf("retroarch_snes", "snes9x_ex", "chooser"),
            "Nintendo_-_Super_Nintendo_Entertainment_System",
        ),
        Platform(
            "gba", "Game Boy Advance", "GBA",
            setOf("gba", "zip"),
            listOf("pizzaboy", "myboy", "retroarch_gba", "chooser"),
            "Nintendo_-_Game_Boy_Advance",
        ),
        Platform(
            "nds", "Nintendo DS", "NDS",
            setOf("nds", "dsi", "zip"),
            listOf("melonds", "drastic", "retroarch_nds", "chooser"),
            "Nintendo_-_Nintendo_DS",
        ),
        Platform(
            "n64", "Nintendo 64", "N64",
            setOf("n64", "z64", "v64", "zip"),
            listOf("m64plus_fz", "retroarch_n64", "chooser"),
            "Nintendo_-_Nintendo_64",
        ),
        Platform(
            "gc", "GameCube", "GC",
            setOf("iso", "gcm", "gcz", "rvz", "ciso"),
            listOf("dolphin", "chooser"),
            "Nintendo_-_GameCube",
        ),
        Platform(
            "wii", "Wii", "Wii",
            setOf("iso", "wbfs", "rvz", "wia", "gcz", "wad"),
            listOf("dolphin", "chooser"),
            "Nintendo_-_Wii",
        ),
        Platform(
            "dc", "Dreamcast", "DC",
            setOf("cdi", "gdi", "chd", "cue", "m3u"),
            listOf("redream", "flycast", "retroarch_dc", "chooser"),
            "Sega_-_Dreamcast",
        ),
        Platform(
            "3ds", "Nintendo 3DS", "3DS",
            setOf("3ds", "cci", "cxi", "3dsx", "app"),
            listOf("azahar", "chooser"),
            "Nintendo_-_Nintendo_3DS",
        ),
    )

    val all = listOf(android) + consoles

    fun byId(id: String): Platform? = all.firstOrNull { it.id == id }
}
