package com.nox.noxvault

import com.nox.noxvault.ra.RaParser
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class RaParserTest {
    @Test fun gameList() {
        val list = RaParser.gameList("""[{"ID":1,"Title":"Okami","ImageIcon":"/Images/1.png","NumAchievements":40},{"ID":2,"Title":"~Hack~ X","NumAchievements":5}]""")
        assertEquals(2, list.size)
        assertEquals("Okami", list[0].title)
        assertEquals(40, list[0].achievements)
    }

    @Test fun completion() {
        val (total, list) = RaParser.completion(
            """{"Count":1,"Total":3,"Results":[{"GameID":7,"Title":"Okami","ConsoleID":21,"MaxPossible":40,"NumAwarded":10,"NumAwardedHardcore":4}]}""",
        )
        assertEquals(3, total)
        assertEquals(7L, list[0].id)
        assertEquals(10, list[0].earned)
        assertEquals(4, list[0].earnedHardcore)
    }

    @Test fun detailPutsEarnedFirst() {
        val d = RaParser.gameDetail(
            """
            {"ID":7,"Title":"Okami","NumAchievements":3,"NumAwardedToUser":1,"NumAwardedToUserHardcore":0,
             "Achievements":{
               "11":{"ID":11,"Title":"A","Description":"a","Points":5,"BadgeName":"100","DisplayOrder":1},
               "12":{"ID":12,"Title":"B","Description":"b","Points":10,"BadgeName":"101","DisplayOrder":2,"DateEarned":"2024-01-01 10:00:00"},
               "13":{"ID":13,"Title":"C","Description":"c","Points":25,"BadgeName":"102","DisplayOrder":3,"DateEarned":null}
             }}
            """.trimIndent(),
        )
        assertEquals(listOf(12L, 11L, 13L), d.achievements.map { it.id })
        assertTrue(d.achievements[0].earned)
        assertFalse(d.achievements[1].earned)
        assertTrue(d.achievements[1].badgeUrl.endsWith("/Badge/100_lock.png"))
        assertTrue(d.achievements[0].badgeUrl.endsWith("/Badge/101.png"))
        assertEquals("https://retroachievements.org/game/7", d.page)
    }

    @Test fun matchTitlesSkipsHacksAndSplitsAliases() {
        assertEquals(emptyList<String>(), RaParser.matchTitles("~Hack~ Mario"))
        assertEquals(emptyList<String>(), RaParser.matchTitles("Okami [Subset - Bonus]"))
        assertEquals(listOf("Pokemon Red", "Pokemon Blue"), RaParser.matchTitles("Pokemon Red | Pokemon Blue"))
    }
}
