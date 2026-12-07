package com.nox.noxvault.data

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.DocumentsContract
import androidx.room.withTransaction
import com.nox.noxvault.data.db.AppChoiceEntity
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.PlatformSettingEntity
import com.nox.noxvault.data.db.RomFolderEntity
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.rom.RomRules
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.withContext

data class ScanOutcome(val found: Int, val failedFolders: List<String>)

class GameRepository(
    private val context: Context,
    private val db: AppDatabase,
    private val apps: InstalledApps,
    private val scanner: RomScanner,
) {
    private val games = db.gameDao()
    private val folderDao = db.folderDao()
    private val settings = db.settingDao()
    private val choices = db.appChoiceDao()

    val allGames: Flow<List<GameEntity>> = games.observeAll()
    val folders: Flow<List<RomFolderEntity>> = folderDao.observeAll()
    val emulatorChoices: Flow<Map<String, String>> =
        settings.observeAll().map { list -> list.associate { it.platformId to it.emulatorId } }

    suspend fun launchableApps(): List<InstalledApp> = withContext(Dispatchers.IO) { apps.launchable() }

    suspend fun appChoices(): Map<String, Boolean> =
        choices.getAll().associate { it.packageName to it.included }

    /** Game Android = aplikasi bertanda game, kecuali emulator, ditambah pilihan manual pengguna. */
    suspend fun refreshAndroidGames() = withContext(Dispatchers.IO) {
        val installed = apps.launchable()
        val chosen = appChoices()
        val wanted = installed.filter { app ->
            chosen[app.packageName] ?: (app.isGame && app.packageName !in Emulators.allPackages)
        }
        val existing = games.byPlatform(Platforms.ANDROID_ID).associateBy { it.sourceKey }
        val now = System.currentTimeMillis()
        val rows = wanted.map { app ->
            existing[app.packageName]?.copy(title = app.label) ?: GameEntity(
                platformId = Platforms.ANDROID_ID,
                sourceKey = app.packageName,
                title = app.label,
                packageName = app.packageName,
                addedAt = now,
            )
        }
        val keep = rows.map { it.sourceKey }.toSet()
        val gone = existing.values.filter { it.sourceKey !in keep }.map { it.id }
        db.withTransaction {
            if (rows.isNotEmpty()) games.upsertAll(rows)
            if (gone.isNotEmpty()) games.deleteIds(gone)
        }
    }

    suspend fun setAppIncluded(packageName: String, included: Boolean) {
        choices.put(AppChoiceEntity(packageName, included))
        refreshAndroidGames()
    }

    suspend fun addFolder(treeUri: Uri, platformId: String): ScanOutcome {
        withContext(Dispatchers.IO) {
            context.contentResolver.takePersistableUriPermission(treeUri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
            val label = RomRules.folderLabel(DocumentsContract.getTreeDocumentId(treeUri))
            folderDao.put(RomFolderEntity(treeUri.toString(), platformId, label))
        }
        return scanPlatform(platformId)
    }

    suspend fun removeFolder(folder: RomFolderEntity) = withContext(Dispatchers.IO) {
        db.withTransaction {
            games.deleteByFolder(folder.platformId, folder.treeUri)
            folderDao.delete(folder)
        }
        if (folderDao.countByUri(folder.treeUri) == 0) {
            runCatching {
                context.contentResolver.releasePersistableUriPermission(
                    Uri.parse(folder.treeUri), Intent.FLAG_GRANT_READ_URI_PERMISSION,
                )
            }
        }
    }

    /**
     * Memindai semua folder milik satu platform. Game dari folder yang gagal dibaca
     * tidak dihapus, supaya koleksi tidak hilang saat kartu SD sedang dilepas.
     */
    suspend fun scanPlatform(platformId: String): ScanOutcome = withContext(Dispatchers.IO) {
        val platform = Platforms.byId(platformId) ?: return@withContext ScanOutcome(0, emptyList())
        val folders = folderDao.byPlatform(platformId)
        val failed = mutableListOf<RomFolderEntity>()
        val found = mutableListOf<Pair<RomFolderEntity, FoundRom>>()
        for (folder in folders) {
            try {
                scanner.scan(Uri.parse(folder.treeUri), platform).forEach { found += folder to it }
            } catch (e: Exception) {
                failed += folder
            }
        }
        val readable = folders.map { it.treeUri }.toSet() - failed.map { it.treeUri }.toSet()
        val known = folders.map { it.treeUri }.toSet()
        val existing = games.byPlatform(platformId).associateBy { it.sourceKey }
        val now = System.currentTimeMillis()
        val rows = found.distinctBy { it.second.documentUri }.map { (folder, rom) ->
            val title = RomRules.cleanTitle(rom.fileName, rom.parentName)
            existing[rom.documentUri]?.copy(
                title = title, romDocId = rom.documentId, fileName = rom.fileName,
                sizeBytes = rom.sizeBytes, folderUri = folder.treeUri,
            ) ?: GameEntity(
                platformId = platformId,
                sourceKey = rom.documentUri,
                title = title,
                romUri = rom.documentUri,
                romDocId = rom.documentId,
                fileName = rom.fileName,
                sizeBytes = rom.sizeBytes,
                folderUri = folder.treeUri,
                addedAt = now,
            )
        }
        val keep = rows.map { it.sourceKey }.toSet()
        val gone = existing.values
            .filter { it.sourceKey !in keep && (it.folderUri in readable || it.folderUri !in known) }
            .map { it.id }
        db.withTransaction {
            if (rows.isNotEmpty()) games.upsertAll(rows)
            if (gone.isNotEmpty()) games.deleteIds(gone)
            folderDao.markScanned(platformId, now)
        }
        ScanOutcome(rows.size, failed.map { it.label })
    }

    suspend fun setEmulator(platformId: String, emulatorId: String) =
        settings.put(PlatformSettingEntity(platformId, emulatorId))

    suspend fun toggleFavorite(id: Long) = games.toggleFavorite(id)

    suspend fun markPlayed(id: Long) = games.markPlayed(id, System.currentTimeMillis())

    val pendingArt: Flow<Int> = games.observePendingArt()

    /** Simpan sampul/latar pilihan pengguna. Izin baca URI dibuat permanen supaya tetap terbaca setelah restart. */
    suspend fun setCustomImage(id: Long, uri: Uri?, background: Boolean) = withContext(Dispatchers.IO) {
        if (uri != null) {
            runCatching { context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) }
        }
        if (background) games.setCustomBackground(id, uri?.toString()) else games.setCustomCover(id, uri?.toString())
    }

    suspend fun resetArt(id: Long) = games.resetArt(id)

    suspend fun resetArtAll() = games.resetArtAll()

    suspend fun platformsWithFolders(): List<String> = Platforms.consoles.map { it.id }.filter { folderDao.byPlatform(it).isNotEmpty() }
}
