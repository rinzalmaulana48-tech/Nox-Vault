package com.nox.noxvault.launch

import com.nox.noxvault.model.Emulator
import com.nox.noxvault.model.LaunchStyle
import com.nox.noxvault.rom.RomRules
import com.nox.noxvault.i18n.tr

data class RomRef(
    val documentUri: String,
    val documentId: String,
    val authority: String?,
)

/** Rencana intent yang masih murni data, supaya bisa diuji tanpa perangkat. */
data class LaunchSpec(
    val action: String,
    val packageName: String?,
    /** Activity yang dicoba berurutan. Kalau semua gagal, coba lagi dengan nama paket saja. */
    val classNames: List<String>,
    val dataUri: String?,
    val stringExtras: Map<String, String> = emptyMap(),
    val boolExtras: Map<String, Boolean> = emptyMap(),
    val categories: List<String> = emptyList(),
    val grantUri: String? = null,
    val useChooser: Boolean = false,
)

sealed interface LaunchPlan {
    data class Ready(val spec: LaunchSpec) : LaunchPlan
    data class Failed(val reason: String) : LaunchPlan
}

object LaunchPlanner {
    const val ACTION_VIEW = LaunchStyle.ACTION_VIEW
    const val ACTION_MAIN = LaunchStyle.ACTION_MAIN

    fun plan(emulator: Emulator, installedPackage: String?, rom: RomRef): LaunchPlan {
        val style = emulator.style
        if (style is LaunchStyle.Chooser) {
            return LaunchPlan.Ready(
                LaunchSpec(ACTION_VIEW, null, emptyList(), rom.documentUri, grantUri = rom.documentUri, useChooser = true),
            )
        }
        if (installedPackage == null) return LaunchPlan.Failed(tr("${emulator.name} belum terpasang.", "${emulator.name} is not installed."))
        val classes = emulator.targets.firstOrNull { it.packageName == installedPackage }?.activities.orEmpty()
        return when (style) {
            is LaunchStyle.Direct -> {
                val extras = LinkedHashMap<String, String>()
                style.uriExtra?.let { extras[it] = rom.documentUri }
                if (style.pathExtra != null) {
                    extras[style.pathExtra] = RomRules.documentIdToPath(rom.authority, rom.documentId)
                        ?: return LaunchPlan.Failed(
                            tr("${emulator.name} butuh file di memori internal atau kartu SD. Pilih folder dari penyimpanan perangkat.", "${emulator.name} needs the file in internal storage or on an SD card. Choose a folder from device storage."),
                        )
                }
                LaunchPlan.Ready(
                    LaunchSpec(
                        action = style.action,
                        packageName = installedPackage,
                        classNames = classes,
                        dataUri = if (style.sendData) rom.documentUri else null,
                        stringExtras = extras,
                        boolExtras = style.boolExtras,
                        categories = style.categories,
                        grantUri = rom.documentUri,
                    ),
                )
            }
            is LaunchStyle.RetroArch -> {
                val path = RomRules.documentIdToPath(rom.authority, rom.documentId)
                    ?: return LaunchPlan.Failed(
                        tr("RetroArch butuh file di memori internal atau kartu SD. Pilih folder dari penyimpanan perangkat.", "RetroArch needs the file in internal storage or on an SD card. Choose a folder from device storage."),
                    )
                LaunchPlan.Ready(
                    LaunchSpec(
                        action = ACTION_MAIN,
                        packageName = installedPackage,
                        classNames = classes,
                        dataUri = null,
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
