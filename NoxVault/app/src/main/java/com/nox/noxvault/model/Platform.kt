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
    /** Game dibuka lewat Title ID yang sudah terpasang di emulator (PS Vita), bukan lewat file. */
    val usesTitleId: Boolean get() = id == Platforms.VITA_ID
}

object Platforms {
    const val RECENT_ID = "recent"
    const val FAVORITES_ID = "favorites"
    const val ANDROID_ID = "android"
    const val VITA_ID = "psvita"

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
            Platforms.VITA_ID, "PlayStation Vita", "Vita",
            setOf("psvita", "vpk"),
            listOf("vita3k", "vita3k_zm", "emucorev"),
            "Sony_-_PlayStation_Vita",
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
        Platform(
            "segacd", "Sega CD / Mega-CD", "SCD",
            setOf("cue", "chd", "iso", "m3u"),
            listOf("md_emu", "retroarch_segacd", "retroarch_picodrive", "chooser"),
            "Sega_-_Mega-CD_-_Sega_CD",
        ),
        Platform(
            "sega32x", "Sega 32X", "32X",
            setOf("32x", "zip"),
            listOf("retroarch_picodrive", "chooser"),
            "Sega_-_32X",
        ),
        Platform(
            "arcade", "Arcade (MAME / FBNeo)", "Arcade",
            setOf("zip", "7z"),
            listOf("mame4droid_2024", "mame4droid", "retroarch_fbneo", "retroarch_mame2003", "neo_emu", "chooser"),
            "MAME",
        ),
        Platform(
            "neogeo", "Neo Geo", "NeoGeo",
            setOf("zip", "7z", "neo"),
            listOf("neo_emu", "mame4droid_2024", "retroarch_fbneo", "chooser"),
            "SNK_-_Neo_Geo",
        ),
        Platform(
            "pce", "PC Engine / TurboGrafx-16", "PCE",
            setOf("pce", "sgx", "cue", "chd", "ccd", "m3u", "zip"),
            listOf("pce_emu", "retroarch_pce", "chooser"),
            "NEC_-_PC_Engine_-_TurboGrafx_16",
        ),
        Platform(
            "ngp", "Neo Geo Pocket / Color", "NGP",
            setOf("ngp", "ngc", "ngpc", "npc", "zip"),
            listOf("ngp_emu", "retroarch_ngp", "chooser"),
            "SNK_-_Neo_Geo_Pocket_Color",
        ),
        Platform(
            "wonderswan", "WonderSwan / Color", "WS",
            setOf("ws", "wsc", "pc2", "zip"),
            listOf("swan_emu", "retroarch_wswan", "chooser"),
            "Bandai_-_WonderSwan_Color",
        ),
        Platform(
            "lynx", "Atari Lynx", "Lynx",
            setOf("lnx", "lyx", "o", "zip"),
            listOf("lynx_emu", "retroarch_lynx", "chooser"),
            "Atari_-_Lynx",
        ),
        Platform(
            "atari2600", "Atari 2600", "2600",
            setOf("a26", "bin", "zip"),
            listOf("a2600_emu", "retroarch_stella", "chooser"),
            "Atari_-_2600",
        ),
        Platform(
            "virtualboy", "Virtual Boy", "VB",
            setOf("vb", "vboy", "zip"),
            listOf("retroarch_vb", "chooser"),
            "Nintendo_-_Virtual_Boy",
        ),
        Platform(
            "3do", "3DO", "3DO",
            setOf("iso", "chd", "cue"),
            listOf("retroarch_3do", "chooser"),
            "The_3DO_Company_-_3DO",
        ),
        Platform(
            "msx", "MSX / MSX2", "MSX",
            setOf("rom", "mx1", "mx2", "dsk", "cas", "zip"),
            listOf("msx_emu", "retroarch_bluemsx", "chooser"),
            "Microsoft_-_MSX",
        ),
        Platform(
            "c64", "Commodore 64", "C64",
            setOf("d64", "t64", "prg", "crt", "tap", "g64", "zip"),
            listOf("c64_emu", "retroarch_vice", "chooser"),
            "Commodore_-_64",
        ),
    )

    val all = listOf(android) + consoles

    fun byId(id: String): Platform? = all.firstOrNull { it.id == id }
}
