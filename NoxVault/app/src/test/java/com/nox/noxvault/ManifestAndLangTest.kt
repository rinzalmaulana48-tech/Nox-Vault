package com.nox.noxvault

import com.nox.noxvault.i18n.Lang
import com.nox.noxvault.i18n.Language
import com.nox.noxvault.i18n.tr
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.Platforms
import java.io.File
import java.util.Locale
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ManifestAndLangTest {
    @After fun reset() = Lang.apply(Language.INDONESIAN)

    /** Android 11+ menyembunyikan paket lain kecuali disebut di <queries>. */
    @Test fun manifestQueriesEveryEmulatorPackage() {
        val manifest = File("src/main/AndroidManifest.xml").readText()
        val listed = Regex("""<package android:name="([^"]+)"""").findAll(manifest).map { it.groupValues[1] }.toSet()
        val missing = Emulators.allPackages - listed
        assertTrue("Tidak ada di <queries>: ${missing.sorted()}", missing.isEmpty())
    }

    @Test fun systemLanguageFollowsLocale() {
        Lang.apply(Language.SYSTEM, Locale("in", "ID"))
        assertFalse(Lang.english)
        Lang.apply(Language.SYSTEM, Locale("id"))
        assertFalse(Lang.english)
        Lang.apply(Language.SYSTEM, Locale.US)
        assertTrue(Lang.english)
        Lang.apply(Language.SYSTEM, Locale.JAPAN)
        assertTrue(Lang.english)
    }

    @Test fun translatedLabelsSwitch() {
        Lang.apply(Language.ENGLISH)
        assertEquals("Android games", Platforms.android.name)
        assertEquals("Choose an app every time", Emulators.byId("chooser")!!.name)
        assertEquals("RetroArch, Flycast core", Emulators.byId("retroarch_dc")!!.name)
        assertTrue(Emulators.byId("eden")!!.note!!.startsWith("Install it"))
        assertEquals("Save", tr("Simpan", "Save"))
        Lang.apply(Language.INDONESIAN)
        assertEquals("Game Android", Platforms.android.name)
        assertEquals("Pilih aplikasi tiap kali main", Emulators.byId("chooser")!!.name)
        assertEquals("Simpan", tr("Simpan", "Save"))
    }
}
