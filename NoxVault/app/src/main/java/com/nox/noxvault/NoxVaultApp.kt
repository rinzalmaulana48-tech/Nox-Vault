package com.nox.noxvault

import android.app.Application
import coil.ImageLoader
import coil.ImageLoaderFactory
import coil.disk.DiskCache
import coil.memory.MemoryCache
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

class NoxVaultApp : Application(), androidx.work.Configuration.Provider, ImageLoaderFactory {
    val container: AppContainer by lazy { AppContainer(this) }

    /**
     * Gambar disimpan di memori dan di disk (sampai 300 MB), mengabaikan header cache server
     * yang pendek (GitHub raw hanya 5 menit), jadi sampul tidak diunduh ulang tiap dibuka.
     */
    override fun newImageLoader(): ImageLoader = ImageLoader.Builder(this)
        .memoryCache { MemoryCache.Builder(this).maxSizePercent(0.25).build() }
        .diskCache { DiskCache.Builder().directory(cacheDir.resolve("images")).maxSizeBytes(300L * 1024 * 1024).build() }
        .respectCacheHeaders(false)
        .crossfade(false)
        .build()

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
    val achievements = com.nox.noxvault.ra.RaRepository(db, settings, app.cacheDir.resolve("art-index"))
    val backup = com.nox.noxvault.data.BackupManager(app, db, settings)
    val videos = com.nox.noxvault.data.VideoIndex(app)
    val launcher = GameLauncher(installedApps)
    val icons = AppIconCache(app.packageManager)
    val sfx by lazy { SoundFx(app) }
    val music by lazy { MusicPlayer(app) }
}
