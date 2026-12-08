package com.nox.noxvault.model

import com.nox.noxvault.i18n.tr

/** Satu platform. Konsol memakai ekstensi file untuk mengenali ROM. */
data class Platform(
    val id: String,
    private val baseName: String,
    val shortName: String,
    val extensions: Set<String>,
    val emulatorIds: List<String>,
    /** Nama repo di github.com/libretro-thumbnails, null kalau tidak ada. */
    val libretroRepo: String? = null,
) {
    val isAndroid: Boolean get() = id == Platforms.ANDROID_ID
    val name: String get() = if (isAndroid) tr(baseName, "Android games") else baseName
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
            listOf("duckstation", "epsxe", "fpse", "fpseng", "retroarch_psx", "chooser"),
            "Sony_-_PlayStation",
        ),
        Platform(
            "ps2", "PlayStation 2", "PS2",
            // .bin sengaja tidak dihitung: game bin/cue cukup diwakili file .cue.
            setOf("iso", "chd", "cso", "gz", "cue", "m3u"),
            listOf("nethersx2", "nethersx2_turnip", "armsx2", "play_ps2", "emucorex", "chooser"),
            "Sony_-_PlayStation_2",
        ),
        Platform(
            "psp", "PlayStation Portable", "PSP",
            setOf("iso", "cso", "chd", "pbp"),
            listOf("ppsspp", "retroarch_psp", "chooser"),
            "Sony_-_PlayStation_Portable",
        ),
        Platform(
            "ps3", "PlayStation 3", "PS3",
            setOf("iso"),
            listOf("aps3e", "chooser"),
            "Sony_-_PlayStation_3",
        ),
        Platform(
            "nes", "Nintendo (NES)", "NES",
            setOf("nes", "fds", "unf", "unif", "zip"),
            listOf("nes_emu", "ines", "retroarch_nes", "retroarch_nes_fceumm", "chooser"),
            "Nintendo_-_Nintendo_Entertainment_System",
        ),
        Platform(
            "snes", "Super Nintendo", "SNES",
            setOf("sfc", "smc", "fig", "swc", "bs", "zip"),
            listOf("retroarch_snes", "snes9x_ex", "chooser"),
            "Nintendo_-_Super_Nintendo_Entertainment_System",
        ),
        Platform(
            "gb", "Game Boy", "GB",
            setOf("gb", "dmg", "sgb", "zip"),
            listOf("pizzaboy_gbc", "myoldboy", "gbc_emu", "linkboy", "skyemu", "retroarch_gb", "chooser"),
            "Nintendo_-_Game_Boy",
        ),
        Platform(
            "gbc", "Game Boy Color", "GBC",
            setOf("gbc", "cgb", "zip"),
            listOf("pizzaboy_gbc", "myoldboy", "gbc_emu", "linkboy", "skyemu", "retroarch_gb", "chooser"),
            "Nintendo_-_Game_Boy_Color",
        ),
        Platform(
            "gba", "Game Boy Advance", "GBA",
            setOf("gba", "zip"),
            listOf("pizzaboy", "myboy", "gba_emu", "linkboy", "skyemu", "retroarch_gba", "chooser"),
            "Nintendo_-_Game_Boy_Advance",
        ),
        Platform(
            "nds", "Nintendo DS", "NDS",
            setOf("nds", "dsi", "zip"),
            listOf("melonds", "melonds_nightly", "drastic", "noods", "seedlessds", "retroarch_nds", "chooser"),
            "Nintendo_-_Nintendo_DS",
        ),
        Platform(
            "n64", "Nintendo 64", "N64",
            setOf("n64", "z64", "v64", "zip"),
            listOf("m64plus_fz", "mupen64plus_ae", "retroarch_n64", "chooser"),
            "Nintendo_-_Nintendo_64",
        ),
        Platform(
            "gc", "GameCube", "GC",
            setOf("iso", "gcm", "gcz", "rvz", "ciso", "dol", "elf", "tgc", "m3u"),
            listOf("dolphin", "dolphin_mmjr", "dolphin_mmjr2", "retroarch_dolphin", "chooser"),
            "Nintendo_-_GameCube",
        ),
        Platform(
            "wii", "Wii", "Wii",
            setOf("iso", "wbfs", "rvz", "wia", "gcz", "wad", "dol", "elf", "m3u"),
            listOf("dolphin", "dolphin_mmjr", "dolphin_mmjr2", "retroarch_dolphin", "chooser"),
            "Nintendo_-_Wii",
        ),
        Platform(
            "wiiu", "Wii U", "Wii U",
            setOf("wua", "wud", "wux", "wuhb"),
            listOf("cemu", "chooser"),
        ),
        Platform(
            "3ds", "Nintendo 3DS", "3DS",
            setOf("3ds", "cci", "cxi", "3dsx", "app"),
            listOf("azahar", "azaharplus", "citra", "citra_mmj", "mandarine", "panda3ds", "chooser"),
            "Nintendo_-_Nintendo_3DS",
        ),
        Platform(
            "switch", "Nintendo Switch", "Switch",
            setOf("nsp", "xci", "nca", "nro", "nso"),
            listOf("eden", "eden_nightly", "kenjinx", "skyline", "chooser"),
        ),
        Platform(
            "mastersystem", "Master System", "SMS",
            setOf("sms", "zip"),
            listOf("mastergear", "md_emu", "pizzaboy_sc", "retroarch_md", "retroarch_picodrive", "chooser"),
            "Sega_-_Master_System_-_Mark_III",
        ),
        Platform(
            "megadrive", "Mega Drive / Genesis", "MD",
            setOf("md", "gen", "smd", "bin", "32x", "zip"),
            listOf("md_emu", "pizzaboy_sc", "retroarch_md", "retroarch_picodrive", "chooser"),
            "Sega_-_Mega_Drive_-_Genesis",
        ),
        Platform(
            "gamegear", "Game Gear", "GG",
            setOf("gg", "zip"),
            listOf("mastergear", "md_emu", "pizzaboy_sc", "retroarch_md", "chooser"),
            "Sega_-_Game_Gear",
        ),
        Platform(
            "saturn", "Sega Saturn", "Saturn",
            setOf("cue", "chd", "ccd", "mds", "iso", "m3u"),
            listOf("yabasanshiro2", "saturn_emu", "retroarch_saturn", "chooser"),
            "Sega_-_Saturn",
        ),
        Platform(
            "dc", "Dreamcast", "DC",
            setOf("cdi", "gdi", "chd", "cue", "m3u"),
            listOf("redream", "flycast", "retroarch_dc", "chooser"),
            "Sega_-_Dreamcast",
        ),
    )

    val all = listOf(android) + consoles

    fun byId(id: String): Platform? = all.firstOrNull { it.id == id }
}
