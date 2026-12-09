package com.nox.noxvault.data.db

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface GameDao {
    @Query("SELECT * FROM games ORDER BY title COLLATE NOCASE")
    fun observeAll(): Flow<List<GameEntity>>

    @Query("SELECT * FROM games WHERE platformId = :platformId")
    suspend fun byPlatform(platformId: String): List<GameEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertAll(rows: List<GameEntity>)

    @Query("DELETE FROM games WHERE id IN (:ids)")
    suspend fun deleteIds(ids: List<Long>)

    @Query("DELETE FROM games WHERE platformId = :platformId AND folderUri = :folderUri")
    suspend fun deleteByFolder(platformId: String, folderUri: String)

    @Query("UPDATE games SET isFavorite = NOT isFavorite WHERE id = :id")
    suspend fun toggleFavorite(id: Long)

    @Query("UPDATE games SET lastPlayed = :time, playCount = playCount + 1 WHERE id = :id")
    suspend fun markPlayed(id: Long, time: Long)

    @Query("UPDATE games SET playMinutes = playMinutes + :minutes WHERE id = :id")
    suspend fun addPlayMinutes(id: Long, minutes: Long)

    @Query("SELECT * FROM games")
    suspend fun getAll(): List<GameEntity>

    /** Belum pernah dicari, atau dicari sebelum ada sumber baru. */
    @Query("SELECT * FROM games WHERE artCheckedAt IS NULL OR artVersion < :version")
    suspend fun needingArt(version: Int): List<GameEntity>

    /** Hanya mengisi yang masih kosong. Hasil yang sudah ada tidak ditimpa sumber lain. */
    @Query(
        """UPDATE games SET coverUrl = COALESCE(coverUrl, :cover), artUrl = COALESCE(artUrl, :art),
        releaseDate = COALESCE(releaseDate, :release), genre = COALESCE(genre, :genre),
        developer = COALESCE(developer, :developer), publisher = COALESCE(publisher, :publisher),
        summary = COALESCE(summary, :summary), videoUrl = COALESCE(videoUrl, :video),
        launchboxPath = COALESCE(launchboxPath, :launchbox), gametdbId = COALESCE(gametdbId, :gametdb),
        logoUrl = COALESCE(logoUrl, :logo), artCheckedAt = :time, artVersion = :version WHERE id = :id""",
    )
    suspend fun saveArt(
        id: Long, cover: String?, art: String?, release: Long?, genre: String?,
        developer: String?, publisher: String?, summary: String?, video: String?,
        launchbox: String?, gametdb: String?, logo: String?, time: Long, version: Int,
    )

    @Query("UPDATE games SET artCheckedAt = NULL, coverUrl = NULL, artUrl = NULL, videoUrl = NULL, logoUrl = NULL")
    suspend fun resetArtAll()

    @Query("UPDATE games SET artCheckedAt = NULL, coverUrl = NULL, artUrl = NULL, videoUrl = NULL, logoUrl = NULL WHERE id = :id")
    suspend fun resetArt(id: Long)

    @Query("UPDATE games SET customVideo = :uri WHERE id = :id")
    suspend fun setCustomVideo(id: Long, uri: String?)

    /** Dari cadangan: tulis data pengguna ke game yang cocok. */
    @Query(
        """UPDATE games SET isFavorite = (isFavorite OR :favorite), lastPlayed = MAX(COALESCE(lastPlayed, 0), COALESCE(:lastPlayed, 0)),
        playMinutes = MAX(playMinutes, :minutes), playCount = MAX(playCount, :count),
        customCover = COALESCE(:cover, customCover), customBackground = COALESCE(:background, customBackground),
        customVideo = COALESCE(:video, customVideo), customLogo = COALESCE(:logo, customLogo),
        hideLogo = (hideLogo OR :hideLogo) WHERE id = :id""",
    )
    suspend fun restoreUserData(
        id: Long, favorite: Boolean, lastPlayed: Long?, minutes: Long, count: Int,
        cover: String?, background: String?, video: String?, logo: String?, hideLogo: Boolean,
    )

    @Query("UPDATE games SET customCover = :uri WHERE id = :id")
    suspend fun setCustomCover(id: Long, uri: String?)

    @Query("UPDATE games SET customBackground = :uri WHERE id = :id")
    suspend fun setCustomBackground(id: Long, uri: String?)

    @Query("UPDATE games SET customLogo = :uri WHERE id = :id")
    suspend fun setCustomLogo(id: Long, uri: String?)

    @Query("UPDATE games SET hideLogo = :hide WHERE id = :id")
    suspend fun setHideLogo(id: Long, hide: Boolean)

    @Query("UPDATE games SET title = :title, customTitle = :custom WHERE id = :id")
    suspend fun setTitle(id: Long, title: String, custom: String?)

    @Query("UPDATE games SET titleId = NULL WHERE id = :id")
    suspend fun clearTitleId(id: Long)

    @Query("UPDATE games SET coverZoom = :zoom, coverX = :x, coverY = :y WHERE id = :id")
    suspend fun setCoverFrame(id: Long, zoom: Float, x: Float, y: Float)

    @Query("UPDATE games SET bgZoom = :zoom, bgX = :x, bgY = :y WHERE id = :id")
    suspend fun setBackgroundFrame(id: Long, zoom: Float, x: Float, y: Float)

    @Query("UPDATE games SET logoZoom = :zoom, logoX = :x, logoY = :y WHERE id = :id")
    suspend fun setLogoFrame(id: Long, zoom: Float, x: Float, y: Float)

    @Query("SELECT COUNT(*) FROM games WHERE artCheckedAt IS NULL OR artVersion < :version")
    fun observePendingArt(version: Int): Flow<Int>
}

@Dao
interface FolderDao {
    @Query("SELECT * FROM rom_folders ORDER BY label COLLATE NOCASE")
    fun observeAll(): Flow<List<RomFolderEntity>>

    @Query("SELECT * FROM rom_folders")
    suspend fun getAll(): List<RomFolderEntity>

    @Query("SELECT * FROM rom_folders WHERE platformId = :platformId")
    suspend fun byPlatform(platformId: String): List<RomFolderEntity>

    @Query("SELECT COUNT(*) FROM rom_folders WHERE treeUri = :treeUri")
    suspend fun countByUri(treeUri: String): Int

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun put(folder: RomFolderEntity)

    @Delete
    suspend fun delete(folder: RomFolderEntity)

    @Query("UPDATE rom_folders SET lastScan = :time WHERE platformId = :platformId")
    suspend fun markScanned(platformId: String, time: Long)
}

@Dao
interface SettingDao {
    @Query("SELECT * FROM platform_settings")
    fun observeAll(): Flow<List<PlatformSettingEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun put(setting: PlatformSettingEntity)

    @Query("SELECT * FROM platform_settings")
    suspend fun getAll(): List<PlatformSettingEntity>
}

@Dao
interface AppChoiceDao {
    @Query("SELECT * FROM app_choices")
    suspend fun getAll(): List<AppChoiceEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun put(choice: AppChoiceEntity)
}

@Dao
interface CollectionDao {
    @Query("SELECT * FROM collections ORDER BY createdAt")
    fun observeAll(): Flow<List<CollectionEntity>>

    @Query("SELECT * FROM collection_games")
    fun observeMembers(): Flow<List<CollectionGameEntity>>

    @Query("SELECT * FROM collections ORDER BY createdAt")
    suspend fun getAll(): List<CollectionEntity>

    @Query("SELECT * FROM collection_games")
    suspend fun getMembers(): List<CollectionGameEntity>

    @Insert
    suspend fun insert(collection: CollectionEntity): Long

    @Query("UPDATE collections SET name = :name WHERE id = :id")
    suspend fun rename(id: Long, name: String)

    @Query("DELETE FROM collections WHERE id = :id")
    suspend fun delete(id: Long)

    @Query("DELETE FROM collection_games WHERE collectionId = :id")
    suspend fun deleteMembers(id: Long)

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun addMember(member: CollectionGameEntity)

    @Query("DELETE FROM collection_games WHERE collectionId = :collectionId AND gameId = :gameId")
    suspend fun removeMember(collectionId: Long, gameId: Long)

    /** Game yang sudah hilang dari koleksi utama ikut dihapus dari koleksi buatan. */
    @Query("DELETE FROM collection_games WHERE gameId NOT IN (SELECT id FROM games)")
    suspend fun deleteOrphans()
}

@Dao
interface SessionDao {
    @Insert
    suspend fun insert(session: PlaySessionEntity)

    @Insert
    suspend fun insertAll(sessions: List<PlaySessionEntity>)

    @Query("SELECT * FROM play_sessions ORDER BY startedAt")
    fun observeAll(): Flow<List<PlaySessionEntity>>

    @Query("SELECT * FROM play_sessions ORDER BY startedAt")
    suspend fun getAll(): List<PlaySessionEntity>
}

@Dao
interface RaDao {
    @Query("SELECT * FROM ra_games")
    fun observeAll(): Flow<List<RaGameEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun putAll(rows: List<RaGameEntity>)

    @Query("DELETE FROM ra_games")
    suspend fun clear()

    @Query("DELETE FROM ra_games WHERE gameId NOT IN (SELECT id FROM games)")
    suspend fun deleteOrphans()
}
