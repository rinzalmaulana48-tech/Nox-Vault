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
        assertTrue(RomRules.matches("Patapon.ISO", Platforms.psp))
        assertTrue(RomRules.matches("Game.cue", Platforms.ps2))
        assertFalse(RomRules.matches("Game.bin", Platforms.ps2))
        assertFalse(RomRules.matches(".hidden.gba", Platforms.gba))
        assertFalse(RomRules.matches("notes.txt", Platforms.snes))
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
}
