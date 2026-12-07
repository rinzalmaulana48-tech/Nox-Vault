package com.nox.noxvault.art

import org.json.JSONObject

/** SteamGridDB: sampul (grid 600x900) dan latar (hero). Butuh kunci API gratis dari steamgriddb.com. */
class SteamGridDb(private val apiKey: String) {
    private val headers get() = mapOf("Authorization" to "Bearer $apiKey")

    fun find(title: String): FoundArt? {
        val search = JSONObject(Http.get("$BASE/search/autocomplete/${Http.encodePath(title)}", headers))
        val games = search.optJSONArray("data") ?: return null
        if (games.length() == 0) return null
        val id = games.getJSONObject(0).getInt("id")
        val cover = firstUrl("$BASE/grids/game/$id?dimensions=600x900&types=static")
        val hero = firstUrl("$BASE/heroes/game/$id?types=static")
        return FoundArt(cover = cover, background = hero)
    }

    private fun firstUrl(url: String): String? = runCatching {
        val data = JSONObject(Http.get(url, headers)).optJSONArray("data")
        if (data == null || data.length() == 0) null else data.getJSONObject(0).getString("url")
    }.getOrNull()

    private companion object {
        const val BASE = "https://www.steamgriddb.com/api/v2"
    }
}
