package com.nox.noxvault.model

import com.nox.noxvault.i18n.tr

/** Satu nama paket emulator beserta activity yang dicoba berurutan. */
data class Target(val packageName: String, val activities: List<String>)

/** Cara sebuah emulator menerima file game. */
sealed interface LaunchStyle {
    /**
     * Intent biasa. URI file dikirim sebagai data (kalau sendData) dan/atau di extra uriExtra.
     * pathExtra berisi path file asli, untuk emulator yang tidak bisa membaca URI SAF.
     * Pola tiap emulator mengikuti konfigurasi Android ES-DE (lisensi MIT).
     */
    data class Direct(
        val action: String = ACTION_VIEW,
        val sendData: Boolean = true,
        val uriExtra: String? = null,
        val pathExtra: String? = null,
        val boolExtras: Map<String, Boolean> = emptyMap(),
        val categories: List<String> = emptyList(),
    ) : LaunchStyle

    /** RetroArch butuh path file asli dan nama core libretro. */
    data class RetroArch(val core: String) : LaunchStyle

    /**
     * Game yang sudah dipasang di dalam emulator dan dibuka lewat Title ID, seperti Vita3K:
     * extra array `arrayExtra` berisi [flag, titleId]. Action diberi akhiran Title ID kalau actionPrefix diisi.
     */
    data class TitleId(
        val arrayExtra: String = "AppStartParameters",
        val flag: String = "-r",
        val actionPrefix: String? = null,
    ) : LaunchStyle

    /** Android menampilkan daftar aplikasi yang bisa membuka file. */
    data object Chooser : LaunchStyle

    companion object {
        const val ACTION_VIEW = "android.intent.action.VIEW"
        const val ACTION_MAIN = "android.intent.action.MAIN"
    }
}

class Emulator(
    val id: String,
    private val nameId: String,
    val targets: List<Target>,
    val style: LaunchStyle,
    private val noteId: String? = null,
    val onPlayStore: Boolean = true,
    private val nameEn: String? = null,
    private val noteEn: String? = null,
) {
    val name: String get() = if (nameEn == null) nameId else tr(nameId, nameEn)
    val note: String? get() = noteId?.let { if (noteEn == null) it else tr(it, noteEn) }
    val packages: List<String> get() = targets.map { it.packageName }
}

object Emulators {
    private const val RA_ACTIVITY = "com.retroarch.browser.retroactivity.RetroActivityFuture"
    private val retroarch = listOf("com.retroarch.aarch64", "com.retroarch", "com.retroarch.ra32")
        .map { Target(it, listOf(RA_ACTIVITY)) }

    private fun ra(id: String, label: String, core: String) =
        Emulator(
            id, "RetroArch, core $label", retroarch, LaunchStyle.RetroArch(core),
            noteId = "Unduh core $label dulu di RetroArch.",
            nameEn = "RetroArch, $label core", noteEn = "Download the $label core in RetroArch first.",
        )

    private fun direct(action: String = LaunchStyle.ACTION_VIEW, sendData: Boolean = true, uriExtra: String? = null) =
        LaunchStyle.Direct(action = action, sendData = sendData, uriExtra = uriExtra)

    /** Emulator yang hanya menerima path file asli lewat extra. */
    private fun pathOnly(extra: String, action: String = LaunchStyle.ACTION_VIEW) =
        LaunchStyle.Direct(action = action, sendData = false, pathExtra = extra)

    /** Activity yang diawali titik dianggap relatif terhadap nama paket. */
    private fun t(pkg: String, vararg activities: String) =
        Target(pkg, activities.map { if (it.startsWith(".")) pkg + it else it })

    private const val OUTSIDE_STORE = "Tidak ada di Play Store. Pasang dari situs resmi atau GitHub-nya."
    private const val NEEDS_PATH = "Butuh folder dari memori internal atau kartu SD."
    private const val OUTSIDE_STORE_EN = "Not on the Play Store. Install it from the official site or its GitHub."
    private const val NEEDS_PATH_EN = "Needs a folder from internal storage or an SD card."

    private val dolphinTv = LaunchStyle.Direct(
        action = LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "AutoStartFile",
        categories = listOf("android.intent.category.LEANBACK_LAUNCHER"),
    )
    private const val CITRA_ACTIVITY = "org.citra.citra_emu.activities.EmulationActivity"
    private const val IMAGINE = "com.imagine.BaseActivity"
    private const val FMS_TV = "com.fms.emulib.TVActivity"

    val list = listOf(
        // PlayStation
        Emulator(
            "duckstation", "DuckStation",
            listOf(t("com.github.stenzek.duckstation", "com.github.stenzek.duckstation.EmulationActivity")),
            LaunchStyle.Direct(
                action = LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath",
                boolExtras = mapOf("resumeState" to false),
            ),
        ),
        ra("retroarch_psx", "PCSX ReARMed", "pcsx_rearmed"),
        Emulator(
            "epsxe", "ePSXe",
            listOf(t("com.epsxe.ePSXe", ".ePSXe")),
            pathOnly("com.epsxe.ePSXe.isoName", LaunchStyle.ACTION_MAIN),
            noteId = NEEDS_PATH,
            noteEn = NEEDS_PATH_EN,
        ),
        Emulator("fpse", "FPse", listOf(t("com.emulator.fpse", ".Main")), direct()),
        Emulator("fpseng", "FPseNG", listOf(t("com.emulator.fpse64", ".Main")), direct()),
        Emulator(
            "nethersx2", "NetherSX2 / AetherSX2",
            listOf(t("xyz.aethersx2.android", "xyz.aethersx2.android.EmulationActivity")),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath"),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "nethersx2_turnip", "NetherSX2 Turnip",
            listOf(
                t("xyz.aethersx2.tturnip", "xyz.aethersx2.android.EmulationActivity"),
                t("xyz.aethersx2.cturnip", "xyz.aethersx2.android.EmulationActivity"),
            ),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath"),
            noteId = "Versi NetherSX2 dengan driver Turnip untuk GPU Adreno. " + OUTSIDE_STORE,
            noteEn = "NetherSX2 build with the Turnip driver for Adreno GPUs. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "armsx2", "ARMSX2",
            listOf(
                t("come.nanodata.armsx2", "com.armsx2.MainActivity", "kr.co.iefriends.pcsx2.MainActivity"),
                t("com.armsx2", "com.armsx2.MainActivity"),
                t("com.armsx2.nightly", "com.armsx2.MainActivity"),
            ),
            direct(),
            noteId = "Tidak ada di Play Store. Pasang dari rilis GitHub ARMSX2.",
            noteEn = "Not on the Play Store. Install it from the ARMSX2 GitHub releases.",
            onPlayStore = false,
        ),
        Emulator("play_ps2", "Play!", listOf(t("com.virtualapplications.play", ".MainActivity")), direct()),
        Emulator(
            "emucorex", "EmuCoreX",
            listOf(t("com.sbro.emucorex", ".MainActivity")),
            direct(),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "ppsspp", "PPSSPP",
            listOf(
                t("org.ppsspp.ppsspp", "org.ppsspp.ppsspp.PpssppActivity"),
                t("org.ppsspp.ppssppgold", "org.ppsspp.ppsspp.PpssppActivity"),
            ),
            direct(),
        ),
        ra("retroarch_psp", "PPSSPP", "ppsspp"),
        Emulator(
            "aps3e", "aPS3e",
            listOf(t("aenu.aps3e.premium", "aenu.aps3e.EmulatorActivity"), t("aenu.aps3e", "aenu.aps3e.EmulatorActivity")),
            direct("aenu.intent.action.APS3E", sendData = false, uriExtra = "iso_uri"),
            noteId = "Hanya untuk game PS3 berbentuk ISO. " + OUTSIDE_STORE,
            noteEn = "Only for PS3 games in ISO form. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        // Nintendo: NES, Game Boy, SNES, GBA
        Emulator("nes_emu", "NES.emu", listOf(t("com.explusalpha.NesEmu", IMAGINE)), direct()),
        Emulator("ines", "iNES", listOf(t("com.fms.ines.free", FMS_TV)), direct()),
        ra("retroarch_nes", "Mesen", "mesen"),
        ra("retroarch_nes_fceumm", "FCEUmm", "fceumm"),
        Emulator(
            "pizzaboy_gbc", "Pizza Boy GBC",
            listOf(
                t("it.dbtecno.pizzaboypro", "it.dbtecno.pizzaboypro.MainActivity"),
                t("it.dbtecno.pizzaboy", "it.dbtecno.pizzaboy.MainActivity"),
            ),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "rom_uri"),
        ),
        Emulator("myoldboy", "My OldBoy!", listOf(t("com.fastemulator.gbc", ".EmulatorActivity")), direct()),
        Emulator("gbc_emu", "GBC.emu", listOf(t("com.explusalpha.GbcEmu", IMAGINE)), direct()),
        Emulator("linkboy", "Linkboy", listOf(t("com.pixelrespawn.linkboy", ".EmulatorActivity")), direct()),
        Emulator(
            "skyemu", "SkyEmu",
            listOf(t("com.sky.SkyEmu", ".EnhancedNativeActivity")),
            direct(),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        ra("retroarch_gb", "Gambatte", "gambatte"),
        ra("retroarch_snes", "Snes9x", "snes9x"),
        Emulator("snes9x_ex", "Snes9x EX+", listOf(t("com.explusalpha.Snes9xPlus", IMAGINE)), direct()),
        Emulator(
            "pizzaboy", "Pizza Boy GBA",
            listOf(
                t("it.dbtecno.pizzaboygba", "it.dbtecno.pizzaboygba.MainActivity"),
                t("it.dbtecno.pizzaboygbapro", "it.dbtecno.pizzaboygbapro.MainActivity"),
            ),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "rom_uri"),
        ),
        Emulator("myboy", "My Boy!", listOf(t("com.fastemulator.gba", "com.fastemulator.gba.EmulatorActivity")), direct()),
        Emulator("gba_emu", "GBA.emu", listOf(t("com.explusalpha.GbaEmu", IMAGINE)), direct()),
        ra("retroarch_gba", "mGBA", "mgba"),
        // Nintendo DS & N64
        Emulator(
            "melonds", "melonDS",
            listOf(
                t("me.magnum.melonds", "me.magnum.melonds.ui.emulator.EmulatorActivity"),
                t("me.magnum.melondualds", "me.magnum.melonds.ui.emulator.EmulatorActivity"),
            ),
            direct("me.magnum.melonds.LAUNCH_ROM", sendData = false, uriExtra = "uri"),
        ),
        Emulator(
            "melonds_nightly", "melonDS Nightly",
            listOf(t("me.magnum.melonds.nightly", "me.magnum.melonds.ui.emulator.EmulatorActivity")),
            direct("me.magnum.melonds.nightly.LAUNCH_ROM", sendData = false, uriExtra = "uri"),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator("drastic", "DraStic", listOf(t("com.dsemu.drastic", "com.dsemu.drastic.DraSticActivity")), direct()),
        Emulator(
            "noods", "NooDS",
            listOf(t("com.hydra.noods", ".FileBrowser")),
            pathOnly("LaunchPath", LaunchStyle.ACTION_MAIN),
            noteId = NEEDS_PATH,
            noteEn = NEEDS_PATH_EN,
        ),
        Emulator(
            "seedlessds", "SeedlessDS",
            listOf(t("com.seedlessds.app", ".LaunchGame")),
            pathOnly("rom_path", LaunchStyle.ACTION_MAIN),
            noteId = NEEDS_PATH,
            noteEn = NEEDS_PATH_EN,
        ),
        ra("retroarch_nds", "melonDS DS", "melondsds"),
        Emulator(
            "m64plus_fz", "M64Plus FZ",
            listOf(
                t("org.mupen64plusae.v3.fzurita", "paulscode.android.mupen64plusae.SplashActivity"),
                t("org.mupen64plusae.v3.fzurita.pro", "paulscode.android.mupen64plusae.SplashActivity"),
                t("org.mupen64plusae.v3.fzurita.amazon", "paulscode.android.mupen64plusae.SplashActivity"),
            ),
            direct(),
        ),
        Emulator(
            "mupen64plus_ae", "Mupen64Plus AE",
            listOf(t("org.mupen64plusae.v3.alpha", "paulscode.android.mupen64plusae.SplashActivity")),
            direct(),
        ),
        ra("retroarch_n64", "Mupen64Plus-Next", "mupen64plus_next_gles3"),
        // GameCube & Wii
        Emulator(
            "dolphin", "Dolphin",
            listOf(t("org.dolphinemu.dolphinemu", "org.dolphinemu.dolphinemu.ui.main.TvMainActivity")),
            dolphinTv,
        ),
        Emulator(
            "dolphin_mmjr", "Dolphin MMJR",
            listOf(t("org.mm.jr", "org.dolphinemu.dolphinemu.ui.main.MainActivity")),
            direct(sendData = false, uriExtra = "AutoStartFile"),
            noteId = "Versi modifikasi Dolphin untuk HP kelas menengah. " + OUTSIDE_STORE,
            noteEn = "Modified Dolphin build for mid-range phones. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "dolphin_mmjr2", "Dolphin MMJR2",
            listOf(t("org.dolphinemu.mmjr", "org.dolphinemu.dolphinemu.ui.main.MainActivity")),
            direct(sendData = false, uriExtra = "AutoStartFile"),
            noteId = "Lanjutan MMJR, sudah tidak dikembangkan lagi. " + OUTSIDE_STORE,
            noteEn = "Successor to MMJR, no longer developed. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        ra("retroarch_dolphin", "Dolphin", "dolphin"),
        // Wii U & Switch
        Emulator(
            "cemu", "Cemu",
            listOf(
                t("info.cemu.cemu", "info.cemu.cemu.emulation.EmulationActivity"),
                t("info.cemu.Cemu", "info.cemu.Cemu.emulation.EmulationActivity"),
            ),
            direct(),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "eden", "Eden",
            listOf(
                t("dev.eden.eden_emulator", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
                t("dev.legacy.eden_emulator", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
            ),
            direct("android.nfc.action.TECH_DISCOVERED"),
            noteId = "Pasang dari eden-emu.dev. Kunci prod.keys dan firmware diatur di dalam Eden.",
            noteEn = "Install it from eden-emu.dev. prod.keys and firmware are set up inside Eden.",
            onPlayStore = false,
        ),
        Emulator(
            "eden_nightly", "Eden Nightly",
            listOf(
                t("dev.eden.eden_emulator.nightly", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
                t("dev.legacy.eden_emulator.nightly", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
            ),
            direct("android.nfc.action.TECH_DISCOVERED"),
            noteId = "Versi uji Eden yang lebih baru tapi bisa kurang stabil. " + OUTSIDE_STORE,
            noteEn = "Newer Eden test build that can be less stable. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "kenjinx", "Kenji-NX",
            listOf(t("org.kenjinx.android", ".MainActivity")),
            direct("org.kenjinx.android.LAUNCH_GAME", sendData = false, uriExtra = "bootPath"),
            noteId = "Turunan Ryujinx. " + OUTSIDE_STORE,
            noteEn = "Ryujinx fork. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "skyline", "Skyline",
            listOf(t("skyline.emu", "emu.skyline.EmulationActivity")),
            direct(),
            noteId = "Sudah berhenti dikembangkan, banyak game tidak jalan. " + OUTSIDE_STORE,
            noteEn = "No longer developed, many games don't run. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        // Nintendo 3DS
        Emulator(
            "azahar", "Azahar",
            listOf(
                t("org.azahar_emu.azahar", CITRA_ACTIVITY),
                t("io.github.lime3ds.android", CITRA_ACTIVITY),
            ),
            direct(),
            noteId = "Pasang dari situs resmi atau GitHub Azahar.",
            noteEn = "Install it from the official Azahar site or GitHub.",
            onPlayStore = false,
        ),
        Emulator(
            "azaharplus", "AzaharPlus",
            listOf(t("io.github.azaharplus.android", CITRA_ACTIVITY)),
            direct(),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "citra", "Citra / Citra Canary",
            listOf(
                t("org.citra.citra_emu", CITRA_ACTIVITY),
                t("org.citra.citra_emu.canary", CITRA_ACTIVITY),
            ),
            direct(),
            noteId = "Sudah berhenti dikembangkan. Azahar adalah penerusnya.",
            noteEn = "No longer developed. Azahar is its successor.",
            onPlayStore = false,
        ),
        Emulator(
            "citra_mmj", "Citra MMJ",
            listOf(t("org.citra.emu", ".ui.EmulationActivity")),
            pathOnly("GamePath", LaunchStyle.ACTION_MAIN),
            noteId = NEEDS_PATH + " " + OUTSIDE_STORE,
            noteEn = NEEDS_PATH_EN + " " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "mandarine", "Mandarine",
            listOf(t("io.github.mandarine3ds.mandarine", ".activities.EmulationActivity")),
            direct(),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "panda3ds", "Panda3DS",
            listOf(t("com.panda3ds.pandroid", ".app.MainActivity")),
            direct(),
            noteId = OUTSIDE_STORE,
            noteEn = OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        // Sega
        Emulator("md_emu", "MD.emu", listOf(t("com.explusalpha.MdEmu", IMAGINE)), direct()),
        Emulator(
            "pizzaboy_sc", "Pizza Boy SC",
            listOf(
                t("it.dbtecno.pizzaboyscpro", ".MainActivity"),
                t("it.dbtecno.pizzaboyscbasic", ".MainActivity"),
            ),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "rom_uri"),
        ),
        Emulator("mastergear", "MasterGear", listOf(t("com.fms.mg", FMS_TV)), direct()),
        ra("retroarch_md", "Genesis Plus GX", "genesis_plus_gx"),
        ra("retroarch_picodrive", "PicoDrive", "picodrive"),
        Emulator(
            "yabasanshiro2", "Yaba Sanshiro 2",
            listOf(
                t("org.devmiyax.yabasanshioro2.pro", "org.uoyabause.android.Yabause"),
                t("org.devmiyax.yabasanshioro2", "org.uoyabause.android.Yabause"),
            ),
            direct(sendData = false, uriExtra = "org.uoyabause.android.FileNameUri"),
        ),
        Emulator("saturn_emu", "Saturn.emu", listOf(t("com.explusalpha.SaturnEmu", IMAGINE)), direct()),
        ra("retroarch_saturn", "Beetle Saturn", "mednafen_saturn"),
        Emulator("redream", "Redream", listOf(t("io.recompiled.redream", "io.recompiled.redream.MainActivity")), direct()),
        Emulator(
            "flycast", "Flycast",
            listOf(t("com.flycast.emulator", "com.flycast.emulator.MainActivity", "com.reicast.emulator.MainActivity")),
            direct(),
        ),
        ra("retroarch_dc", "Flycast", "flycast"),
        Emulator(
            "retroarch_segacd", "RetroArch, core Genesis Plus GX", retroarch, LaunchStyle.RetroArch("genesis_plus_gx"),
            noteId = "Butuh BIOS Sega CD di folder system RetroArch.",
            nameEn = "RetroArch, Genesis Plus GX core", noteEn = "Needs the Sega CD BIOS in RetroArch's system folder.",
        ),
        // PlayStation Vita: game dipasang dulu di emulator, lalu dibuka lewat Title ID.
        Emulator(
            "vita3k", "Vita3K / Vita3K Plus",
            listOf(
                t("org.vita3k.emulator", ".Emulator"),
                t("org.vita3k.emulator.ikhoeyZX", "org.vita3k.emulator.Emulator"),
            ),
            LaunchStyle.TitleId(actionPrefix = "LAUNCH_"),
            noteId = "Pasang game (.vpk atau .pkg) di Vita3K dulu. Vita3K Plus memakai paket yang sama. " + OUTSIDE_STORE,
            noteEn = "Install the game (.vpk or .pkg) in Vita3K first. Vita3K Plus uses the same package. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "vita3k_zm", "Vita3K+ ZM",
            listOf(
                t("org.vita3kplus.emulator", "org.vita3k.emulator.Emulator"),
                t("org.vita3kplus.emulator.nightly", "org.vita3k.emulator.Emulator"),
            ),
            LaunchStyle.TitleId(actionPrefix = "LAUNCH_"),
            noteId = "Turunan Vita3K Plus. Pasang game di dalamnya dulu. " + OUTSIDE_STORE,
            noteEn = "Vita3K Plus fork. Install the game inside it first. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        Emulator(
            "emucorev", "EmuCoreV",
            listOf(t("com.sbro.emucorev", ".core.vita.Emulator")),
            LaunchStyle.TitleId(),
            noteId = "Turunan Vita3K. Pasang game di dalamnya dulu. " + OUTSIDE_STORE,
            noteEn = "Vita3K fork. Install the game inside it first. " + OUTSIDE_STORE_EN,
            onPlayStore = false,
        ),
        // Arcade dan Neo Geo
        Emulator(
            "mame4droid_2024", "MAME4droid 2024",
            listOf(t("com.seleuco.mame4d2024", "com.seleuco.mame4droid.MAME4droid")),
            direct(),
            noteId = "Pakai ROM set MAME terbaru. BIOS seperti neogeo.zip ditaruh di folder ROM yang sama.",
            noteEn = "Uses current MAME ROM sets. Put BIOS files such as neogeo.zip in the same ROM folder.",
        ),
        Emulator(
            "mame4droid", "MAME4droid (0.139)",
            listOf(t("com.seleuco.mame4droid", ".MAME4droid")),
            direct(),
            noteId = "Untuk ROM set MAME 0.139.",
            noteEn = "For MAME 0.139 ROM sets.",
        ),
        Emulator("neo_emu", "NEO.emu", listOf(t("com.explusalpha.NeoEmu", IMAGINE)), direct()),
        ra("retroarch_fbneo", "FinalBurn Neo", "fbneo"),
        ra("retroarch_mame2003", "MAME 2003-Plus", "mame2003_plus"),
        // NEC dan SNK genggam, Bandai, Atari
        Emulator("pce_emu", "PCE.emu", listOf(t("com.PceEmu", IMAGINE), t("com.explusalpha.PceEmu", IMAGINE)), direct()),
        ra("retroarch_pce", "Beetle PCE FAST", "mednafen_pce_fast"),
        Emulator("ngp_emu", "NGP.emu", listOf(t("com.explusalpha.NgpEmu", IMAGINE)), direct()),
        ra("retroarch_ngp", "Beetle NeoPop", "mednafen_ngp"),
        Emulator("swan_emu", "Swan.emu", listOf(t("com.explusalpha.SwanEmu", IMAGINE)), direct()),
        ra("retroarch_wswan", "Beetle WonderSwan", "mednafen_wswan"),
        Emulator("lynx_emu", "Lynx.emu", listOf(t("com.explusalpha.LynxEmu", IMAGINE)), direct()),
        ra("retroarch_lynx", "Handy", "handy"),
        Emulator("a2600_emu", "2600.emu", listOf(t("com.explusalpha.A2600Emu", IMAGINE)), direct()),
        ra("retroarch_stella", "Stella", "stella"),
        // Komputer lama
        Emulator("msx_emu", "MSX.emu", listOf(t("com.explusalpha.MsxEmu", IMAGINE)), direct()),
        ra("retroarch_bluemsx", "blueMSX", "bluemsx"),
        Emulator("c64_emu", "C64.emu", listOf(t("com.explusalpha.C64Emu", IMAGINE)), direct()),
        ra("retroarch_vice", "VICE x64sc", "vice_x64sc"),
        // Lainnya
        ra("retroarch_vb", "Beetle VB", "mednafen_vb"),
        ra("retroarch_3do", "Opera", "opera"),
        Emulator(
            "chooser", "Pilih aplikasi tiap kali main",
            emptyList(),
            LaunchStyle.Chooser,
            nameEn = "Choose an app every time",
            noteId = "Android menampilkan aplikasi yang bisa membuka file ini.",
            noteEn = "Android shows the apps that can open this file.",
        ),
    )

    val allPackages: Set<String> = list.flatMap { it.packages }.toSet()

    fun byId(id: String): Emulator? = list.firstOrNull { it.id == id }
}
