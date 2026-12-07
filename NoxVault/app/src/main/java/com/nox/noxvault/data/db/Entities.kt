package com.nox.noxvault.data.db

import androidx.room.ColumnInfo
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
    // Sejak versi 2: gambar dan info game
    /** Sampul yang ditemukan otomatis (URL). */
    val coverUrl: String? = null,
    /** Gambar latar yang ditemukan otomatis (URL). */
    val artUrl: String? = null,
    /** Sampul pilihan pengguna (URI galeri), mengalahkan coverUrl. */
    val customCover: String? = null,
    /** Latar pilihan pengguna untuk game ini (URI galeri). */
    val customBackground: String? = null,
    /** Tanggal rilis, detik Unix. */
    val releaseDate: Long? = null,
    val genre: String? = null,
    val developer: String? = null,
    val publisher: String? = null,
    val summary: String? = null,
    /** Kapan terakhir sampul dicari. Null = belum pernah. */
    val artCheckedAt: Long? = null,
    // Sejak versi 3: perkiraan waktu main (dari membuka game sampai kembali ke NoxVault)
    @ColumnInfo(defaultValue = "0") val playMinutes: Long = 0,
    @ColumnInfo(defaultValue = "0") val playCount: Int = 0,
) {
    val cover: String? get() = customCover ?: coverUrl
}

@Entity(tableName = "rom_folders", primaryKeys = ["treeUri", "platformId"])
data class RomFolderEntity(
    val treeUri: String,
    val platformId: String,
    val label: String,
    val lastScan: Long? = null,
    /** Subfolder di dalam treeUri tempat pemindaian dimulai (versi 3, dari deteksi otomatis). Null = akar tree. */
    val documentId: String? = null,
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
