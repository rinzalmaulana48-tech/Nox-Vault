package com.nox.noxvault.data.db

import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

/** Satu game. sourceKey = nama paket untuk Android, URI dokumen untuk ROM. */
@Entity(
    tableName = "games",
    indices = [Index(value = ["platformId", "sourceKey"], unique = true)],
)
data class GameEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val platformId: String,
    val sourceKey: String,
    val title: String,
    val packageName: String? = null,
    val romUri: String? = null,
    val romDocId: String? = null,
    val fileName: String? = null,
    val sizeBytes: Long? = null,
    val folderUri: String? = null,
    val isFavorite: Boolean = false,
    val lastPlayed: Long? = null,
    val addedAt: Long,
)

@Entity(tableName = "rom_folders", primaryKeys = ["treeUri", "platformId"])
data class RomFolderEntity(
    val treeUri: String,
    val platformId: String,
    val label: String,
    val lastScan: Long? = null,
)

@Entity(tableName = "platform_settings")
data class PlatformSettingEntity(
    @PrimaryKey val platformId: String,
    val emulatorId: String,
)

/** Pilihan manual pengguna: tampilkan atau sembunyikan aplikasi Android tertentu. */
@Entity(tableName = "app_choices")
data class AppChoiceEntity(
    @PrimaryKey val packageName: String,
    val included: Boolean,
)
