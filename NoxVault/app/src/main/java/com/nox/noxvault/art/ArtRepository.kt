package com.nox.noxvault.art

import android.content.Context
import androidx.room.withTransaction
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.settings.AppSettings
import java.io.File

/**
 * Mencari sampul, latar, dan info untuk game yang belum pernah dicari.
 * Urutan sumber: Libretro (konsol, tanpa kunci), SteamGridDB (kalau ada kunci), IGDB (kalau ada kunci).
 * Sumber berikutnya hanya mengisi bagian yang masih kosong.
 */
class ArtRepository(context: Context, private val db: AppDatabase, private val settings: AppSettings) {
    private val libretro = LibretroThumbs(File(context.cacheDir, "art-index"))
    private val igdb = Igdb(settings)

    suspend fun fetchPending(onProgress: suspend (done: Int, total: Int) -> Unit): Int {
        val pending = db.gameDao().needingArt()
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
                        art?.developer, art?.publisher, art?.summary, now,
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

    private fun fetch(game: GameEntity): FoundArt? {
        var art: FoundArt? = null
        val platform = Platforms.byId(game.platformId)
        if (settings.libretroOn.value && platform != null && game.fileName != null) {
            art = runCatching { libretro.find(platform, game.fileName, game.title) }.getOrNull()
        }
        val sgdbKey = settings.steamGridKey.value.trim()
        if (sgdbKey.isNotEmpty() && (art?.cover == null || art.background == null)) {
            val more = runCatching { SteamGridDb(sgdbKey).find(game.title) }.getOrNull()
            art = art?.mergeMissing(more) ?: more
        }
        if (settings.igdbClientId.value.isNotBlank() && settings.igdbSecret.value.isNotBlank()) {
            val more = runCatching { igdb.find(game.title, game.platformId) }.getOrNull()
            art = art?.mergeMissing(more) ?: more
        }
        return art
    }
}
