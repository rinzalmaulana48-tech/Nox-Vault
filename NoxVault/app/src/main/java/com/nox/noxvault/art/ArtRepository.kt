package com.nox.noxvault.art

import android.content.Context
import android.net.Uri
import androidx.room.withTransaction
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.rom.RomRules
import com.nox.noxvault.settings.AppSettings
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File

/**
 * Mencari sampul, latar, info, dan tautan trailer untuk game yang belum pernah dicari.
 * Urutan sumber: Libretro, GameTDB (GameCube, Wii, DS, 3DS), LaunchBox, SteamGridDB (kunci), IGDB (kunci).
 * Logo judul diambil dari LaunchBox (Clear Logo) atau SteamGridDB.
 * Tiap sumber hanya mengisi bagian yang masih kosong.
 */
class ArtRepository(private val context: Context, private val db: AppDatabase, private val settings: AppSettings) {
    private val libretro = LibretroThumbs(File(context.cacheDir, "art-index"))
    private val gametdb = GameTdb(File(context.cacheDir, "art-index"))
    private val launchbox = LaunchBox()
    private val igdb = Igdb(settings)

    suspend fun fetchPending(onProgress: suspend (done: Int, total: Int) -> Unit): Int {
        val pending = db.gameDao().needingArt(VERSION)
        var found = 0
        val batch = mutableListOf<Pair<GameEntity, FoundArt?>>()
        // Simpan per 8 game dalam satu transaksi: layar cukup digambar ulang sekali per kelompok.
        suspend fun flush() {
            if (batch.isEmpty()) return
            val now = System.currentTimeMillis()
            db.withTransaction {
                batch.forEach { (game, art) ->
                    db.gameDao().saveArt(
                        game.id, art?.cover, art?.background, art?.releaseDate, art?.genre,
                        art?.developer, art?.publisher, art?.summary, art?.video,
                        art?.launchboxPath, art?.gametdbId, art?.logo, now, VERSION,
                    )
                }
            }
            batch.clear()
        }
        pending.forEachIndexed { i, game ->
            onProgress(i, pending.size)
            val art = fetch(game)
            if (art?.cover != null) found++
            batch += game to art
            if (batch.size >= 8) flush()
        }
        flush()
        onProgress(pending.size, pending.size)
        return found
    }

    private fun existing(game: GameEntity) = FoundArt(
        cover = game.coverUrl, background = game.artUrl, releaseDate = game.releaseDate, genre = game.genre,
        developer = game.developer, publisher = game.publisher, summary = game.summary, video = game.videoUrl,
        launchboxPath = game.launchboxPath, gametdbId = game.gametdbId, logo = game.logoUrl,
    )

    private fun fetch(game: GameEntity): FoundArt? {
        var art = existing(game)
        val platform = Platforms.byId(game.platformId)
        if (settings.libretroOn.value && platform != null && game.fileName != null && (art.cover == null || art.background == null)) {
            art = art.mergeMissing(runCatching { libretro.find(platform, game.fileName, game.title) }.getOrNull())
        }
        if (settings.gametdbOn.value && GameTdbIds.supports(game.platformId) && art.cover == null) {
            val id = art.gametdbId ?: headerId(game)
            art = art.mergeMissing(runCatching { gametdb.find(game.platformId, game.title, id) }.getOrNull())
        }
        if (settings.launchboxOn.value && (art.incomplete || art.video == null || art.logo == null)) {
            art = art.mergeMissing(runCatching { launchbox.find(game.title, game.platformId, art.launchboxPath) }.getOrNull())
        }
        val sgdbKey = settings.steamGridKey.value.trim()
        if (sgdbKey.isNotEmpty() && (art.cover == null || art.background == null || art.logo == null)) {
            val sgdb = SteamGridDb(sgdbKey)
            art = art.mergeMissing(
                runCatching { sgdb.find(game.title, art.cover == null, art.background == null, art.logo == null) }.getOrNull(),
            )
        }
        if (settings.igdbClientId.value.isNotBlank() && settings.igdbSecret.value.isNotBlank() && art.incomplete) {
            art = art.mergeMissing(runCatching { igdb.find(game.title, game.platformId) }.getOrNull())
        }
        return art
    }

    /** ID GameTDB dari header file ROM. */
    private fun headerId(game: GameEntity): String? {
        val uri = game.romUri ?: return null
        val ext = RomRules.extensionOf(game.fileName ?: return null)
        return runCatching {
            GameTdbIds.readId(game.platformId, ext) { offset, length -> readBytes(Uri.parse(uri), offset, length) }
        }.getOrNull()
    }

    private fun readBytes(uri: Uri, offset: Long, length: Int): ByteArray? =
        context.contentResolver.openInputStream(uri)?.use { input ->
            var skipped = 0L
            while (skipped < offset) {
                val n = input.skip(offset - skipped)
                if (n <= 0) return null
                skipped += n
            }
            val out = ByteArray(length)
            var read = 0
            while (read < length) {
                val n = input.read(out, read, length - read)
                if (n < 0) return null
                read += n
            }
            out
        }

    /**
     * Semua gambar yang bisa dipilih untuk satu game: dari LaunchBox (sampul, latar, screenshot, logo)
     * dan GameTDB. Dipakai dialog "Cari gambar online" di Detail.
     */
    suspend fun onlineImages(game: GameEntity): OnlineImageResult = withContext(Dispatchers.IO) {
        val out = mutableListOf<OnlineImage>()
        var failed = false
        var path = game.launchboxPath
        try {
            if (path == null) path = launchbox.search(game.title, game.platformId)?.path
            if (path != null) out += launchbox.images(path)
        } catch (e: Exception) {
            failed = true
        }
        if (GameTdbIds.supports(game.platformId)) {
            try {
                val id = game.gametdbId ?: headerId(game) ?: GameTdbIds.bestId(game.title, game.platformId, gametdb.titles(game.platformId))
                if (id != null) out += gametdb.images(game.platformId, id)
            } catch (e: Exception) {
                failed = true
            }
        }
        OnlineImageResult(out, failed && out.isEmpty(), path?.let { "${LaunchBox.BASE}/games/details/$it" })
    }

    companion object {
        /** Naikkan kalau ada sumber baru, supaya game lama ikut dicari ulang (hanya bagian yang kosong). */
        const val VERSION = 3
    }
}

data class OnlineImageResult(val images: List<OnlineImage>, val networkError: Boolean, val launchboxPage: String?)
