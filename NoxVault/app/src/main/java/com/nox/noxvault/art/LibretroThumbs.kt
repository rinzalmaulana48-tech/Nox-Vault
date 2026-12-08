package com.nox.noxvault.art

import com.nox.noxvault.model.Platform
import com.nox.noxvault.rom.RomRules
import org.json.JSONObject
import java.io.File
import java.util.concurrent.TimeUnit

data class FoundArt(
    val cover: String? = null,
    val background: String? = null,
    val releaseDate: Long? = null,
    val genre: String? = null,
    val developer: String? = null,
    val publisher: String? = null,
    val summary: String? = null,
    /** Tautan trailer, dari LaunchBox. */
    val video: String? = null,
    val launchboxPath: String? = null,
    val gametdbId: String? = null,
    /** Logo judul transparan (Clear Logo LaunchBox atau logo SteamGridDB). */
    val logo: String? = null,
) {
    fun mergeMissing(other: FoundArt?): FoundArt = if (other == null) this else FoundArt(
        cover ?: other.cover, background ?: other.background, releaseDate ?: other.releaseDate,
        genre ?: other.genre, developer ?: other.developer, publisher ?: other.publisher, summary ?: other.summary,
        video ?: other.video, launchboxPath ?: other.launchboxPath, gametdbId ?: other.gametdbId,
        logo ?: other.logo,
    )

    /** Masih ada bagian kosong yang bisa diisi sumber berikutnya. */
    val incomplete: Boolean get() = cover == null || background == null || summary == null || genre == null
}

/**
 * Sampul dari proyek libretro-thumbnails di GitHub (gratis, tanpa kunci API).
 * Daftar nama gambar per platform diunduh sekali lewat GitHub API lalu disimpan 14 hari,
 * supaya nama ROM bisa dicocokkan walau penulisannya sedikit berbeda.
 */
class LibretroThumbs(private val cacheDir: File) {
    private val memory = HashMap<String, Set<String>>()

    fun find(platform: Platform, fileName: String, title: String): FoundArt? {
        val repo = platform.libretroRepo ?: return null
        val names = index(repo)
        val match = if (names != null) {
            RomRules.bestLibretroMatch(fileName, title, names)
        } else {
            guess(repo, fileName, title)
        } ?: return null
        val cover = url(repo, "Named_Boxarts", match)
        val snap = url(repo, "Named_Snaps", match).takeIf { Http.exists(it) }
            ?: url(repo, "Named_Titles", match).takeIf { Http.exists(it) }
        return FoundArt(cover = cover, background = snap)
    }

    private fun url(repo: String, folder: String, name: String) =
        "$RAW/$repo/master/$folder/${Http.encodePath(RomRules.libretroFileName(name))}.png"

    /** Tanpa daftar nama (misalnya batas GitHub API habis): coba beberapa nama yang paling umum. */
    private fun guess(repo: String, fileName: String, title: String): String? {
        val base = RomRules.libretroFileName(fileName.substringBeforeLast('.', fileName))
        val candidates = listOf(base, "$title (USA)", "$title (World)", "$title (USA, Europe)", "$title (Europe)", "$title (Japan)")
        return candidates.distinct().firstOrNull { Http.exists(url(repo, "Named_Boxarts", it)) }
    }

    @Synchronized
    private fun index(repo: String): Set<String>? {
        memory[repo]?.let { return it }
        val file = File(cacheDir, "libretro-$repo.txt")
        val fresh = file.exists() && System.currentTimeMillis() - file.lastModified() < TimeUnit.DAYS.toMillis(14)
        if (fresh) return file.readLines().toSet().also { memory[repo] = it }
        return try {
            val root = JSONObject(Http.get("$API/$repo/git/trees/master", GITHUB_HEADERS)).getJSONArray("tree")
            val sha = (0 until root.length()).map { root.getJSONObject(it) }
                .firstOrNull { it.getString("path") == "Named_Boxarts" }?.getString("sha") ?: return null
            val tree = JSONObject(Http.get("$API/$repo/git/trees/$sha", GITHUB_HEADERS)).getJSONArray("tree")
            val names = (0 until tree.length()).map { tree.getJSONObject(it).getString("path") }
                .filter { it.endsWith(".png") }
                .map { it.removeSuffix(".png") }
            file.parentFile?.mkdirs()
            file.writeText(names.joinToString("\n"))
            names.toSet().also { memory[repo] = it }
        } catch (e: Exception) {
            // Daftar lama tetap lebih baik daripada tidak ada.
            if (file.exists()) file.readLines().toSet().also { memory[repo] = it } else null
        }
    }

    private companion object {
        const val RAW = "https://raw.githubusercontent.com/libretro-thumbnails"
        const val API = "https://api.github.com/repos/libretro-thumbnails"
        val GITHUB_HEADERS = mapOf("Accept" to "application/vnd.github+json")
    }
}
