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

    @Query("UPDATE games SET lastPlayed = :time WHERE id = :id")
    suspend fun markPlayed(id: Long, time: Long)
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
