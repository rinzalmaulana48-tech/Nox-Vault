package com.nox.noxvault.model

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

    /** Android menampilkan daftar aplikasi yang bisa membuka file. */
    data object Chooser : LaunchStyle

    companion object {
        const val ACTION_VIEW = "android.intent.action.VIEW"
        const val ACTION_MAIN = "android.intent.action.MAIN"
    }
}

data class Emulator(
    val id: String,
    val name: String,
    val targets: List<Target>,
    val style: LaunchStyle,
    val note: String? = null,
    val onPlayStore: Boolean = true,
) {
    val packages: List<String> get() = targets.map { it.packageName }
}

object Emulators {
    private const val RA_ACTIVITY = "com.retroarch.browser.retroactivity.RetroActivityFuture"
    private val retroarch = listOf("com.retroarch.aarch64", "com.retroarch", "com.retroarch.ra32")
        .map { Target(it, listOf(RA_ACTIVITY)) }

    private fun ra(id: String, label: String, core: String) =
        Emulator(id, "RetroArch, core $label", retroarch, LaunchStyle.RetroArch(core), note = "Unduh core $label dulu di RetroArch.")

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
            note = NEEDS_PATH,
        ),
        Emulator("fpse", "FPse", listOf(t("com.emulator.fpse", ".Main")), direct()),
        Emulator("fpseng", "FPseNG", listOf(t("com.emulator.fpse64", ".Main")), direct()),
        Emulator(
            "nethersx2", "NetherSX2 / AetherSX2",
            listOf(t("xyz.aethersx2.android", "xyz.aethersx2.android.EmulationActivity")),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath"),
            note = OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "nethersx2_turnip", "NetherSX2 Turnip",
            listOf(
                t("xyz.aethersx2.tturnip", "xyz.aethersx2.android.EmulationActivity"),
                t("xyz.aethersx2.cturnip", "xyz.aethersx2.android.EmulationActivity"),
            ),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath"),
            note = "Versi NetherSX2 dengan driver Turnip untuk GPU Adreno. " + OUTSIDE_STORE,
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
            note = "Tidak ada di Play Store. Pasang dari rilis GitHub ARMSX2.",
            onPlayStore = false,
        ),
        Emulator("play_ps2", "Play!", listOf(t("com.virtualapplications.play", ".MainActivity")), direct()),
        Emulator(
            "emucorex", "EmuCoreX",
            listOf(t("com.sbro.emucorex", ".MainActivity")),
            direct(),
            note = OUTSIDE_STORE,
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
            note = "Hanya untuk game PS3 berbentuk ISO. " + OUTSIDE_STORE,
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
            note = OUTSIDE_STORE,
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
            note = OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator("drastic", "DraStic", listOf(t("com.dsemu.drastic", "com.dsemu.drastic.DraSticActivity")), direct()),
        Emulator(
            "noods", "NooDS",
            listOf(t("com.hydra.noods", ".FileBrowser")),
            pathOnly("LaunchPath", LaunchStyle.ACTION_MAIN),
            note = NEEDS_PATH,
        ),
        Emulator(
            "seedlessds", "SeedlessDS",
            listOf(t("com.seedlessds.app", ".LaunchGame")),
            pathOnly("rom_path", LaunchStyle.ACTION_MAIN),
            note = NEEDS_PATH,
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
            note = "Versi modifikasi Dolphin untuk HP kelas menengah. " + OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "dolphin_mmjr2", "Dolphin MMJR2",
            listOf(t("org.dolphinemu.mmjr", "org.dolphinemu.dolphinemu.ui.main.MainActivity")),
            direct(sendData = false, uriExtra = "AutoStartFile"),
            note = "Lanjutan MMJR, sudah tidak dikembangkan lagi. " + OUTSIDE_STORE,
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
            note = OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "eden", "Eden",
            listOf(
                t("dev.eden.eden_emulator", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
                t("dev.legacy.eden_emulator", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
            ),
            direct("android.nfc.action.TECH_DISCOVERED"),
            note = "Pasang dari eden-emu.dev. Kunci prod.keys dan firmware diatur di dalam Eden.",
            onPlayStore = false,
        ),
        Emulator(
            "eden_nightly", "Eden Nightly",
            listOf(
                t("dev.eden.eden_emulator.nightly", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
                t("dev.legacy.eden_emulator.nightly", "org.yuzu.yuzu_emu.activities.EmulationActivity"),
            ),
            direct("android.nfc.action.TECH_DISCOVERED"),
            note = "Versi uji Eden yang lebih baru tapi bisa kurang stabil. " + OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "kenjinx", "Kenji-NX",
            listOf(t("org.kenjinx.android", ".MainActivity")),
            direct("org.kenjinx.android.LAUNCH_GAME", sendData = false, uriExtra = "bootPath"),
            note = "Turunan Ryujinx. " + OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "skyline", "Skyline",
            listOf(t("skyline.emu", "emu.skyline.EmulationActivity")),
            direct(),
            note = "Sudah berhenti dikembangkan, banyak game tidak jalan. " + OUTSIDE_STORE,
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
            note = "Pasang dari situs resmi atau GitHub Azahar.",
            onPlayStore = false,
        ),
        Emulator(
            "azaharplus", "AzaharPlus",
            listOf(t("io.github.azaharplus.android", CITRA_ACTIVITY)),
            direct(),
            note = OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "citra", "Citra / Citra Canary",
            listOf(
                t("org.citra.citra_emu", CITRA_ACTIVITY),
                t("org.citra.citra_emu.canary", CITRA_ACTIVITY),
            ),
            direct(),
            note = "Sudah berhenti dikembangkan. Azahar adalah penerusnya.",
            onPlayStore = false,
        ),
        Emulator(
            "citra_mmj", "Citra MMJ",
            listOf(t("org.citra.emu", ".ui.EmulationActivity")),
            pathOnly("GamePath", LaunchStyle.ACTION_MAIN),
            note = NEEDS_PATH + " " + OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "mandarine", "Mandarine",
            listOf(t("io.github.mandarine3ds.mandarine", ".activities.EmulationActivity")),
            direct(),
            note = OUTSIDE_STORE,
            onPlayStore = false,
        ),
        Emulator(
            "panda3ds", "Panda3DS",
            listOf(t("com.panda3ds.pandroid", ".app.MainActivity")),
            direct(),
            note = OUTSIDE_STORE,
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
            "chooser", "Pilih aplikasi tiap kali main",
            emptyList(),
            LaunchStyle.Chooser,
            note = "Android menampilkan aplikasi yang bisa membuka file ini.",
        ),
    )

    val allPackages: Set<String> = list.flatMap { it.packages }.toSet()

    fun byId(id: String): Emulator? = list.firstOrNull { it.id == id }
}
