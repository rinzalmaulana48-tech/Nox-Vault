package com.nox.noxvault.model

/** Satu nama paket emulator beserta activity yang dicoba berurutan. */
data class Target(val packageName: String, val activities: List<String>)

/** Cara sebuah emulator menerima file game. */
sealed interface LaunchStyle {
    /**
     * Intent biasa. URI file dikirim sebagai data (kalau sendData) dan/atau di extra uriExtra.
     * Pola tiap emulator mengikuti konfigurasi Android ES-DE (lisensi MIT).
     */
    data class Direct(
        val action: String = ACTION_VIEW,
        val sendData: Boolean = true,
        val uriExtra: String? = null,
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

    val list = listOf(
        // PlayStation
        Emulator(
            "duckstation", "DuckStation",
            listOf(Target("com.github.stenzek.duckstation", listOf("com.github.stenzek.duckstation.EmulationActivity"))),
            LaunchStyle.Direct(
                action = LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath",
                boolExtras = mapOf("resumeState" to false),
            ),
        ),
        ra("retroarch_psx", "PCSX ReARMed", "pcsx_rearmed"),
        Emulator(
            "nethersx2", "NetherSX2 / AetherSX2",
            listOf(Target("xyz.aethersx2.android", listOf("xyz.aethersx2.android.EmulationActivity"))),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "bootPath"),
            note = "Tidak ada di Play Store. Pasang dari sumber resminya.",
            onPlayStore = false,
        ),
        Emulator(
            "armsx2", "ARMSX2",
            listOf(
                Target("come.nanodata.armsx2", listOf("com.armsx2.MainActivity", "kr.co.iefriends.pcsx2.MainActivity")),
                Target("com.armsx2", listOf("com.armsx2.MainActivity")),
                Target("com.armsx2.nightly", listOf("com.armsx2.MainActivity")),
            ),
            direct(),
            note = "Tidak ada di Play Store. Pasang dari rilis GitHub ARMSX2.",
            onPlayStore = false,
        ),
        Emulator(
            "ppsspp", "PPSSPP",
            listOf(
                Target("org.ppsspp.ppsspp", listOf("org.ppsspp.ppsspp.PpssppActivity")),
                Target("org.ppsspp.ppssppgold", listOf("org.ppsspp.ppsspp.PpssppActivity")),
            ),
            direct(),
        ),
        // Nintendo
        ra("retroarch_snes", "Snes9x", "snes9x"),
        Emulator(
            "snes9x_ex", "Snes9x EX+",
            listOf(Target("com.explusalpha.Snes9xPlus", listOf("com.imagine.BaseActivity"))),
            direct(),
        ),
        Emulator(
            "pizzaboy", "Pizza Boy GBA",
            listOf(
                Target("it.dbtecno.pizzaboygba", listOf("it.dbtecno.pizzaboygba.MainActivity")),
                Target("it.dbtecno.pizzaboygbapro", listOf("it.dbtecno.pizzaboygbapro.MainActivity")),
            ),
            direct(LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "rom_uri"),
        ),
        Emulator(
            "myboy", "My Boy!",
            listOf(Target("com.fastemulator.gba", listOf("com.fastemulator.gba.EmulatorActivity"))),
            direct(),
        ),
        ra("retroarch_gba", "mGBA", "mgba"),
        Emulator(
            "melonds", "melonDS",
            listOf(
                Target("me.magnum.melonds", listOf("me.magnum.melonds.ui.emulator.EmulatorActivity")),
                Target("me.magnum.melondualds", listOf("me.magnum.melonds.ui.emulator.EmulatorActivity")),
            ),
            direct("me.magnum.melonds.LAUNCH_ROM", sendData = false, uriExtra = "uri"),
        ),
        Emulator(
            "drastic", "DraStic",
            listOf(Target("com.dsemu.drastic", listOf("com.dsemu.drastic.DraSticActivity"))),
            direct(),
        ),
        ra("retroarch_nds", "melonDS DS", "melondsds"),
        Emulator(
            "m64plus_fz", "M64Plus FZ",
            listOf(
                Target("org.mupen64plusae.v3.fzurita", listOf("paulscode.android.mupen64plusae.SplashActivity")),
                Target("org.mupen64plusae.v3.fzurita.pro", listOf("paulscode.android.mupen64plusae.SplashActivity")),
            ),
            direct(),
        ),
        ra("retroarch_n64", "Mupen64Plus-Next", "mupen64plus_next_gles3"),
        Emulator(
            "dolphin", "Dolphin",
            listOf(Target("org.dolphinemu.dolphinemu", listOf("org.dolphinemu.dolphinemu.ui.main.TvMainActivity"))),
            LaunchStyle.Direct(
                action = LaunchStyle.ACTION_MAIN, sendData = false, uriExtra = "AutoStartFile",
                categories = listOf("android.intent.category.LEANBACK_LAUNCHER"),
            ),
        ),
        Emulator(
            "azahar", "Azahar",
            listOf(
                Target("org.azahar_emu.azahar", listOf("org.citra.citra_emu.activities.EmulationActivity")),
                Target("io.github.lime3ds.android", listOf("org.citra.citra_emu.activities.EmulationActivity")),
            ),
            direct(),
            note = "Pasang dari situs resmi atau GitHub Azahar.",
            onPlayStore = false,
        ),
        // Sega
        Emulator(
            "redream", "Redream",
            listOf(Target("io.recompiled.redream", listOf("io.recompiled.redream.MainActivity"))),
            direct(),
        ),
        Emulator(
            "flycast", "Flycast",
            listOf(Target("com.flycast.emulator", listOf("com.flycast.emulator.MainActivity", "com.reicast.emulator.MainActivity"))),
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
