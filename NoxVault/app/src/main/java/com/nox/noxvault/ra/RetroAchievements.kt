package com.nox.noxvault.ra

import androidx.room.withTransaction
import com.nox.noxvault.art.Http
import com.nox.noxvault.art.HttpException
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.RaGameEntity
import com.nox.noxvault.rom.RomRules
import com.nox.noxvault.settings.AppSettings
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.concurrent.TimeUnit
import com.nox.noxvault.i18n.tr

data class RaListedGame(val id: Long, val title: String, val icon: String?, val achievements: Int)

data class RaProgress(val id: Long, val title: String, val consoleId: Int, val icon: String?, val total: Int, val earned: Int, val earnedHardcore: Int)

data class RaAchievement(
    val id: Long,
    val title: String,
    val description: String,
    val points: Int,
    val badge: String,
    val earned: Boolean,
    val hardcore: Boolean,
    val order: Int,
) {
    val badgeUrl: String get() = "${RetroAchievements.MEDIA}/Badge/$badge${if (earned) "" else "_lock"}.png"
}

data class RaGameDetail(
    val id: Long,
    val title: String,
    val total: Int,
    val earned: Int,
    val earnedHardcore: Int,
    val achievements: List<RaAchievement>,
) {
    val page: String get() = "https://retroachievements.org/game/$id"
}

/** Membaca JSON dari API RetroAchievements. Dipisah dari jaringan supaya bisa dites. */
object RaParser {
    fun gameList(json: String): List<RaListedGame> {
        val arr = JSONArray(json)
        return (0 until arr.length()).map { arr.getJSONObject(it) }.map {
            RaListedGame(it.getLong("ID"), it.getString("Title"), it.optString("ImageIcon").ifBlank { null }, it.optInt("NumAchievements"))
        }
    }

    fun completion(json: String): Pair<Int, List<RaProgress>> {
        val o = JSONObject(json)
        val arr = o.optJSONArray("Results") ?: JSONArray()
        val list = (0 until arr.length()).map { arr.getJSONObject(it) }.map {
            RaProgress(
                it.getLong("GameID"), it.optString("Title"), it.optInt("ConsoleID"), it.optString("ImageIcon").ifBlank { null },
                it.optInt("MaxPossible"), it.optInt("NumAwarded"), it.optInt("NumAwardedHardcore"),
            )
        }
        return o.optInt("Total", list.size) to list
    }

    fun gameDetail(json: String): RaGameDetail {
        val o = JSONObject(json)
        val list = mutableListOf<RaAchievement>()
        o.optJSONObject("Achievements")?.let { map ->
            map.keys().forEach { k ->
                val a = map.getJSONObject(k)
                val hardcore = !a.isNull("DateEarnedHardcore") && a.optString("DateEarnedHardcore").isNotBlank()
                val soft = !a.isNull("DateEarned") && a.optString("DateEarned").isNotBlank()
                list += RaAchievement(
                    id = a.getLong("ID"),
                    title = a.optString("Title"),
                    description = a.optString("Description"),
                    points = a.optInt("Points"),
                    badge = a.optString("BadgeName"),
                    earned = soft || hardcore,
                    hardcore = hardcore,
                    order = a.optInt("DisplayOrder"),
                )
            }
        }
        list.sortWith(compareBy<RaAchievement> { !it.earned }.thenBy { it.order }.thenBy { it.id })
        return RaGameDetail(
            id = o.getLong("ID"),
            title = o.optString("Title"),
            total = o.optInt("NumAchievements", list.size),
            earned = o.optInt("NumAwardedToUser"),
            earnedHardcore = o.optInt("NumAwardedToUserHardcore"),
            achievements = list,
        )
    }

    /** Judul hack, homebrew, dan subset tidak dicocokkan dengan ROM biasa. Judul "A | B" dicoba keduanya. */
    fun matchTitles(title: String): List<String> =
        if (title.startsWith("~") || title.contains("[Subset")) emptyList() else title.split(" | ").map { it.trim() }
}

/** Akses API RetroAchievements memakai nama pengguna dan Web API Key milik pengguna. */
class RetroAchievements(private val user: String, private val key: String) {
    private fun url(endpoint: String, params: String) =
        "https://retroachievements.org/API/$endpoint.php?y=${Http.encodePath(key)}&$params"

    /** Cek akun. Mengembalikan nama pengguna yang benar, atau melempar error dengan pesan yang bisa ditampilkan. */
    fun verify(): String = try {
        JSONObject(Http.get(url("API_GetUserProfile", "u=${Http.encodePath(user)}"))).optString("User").ifBlank { user }
    } catch (e: HttpException) {
        throw IllegalStateException(if (e.code == 401 || e.code == 403) tr("Web API Key ditolak.", "The Web API Key was rejected.") else tr("Server RetroAchievements menjawab ${e.code}.", "The RetroAchievements server answered ${e.code}."))
    } catch (e: org.json.JSONException) {
        throw IllegalStateException(tr("Nama pengguna tidak ditemukan.", "Username not found."))
    }

    fun gameList(consoleId: Int): String = Http.get(url("API_GetGameList", "i=$consoleId&f=1"))

    fun completion(): List<RaProgress> {
        val out = mutableListOf<RaProgress>()
        var offset = 0
        while (true) {
            val (total, page) = RaParser.completion(Http.get(url("API_GetUserCompletionProgress", "u=${Http.encodePath(user)}&c=500&o=$offset")))
            out += page
            offset += page.size
            if (page.isEmpty() || offset >= total) break
        }
        return out
    }

    fun gameDetail(raId: Long): RaGameDetail =
        RaParser.gameDetail(Http.get(url("API_GetGameInfoAndUserProgress", "g=$raId&u=${Http.encodePath(user)}")))

    companion object {
        const val MEDIA = "https://media.retroachievements.org"

        /** ID konsol RetroAchievements (dari rc_consoles.h). */
        val CONSOLES = mapOf(
            "psx" to 12, "ps2" to 21, "psp" to 41, "snes" to 3, "gba" to 5, "nds" to 18,
            "n64" to 2, "gc" to 16, "wii" to 19, "dc" to 40, "3ds" to 62,
            "nes" to 7, "gb" to 4, "gbc" to 6, "megadrive" to 1, "mastersystem" to 11, "gamegear" to 15, "saturn" to 39,
            "segacd" to 9, "sega32x" to 10, "arcade" to 27, "neogeo" to 27, "pce" to 8, "ngp" to 14, "wonderswan" to 53,
            "lynx" to 13, "atari2600" to 25, "virtualboy" to 28, "3do" to 43, "msx" to 29,
        )
    }
}

/** Mencocokkan game di koleksi dengan RetroAchievements dan menyimpan progres pengguna. */
class RaRepository(private val db: AppDatabase, private val settings: AppSettings, private val cacheDir: File) {
    val progress = db.raDao().observeAll()

    private fun client(): RetroAchievements? {
        val user = settings.raUser.value.trim()
        val key = settings.raKey.value.trim()
        return if (user.isEmpty() || key.isEmpty()) null else RetroAchievements(user, key)
    }

    val configured: Boolean get() = client() != null

    suspend fun verify(): String = withContext(Dispatchers.IO) {
        (client() ?: throw IllegalStateException(tr("Isi nama pengguna dan Web API Key dulu.", "Enter your username and Web API Key first."))).verify()
    }

    /** Daftar game per konsol disimpan 7 hari: isinya jarang berubah dan ukurannya besar. */
    private fun list(ra: RetroAchievements, consoleId: Int): List<RaListedGame> {
        val file = File(cacheDir, "ra-list-$consoleId.json")
        val fresh = file.exists() && System.currentTimeMillis() - file.lastModified() < TimeUnit.DAYS.toMillis(7)
        val text = if (fresh) {
            file.readText()
        } else {
            runCatching { ra.gameList(consoleId) }
                .onSuccess { file.parentFile?.mkdirs(); file.writeText(it) }
                .getOrElse { if (file.exists()) file.readText() else throw it }
        }
        return RaParser.gameList(text)
    }

    /** Hasil: jumlah game yang cocok. */
    suspend fun sync(games: List<GameEntity>): Int = withContext(Dispatchers.IO) {
        val ra = client() ?: return@withContext 0
        val progress = ra.completion().associateBy { it.id }
        val now = System.currentTimeMillis()
        val rows = mutableListOf<RaGameEntity>()
        games.groupBy { it.platformId }.forEach { (platformId, group) ->
            val consoleId = RetroAchievements.CONSOLES[platformId] ?: return@forEach
            val candidates = list(ra, consoleId).flatMap { g -> RaParser.matchTitles(g.title).map { it to g } }
            group.forEach { game ->
                val match = RomRules.bestTitleMatch(game.title, candidates) { it.first }?.second ?: return@forEach
                val p = progress[match.id]
                rows += RaGameEntity(
                    gameId = game.id, raId = match.id, raTitle = match.title, icon = match.icon,
                    total = p?.total?.takeIf { it > 0 } ?: match.achievements,
                    earned = p?.earned ?: 0, earnedHardcore = p?.earnedHardcore ?: 0, updatedAt = now,
                )
            }
        }
        db.withTransaction {
            db.raDao().clear()
            db.raDao().putAll(rows)
        }
        settings.raLastSync.set(now)
        rows.size
    }

    suspend fun detail(raId: Long): RaGameDetail = withContext(Dispatchers.IO) {
        (client() ?: throw IllegalStateException(tr("Akun RetroAchievements belum diisi.", "No RetroAchievements account set up yet."))).gameDetail(raId)
    }

    suspend fun disconnect() {
        db.raDao().clear()
        settings.raKey.set("")
        settings.raLastSync.set(0L)
    }
}
