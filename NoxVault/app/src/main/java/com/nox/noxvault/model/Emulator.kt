package com.nox.noxvault.model

/** Cara sebuah emulator menerima file game. */
sealed interface LaunchStyle {
    /** ACTION_VIEW dengan URI file sebagai data intent. */
    data class ViewUri(val activityClass: String?) : LaunchStyle

    /** ACTION_MAIN dengan URI file di dalam extra string. */
    data class UriExtra(val activityClass: String, val extraKey: String) : LaunchStyle

    /** RetroArch butuh path file asli dan nama core libretro. */
    data class RetroArch(val activityClass: String, val core: String) : LaunchStyle

    /** Android menampilkan daftar aplikasi yang bisa membuka file. */
    data object Chooser : LaunchStyle
}

data class Emulator(
    val id: String,
    val name: String,
    val packages: List<String>,
    val style: LaunchStyle,
    val note: String? = null,
    val onPlayStore: Boolean = true,
)

/**
 * Daftar emulator NoxVault sendiri. Nama activity dan extra diambil dari
 * dokumentasi publik tiap emulator; setiap entri perlu diuji di perangkat asli.
 */
object Emulators {
    private const val RETROARCH_ACTIVITY = "com.retroarch.browser.retroactivity.RetroActivityFuture"
    private val retroarchPackages = listOf("com.retroarch", "com.retroarch.aarch64")

    val list = listOf(
        Emulator(
            "ppsspp", "PPSSPP",
            listOf("org.ppsspp.ppsspp", "org.ppsspp.ppssppgold"),
            LaunchStyle.ViewUri("org.ppsspp.ppsspp.PpssppActivity"),
        ),
        Emulator(
            "nethersx2", "NetherSX2 / AetherSX2",
            listOf("xyz.aethersx2.android"),
            LaunchStyle.UriExtra("xyz.aethersx2.android.EmulationActivity", "bootPath"),
            note = "Tidak ada di Play Store. Pasang dari sumber resminya.",
            onPlayStore = false,
        ),
        Emulator(
            "retroarch_snes", "RetroArch, core Snes9x",
            retroarchPackages,
            LaunchStyle.RetroArch(RETROARCH_ACTIVITY, "snes9x"),
            note = "Unduh core Snes9x dulu di RetroArch.",
        ),
        Emulator(
            "snes9x_ex", "Snes9x EX+",
            listOf("com.explusalpha.Snes9xPlus"),
            LaunchStyle.ViewUri("com.imagine.BaseActivity"),
        ),
        Emulator(
            "pizzaboy", "Pizza Boy GBA",
            listOf("it.dbtecno.pizzaboygba", "it.dbtecno.pizzaboygbapro"),
            LaunchStyle.ViewUri(null),
        ),
        Emulator(
            "retroarch_gba", "RetroArch, core mGBA",
            retroarchPackages,
            LaunchStyle.RetroArch(RETROARCH_ACTIVITY, "mgba"),
            note = "Unduh core mGBA dulu di RetroArch.",
        ),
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
