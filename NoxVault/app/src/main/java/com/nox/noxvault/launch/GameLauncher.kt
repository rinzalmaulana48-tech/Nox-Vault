package com.nox.noxvault.launch

import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.Settings
import com.nox.noxvault.data.InstalledApps
import com.nox.noxvault.model.Emulator
import com.nox.noxvault.i18n.tr

sealed interface LaunchResult {
    data object Started : LaunchResult
    data class Failed(val message: String) : LaunchResult
}

/** Mengubah LaunchSpec menjadi Intent dan menjalankannya. */
class GameLauncher(private val apps: InstalledApps) {

    fun installedPackage(emulator: Emulator): String? = emulator.packages.firstOrNull { apps.isInstalled(it) }

    fun launchApp(context: Context, packageName: String): LaunchResult {
        val intent = context.packageManager.getLaunchIntentForPackage(packageName)
            ?: return LaunchResult.Failed(tr("Game ini tidak bisa dibuka. Mungkin sudah dihapus.", "This game can't be opened. It may have been deleted."))
        return start(context, listOf(intent))
    }

    fun launchRom(context: Context, spec: LaunchSpec): LaunchResult {
        val uri = spec.grantUri?.let(Uri::parse)
        val mime = uri?.let { context.contentResolver.getType(it) } ?: "application/octet-stream"

        fun build(className: String?): Intent = Intent(spec.action).apply {
            val data = spec.dataUri?.let(Uri::parse)
            if (data != null) setDataAndType(data, mime)
            spec.categories.forEach { addCategory(it) }
            spec.stringExtras.forEach { (k, v) -> putExtra(k, v) }
            spec.boolExtras.forEach { (k, v) -> putExtra(k, v) }
            spec.arrayExtras.forEach { (k, v) -> putExtra(k, v.toTypedArray()) }
            if (uri != null) {
                // ClipData ikut membawa izin baca, juga untuk emulator yang menerima URI lewat extra.
                clipData = ClipData.newRawUri("rom", uri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            if (spec.packageName != null) {
                if (className != null) setClassName(spec.packageName, className) else setPackage(spec.packageName)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            }
        }

        if (spec.useChooser) {
            return start(context, listOf(Intent.createChooser(build(null), tr("Buka game dengan", "Open game with"))))
        }
        val attempts = spec.classNames.map { build(it) } + build(null)
        return start(context, attempts)
    }

    fun openStore(context: Context, packageName: String) {
        val market = Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=$packageName"))
        val web = Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=$packageName"))
        start(context, listOf(market, web))
    }

    fun openAppInfo(context: Context, packageName: String) {
        start(context, listOf(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName"))))
    }

    private fun start(context: Context, intents: List<Intent>): LaunchResult {
        for (intent in intents) {
            try {
                context.startActivity(intent)
                return LaunchResult.Started
            } catch (_: ActivityNotFoundException) {
                continue
            } catch (e: SecurityException) {
                return LaunchResult.Failed(tr("Android menolak membuka aplikasi ini.", "Android refused to open this app."))
            }
        }
        return LaunchResult.Failed(tr("Tidak ada aplikasi yang bisa membuka game ini.", "No app can open this game."))
    }
}
