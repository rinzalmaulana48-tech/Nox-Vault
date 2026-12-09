package com.nox.noxvault.data

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.DocumentsContract
import androidx.room.withTransaction
import com.nox.noxvault.data.db.AppChoiceEntity
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.CollectionEntity
import com.nox.noxvault.data.db.CollectionGameEntity
import com.nox.noxvault.data.db.PlaySessionEntity
import com.nox.noxvault.art.ArtRepository
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.PlatformSettingEntity
import com.nox.noxvault.data.db.RomFolderEntity
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.rom.RomRules
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.withContext

data class ScanOutcome(val found: Int, val failedFolders: List<String>)

/** Subfolder yang namanya cocok dengan satu konsol, hasil deteksi otomatis. */
data class DetectedFolder(val platformId: String, val documentId: String, val name: String)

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
            existing[app.packageName]?.let { it.copy(title = it.customTitle ?: app.label) } ?: GameEntity(
                platformId = Platforms.ANDROID_ID,
                sourceKey = app.packageName,
                title = app.label,
                packageName = app.packageName,
                addedAt = now,
            )
        }
        val keep = rows.map { it.sourceKey }.toSet()
        val gone = existing.values.filter { it.sourceKey !in keep }.map { it.id }
        // Hanya tulis yang berubah. Tiap tulisan memicu daftar game dibaca ulang dan layar digambar ulang.
        val changed = rows.filter { existing[it.sourceKey] != it }
        if (changed.isEmpty() && gone.isEmpty()) return@withContext
        db.withTransaction {
            if (changed.isNotEmpty()) games.upsertAll(changed)
            if (gone.isNotEmpty()) {
                games.deleteIds(gone)
                cleanOrphans()
            }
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

    /**
     * Baca subfolder langsung di bawah folder yang dipilih, lalu cocokkan namanya dengan konsol.
     * Kalau folder yang dipilih sendiri bernama konsol (misalnya ROMs/psp), folder itu yang dipakai.
     */
    suspend fun detectConsoleFolders(treeUri: Uri): List<DetectedFolder> = withContext(Dispatchers.IO) {
        context.contentResolver.takePersistableUriPermission(treeUri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
        val rootId = DocumentsContract.getTreeDocumentId(treeUri)
        val rootName = rootId.substringAfterLast('/').substringAfterLast(':')
        RomRules.platformForFolder(rootName)?.let { return@withContext listOf(DetectedFolder(it, rootId, rootName)) }
        scanner.childFolders(treeUri)
            .mapNotNull { (id, name) -> RomRules.platformForFolder(name)?.let { DetectedFolder(it, id, name) } }
            .distinctBy { it.platformId }
            .sortedBy { d -> Platforms.consoles.indexOfFirst { it.id == d.platformId } }
    }

    /** Simpan folder hasil deteksi. Pemindaiannya dijalankan pemanggil per konsol. */
    suspend fun addDetected(treeUri: Uri, found: List<DetectedFolder>) {
        withContext(Dispatchers.IO) {
            val rootId = DocumentsContract.getTreeDocumentId(treeUri)
            found.forEach { d ->
                folderDao.put(
                    RomFolderEntity(
                        treeUri.toString(), d.platformId, RomRules.folderLabel(d.documentId),
                        documentId = d.documentId.takeIf { it != rootId },
                    ),
                )
            }
        }
    }

    /** Lepas izin folder yang tidak dipakai lagi (misalnya hasil deteksi yang tidak berisi konsol). */
    suspend fun releaseIfUnused(treeUri: Uri) = withContext(Dispatchers.IO) {
        if (folderDao.countByUri(treeUri.toString()) == 0) {
            runCatching { context.contentResolver.releasePersistableUriPermission(treeUri, Intent.FLAG_GRANT_READ_URI_PERMISSION) }
        }
    }

    suspend fun removeFolder(folder: RomFolderEntity) = withContext(Dispatchers.IO) {
        db.withTransaction {
            games.deleteByFolder(folder.platformId, folder.treeUri)
            folderDao.delete(folder)
            cleanOrphans()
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
                scanner.scan(Uri.parse(folder.treeUri), platform, folder.documentId).forEach { found += folder to it }
            } catch (e: Exception) {
                failed += folder
            }
        }
        val readable = folders.map { it.treeUri }.toSet() - failed.map { it.treeUri }.toSet()
        val known = folders.map { it.treeUri }.toSet()
        val existing = games.byPlatform(platformId).associateBy { it.sourceKey }
        val now = System.currentTimeMillis()
        val rows = found.distinctBy { it.second.documentUri }.map { (folder, rom) ->
            val old = existing[rom.documentUri]
            // PS Vita: Title ID (dan judul dari param.sfo) dibaca sekali saat file pertama kali ditemukan
            // atau ukurannya berubah, supaya pemindaian ulang tetap cepat.
            val vita = if (platform.usesTitleId && (old == null || old.titleId == null || old.sizeBytes != rom.sizeBytes || old.fileName != rom.fileName)) {
                scanner.vitaInfo(rom.documentUri, rom.fileName)
            } else {
                null
            }
            val title = old?.customTitle
                ?: vita?.title
                ?: if (platform.usesTitleId && old != null && old.fileName == rom.fileName) old.title else RomRules.cleanTitle(rom.fileName, rom.parentName)
            val titleId = vita?.titleId ?: old?.titleId
            old?.copy(
                title = title, romDocId = rom.documentId, fileName = rom.fileName,
                sizeBytes = rom.sizeBytes, folderUri = folder.treeUri, titleId = titleId,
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
                titleId = titleId,
            )
        }
        val keep = rows.map { it.sourceKey }.toSet()
        val gone = existing.values
            .filter { it.sourceKey !in keep && (it.folderUri in readable || it.folderUri !in known) }
            .map { it.id }
        val changed = rows.filter { existing[it.sourceKey] != it }
        db.withTransaction {
            if (changed.isNotEmpty()) games.upsertAll(changed)
            if (gone.isNotEmpty()) {
                games.deleteIds(gone)
                cleanOrphans()
            }
            folderDao.markScanned(platformId, now)
        }
        ScanOutcome(rows.size, failed.map { it.label })
    }

    suspend fun setEmulator(platformId: String, emulatorId: String) =
        settings.put(PlatformSettingEntity(platformId, emulatorId))

    suspend fun toggleFavorite(id: Long) = games.toggleFavorite(id)

    suspend fun markPlayed(id: Long) = games.markPlayed(id, System.currentTimeMillis())

    /** Catat satu sesi main: total menit di game dan satu baris untuk statistik harian. */
    suspend fun addPlaySession(id: Long, startedAt: Long, minutes: Long) = db.withTransaction {
        games.addPlayMinutes(id, minutes)
        db.sessionDao().insert(PlaySessionEntity(gameId = id, startedAt = startedAt, minutes = minutes))
    }

    val sessions: Flow<List<PlaySessionEntity>> = db.sessionDao().observeAll()

    val pendingArt: Flow<Int> = games.observePendingArt(ArtRepository.VERSION)

    private suspend fun cleanOrphans() {
        db.collectionDao().deleteOrphans()
        db.raDao().deleteOrphans()
    }

    private fun persist(value: String?) {
        if (value != null && value.startsWith("content://")) {
            runCatching { context.contentResolver.takePersistableUriPermission(Uri.parse(value), Intent.FLAG_GRANT_READ_URI_PERMISSION) }
        }
    }

    /**
     * Simpan sampul/latar pilihan pengguna: URI galeri (izinnya dibuat permanen supaya tetap terbaca setelah restart)
     * atau alamat gambar online yang dipilih dari LaunchBox/GameTDB.
     */
    /** Gambar baru memakai posisi bawaan lagi: posisi gambar lama belum tentu cocok. */
    suspend fun setCustomImage(id: Long, value: String?, background: Boolean) = withContext(Dispatchers.IO) {
        persist(value)
        db.withTransaction {
            if (background) games.setCustomBackground(id, value) else games.setCustomCover(id, value)
            setFrameNow(id, if (background) FrameKind.BACKGROUND else FrameKind.COVER, null)
        }
    }

    suspend fun setCustomLogo(id: Long, value: String?) = withContext(Dispatchers.IO) {
        persist(value)
        db.withTransaction {
            games.setCustomLogo(id, value)
            if (value != null) games.setHideLogo(id, false)
            setFrameNow(id, FrameKind.LOGO, null)
        }
    }

    /** Simpan posisi dan ukuran gambar. null = kembali ke posisi bawaan. */
    suspend fun setFrame(id: Long, kind: FrameKind, frame: Framing?) = withContext(Dispatchers.IO) { setFrameNow(id, kind, frame) }

    private suspend fun setFrameNow(id: Long, kind: FrameKind, frame: Framing?) {
        val f = (frame ?: Framing.default(kind)).clamped(kind)
        when (kind) {
            FrameKind.COVER -> games.setCoverFrame(id, f.zoom, f.x, f.y)
            FrameKind.BACKGROUND -> games.setBackgroundFrame(id, f.zoom, f.x, f.y)
            FrameKind.LOGO -> games.setLogoFrame(id, f.zoom, f.x, f.y)
        }
    }

    /**
     * Ganti nama game. null atau teks kosong = kembali ke nama dari file atau aplikasi;
     * nama aslinya dibaca lagi saat pemindaian berikutnya.
     */
    suspend fun renameGame(game: GameEntity, name: String?) = withContext(Dispatchers.IO) {
        val clean = name?.trim()?.replace(Regex("\\s+"), " ")?.take(120)?.ifEmpty { null }
        if (clean != null) {
            games.setTitle(game.id, clean, clean)
        } else {
            val original = game.fileName?.let { RomRules.cleanTitle(it) } ?: game.title
            games.setTitle(game.id, original, null)
            if (game.titleId != null) games.clearTitleId(game.id)
        }
    }

    suspend fun setHideLogo(id: Long, hide: Boolean) = withContext(Dispatchers.IO) { games.setHideLogo(id, hide) }

    suspend fun setCustomVideo(id: Long, value: String?) = withContext(Dispatchers.IO) {
        persist(value)
        games.setCustomVideo(id, value)
    }

    // Koleksi

    val collections: Flow<List<CollectionEntity>> = db.collectionDao().observeAll()
    val collectionMembers: Flow<List<CollectionGameEntity>> = db.collectionDao().observeMembers()

    suspend fun createCollection(name: String): Long =
        db.collectionDao().insert(CollectionEntity(name = name.trim(), createdAt = System.currentTimeMillis()))

    suspend fun renameCollection(id: Long, name: String) = db.collectionDao().rename(id, name.trim())

    suspend fun deleteCollection(id: Long) = db.withTransaction {
        db.collectionDao().deleteMembers(id)
        db.collectionDao().delete(id)
    }

    suspend fun setInCollection(collectionId: Long, gameId: Long, inside: Boolean) {
        if (inside) {
            db.collectionDao().addMember(CollectionGameEntity(collectionId, gameId, System.currentTimeMillis()))
        } else {
            db.collectionDao().removeMember(collectionId, gameId)
        }
    }

    suspend fun resetArt(id: Long) = games.resetArt(id)

    suspend fun resetArtAll() = games.resetArtAll()

    suspend fun platformsWithFolders(): List<String> = Platforms.consoles.map { it.id }.filter { folderDao.byPlatform(it).isNotEmpty() }
}
