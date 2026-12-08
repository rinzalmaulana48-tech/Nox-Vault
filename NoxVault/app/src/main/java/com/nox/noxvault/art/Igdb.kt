package com.nox.noxvault.art

import com.nox.noxvault.settings.AppSettings
import org.json.JSONArray
import org.json.JSONObject

/**
 * IGDB (milik Twitch): sampul, artwork, tanggal rilis, genre, developer, publisher, ringkasan.
 * Butuh Client ID dan Client Secret gratis dari dev.twitch.tv.
 */
class Igdb(private val settings: AppSettings) {
    private val clientId get() = settings.igdbClientId.value.trim()

    private fun token(): String {
        val cached = settings.igdbToken.value
        if (cached.isNotBlank() && System.currentTimeMillis() < settings.igdbTokenExpiry.value) return cached
        val url = "https://id.twitch.tv/oauth2/token?client_id=${Http.encodePath(clientId)}" +
            "&client_secret=${Http.encodePath(settings.igdbSecret.value.trim())}&grant_type=client_credentials"
        val json = JSONObject(Http.post(url, ""))
        val token = json.getString("access_token")
        settings.igdbToken.set(token)
        settings.igdbTokenExpiry.set(System.currentTimeMillis() + (json.optLong("expires_in", 3600) - 300) * 1000)
        return token
    }

    fun find(title: String, platformId: String): FoundArt? {
        val safe = title.replace("\\", "").replace("\"", "")
        val platform = PLATFORM_IDS[platformId]?.let { "where platforms = ($it);" } ?: ""
        val query = """search "$safe"; fields name,cover.image_id,artworks.image_id,screenshots.image_id,""" +
            "first_release_date,genres.name,summary,involved_companies.developer,involved_companies.publisher," +
            "involved_companies.company.name; $platform limit 1;"
        val headers = mapOf("Client-ID" to clientId, "Authorization" to "Bearer ${token()}")
        val list = JSONArray(Http.post("https://api.igdb.com/v4/games", query, headers))
        if (list.length() == 0) return null
        val g = list.getJSONObject(0)
        fun image(size: String, id: String?) = id?.let { "https://images.igdb.com/igdb/image/upload/$size/$it.jpg" }
        val cover = image("t_cover_big", g.optJSONObject("cover")?.optString("image_id"))
        val artId = g.optJSONArray("artworks")?.optJSONObject(0)?.optString("image_id")
            ?: g.optJSONArray("screenshots")?.optJSONObject(0)?.optString("image_id")
        val companies = g.optJSONArray("involved_companies")
        fun company(role: String): String? {
            if (companies == null) return null
            return (0 until companies.length()).map { companies.getJSONObject(it) }
                .filter { it.optBoolean(role) }
                .mapNotNull { it.optJSONObject("company")?.optString("name") }
                .take(2).joinToString(", ").ifBlank { null }
        }
        val genres = g.optJSONArray("genres")?.let { arr ->
            (0 until arr.length()).mapNotNull { arr.optJSONObject(it)?.optString("name") }.take(3).joinToString(", ")
        }?.ifBlank { null }
        return FoundArt(
            cover = cover,
            background = image("t_1080p", artId),
            releaseDate = g.optLong("first_release_date").takeIf { it > 0 },
            genre = genres,
            developer = company("developer"),
            publisher = company("publisher"),
            summary = g.optString("summary").ifBlank { null },
        )
    }

    private companion object {
        /** ID platform di IGDB. */
        val PLATFORM_IDS = mapOf(
            "android" to 34, "psx" to 7, "ps2" to 8, "psp" to 38, "snes" to 19, "gba" to 24,
            "nds" to 20, "n64" to 4, "gc" to 21, "wii" to 5, "dc" to 23, "3ds" to 37,
            "ps3" to 9, "nes" to 18, "gb" to 33, "gbc" to 22, "wiiu" to 41, "switch" to 130,
            "mastersystem" to 64, "megadrive" to 29, "gamegear" to 35, "saturn" to 32,
            "psvita" to 46, "segacd" to 78, "sega32x" to 30, "arcade" to 52, "neogeo" to 80, "pce" to 86,
            "ngp" to 120, "wonderswan" to 123, "lynx" to 61, "atari2600" to 59, "virtualboy" to 87, "3do" to 50,
            "msx" to 27, "c64" to 15,
        )
    }
}
