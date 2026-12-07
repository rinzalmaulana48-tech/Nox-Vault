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

    @Query("SELECT * FROM games WHERE artCheckedAt IS NULL")
    suspend fun needingArt(): List<GameEntity>

    @Query(
        """UPDATE games SET coverUrl = COALESCE(:cover, coverUrl), artUrl = COALESCE(:art, artUrl),
        releaseDate = COALESCE(:release, releaseDate), genre = COALESCE(:genre, genre),
        developer = COALESCE(:developer, developer), publisher = COALESCE(:publisher, publisher),
        summary = COALESCE(:summary, summary), artCheckedAt = :time WHERE id = :id""",
    )
    suspend fun saveArt(
        id: Long, cover: String?, art: String?, release: Long?, genre: String?,
        developer: String?, publisher: String?, summary: String?, time: Long,
    )

    @Query("UPDATE games SET artCheckedAt = NULL")
    suspend fun resetArtAll()

    @Query("UPDATE games SET artCheckedAt = NULL, coverUrl = NULL, artUrl = NULL WHERE id = :id")
    suspend fun resetArt(id: Long)

    @Query("UPDATE games SET customCover = :uri WHERE id = :id")
    suspend fun setCustomCover(id: Long, uri: String?)

    @Query("UPDATE games SET customBackground = :uri WHERE id = :id")
    suspend fun setCustomBackground(id: Long, uri: String?)

    @Query("SELECT COUNT(*) FROM games WHERE artCheckedAt IS NULL")
    fun observePendingArt(): Flow<Int>
}

@Dao
interface FolderDao {
    @Query("SELECT * FROM rom_folders ORDER BY label COLLATE NOCASE")
    fun observeAll(): Flow<List<RomFolderEntity>>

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
}

@Dao
interface AppChoiceDao {
    @Query("SELECT * FROM app_choices")
    suspend fun getAll(): List<AppChoiceEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun put(choice: AppChoiceEntity)
}
