package com.nox.noxvault.model

/** Satu platform di rail kiri. Konsol memakai ekstensi file untuk mengenali ROM. */
data class Platform(
    val id: String,
    val name: String,
    val shortName: String,
    val extensions: Set<String>,
    val emulatorIds: List<String>,
) {
    val isAndroid: Boolean get() = id == Platforms.ANDROID_ID
}

object Platforms {
    const val ALL_ID = "all"
    const val ANDROID_ID = "android"

    val android = Platform(ANDROID_ID, "Game Android", "Android", emptySet(), emptyList())
    val psp = Platform(
        "psp", "PlayStation Portable", "PSP",
        setOf("iso", "cso", "chd", "pbp"),
        listOf("ppsspp", "chooser"),
    )
    val ps2 = Platform(
        "ps2", "PlayStation 2", "PS2",
        // .bin sengaja tidak dihitung: game bin/cue cukup diwakili file .cue.
        setOf("iso", "chd", "cso", "gz", "cue"),
        listOf("nethersx2", "chooser"),
    )
    val snes = Platform(
        "snes", "Super Nintendo", "SNES",
        setOf("sfc", "smc", "fig", "swc", "bs", "zip"),
        listOf("retroarch_snes", "snes9x_ex", "chooser"),
    )
    val gba = Platform(
        "gba", "Game Boy Advance", "GBA",
        setOf("gba", "zip"),
        listOf("pizzaboy", "retroarch_gba", "chooser"),
    )

    val consoles = listOf(psp, ps2, snes, gba)
    val all = listOf(android) + consoles

    fun byId(id: String): Platform? = all.firstOrNull { it.id == id }
}
