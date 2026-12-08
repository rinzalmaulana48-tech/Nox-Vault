package com.nox.noxvault.art

import org.json.JSONObject

/** SteamGridDB: sampul (grid 600x900), latar (hero), dan logo. Butuh kunci API gratis dari steamgriddb.com. */
class SteamGridDb(private val apiKey: String) {
    private val headers get() = mapOf("Authorization" to "Bearer $apiKey")

    /** Hanya bagian yang diminta yang diambil, supaya permintaan ke API tetap sedikit. */
    fun find(title: String, cover: Boolean = true, background: Boolean = true, logo: Boolean = true): FoundArt? {
        val search = JSONObject(Http.get("$BASE/search/autocomplete/${Http.encodePath(title)}", headers))
        val games = search.optJSONArray("data") ?: return null
        if (games.length() == 0) return null
        val id = games.getJSONObject(0).getInt("id")
        return FoundArt(
            cover = if (cover) firstUrl("$BASE/grids/game/$id?dimensions=600x900&types=static") else null,
            background = if (background) firstUrl("$BASE/heroes/game/$id?types=static") else null,
            logo = if (logo) firstUrl("$BASE/logos/game/$id?types=static") else null,
        )
    }

    private fun firstUrl(url: String): String? = runCatching {
        val data = JSONObject(Http.get(url, headers)).optJSONArray("data")
        if (data == null || data.length() == 0) null else data.getJSONObject(0).getString("url")
    }.getOrNull()

    private companion object {
        const val BASE = "https://www.steamgriddb.com/api/v2"
    }
}
