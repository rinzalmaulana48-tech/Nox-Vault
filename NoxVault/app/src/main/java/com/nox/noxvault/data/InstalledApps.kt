package com.nox.noxvault.data

import android.content.Context
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.os.Build

data class InstalledApp(val packageName: String, val label: String, val isGame: Boolean)

/** Membaca aplikasi yang punya ikon di laci aplikasi. Butuh blok <queries> di manifest. */
class InstalledApps(private val context: Context) {
    private val pm: PackageManager get() = context.packageManager

    fun launchable(): List<InstalledApp> {
        val intent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        val infos = if (Build.VERSION.SDK_INT >= 33) {
            pm.queryIntentActivities(intent, PackageManager.ResolveInfoFlags.of(0))
        } else {
            @Suppress("DEPRECATION")
            pm.queryIntentActivities(intent, 0)
        }
        return infos
            .map { it.activityInfo.applicationInfo }
            .distinctBy { it.packageName }
            .filter { it.packageName != context.packageName }
            .map { InstalledApp(it.packageName, it.loadLabel(pm).toString(), isGame(it)) }
            .sortedBy { it.label.lowercase() }
    }

    fun isInstalled(packageName: String): Boolean = try {
        if (Build.VERSION.SDK_INT >= 33) {
            pm.getPackageInfo(packageName, PackageManager.PackageInfoFlags.of(0))
        } else {
            @Suppress("DEPRECATION")
            pm.getPackageInfo(packageName, 0)
        }
        true
    } catch (_: PackageManager.NameNotFoundException) {
        false
    }

    private fun isGame(info: ApplicationInfo): Boolean {
        @Suppress("DEPRECATION")
        val legacyFlag = info.flags and ApplicationInfo.FLAG_IS_GAME != 0
        return info.category == ApplicationInfo.CATEGORY_GAME || legacyFlag
    }
}
