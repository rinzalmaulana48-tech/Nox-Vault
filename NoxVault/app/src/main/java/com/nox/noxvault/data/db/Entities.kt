package com.nox.noxvault.data.db

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing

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
    // Sejak versi 4
    /** Tautan trailer (YouTube) dari LaunchBox. */
    val videoUrl: String? = null,
    /** Video pratinjau pilihan pengguna (URI file). */
    val customVideo: String? = null,
    /** Alamat game di LaunchBox, misalnya "48-kami". */
    val launchboxPath: String? = null,
    /** ID game di GameTDB, misalnya "RMCE01". */
    val gametdbId: String? = null,
    /** Versi daftar sumber gambar saat terakhir dicari. Naik kalau ada sumber baru. */
    @ColumnInfo(defaultValue = "0") val artVersion: Int = 0,
    // Sejak versi 5: logo judul
    /** Logo judul yang ditemukan otomatis (URL, PNG transparan). */
    val logoUrl: String? = null,
    /** Logo pilihan pengguna (URI galeri atau URL online), mengalahkan logoUrl. */
    val customLogo: String? = null,
    /** Game ini selalu memakai judul teks walau tampilan logo aktif. */
    @ColumnInfo(defaultValue = "0") val hideLogo: Boolean = false,
    // Sejak versi 6
    /** Title ID game PS Vita (misalnya "PCSE00120") untuk Vita3K. */
    val titleId: String? = null,
    // Sejak versi 7: nama dan posisi gambar pilihan pengguna
    /** Nama yang diketik pengguna. Selama terisi, pemindaian ulang tidak mengganti judul. */
    val customTitle: String? = null,
    @ColumnInfo(defaultValue = "1") val coverZoom: Float = 1f,
    @ColumnInfo(defaultValue = "0") val coverX: Float = 0f,
    @ColumnInfo(defaultValue = "0") val coverY: Float = 0f,
    @ColumnInfo(defaultValue = "1") val bgZoom: Float = 1f,
    @ColumnInfo(defaultValue = "0") val bgX: Float = 0f,
    @ColumnInfo(defaultValue = "0") val bgY: Float = 0f,
    @ColumnInfo(defaultValue = "1") val logoZoom: Float = 1f,
    @ColumnInfo(defaultValue = "-1") val logoX: Float = -1f,
    @ColumnInfo(defaultValue = "0") val logoY: Float = 0f,
) {
    val coverFrame: Framing get() = Framing(coverZoom, coverX, coverY)
    val bgFrame: Framing get() = Framing(bgZoom, bgX, bgY)
    val logoFrame: Framing get() = Framing(logoZoom, logoX, logoY)
    fun frame(kind: FrameKind): Framing = when (kind) {
        FrameKind.COVER -> coverFrame
        FrameKind.BACKGROUND -> bgFrame
        FrameKind.LOGO -> logoFrame
    }

    val cover: String? get() = customCover ?: coverUrl
    /** Logo yang dipakai, null kalau game ini memakai judul teks. */
    val logo: String? get() = if (hideLogo) null else customLogo ?: logoUrl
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

/** Koleksi buatan pengguna, tampil sebagai tab di beranda. */
@Entity(tableName = "collections")
data class CollectionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val name: String,
    val createdAt: Long,
)

/** Game di dalam koleksi. Sengaja tanpa foreign key: upsert REPLACE pada games akan ikut menghapus baris ini. */
@Entity(
    tableName = "collection_games",
    primaryKeys = ["collectionId", "gameId"],
    indices = [Index("gameId")],
)
data class CollectionGameEntity(
    val collectionId: Long,
    val gameId: Long,
    val addedAt: Long,
)

/** Satu kali main: dari game dibuka sampai kembali ke NoxVault. Untuk statistik harian. */
@Entity(tableName = "play_sessions", indices = [Index("gameId"), Index("startedAt")])
data class PlaySessionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val gameId: Long,
    val startedAt: Long,
    val minutes: Long,
)

/** Game di RetroAchievements yang cocok dengan game di koleksi, dan progres achievement pengguna. */
@Entity(tableName = "ra_games")
data class RaGameEntity(
    @PrimaryKey val gameId: Long,
    val raId: Long,
    val raTitle: String,
    val icon: String?,
    val total: Int,
    val earned: Int,
    val earnedHardcore: Int,
    val updatedAt: Long,
)
