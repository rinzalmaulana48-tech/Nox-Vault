package com.nox.noxvault.rom

import com.nox.noxvault.model.Platform

/** Aturan murni (tanpa Android) untuk mengenali file ROM dan merapikan judulnya. */
object RomRules {
    const val EXTERNAL_STORAGE_AUTHORITY = "com.android.externalstorage.documents"

    private val tagPattern = Regex("""\s*[(\[][^)\]]*[)\]]""")
    private val spaces = Regex("""\s+""")

    fun extensionOf(name: String): String = name.substringAfterLast('.', "").lowercase()

    fun matches(fileName: String, platform: Platform): Boolean =
        !fileName.startsWith(".") && extensionOf(fileName) in platform.extensions

    /**
     * "Chrono_Trigger (USA) [!].sfc" menjadi "Chrono Trigger".
     * Tanda disk seperti "(Disc 2)" dipertahankan supaya tiap disk tetap bisa dibedakan.
     * File EBOOT.PBP memakai nama folder induknya.
     */
    fun cleanTitle(fileName: String, parentName: String? = null): String {
        val base = fileName.substringBeforeLast('.', fileName)
        val source = if (base.equals("EBOOT", ignoreCase = true) && !parentName.isNullOrBlank()) parentName else base
        val cleaned = source
            .replace(tagPattern) { m -> if (m.value.contains("disc", ignoreCase = true)) " " + m.value.trim() else "" }
            .replace('_', ' ')
            .replace(spaces, " ")
            .trim()
        return cleaned.ifEmpty { source.trim() }
    }

    /** Ubah document id SAF ("primary:ROMs/snes/a.sfc") ke path file untuk emulator yang butuh path. */
    fun documentIdToPath(authority: String?, documentId: String): String? {
        if (authority != EXTERNAL_STORAGE_AUTHORITY) return null
        val volume = documentId.substringBefore(':', "")
        if (volume.isEmpty()) return null
        val relative = documentId.substringAfter(':', "")
        val root = when (volume) {
            "primary" -> "/storage/emulated/0"
            "home" -> "/storage/emulated/0/Documents"
            else -> "/storage/$volume"
        }
        return if (relative.isEmpty()) root else "$root/$relative"
    }

    /** Label folder yang mudah dibaca, misalnya "Memori internal / ROMs/psp". */
    fun folderLabel(treeDocumentId: String): String {
        val volume = treeDocumentId.substringBefore(':', "")
        val relative = treeDocumentId.substringAfter(':', treeDocumentId)
        val where = when {
            volume == "primary" -> "Memori internal"
            volume == "home" -> "Documents"
            volume.isNotEmpty() -> "Kartu SD"
            else -> ""
        }
        return listOf(where, relative).filter { it.isNotBlank() }.joinToString(" / ").ifEmpty { treeDocumentId }
    }

    // Sampul Libretro

    private val libretroUnsafe = Regex("""[&*/:`<>?\\|"]""")
    private val theSuffix = Regex(""",\s*the\b""")
    private val nonAlnum = Regex("[^a-z0-9]")

    // Libretro mengganti karakter & * / : ` < > ? \ | " dengan garis bawah pada nama file gambar.
    fun libretroFileName(name: String): String = name.replace(libretroUnsafe, "_")

    /** Kunci pembanding: tanpa tag, tanpa "the", tanpa tanda baca. "Legend of Zelda, The" = "The Legend of Zelda". */
    fun matchKey(title: String): String = stripAccents(title).lowercase()
        .replace(tagPattern, "")
        .replace(theSuffix, "")
        .replace(Regex("""^the\s+"""), "")
        .replace("&", "and")
        .replace(nonAlnum, "")

    private val regionRank = listOf("usa", "world", "europe", "japan")

    private fun tagsOf(name: String): List<String> =
        Regex("""\(([^)]*)\)""").findAll(name).map { it.groupValues[1].lowercase() }.toList()

    /**
     * Pilih nama gambar Libretro terbaik untuk satu ROM.
     * Urutan: nama file persis, lalu judul yang sama (utamakan region file, lalu USA, World, Europe, Japan),
     * lalu judul yang paling mirip kalau kemiripannya tinggi.
     */
    fun bestLibretroMatch(fileName: String, cleanTitle: String, names: Collection<String>): String? {
        if (names.isEmpty()) return null
        val base = fileName.substringBeforeLast('.', fileName)
        val exact = libretroFileName(base)
        if (exact in names) return exact

        val key = matchKey(cleanTitle)
        if (key.isEmpty()) return null
        val wantedTags = tagsOf(base)
        fun score(name: String): Int {
            val tags = tagsOf(name)
            var s = 0
            if (tags.any { t -> wantedTags.any { it == t } }) s -= 100
            val region = tags.firstOrNull { t -> regionRank.any { t.contains(it) } }
            s += region?.let { r -> regionRank.indexOfFirst { r.contains(it) } } ?: regionRank.size
            s += tags.size // tanpa tag tambahan seperti (Rev 1) lebih diutamakan
            return s
        }
        val same = names.filter { matchKey(it) == key }
        if (same.isNotEmpty()) return same.minWith(compareBy<String>(::score).thenBy { it.length })

        // Mirip, misalnya "Okami" dan "Ookami": jarak edit kecil dibanding panjang judul.
        // Satu huruf beda hanya diterima untuk judul 6 huruf ke atas, supaya "Mario" tidak jadi "Wario".
        var best: String? = null
        var bestDistance = Int.MAX_VALUE
        for (n in names) {
            val k = matchKey(n)
            if (kotlin.math.abs(k.length - key.length) > 3) continue
            val d = editDistance(key, k)
            val longest = maxOf(key.length, k.length)
            val allowed = maxOf(if (longest >= 6) 1 else 0, (longest * 0.14).toInt())
            if (d > allowed) continue
            if (d < bestDistance || (d == bestDistance && best != null && score(n) < score(best))) {
                bestDistance = d
                best = n
            }
        }
        return best
    }

    private val marks = Regex("""\p{Mn}+""")

    /** "Ōkami" jadi "Okami", "Pokémon" jadi "Pokemon". */
    fun stripAccents(text: String): String =
        java.text.Normalizer.normalize(text, java.text.Normalizer.Form.NFD).replace(marks, "")

    /**
     * Judul paling cocok dari daftar kandidat (misalnya hasil cari LaunchBox, daftar GameTDB, RetroAchievements).
     * Sama persis setelah [matchKey] dulu, baru yang mirip dengan aturan jarak edit yang sama seperti sampul Libretro.
     */
    fun <T> bestTitleMatch(title: String, candidates: List<T>, titleOf: (T) -> String): T? {
        val key = matchKey(title)
        if (key.isEmpty()) return null
        candidates.firstOrNull { matchKey(titleOf(it)) == key }?.let { return it }
        var best: T? = null
        var bestDistance = Int.MAX_VALUE
        for (c in candidates) {
            val k = matchKey(titleOf(c))
            if (kotlin.math.abs(k.length - key.length) > 3) continue
            val d = editDistance(key, k)
            val longest = maxOf(key.length, k.length)
            val allowed = maxOf(if (longest >= 6) 1 else 0, (longest * 0.14).toInt())
            if (d <= allowed && d < bestDistance) {
                bestDistance = d
                best = c
            }
        }
        return best
    }

    fun similarity(a: String, b: String): Double =
        if (a.isEmpty() && b.isEmpty()) 1.0 else 1.0 - editDistance(a, b).toDouble() / maxOf(a.length, b.length)

    private fun editDistance(a: String, b: String): Int {
        if (a == b) return 0
        if (a.isEmpty()) return b.length
        if (b.isEmpty()) return a.length
        var prev = IntArray(b.length + 1) { it }
        var cur = IntArray(b.length + 1)
        for (i in 1..a.length) {
            cur[0] = i
            for (j in 1..b.length) {
                val cost = if (a[i - 1] == b[j - 1]) 0 else 1
                cur[j] = minOf(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost)
            }
            val t = prev; prev = cur; cur = t
        }
        return prev[b.length]
    }

    /** Nama file disk yang disebut di dalam playlist .m3u (baris komentar diabaikan). */
    fun m3uEntries(text: String): Set<String> = text.lineSequence()
        .map { it.trim() }
        .filter { it.isNotEmpty() && !it.startsWith("#") }
        .map { it.substringAfterLast('/').substringAfterLast('\\') }
        .toSet()

    // Deteksi konsol dari nama folder

    private val folderAliases: Map<String, String> = HashMap<String, String>().apply {
        fun alias(id: String, vararg names: String) = names.forEach { this[it] = id }
        alias("psx", "psx", "ps1", "psone", "playstation", "playstation1", "sonyplaystation")
        alias("ps2", "ps2", "playstation2", "sonyplaystation2")
        alias("psp", "psp", "playstationportable", "sonyplaystationportable")
        alias("snes", "snes", "sfc", "supernintendo", "superfamicom", "supernes")
        alias("gba", "gba", "gameboyadvance", "nintendogameboyadvance")
        alias("nds", "nds", "ds", "nintendods")
        alias("n64", "n64", "nintendo64")
        alias("gc", "gc", "ngc", "gamecube", "nintendogamecube")
        alias("wii", "wii", "nintendowii")
        alias("dc", "dc", "dreamcast", "segadreamcast")
        alias("3ds", "3ds", "n3ds", "nintendo3ds")
        alias("ps3", "ps3", "playstation3", "sonyplaystation3")
        alias("nes", "nes", "famicom", "fc", "nintendoentertainmentsystem", "nintendonintendoentertainmentsystem", "nintendofamicom")
        alias("gb", "gb", "gameboy", "nintendogameboy")
        alias("gbc", "gbc", "gameboycolor", "nintendogameboycolor")
        alias("wiiu", "wiiu", "nintendowiiu")
        alias("switch", "switch", "ns", "nsw", "nintendoswitch")
        alias("mastersystem", "mastersystem", "sms", "segamastersystem", "segamastersystemmarkiii", "markiii")
        alias("megadrive", "megadrive", "md", "genesis", "segagenesis", "segamegadrive", "megadrivegenesis", "segamegadrivegenesis")
        alias("gamegear", "gamegear", "gg", "segagamegear")
        alias("saturn", "saturn", "segasaturn")
        alias("psvita", "psvita", "vita", "psv", "playstationvita", "sonyplaystationvita")
        alias("segacd", "segacd", "megacd", "scd", "segamegacd", "segamegacdsegacd")
        alias("sega32x", "sega32x", "32x", "segagenesis32x")
        alias("arcade", "arcade", "mame", "fbneo", "fba", "finalburnneo", "cps1", "cps2", "cps3")
        alias("neogeo", "neogeo", "snkneogeo", "neogeoaes", "neogeomvs")
        alias("pce", "pce", "pcengine", "tg16", "turbografx16", "turbografx", "necpcengine", "necpcenginetg16", "necpcengineturbografx16", "pcenginecd", "tgcd", "supergrafx")
        alias("ngp", "ngp", "ngpc", "neogeopocket", "neogeopocketcolor", "snkneogeopocket", "snkneogeopocketcolor")
        alias("wonderswan", "wonderswan", "ws", "wsc", "wonderswancolor", "bandaiwonderswan", "bandaiwonderswancolor")
        alias("lynx", "lynx", "atarilynx")
        alias("atari2600", "atari2600", "2600", "a2600", "vcs")
        alias("virtualboy", "virtualboy", "vb", "nintendovirtualboy")
        alias("3do", "3do", "panasonic3do", "the3docompany3do")
        alias("msx", "msx", "msx1", "msx2", "microsoftmsx", "microsoftmsx2")
        alias("c64", "c64", "commodore64", "commodore")
    }

    /** Nama folder seperti "psp", "PS2", "GameCube", atau "Nintendo - Game Boy Advance" menjadi ID platform. */
    fun platformForFolder(name: String): String? =
        folderAliases[name.lowercase().replace(Regex("[^a-z0-9]"), "")]
}
