package com.nox.noxvault.work

import android.content.Context
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import androidx.work.workDataOf
import com.nox.noxvault.NoxVaultApp
import java.util.concurrent.TimeUnit

object Jobs {
    const val ART = "art"
    const val SCAN = "scan"
    private const val SCAN_PERIODIC = "scan-periodic"

    /** Cari sampul untuk game yang belum punya. Kalau sedang berjalan, antre di belakangnya. */
    fun fetchArt(context: Context) {
        val request = OneTimeWorkRequestBuilder<ArtWorker>()
            .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
            .build()
        WorkManager.getInstance(context).enqueueUniqueWork(ART, ExistingWorkPolicy.APPEND_OR_REPLACE, request)
    }

    fun scanNow(context: Context) {
        WorkManager.getInstance(context)
            .enqueueUniqueWork(SCAN, ExistingWorkPolicy.KEEP, OneTimeWorkRequestBuilder<ScanWorker>().build())
    }

    /** Pindai ulang semua folder ROM setiap 12 jam, walau aplikasi tidak dibuka. */
    fun schedulePeriodicScan(context: Context) {
        val request = PeriodicWorkRequestBuilder<ScanWorker>(12, TimeUnit.HOURS)
            .setConstraints(Constraints.Builder().setRequiresBatteryNotLow(true).build())
            .build()
        WorkManager.getInstance(context)
            .enqueueUniquePeriodicWork(SCAN_PERIODIC, ExistingPeriodicWorkPolicy.KEEP, request)
    }
}

class ScanWorker(context: Context, params: WorkerParameters) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val container = (applicationContext as NoxVaultApp).container
        val repo = container.repository
        runCatching { repo.refreshAndroidGames() }
        repo.platformsWithFolders().forEach { runCatching { repo.scanPlatform(it) } }
        runCatching { container.backup.applyPending() }
        container.settings.lastScanAt.set(System.currentTimeMillis())
        Jobs.fetchArt(applicationContext)
        return Result.success()
    }
}

class ArtWorker(context: Context, params: WorkerParameters) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val art = (applicationContext as NoxVaultApp).container.art
        return try {
            art.fetchPending { done, total -> setProgress(workDataOf("done" to done, "total" to total)) }
            Result.success()
        } catch (e: Exception) {
            Result.retry()
        }
    }
}
