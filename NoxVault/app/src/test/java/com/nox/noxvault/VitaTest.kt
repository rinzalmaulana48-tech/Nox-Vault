package com.nox.noxvault

import com.nox.noxvault.launch.LaunchPlan
import com.nox.noxvault.launch.LaunchPlanner
import com.nox.noxvault.launch.RomRef
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.rom.RomRules
import com.nox.noxvault.rom.VitaTitle
import java.io.ByteArrayOutputStream
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.zip.CRC32
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class VitaTest {
    /** param.sfo minimal dengan dua kunci string UTF-8. */
    private fun sfo(vararg pairs: Pair<String, String>): ByteArray {
        val keys = ByteArrayOutputStream()
        val data = ByteArrayOutputStream()
        val index = ByteBuffer.allocate(16 * pairs.size).order(ByteOrder.LITTLE_ENDIAN)
        for ((k, v) in pairs) {
            val value = (v + "\u0000").toByteArray()
            index.putShort(keys.size().toShort()).putShort(0x0204).putInt(value.size).putInt(value.size).putInt(data.size())
            keys.write((k + "\u0000").toByteArray())
            data.write(value)
        }
        val keyStart = 20 + 16 * pairs.size
        val dataStart = keyStart + keys.size()
        val header = ByteBuffer.allocate(20).order(ByteOrder.LITTLE_ENDIAN)
            .put(byteArrayOf(0, 'P'.code.toByte(), 'S'.code.toByte(), 'F'.code.toByte())).putInt(0x101)
            .putInt(keyStart).putInt(dataStart).putInt(pairs.size)
        return header.array() + index.array() + keys.toByteArray() + data.toByteArray()
    }

    private fun vpk(sfo: ByteArray, stored: Boolean): ByteArray {
        val out = ByteArrayOutputStream()
        ZipOutputStream(out).use { zip ->
            zip.putNextEntry(ZipEntry("eboot.bin")); zip.write(ByteArray(5000) { (it % 7).toByte() }); zip.closeEntry()
            val e = ZipEntry("sce_sys/param.sfo")
            if (stored) {
                e.method = ZipEntry.STORED; e.size = sfo.size.toLong(); e.compressedSize = sfo.size.toLong()
                e.crc = CRC32().apply { update(sfo) }.value
            }
            zip.putNextEntry(e); zip.write(sfo); zip.closeEntry()
        }
        return out.toByteArray()
    }

    private fun read(bytes: ByteArray) = VitaTitle.RandomRead { pos, into ->
        val n = minOf(into.size.toLong(), bytes.size - pos).toInt().coerceAtLeast(0)
        System.arraycopy(bytes, pos.toInt(), into, 0, n); n
    }

    @Test fun titleIdFromNames() {
        assertEquals("PCSE00120", VitaTitle.idIn("Persona 4 Golden [PCSE00120]"))
        assertEquals("PCSB00245", VitaTitle.idIn("pcsb00245"))
        assertEquals("PCSE00546", VitaTitle.idInPsvitaFile("PCSE00546\n"))
        assertNull(VitaTitle.idIn("Gravity Rush"))
        assertNull(VitaTitle.idIn("XPCSE001234"))
    }

    @Test fun readsParamSfoFromVpk() {
        val param = sfo("TITLE" to "Persona 4 Golden", "TITLE_ID" to "PCSE00120")
        for (stored in listOf(true, false)) {
            val zip = vpk(param, stored)
            val found = VitaTitle.sfoFromVpk(zip.size.toLong(), read(zip))
            val info = VitaTitle.parseSfo(found!!)!!
            assertEquals("PCSE00120", info.titleId)
            assertEquals("Persona 4 Golden", info.title)
        }
    }

    @Test fun notAZipGivesNull() {
        val junk = ByteArray(1000) { 1 }
        assertNull(VitaTitle.sfoFromVpk(junk.size.toLong(), read(junk)))
        assertNull(VitaTitle.parseSfo(junk))
    }

    @Test fun vita3kLaunchesByTitleId() {
        val rom = RomRef("content://x/document/a.psvita", "primary:ROMs/psvita/a.psvita", RomRules.EXTERNAL_STORAGE_AUTHORITY, "PCSE00120")
        val plan = LaunchPlanner.plan(Emulators.byId("vita3k")!!, "org.vita3k.emulator", rom) as LaunchPlan.Ready
        assertEquals("LAUNCH_PCSE00120", plan.spec.action)
        assertEquals(listOf("org.vita3k.emulator.Emulator"), plan.spec.classNames)
        assertEquals(listOf("-r", "PCSE00120"), plan.spec.arrayExtras["AppStartParameters"])
        assertNull(plan.spec.dataUri)

        val zm = LaunchPlanner.plan(Emulators.byId("vita3k_zm")!!, "org.vita3kplus.emulator", rom) as LaunchPlan.Ready
        assertEquals(listOf("org.vita3k.emulator.Emulator"), zm.spec.classNames)
        assertEquals("org.vita3kplus.emulator", zm.spec.packageName)

        val core = LaunchPlanner.plan(Emulators.byId("emucorev")!!, "com.sbro.emucorev", rom) as LaunchPlan.Ready
        assertEquals(LaunchPlanner.ACTION_MAIN, core.spec.action)
        assertEquals(listOf("com.sbro.emucorev.core.vita.Emulator"), core.spec.classNames)

        val missing = LaunchPlanner.plan(Emulators.byId("vita3k")!!, "org.vita3k.emulator", rom.copy(titleId = null))
        assertTrue(missing is LaunchPlan.Failed)
    }

    @Test fun newConsolesAreWired() {
        val ids = listOf("psvita", "segacd", "sega32x", "arcade", "neogeo", "pce", "ngp", "wonderswan", "lynx", "atari2600", "virtualboy", "3do", "msx", "c64")
        for (id in ids) {
            val p = Platforms.byId(id)!!
            assertTrue(id, p.emulatorIds.isNotEmpty())
            p.emulatorIds.forEach { assertTrue("$id: $it", Emulators.byId(it) != null) }
        }
        assertEquals("psvita", RomRules.platformForFolder("PS Vita"))
        assertEquals("pce", RomRules.platformForFolder("TurboGrafx-16"))
        assertEquals("arcade", RomRules.platformForFolder("mame"))
        assertEquals("wonderswan", RomRules.platformForFolder("WonderSwan Color"))
        assertTrue(Platforms.byId("psvita")!!.usesTitleId)
    }
}
