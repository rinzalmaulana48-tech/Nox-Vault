package com.nox.noxvault.launch

import com.nox.noxvault.model.Emulator
import com.nox.noxvault.model.LaunchStyle
import com.nox.noxvault.rom.RomRules

data class RomRef(
    val documentUri: String,
    val documentId: String,
    val authority: String?,
)

/** Rencana intent yang masih murni data, supaya bisa diuji tanpa perangkat. */
data class LaunchSpec(
    val action: String,
    val packageName: String?,
    val className: String?,
    val dataUri: String?,
    val stringExtras: Map<String, String> = emptyMap(),
    val grantUri: String? = null,
    val useChooser: Boolean = false,
)

sealed interface LaunchPlan {
    data class Ready(val spec: LaunchSpec) : LaunchPlan
    data class Failed(val reason: String) : LaunchPlan
}

object LaunchPlanner {
    const val ACTION_VIEW = "android.intent.action.VIEW"
    const val ACTION_MAIN = "android.intent.action.MAIN"

    fun plan(emulator: Emulator, installedPackage: String?, rom: RomRef): LaunchPlan {
        val style = emulator.style
        if (style is LaunchStyle.Chooser) {
            return LaunchPlan.Ready(
                LaunchSpec(ACTION_VIEW, null, null, rom.documentUri, grantUri = rom.documentUri, useChooser = true),
            )
        }
        if (installedPackage == null) return LaunchPlan.Failed("${emulator.name} belum terpasang.")
        return when (style) {
            is LaunchStyle.ViewUri -> LaunchPlan.Ready(
                LaunchSpec(ACTION_VIEW, installedPackage, style.activityClass, rom.documentUri, grantUri = rom.documentUri),
            )
            is LaunchStyle.UriExtra -> LaunchPlan.Ready(
                LaunchSpec(
                    ACTION_MAIN, installedPackage, style.activityClass, null,
                    stringExtras = mapOf(style.extraKey to rom.documentUri),
                    grantUri = rom.documentUri,
                ),
            )
            is LaunchStyle.RetroArch -> {
                val path = RomRules.documentIdToPath(rom.authority, rom.documentId)
                    ?: return LaunchPlan.Failed(
                        "RetroArch butuh file di memori internal atau kartu SD. Pilih folder dari penyimpanan perangkat.",
                    )
                LaunchPlan.Ready(
                    LaunchSpec(
                        ACTION_MAIN, installedPackage, style.activityClass, null,
                        stringExtras = mapOf(
                            "ROM" to path,
                            "LIBRETRO" to "/data/data/$installedPackage/cores/${style.core}_libretro_android.so",
                            "CONFIGFILE" to "/storage/emulated/0/Android/data/$installedPackage/files/retroarch.cfg",
                        ),
                    ),
                )
            }
            LaunchStyle.Chooser -> error("sudah ditangani di atas")
        }
    }
}
