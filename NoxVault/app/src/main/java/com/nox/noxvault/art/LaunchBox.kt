package com.nox.noxvault.art

import com.nox.noxvault.i18n.tr
import com.nox.noxvault.rom.RomRules
import java.text.SimpleDateFormat
import java.util.Locale
import java.util.TimeZone

/** Jenis gambar di LaunchBox Games Database, dikelompokkan untuk NoxVault. */
enum class ImageKind(private val id: String, private val en: String) {
    COVER("Sampul", "Covers"), BACKGROUND("Latar", "Backgrounds"), SCREENSHOT("Screenshot", "Screenshots"), LOGO("Logo", "Logos"), OTHER("Lainnya", "Other");

    val label: String get() = tr(id, en)
}

/** Satu gambar yang bisa dipilih pengguna dari sumber online. */
data class OnlineImage(
    val url: String,
    val thumbUrl: String,
    val kind: ImageKind,
    /** Keterangan singkat, misalnya "Box - Front (North America)". */
    val caption: String,
    val source: String,
)

data class LaunchBoxResult(val path: String, val title: String, val platform: String, val image: String?)

data class LaunchBoxDetails(
    val releaseDate: Long?,
    val developers: List<String>,
    val publishers: List<String>,
    val genres: List<String>,
    val overview: String?,
    val videoUrl: String?,
)

/**
 * Membaca halaman gamesdb.launchbox-app.com. Situs ini tidak punya API publik,
 * jadi yang dibaca adalah HTML halaman cari, gambar, dan detail. Dipisah dari jaringan supaya bisa dites.
 */
object LaunchBoxParser {
    private val cardLink = Regex("""href="/games/details/([^"]+)"""")
    private val cardImage = Regex("""<img[^>]*?src="(https://images\.launchbox-app\.com/[^"]+)"""")
    private val cardText = Regex("""<h3[^>]*>(.*?)</h3>\s*<p[^>]*>(.*?)</p>""", RegexOption.DOT_MATCHES_ALL)
    private val imageLink = Regex(
        """href="(https://images\.launchbox-app\.com/[^"]+)"[^>]*?data-title="([^"]*)"[^>]*>.*?<img[^>]*?src="([^"]+)"""",
        RegexOption.DOT_MATCHES_ALL,
    )
    private val description = Regex("""<meta name="description" content="([^"]*)"""")
    private val time = Regex("""<time datetime="([^"]+)"""")
    private val video = Regex(""">\s*Video\s*</dt>[\s\S]{0,800}?href="(https?://[^"]+)"""")

    /** Tiap hasil dibaca dari potongan HTML-nya sendiri, dari satu tautan detail ke tautan berikutnya. */
    fun parseSearch(html: String): List<LaunchBoxResult> {
        val links = cardLink.findAll(html).toList()
        return links.mapIndexedNotNull { i, link ->
            val end = links.getOrNull(i + 1)?.range?.first ?: html.length
            val block = html.substring(link.range.last, end)
            val text = cardText.find(block) ?: return@mapIndexedNotNull null
            LaunchBoxResult(
                path = link.groupValues[1],
                title = HtmlText.decode(text.groupValues[1]).trim(),
                platform = HtmlText.decode(text.groupValues[2]).trim(),
                image = cardImage.find(block)?.groupValues?.get(1),
            )
        }.distinctBy { it.path }
    }

    /** Urutan tipe dari yang paling panjang supaya "Box - Front - Reconstructed" tidak terbaca "Box - Front". */
    private val knownTypes = listOf(
        "Box - Front - Reconstructed", "Fanart - Box - Front", "Advertisement Flyer - Front",
        "Screenshot - Game Select", "Screenshot - Game Title", "Screenshot - Gameplay", "Screenshot - High Scores",
        "Fanart - Background", "Box - Front", "Box - Back", "Box - Spine", "Box - 3D", "Cart - Front", "Clear Logo",
        "Arcade - Marquee", "Steam Banner", "Banner", "Disc", "Screenshot",
    )

    fun kindOf(type: String): ImageKind = when {
        type == "Box - Front" || type == "Box - Front - Reconstructed" || type == "Fanart - Box - Front" -> ImageKind.COVER
        type == "Fanart - Background" -> ImageKind.BACKGROUND
        type.startsWith("Screenshot") -> ImageKind.SCREENSHOT
        type == "Clear Logo" -> ImageKind.LOGO
        else -> ImageKind.OTHER
    }

    fun parseImages(html: String): List<OnlineImage> = imageLink.findAll(html).map { m ->
        val title = HtmlText.decode(m.groupValues[2])
        val region = Regex("""\(([^()]*)\)\s*$""").find(title)?.groupValues?.get(1)
        val withoutRegion = if (region != null) title.substringBeforeLast(" (") else title
        val rest = withoutRegion.removeSuffix(" Image").trim()
        val type = knownTypes.firstOrNull { rest.endsWith(" - $it") || rest == it } ?: rest.substringAfterLast(" - ")
        OnlineImage(
            url = m.groupValues[1],
            thumbUrl = m.groupValues[3],
            kind = kindOf(type),
            caption = if (region != null) "$type ($region)" else type,
            source = "LaunchBox",
        )
    }.distinctBy { it.url }.toList()

    private val coverRegions = listOf("North America", "United States", "World", "", "Europe", "United Kingdom")

    private fun regionRank(img: OnlineImage): Int {
        val region = Regex("""\(([^()]*)\)$""").find(img.caption)?.groupValues?.get(1) ?: ""
        return coverRegions.indexOf(region).let { if (it < 0) coverRegions.size else it }
    }

    /** Sampul depan terbaik: utamakan Amerika Utara dan World, lalu tanpa region, lalu Eropa. */
    fun bestCover(images: List<OnlineImage>): OnlineImage? {
        val covers = images.filter { it.kind == ImageKind.COVER && !it.caption.startsWith("Fanart") }
            .ifEmpty { images.filter { it.kind == ImageKind.COVER } }
        return covers.minByOrNull { img -> regionRank(img) * 10 + if (img.caption.contains("Reconstructed")) 1 else 0 }
    }

    /** Clear Logo terbaik, dengan urutan region yang sama seperti sampul. */
    fun bestLogo(images: List<OnlineImage>): OnlineImage? =
        images.filter { it.kind == ImageKind.LOGO }.minByOrNull(::regionRank)

    fun parseDetails(html: String): LaunchBoxDetails {
        fun links(kind: String) = Regex("""href="https://gamesdb\.launchbox-app\.com/$kind/games/[^"]+"[^>]*>([^<]+)</a>""")
            .findAll(html).map { HtmlText.decode(it.groupValues[1]).trim() }.filter { it.isNotEmpty() }.distinct().toList()
        return LaunchBoxDetails(
            releaseDate = time.find(html)?.groupValues?.get(1)?.let(::parseDate),
            developers = links("developers"),
            publishers = links("publishers"),
            genres = links("genres"),
            overview = description.find(html)?.groupValues?.get(1)?.let(HtmlText::decode)?.trim()?.ifBlank { null },
            videoUrl = video.find(html)?.groupValues?.get(1)?.let(HtmlText::decode),
        )
    }

    /** "September 19, 2006" atau "2006" jadi detik Unix (UTC). */
    fun parseDate(text: String): Long? {
        for (pattern in listOf("MMMM d, yyyy", "MMMM yyyy", "yyyy")) {
            val f = SimpleDateFormat(pattern, Locale.US).apply { timeZone = TimeZone.getTimeZone("UTC"); isLenient = false }
            val d = runCatching { f.parse(text.trim()) }.getOrNull() ?: continue
            return d.time / 1000
        }
        return null
    }
}

/** Akses jaringan ke LaunchBox. Dipanggil dari thread latar. */
class LaunchBox {
    /** Cari game di platform tertentu. null kalau tidak ada yang cukup mirip. */
    fun search(title: String, platformId: String): LaunchBoxResult? {
        val platformName = PLATFORMS[platformId] ?: return null
        val query = RomRules.stripAccents(title).replace(Regex("""[(\[][^)\]]*[)\]]"""), " ").trim()
        if (query.isEmpty()) return null
        val html = Http.get("$BASE/games/results/${Http.encodePath(query)}")
        val onPlatform = LaunchBoxParser.parseSearch(html).filter { it.platform.equals(platformName, ignoreCase = true) }
        return RomRules.bestTitleMatch(title, onPlatform) { it.title }
    }

    fun images(path: String): List<OnlineImage> = LaunchBoxParser.parseImages(Http.get("$BASE/games/images/$path"))

    fun details(path: String): LaunchBoxDetails = LaunchBoxParser.parseDetails(Http.get("$BASE/games/details/$path"))

    /** Sampul, latar, info, dan tautan video untuk satu game. */
    fun find(title: String, platformId: String, knownPath: String?): FoundArt? {
        val path = knownPath ?: search(title, platformId)?.path ?: return null
        pause()
        val imgs = runCatching { images(path) }.getOrDefault(emptyList())
        pause()
        val info = runCatching { details(path) }.getOrNull()
        val background = imgs.firstOrNull { it.kind == ImageKind.BACKGROUND }
            ?: imgs.firstOrNull { it.kind == ImageKind.SCREENSHOT && it.caption.contains("Gameplay") }
            ?: imgs.firstOrNull { it.kind == ImageKind.SCREENSHOT }
        return FoundArt(
            cover = LaunchBoxParser.bestCover(imgs)?.url,
            background = background?.url,
            releaseDate = info?.releaseDate,
            genre = info?.genres?.take(3)?.joinToString(", ")?.ifBlank { null },
            developer = info?.developers?.take(2)?.joinToString(", ")?.ifBlank { null },
            publisher = info?.publishers?.take(2)?.joinToString(", ")?.ifBlank { null },
            summary = info?.overview,
            video = info?.videoUrl,
            launchboxPath = path,
            logo = LaunchBoxParser.bestLogo(imgs)?.url,
        )
    }

    /** Jeda kecil antar permintaan supaya tidak membebani situs LaunchBox. */
    private fun pause() = Thread.sleep(250)

    companion object {
        const val BASE = "https://gamesdb.launchbox-app.com"

        /** Nama platform persis seperti di LaunchBox. */
        val PLATFORMS = mapOf(
            "android" to "Android",
            "psx" to "Sony Playstation",
            "ps2" to "Sony Playstation 2",
            "psp" to "Sony PSP",
            "snes" to "Super Nintendo Entertainment System",
            "gba" to "Nintendo Game Boy Advance",
            "nds" to "Nintendo DS",
            "n64" to "Nintendo 64",
            "gc" to "Nintendo GameCube",
            "wii" to "Nintendo Wii",
            "dc" to "Sega Dreamcast",
            "3ds" to "Nintendo 3DS",
            "ps3" to "Sony Playstation 3",
            "nes" to "Nintendo Entertainment System",
            "gb" to "Nintendo Game Boy",
            "gbc" to "Nintendo Game Boy Color",
            "wiiu" to "Nintendo Wii U",
            "switch" to "Nintendo Switch",
            "mastersystem" to "Sega Master System",
            "megadrive" to "Sega Genesis",
            "gamegear" to "Sega Game Gear",
            "saturn" to "Sega Saturn",
            "psvita" to "Sony Playstation Vita",
            "segacd" to "Sega CD",
            "sega32x" to "Sega 32X",
            "arcade" to "Arcade",
            "neogeo" to "SNK Neo Geo AES",
            "pce" to "NEC TurboGrafx-16",
            "ngp" to "SNK Neo Geo Pocket Color",
            "wonderswan" to "WonderSwan Color",
            "lynx" to "Atari Lynx",
            "atari2600" to "Atari 2600",
            "virtualboy" to "Nintendo Virtual Boy",
            "3do" to "3DO Interactive Multiplayer",
            "msx" to "Microsoft MSX",
            "c64" to "Commodore 64",
        )
    }
}

/** Mengubah entitas HTML seperti &#x14C; &amp; &#39; jadi karakter biasa. */
object HtmlText {
    private val entity = Regex("""&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);""")
    private val named = mapOf("amp" to "&", "lt" to "<", "gt" to ">", "quot" to "\"", "apos" to "'", "nbsp" to " ")

    fun decode(text: String): String = entity.replace(text) { m ->
        val v = m.groupValues[1]
        when {
            v.startsWith("#x") || v.startsWith("#X") -> v.substring(2).toIntOrNull(16)?.let { String(Character.toChars(it)) }
            v.startsWith("#") -> v.substring(1).toIntOrNull()?.let { String(Character.toChars(it)) }
            else -> named[v]
        } ?: m.value
    }
}
