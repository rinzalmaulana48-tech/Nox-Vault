package com.nox.noxvault.data

import android.content.Context
import android.net.Uri
import androidx.room.withTransaction
import com.nox.noxvault.data.db.AppChoiceEntity
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.CollectionEntity
import com.nox.noxvault.data.db.CollectionGameEntity
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.PlatformSettingEntity
import com.nox.noxvault.data.db.PlaySessionEntity
import com.nox.noxvault.settings.AppSettings
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream
import java.util.zip.ZipOutputStream
import com.nox.noxvault.i18n.tr
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing

data class BackupSummary(val games: Int, val collections: Int, val images: Int)

data class RestoreSummary(val matched: Int, val waiting: Int, val collections: Int, val folders: List<String>)

/**
 * Cadangan NoxVault dalam satu file ZIP: backup.json (favorit, waktu main, koleksi, riwayat sesi, pilihan emulator,
 * pengaturan) ditambah gambar sampul/latar yang dipilih sendiri. Game dikenali dari platform dan nama file ROM
 * (atau nama paket Android), jadi tetap cocok walau ROM dipindah ke folder lain.
 * Data game yang belum ada saat dipulihkan disimpan dan dipasang otomatis setelah folder ROM-nya ditambahkan.
 */
class BackupManager(private val context: Context, private val db: AppDatabase, private val settings: AppSettings) {
    private val pendingFile get() = File(context.filesDir, "restore-pending.json")
    private val customDir get() = File(context.filesDir, "custom").apply { mkdirs() }

    suspend fun export(target: Uri): BackupSummary = withContext(Dispatchers.IO) {
        val games = db.gameDao().getAll()
        val byId = games.associateBy { it.id }
        val images = mutableListOf<Pair<String, ByteArray>>()
        fun image(value: String?, name: String): String? {
            if (value == null) return null
            if (value.startsWith("http")) return value
            val bytes = runCatching { context.contentResolver.openInputStream(Uri.parse(value))?.use { it.readBytes() } }.getOrNull()
                ?: return null
            val path = "images/$name"
            images += path to bytes
            return "zip:$path"
        }
        val gameArr = JSONArray()
        games.forEach { g ->
            val o = JSONObject()
                .put("key", BackupKeys.of(g))
                .put("favorite", g.isFavorite)
                .put("playMinutes", g.playMinutes)
                .put("playCount", g.playCount)
            g.lastPlayed?.let { o.put("lastPlayed", it) }
            image(g.customCover, "${g.id}-cover")?.let { o.put("cover", it) }
            image(g.customBackground, "${g.id}-background")?.let { o.put("background", it) }
            image(g.customLogo, "${g.id}-logo")?.let { o.put("logo", it) }
            if (g.hideLogo) o.put("hideLogo", true)
            g.customVideo?.takeIf { it.startsWith("http") }?.let { o.put("video", it) }
            g.customTitle?.let { o.put("title", it) }
            FrameKind.entries.forEach { kind ->
                val f = g.frame(kind)
                if (f != Framing.default(kind)) o.put("frame_${kind.name.lowercase()}", JSONArray().put(f.zoom.toDouble()).put(f.x.toDouble()).put(f.y.toDouble()))
            }
            // Simpan hanya game yang punya data pengguna.
            if (g.isFavorite || g.playMinutes > 0 || g.playCount > 0 ||
                o.has("cover") || o.has("background") ||
                o.has("logo") || g.hideLogo || o.has("title") || o.keys().asSequence().any { it.startsWith("frame_") }
            ) {
                gameArr.put(o)
            }
        }
        val members = db.collectionDao().getMembers().groupBy { it.collectionId }
        val colArr = JSONArray()
        db.collectionDao().getAll().forEach { c ->
            val keys = JSONArray()
            members[c.id].orEmpty().mapNotNull { byId[it.gameId] }.forEach { keys.put(BackupKeys.of(it)) }
            colArr.put(JSONObject().put("name", c.name).put("createdAt", c.createdAt).put("games", keys))
        }
        val sessArr = JSONArray()
        db.sessionDao().getAll().forEach { s ->
            val g = byId[s.gameId] ?: return@forEach
            sessArr.put(JSONObject().put("key", BackupKeys.of(g)).put("start", s.startedAt).put("minutes", s.minutes))
        }
        val root = JSONObject()
            .put("app", "NoxVault")
            .put("format", 1)
            .put("createdAt", System.currentTimeMillis())
            .put("games", gameArr)
            .put("collections", colArr)
            .put("sessions", sessArr)
            .put("emulators", JSONObject(db.settingDao().getAll().associate { it.platformId to it.emulatorId }))
            .put("apps", JSONObject(db.appChoiceDao().getAll().associate { it.packageName to it.included }))
            .put("folders", JSONArray(db.folderDao().getAll().map { it.label }.distinct()))
            .put("settings", JSONObject(settings.exportValues()))
        image(settings.backgroundUri.value.ifBlank { null }, "background")?.let { root.put("backgroundImage", it) }

        val out = context.contentResolver.openOutputStream(target, "wt") ?: throw IllegalStateException(tr("File cadangan tidak bisa ditulis.", "The backup file can't be written."))
        ZipOutputStream(out.buffered()).use { zip ->
            zip.putNextEntry(ZipEntry("backup.json"))
            zip.write(root.toString(2).toByteArray())
            zip.closeEntry()
            images.forEach { (path, bytes) ->
                zip.putNextEntry(ZipEntry(path))
                zip.write(bytes)
                zip.closeEntry()
            }
        }
        settings.lastBackupAt.set(System.currentTimeMillis())
        BackupSummary(gameArr.length(), colArr.length(), images.size)
    }

    suspend fun restore(source: Uri): RestoreSummary = withContext(Dispatchers.IO) {
        var json: String? = null
        val stamp = System.currentTimeMillis()
        val saved = HashMap<String, String>() // "zip:images/x" ke file:// di penyimpanan aplikasi
        val input = context.contentResolver.openInputStream(source) ?: throw IllegalStateException(tr("File tidak bisa dibuka.", "The file can't be opened."))
        ZipInputStream(input.buffered()).use { zip ->
            while (true) {
                val entry = zip.nextEntry ?: break
                val name = entry.name
                when {
                    name == "backup.json" -> json = zip.readBytes().toString(Charsets.UTF_8)
                    name.startsWith("images/") && !name.contains("..") -> {
                        val file = File(customDir, "$stamp-${name.substringAfterLast('/')}")
                        file.outputStream().use { zip.copyTo(it) }
                        saved["zip:$name"] = Uri.fromFile(file).toString()
                    }
                }
            }
        }
        val root = runCatching { JSONObject(json ?: "") }.getOrNull()
        if (root == null || root.optString("app") != "NoxVault") throw IllegalStateException(tr("Ini bukan file cadangan NoxVault.", "This is not a NoxVault backup file."))

        // Ganti referensi gambar di dalam ZIP dengan file yang baru disalin.
        fun resolve(o: JSONObject, field: String) {
            val v = o.optString(field).ifBlank { null } ?: return
            if (v.startsWith("zip:")) saved[v]?.let { o.put(field, it) } ?: o.remove(field)
        }
        val games = root.optJSONArray("games") ?: JSONArray()
        for (i in 0 until games.length()) games.getJSONObject(i).also {
            resolve(it, "cover")
            resolve(it, "background")
            resolve(it, "logo")
        }

        root.optJSONObject("settings")?.let { s -> settings.importValues(s.keys().asSequence().associateWith { s.get(it) }) }
        root.optString("backgroundImage").ifBlank { null }?.let { v ->
            (if (v.startsWith("zip:")) saved[v] else v)?.let { settings.backgroundUri.set(it) }
        }
        root.optJSONObject("emulators")?.let { e ->
            e.keys().forEach { db.settingDao().put(PlatformSettingEntity(it, e.getString(it))) }
        }
        root.optJSONObject("apps")?.let { a ->
            a.keys().forEach { db.appChoiceDao().put(AppChoiceEntity(it, a.getBoolean(it))) }
        }
        root.remove("settings")
        root.remove("emulators")
        root.remove("apps")
        val folders = root.optJSONArray("folders")?.let { arr -> (0 until arr.length()).map { arr.getString(it) } }.orEmpty()

        val result = apply(root)
        RestoreSummary(result.first, result.second, root.optJSONArray("collections")?.length() ?: 0, folders)
    }

    /** Pasang data untuk game yang sudah ada. Sisanya disimpan untuk nanti. Hasil: (cocok, menunggu). */
    private suspend fun apply(root: JSONObject): Pair<Int, Int> {
        val byKey = db.gameDao().getAll().associateBy { BackupKeys.of(it) }
        var matched = 0
        val waitingGames = JSONArray()
        val games = root.optJSONArray("games") ?: JSONArray()
        db.withTransaction {
            for (i in 0 until games.length()) {
                val o = games.getJSONObject(i)
                val g = byKey[o.getString("key")]
                if (g == null) {
                    waitingGames.put(o)
                    continue
                }
                matched++
                db.gameDao().restoreUserData(
                    g.id, o.optBoolean("favorite"), if (o.has("lastPlayed")) o.getLong("lastPlayed") else null,
                    o.optLong("playMinutes"), o.optInt("playCount"),
                    o.optString("cover").ifBlank { null }, o.optString("background").ifBlank { null },
                    o.optString("video").ifBlank { null },
                    o.optString("logo").ifBlank { null }, o.optBoolean("hideLogo"),
                )
                o.optString("title").ifBlank { null }?.let { db.gameDao().setTitle(g.id, it, it) }
                FrameKind.entries.forEach { kind ->
                    val a = o.optJSONArray("frame_${kind.name.lowercase()}") ?: return@forEach
                    val f = Framing(a.optDouble(0, 1.0).toFloat(), a.optDouble(1, 0.0).toFloat(), a.optDouble(2, 0.0).toFloat()).clamped(kind)
                    when (kind) {
                        FrameKind.COVER -> db.gameDao().setCoverFrame(g.id, f.zoom, f.x, f.y)
                        FrameKind.BACKGROUND -> db.gameDao().setBackgroundFrame(g.id, f.zoom, f.x, f.y)
                        FrameKind.LOGO -> db.gameDao().setLogoFrame(g.id, f.zoom, f.x, f.y)
                    }
                }
            }
            // Koleksi dicocokkan dari nama. Anggota yang belum ada menunggu.
            val existing = db.collectionDao().getAll().associateBy { it.name }.toMutableMap()
            val cols = root.optJSONArray("collections") ?: JSONArray()
            for (i in 0 until cols.length()) {
                val c = cols.getJSONObject(i)
                val name = c.getString("name")
                val id = existing[name]?.id ?: db.collectionDao().insert(
                    CollectionEntity(name = name, createdAt = c.optLong("createdAt", System.currentTimeMillis())),
                ).also { existing[name] = CollectionEntity(it, name, 0) }
                val keys = c.optJSONArray("games") ?: JSONArray()
                val left = JSONArray()
                for (k in 0 until keys.length()) {
                    val g = byKey[keys.getString(k)]
                    if (g != null) db.collectionDao().addMember(CollectionGameEntity(id, g.id, System.currentTimeMillis())) else left.put(keys.getString(k))
                }
                c.put("games", left)
            }
            val sessions = root.optJSONArray("sessions") ?: JSONArray()
            val waitingSessions = JSONArray()
            val known = db.sessionDao().getAll().map { it.gameId to it.startedAt }.toSet()
            val rows = mutableListOf<PlaySessionEntity>()
            for (i in 0 until sessions.length()) {
                val s = sessions.getJSONObject(i)
                val g = byKey[s.getString("key")]
                if (g == null) {
                    waitingSessions.put(s)
                } else if ((g.id to s.getLong("start")) !in known) {
                    rows += PlaySessionEntity(gameId = g.id, startedAt = s.getLong("start"), minutes = s.getLong("minutes"))
                }
            }
            if (rows.isNotEmpty()) db.sessionDao().insertAll(rows)
            root.put("sessions", waitingSessions)
        }
        root.put("games", waitingGames)
        val cols = root.optJSONArray("collections") ?: JSONArray()
        val anyMembersLeft = (0 until cols.length()).any { (cols.getJSONObject(it).optJSONArray("games")?.length() ?: 0) > 0 }
        val anyLeft = waitingGames.length() > 0 || (root.optJSONArray("sessions")?.length() ?: 0) > 0 || anyMembersLeft
        if (anyLeft) pendingFile.writeText(root.toString()) else pendingFile.delete()
        return matched to waitingGames.length()
    }

    /** Dipanggil setelah pemindaian: pasang data cadangan untuk game yang baru muncul. */
    suspend fun applyPending(): Int = withContext(Dispatchers.IO) {
        val file = pendingFile
        if (!file.exists()) return@withContext 0
        val root = runCatching { JSONObject(file.readText()) }.getOrNull() ?: return@withContext 0.also { file.delete() }
        apply(root).first
    }

    val hasPending: Boolean get() = pendingFile.exists()
}

object BackupKeys {
    /** Kunci yang sama di perangkat mana pun: platform dan nama file ROM, atau nama paket untuk game Android. */
    fun of(game: GameEntity): String = game.platformId + "|" + (game.packageName ?: game.fileName ?: game.title).lowercase()
}
