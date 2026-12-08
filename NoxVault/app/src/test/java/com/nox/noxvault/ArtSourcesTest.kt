package com.nox.noxvault

import com.nox.noxvault.art.GameTdbIds
import com.nox.noxvault.art.ImageKind
import com.nox.noxvault.art.LaunchBoxParser
import com.nox.noxvault.rom.RomRules
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

/** Potongan HTML di sini meniru struktur halaman LaunchBox Games Database. */
class ArtSourcesTest {
    private val search = """
        <a class="list-item link-no-underline" href="/games/details/10962-kamiden">
          <div class="gameCard"><div class="cardImgPart">
            <img src="https://images.launchbox-app.com/a.jpg" alt="&#x14C;kamiden" />
          </div><div class="cardTitle">
            <h3>&#x14C;kamiden</h3>
            <p>Nintendo DS</p>
          </div></div>
        </a>
        <a class="list-item link-no-underline" href="/games/details/2161-okami">
          <div class="gameCard"><div class="cardImgPart">
            <img src="https://images.launchbox-app.com/b.jpg" alt="Okami" />
          </div><div class="cardTitle">
            <h3>&#x14C;kami</h3>
            <p>Sony Playstation 2</p>
          </div></div>
        </a>
    """.trimIndent()

    private fun imageLink(full: String, title: String, thumb: String) = """
        <a style="text-decoration: none !important;"
           href="$full"
           data-gameimageid="1"
           data-toggle="lightbox"
           data-title="$title"
           data-footer="709 x 1000 JPEG">
           <div class="img-container"><img class="imageCard" src="$thumb" width="199" /></div>
        </a>
    """.trimIndent()

    private val images = listOf(
        imageLink("https://images.launchbox-app.com/eu.jpg", "&#x14C;kami - Box - Front Image (Europe)", "https://images.launchbox-app.com/t1.jpg"),
        imageLink("https://images.launchbox-app.com/na.jpg", "&#x14C;kami - Box - Front Image (North America)", "https://images.launchbox-app.com/t2.jpg"),
        imageLink("https://images.launchbox-app.com/rc.jpg", "&#x14C;kami - Box - Front - Reconstructed Image (North America)", "https://images.launchbox-app.com/t3.jpg"),
        imageLink("https://images.launchbox-app.com/fa.jpg", "&#x14C;kami - Fanart - Background Image", "https://images.launchbox-app.com/t4.jpg"),
        imageLink("https://images.launchbox-app.com/sg.jpg", "&#x14C;kami - Screenshot - Gameplay Image", "https://images.launchbox-app.com/t5.jpg"),
        imageLink("https://images.launchbox-app.com/lg.jpg", "&#x14C;kami - Clear Logo Image (North America)", "https://images.launchbox-app.com/t6.jpg"),
    ).joinToString("\n")

    @Test fun launchBoxSearchReadsEveryCard() {
        val r = LaunchBoxParser.parseSearch(search)
        assertEquals(2, r.size)
        assertEquals("2161-okami", r[1].path)
        assertEquals("Ōkami", r[1].title)
        assertEquals("Sony Playstation 2", r[1].platform)
        assertEquals("https://images.launchbox-app.com/b.jpg", r[1].image)
    }

    @Test fun launchBoxImagesAreSortedIntoKinds() {
        val list = LaunchBoxParser.parseImages(images)
        assertEquals(6, list.size)
        assertEquals(ImageKind.COVER, list[0].kind)
        assertEquals("Box - Front (Europe)", list[0].caption)
        assertEquals("Box - Front - Reconstructed (North America)", list[2].caption)
        assertEquals(ImageKind.BACKGROUND, list[3].kind)
        assertEquals(ImageKind.SCREENSHOT, list[4].kind)
        assertEquals(ImageKind.LOGO, list[5].kind)
        assertEquals("https://images.launchbox-app.com/t2.jpg", list[1].thumbUrl)
    }

    @Test fun bestCoverPrefersNorthAmericaOriginal() {
        val best = LaunchBoxParser.bestCover(LaunchBoxParser.parseImages(images))
        assertEquals("https://images.launchbox-app.com/na.jpg", best?.url)
    }

    @Test fun bestLogoIsClearLogo() {
        val best = LaunchBoxParser.bestLogo(LaunchBoxParser.parseImages(images))
        assertEquals("https://images.launchbox-app.com/lg.jpg", best?.url)
        assertEquals(null, LaunchBoxParser.bestLogo(emptyList()))
    }

    @Test fun launchBoxDetails() {
        val html = """
            <meta name="description" content="Play as Amaterasu &amp; restore the land." />
            <dt>Release Date</dt><dd><time datetime="September 19, 2006">September 19, 2006</time></dd>
            <a href="https://gamesdb.launchbox-app.com/developers/games/12-clover-studio">Clover Studio</a>
            <a href="https://gamesdb.launchbox-app.com/publishers/games/3-capcom">Capcom</a>
            <a href="https://gamesdb.launchbox-app.com/genres/games/1-action">Action</a>
            <a href="https://gamesdb.launchbox-app.com/genres/games/2-adventure">Adventure</a>
            <dt>Video</dt>
            <dd><a href="https://www.youtube.com/watch?v=abc123">Watch</a></dd>
        """.trimIndent()
        val d = LaunchBoxParser.parseDetails(html)
        assertEquals(1158624000L, d.releaseDate)
        assertEquals(listOf("Clover Studio"), d.developers)
        assertEquals(listOf("Capcom"), d.publishers)
        assertEquals(listOf("Action", "Adventure"), d.genres)
        assertEquals("Play as Amaterasu & restore the land.", d.overview)
        assertEquals("https://www.youtube.com/watch?v=abc123", d.videoUrl)
    }

    @Test fun launchBoxDateFormats() {
        assertEquals(1136073600L, LaunchBoxParser.parseDate("2006"))
        assertNull(LaunchBoxParser.parseDate("soon"))
    }

    private fun reader(bytes: ByteArray): (Long, Int) -> ByteArray? = { off, len ->
        if (off + len > bytes.size) null else bytes.copyOfRange(off.toInt(), off.toInt() + len)
    }

    @Test fun gameTdbReadsDiscIds() {
        val iso = ByteArray(0x40).also { "RMCE01".toByteArray().copyInto(it, 0) }
        assertEquals("RMCE01", GameTdbIds.readId("wii", "iso", reader(iso)))
        val wbfs = ByteArray(0x220).also { "WBFS".toByteArray().copyInto(it, 0); "GZLE01".toByteArray().copyInto(it, 0x200) }
        assertEquals("GZLE01", GameTdbIds.readId("gc", "wbfs", reader(wbfs)))
        val rvz = ByteArray(0x60).also { "RVZ\u0001".toByteArray().copyInto(it, 0); "RSBE01".toByteArray().copyInto(it, 0x58) }
        assertEquals("RSBE01", GameTdbIds.readId("wii", "rvz", reader(rvz)))
        assertNull(GameTdbIds.readId("wii", "iso", reader(ByteArray(0x40))))
    }

    @Test fun gameTdbReadsHandheldIds() {
        val nds = ByteArray(0x20).also { "AMCE".toByteArray().copyInto(it, 0x0C) }
        assertEquals("AMCE", GameTdbIds.readId("nds", "nds", reader(nds)))
        val cci = ByteArray(0x5000)
        "NCSD".toByteArray().copyInto(cci, 0x100)
        cci[0x120] = 0x20 // NCCH di 0x20 * 0x200 = 0x4000
        "CTR-P-AREE".toByteArray().copyInto(cci, 0x4000 + 0x150)
        assertEquals("AREE", GameTdbIds.readId("3ds", "3ds", reader(cci)))
    }

    @Test fun gameTdbTitlesAndBestId() {
        val text = "TITLES = https://www.gametdb.com (type: Wii language: EN)\nRMCP01 = Mario Kart Wii\nRMCE01 = Mario Kart Wii\nGZLE01 = The Legend of Zelda: The Wind Waker\n"
        val titles = GameTdbIds.parseTitles(text)
        assertEquals(3, titles.size)
        assertEquals("RMCE01", GameTdbIds.bestId("Mario Kart Wii", "wii", titles))
        assertEquals("GZLE01", GameTdbIds.bestId("Legend of Zelda, The - The Wind Waker", "gc", titles))
        assertNull(GameTdbIds.bestId("Mario Kart Wii", "gc", titles))
        assertEquals("US", GameTdbIds.regionFolder("RMCE01"))
        assertEquals("EN", GameTdbIds.regionFolder("RMCP01"))
    }

    @Test fun accentsAndNearTitlesMatch() {
        assertEquals("Okami", RomRules.stripAccents("Ōkami"))
        val pick = RomRules.bestTitleMatch("Okami", listOf("Okamiden", "Ōkami", "Oni")) { it }
        assertEquals("Ōkami", pick)
        assertNull(RomRules.bestTitleMatch("Tekken", listOf("Ridge Racer", "Gran Turismo")) { it })
    }
}
