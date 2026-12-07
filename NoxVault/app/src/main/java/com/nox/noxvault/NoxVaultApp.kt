package com.nox.noxvault

import android.app.Application
import com.nox.noxvault.data.AppIconCache
import com.nox.noxvault.data.GameRepository
import com.nox.noxvault.data.InstalledApps
import com.nox.noxvault.data.RomScanner
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.launch.GameLauncher

class NoxVaultApp : Application() {
    val container: AppContainer by lazy { AppContainer(this) }
}

/** Penyedia dependensi sederhana. Cukup untuk ukuran aplikasi ini, tanpa Hilt. */
class AppContainer(app: Application) {
    internal val db = AppDatabase.build(app)
    val installedApps = InstalledApps(app)
    val repository = GameRepository(app, db, installedApps, RomScanner(app))
    val launcher = GameLauncher(installedApps)
    val icons = AppIconCache(app.packageManager)
}
