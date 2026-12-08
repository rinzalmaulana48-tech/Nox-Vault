package com.nox.noxvault.art

import com.nox.noxvault.rom.RomRules
import java.io.File
import java.util.concurrent.TimeUnit
import com.nox.noxvault.i18n.tr

/**
 * GameTDB (gametdb.com): sampul GameCube, Wii, Nintendo DS, dan 3DS berdasarkan ID game.
 * ID dibaca dari header file ROM. Kalau tidak bisa (misalnya .gcz atau .zip), judul dicocokkan
 * dengan daftar judul GameTDB yang diunduh sekali dan disimpan 30 hari.
 */
object GameTdbIds {
    private val discId = Regex("[A-Z0-9]{6}")
    private val handheldId = Regex("[A-Z0-9]{4}")

    fun supports(platformId: String) = platformId in setOf("gc", "wii", "nds", "3ds")

    /**
     * Baca ID game dari header. [read] mengembalikan [length] byte mulai [offset], atau null kalau gagal.
     * GameCube/Wii: 6 huruf di awal disk. DS: kode 4 huruf di 0x0C. 3DS: kode produk "CTR-P-XXXX" di header NCCH.
     */
    fun readId(platformId: String, extension: String, read: (offset: Long, length: Int) -> ByteArray?): String? {
        fun ascii(offset: Long, length: Int) = read(offset, length)?.let { String(it, Charsets.US_ASCII) }
        return when (platformId) {
            "gc", "wii" -> {
                val magic = ascii(0, 4)
                val offset = when {
                    magic == "WIA\u0001" || magic == "RVZ\u0001" -> 0x58L
                    extension == "wbfs" -> 0x200L
                    extension == "ciso" -> 0x8000L
                    extension in setOf("iso", "gcm", "wia", "rvz") -> 0L
                    else -> return null
                }
                ascii(offset, 6)?.takeIf { discId.matches(it) }
            }
            "nds" -> if (extension == "nds" || extension == "dsi") ascii(0x0C, 4)?.takeIf { handheldId.matches(it) } else null
            "3ds" -> {
                val ncch = when {
                    extension == "cxi" -> 0L
                    ascii(0x100, 4) == "NCSD" -> {
                        val b = read(0x120, 4) ?: return null
                        val units = (b[0].toLong() and 0xFF) or ((b[1].toLong() and 0xFF) shl 8) or
                            ((b[2].toLong() and 0xFF) shl 16) or ((b[3].toLong() and 0xFF) shl 24)
                        units * 0x200
                    }
                    else -> return null
                }
                val code = ascii(ncch + 0x150, 16)?.trimEnd('\u0000', ' ') ?: return null
                code.substringAfterLast('-').takeIf { handheldId.matches(it) }
            }
            else -> null
        }
    }

    /** Huruf ke-4 ID adalah region: E Amerika, P Eropa, J Jepang, dan seterusnya. */
    fun regionFolder(id: String): String = when (id.getOrNull(3)) {
        'E', 'N' -> "US"
        'J' -> "JA"
        'K', 'Q', 'T' -> "KO"
        'D' -> "DE"
        'F' -> "FR"
        'S' -> "ES"
        'I' -> "IT"
        'H' -> "NL"
        'U' -> "AU"
        else -> "EN"
    }

    /** Baris "RMCE01 = Mario Kart Wii" jadi pasangan ID dan judul. Baris pertama (TITLES = ...) dilewati. */
    fun parseTitles(text: String): List<Pair<String, String>> = text.lineSequence()
        .filterNot { it.startsWith("TITLES") }
        .mapNotNull { line ->
            val i = line.indexOf(" = ")
            if (i <= 0) null else line.substring(0, i).trim() to line.substring(i + 3).trim()
        }
        .filter { it.first.isNotEmpty() && it.second.isNotEmpty() }
        .toList()

    private val regionRank = "EPJ"

    /** ID terbaik untuk satu judul: cocokkan judul, lalu utamakan versi Amerika, Eropa, Jepang. */
    fun bestId(title: String, platformId: String, titles: List<Pair<String, String>>): String? {
        val pool = titles.filter { (id, _) ->
            when (platformId) {
                "gc" -> id.length == 6 && id[0] in "GD"
                "wii" -> id.length == 6 && id[0] !in "GD"
                else -> id.length == 4
            }
        }
        val match = RomRules.bestTitleMatch(title, pool) { it.second } ?: return null
        val key = RomRules.matchKey(match.second)
        return pool.filter { RomRules.matchKey(it.second) == key }
            .minByOrNull { (id, _) -> regionRank.indexOf(id.getOrElse(3) { ' ' }).let { if (it < 0) 9 else it } }
            ?.first ?: match.first
    }

    /** Alamat gambar untuk satu ID. Urutan: gambar utama dulu. */
    fun imageUrls(platformId: String, id: String, region: String = regionFolder(id)): List<Pair<String, String>> = when (platformId) {
        "gc", "wii" -> listOf(
            tr("Sampul", "Cover") to "$ART/wii/cover/$region/$id.png",
            tr("Sampul lengkap", "Full cover") to "$ART/wii/coverfull/$region/$id.png",
            tr("Sampul 3D", "3D cover") to "$ART/wii/cover3D/$region/$id.png",
            tr("Disk", "Disc") to "$ART/wii/disc/$region/$id.png",
        )
        "nds" -> listOf(tr("Sampul", "Cover") to "$ART/ds/coverHQ/$region/$id.jpg", tr("Sampul kecil", "Small cover") to "$ART/ds/coverM/$region/$id.jpg")
        "3ds" -> listOf(tr("Sampul", "Cover") to "$ART/3ds/coverHQ/$region/$id.jpg", tr("Sampul kecil", "Small cover") to "$ART/3ds/coverM/$region/$id.jpg")
        else -> emptyList()
    }

    const val ART = "https://art.gametdb.com"
}

class GameTdb(private val cacheDir: File) {
    private val memory = HashMap<String, List<Pair<String, String>>>()

    private fun dbName(platformId: String) = when (platformId) {
        "gc", "wii" -> "wiitdb"
        "nds" -> "dstdb"
        "3ds" -> "3dstdb"
        else -> null
    }

    @Synchronized
    fun titles(platformId: String): List<Pair<String, String>> {
        val name = dbName(platformId) ?: return emptyList()
        memory[name]?.let { return it }
        val file = File(cacheDir, "$name.txt")
        val fresh = file.exists() && System.currentTimeMillis() - file.lastModified() < TimeUnit.DAYS.toMillis(30)
        val text = if (fresh) {
            file.readText()
        } else {
            runCatching { Http.get("https://www.gametdb.com/$name.txt?LANG=EN") }
                .onSuccess { file.parentFile?.mkdirs(); file.writeText(it) }
                .getOrElse { if (file.exists()) file.readText() else return emptyList() }
        }
        return GameTdbIds.parseTitles(text).also { memory[name] = it }
    }

    /** Sampul untuk satu game. [headerId] dari file ROM kalau berhasil dibaca. */
    fun find(platformId: String, title: String, headerId: String?): FoundArt? {
        if (!GameTdbIds.supports(platformId)) return null
        val id = headerId ?: GameTdbIds.bestId(title, platformId, titles(platformId)) ?: return null
        val cover = coverUrl(platformId, id) ?: return FoundArt(gametdbId = id)
        return FoundArt(cover = cover, gametdbId = id)
    }

    /** Sampul yang benar-benar ada: coba folder region dari ID dulu, lalu US, EN, JA. */
    fun coverUrl(platformId: String, id: String): String? {
        val regions = listOf(GameTdbIds.regionFolder(id), "US", "EN", "JA").distinct()
        for (r in regions) {
            val url = GameTdbIds.imageUrls(platformId, id, r).firstOrNull()?.second ?: return null
            if (Http.exists(url)) return url
        }
        return null
    }

    fun images(platformId: String, id: String): List<OnlineImage> {
        val region = listOf(GameTdbIds.regionFolder(id), "US", "EN", "JA").distinct().firstOrNull { r ->
            GameTdbIds.imageUrls(platformId, id, r).firstOrNull()?.second?.let(Http::exists) == true
        } ?: return emptyList()
        return GameTdbIds.imageUrls(platformId, id, region).filter { Http.exists(it.second) }.map { (label, url) ->
            OnlineImage(url, url, if (label == "Disk") ImageKind.OTHER else ImageKind.COVER, "$label ($region)", "GameTDB")
        }
    }
}
