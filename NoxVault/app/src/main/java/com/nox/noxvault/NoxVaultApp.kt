package com.nox.noxvault

import android.app.Application
import com.nox.noxvault.art.ArtRepository
import com.nox.noxvault.audio.MusicPlayer
import com.nox.noxvault.audio.SoundFx
import com.nox.noxvault.data.AppIconCache
import com.nox.noxvault.data.GameRepository
import com.nox.noxvault.data.InstalledApps
import com.nox.noxvault.data.RomScanner
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.launch.GameLauncher
import com.nox.noxvault.settings.AppSettings

class NoxVaultApp : Application(), androidx.work.Configuration.Provider {
    val container: AppContainer by lazy { AppContainer(this) }

    // WorkManager bisa menyala sendiri kapan pun dibutuhkan, termasuk saat tes.
    override val workManagerConfiguration: androidx.work.Configuration
        get() = androidx.work.Configuration.Builder().setMinimumLoggingLevel(android.util.Log.WARN).build()
}

/** Penyedia dependensi sederhana. Cukup untuk ukuran aplikasi ini, tanpa Hilt. */
class AppContainer(app: Application) {
    internal val db = AppDatabase.build(app)
    val settings = AppSettings(app)
    val installedApps = InstalledApps(app)
    val repository = GameRepository(app, db, installedApps, RomScanner(app))
    val art = ArtRepository(app, db, settings)
    val launcher = GameLauncher(installedApps)
    val icons = AppIconCache(app.packageManager)
    val sfx by lazy { SoundFx(app) }
    val music by lazy { MusicPlayer(app) }
}
