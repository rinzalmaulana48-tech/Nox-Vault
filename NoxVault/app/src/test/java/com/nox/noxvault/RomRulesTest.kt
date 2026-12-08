package com.nox.noxvault

import com.nox.noxvault.model.Platforms
import com.nox.noxvault.rom.RomRules
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class RomRulesTest {
    @Test fun cleansRegionAndDumpTags() {
        assertEquals("Chrono Trigger", RomRules.cleanTitle("Chrono_Trigger (USA) [!].sfc"))
        assertEquals("Okami", RomRules.cleanTitle("Okami (Europe) (En,Fr,De).iso"))
    }

    @Test fun keepsDiscNumber() {
        assertEquals("Xenosaga (Disc 2)", RomRules.cleanTitle("Xenosaga (USA) (Disc 2).iso"))
    }

    @Test fun ebootUsesParentFolder() {
        assertEquals("Patapon", RomRules.cleanTitle("EBOOT.PBP", "Patapon"))
    }

    @Test fun neverReturnsEmptyTitle() {
        assertEquals("(Beta)", RomRules.cleanTitle("(Beta).gba"))
    }

    @Test fun matchesByExtensionCaseInsensitive() {
        assertTrue(RomRules.matches("Patapon.ISO", Platforms.byId("psp")!!))
        assertTrue(RomRules.matches("Game.cue", Platforms.byId("ps2")!!))
        assertFalse(RomRules.matches("Game.bin", Platforms.byId("ps2")!!))
        assertFalse(RomRules.matches(".hidden.gba", Platforms.byId("gba")!!))
        assertFalse(RomRules.matches("notes.txt", Platforms.byId("snes")!!))
    }

    @Test fun convertsDocumentIdToPath() {
        val a = RomRules.EXTERNAL_STORAGE_AUTHORITY
        assertEquals("/storage/emulated/0/ROMs/snes/a.sfc", RomRules.documentIdToPath(a, "primary:ROMs/snes/a.sfc"))
        assertEquals("/storage/1A2B-3C4D/gba/b.gba", RomRules.documentIdToPath(a, "1A2B-3C4D:gba/b.gba"))
        assertNull(RomRules.documentIdToPath("com.google.android.apps.docs.storage", "primary:x"))
    }

    @Test fun readableFolderLabel() {
        assertEquals("Memori internal / ROMs/psp", RomRules.folderLabel("primary:ROMs/psp"))
        assertEquals("Kartu SD / gba", RomRules.folderLabel("1A2B-3C4D:gba"))
    }

    @Test fun libretroExactFileNameWins() {
        val names = listOf("Chrono Trigger (USA)", "Chrono Trigger (Japan)")
        assertEquals("Chrono Trigger (Japan)", RomRules.bestLibretroMatch("Chrono Trigger (Japan).sfc", "Chrono Trigger", names))
    }

    @Test fun libretroPrefersUsaWhenFileHasNoRegion() {
        val names = listOf("Super Metroid (Japan, USA) (En,Ja)", "Super Metroid (Europe) (En,Fr,De)", "Super Metroid (Japan, USA) (Rev 1)")
        assertEquals("Super Metroid (Japan, USA) (En,Ja)", RomRules.bestLibretroMatch("Super Metroid.sfc", "Super Metroid", names))
    }

    @Test fun libretroHandlesTheAndUnsafeCharacters() {
        val names = listOf("Legend of Zelda, The - A Link to the Past (USA)")
        assertEquals(names[0], RomRules.bestLibretroMatch("The Legend of Zelda - A Link to the Past.sfc", "The Legend of Zelda - A Link to the Past", names))
        assertEquals("Ratchet _ Clank", RomRules.libretroFileName("Ratchet & Clank"))
    }

    @Test fun libretroFindsCloseSpelling() {
        val names = listOf("Ookami (USA)", "Onimusha - Warlords (USA)")
        assertEquals("Ookami (USA)", RomRules.bestLibretroMatch("Okami (USA).iso", "Okami", names))
    }

    @Test fun libretroRejectsDifferentGames() {
        assertNull(RomRules.bestLibretroMatch("Mario.gba", "Mario", listOf("Wario Land 4 (USA)", "Wario (USA)")))
        assertNull(RomRules.bestLibretroMatch("Golden Sun.gba", "Golden Sun", listOf("Silent Hill (USA)")))
    }

    @Test fun readsM3uEntries() {
        val text = "# daftar disk\nFinal Fantasy VII (Disc 1).chd\r\ndisc/Final Fantasy VII (Disc 2).chd\n\n"
        assertEquals(setOf("Final Fantasy VII (Disc 1).chd", "Final Fantasy VII (Disc 2).chd"), RomRules.m3uEntries(text))
    }

    @Test fun detectsConsoleFromFolderName() {
        assertEquals("psp", RomRules.platformForFolder("PSP"))
        assertEquals("psx", RomRules.platformForFolder("PlayStation 1"))
        assertEquals("gba", RomRules.platformForFolder("Nintendo - Game Boy Advance"))
        assertEquals("gc", RomRules.platformForFolder("GameCube"))
        assertEquals("3ds", RomRules.platformForFolder("3ds"))
        assertEquals("switch", RomRules.platformForFolder("Nintendo Switch"))
        assertEquals("megadrive", RomRules.platformForFolder("Sega - Mega Drive - Genesis"))
        assertEquals("nes", RomRules.platformForFolder("NES"))
        assertEquals("gbc", RomRules.platformForFolder("Game Boy Color"))
        assertNull(RomRules.platformForFolder("Download"))
        assertNull(RomRules.platformForFolder("bios"))
    }
}
