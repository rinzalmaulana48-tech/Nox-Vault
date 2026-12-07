package com.nox.noxvault

import com.nox.noxvault.launch.LaunchPlan
import com.nox.noxvault.launch.LaunchPlanner
import com.nox.noxvault.launch.RomRef
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.rom.RomRules
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class LaunchPlannerTest {
    private val rom = RomRef(
        documentUri = "content://com.android.externalstorage.documents/tree/primary%3AROMs/document/primary%3AROMs%2Fa.sfc",
        documentId = "primary:ROMs/a.sfc",
        authority = RomRules.EXTERNAL_STORAGE_AUTHORITY,
    )

    @Test fun ppssppUsesViewWithData() {
        val plan = LaunchPlanner.plan(Emulators.byId("ppsspp")!!, "org.ppsspp.ppsspp", rom) as LaunchPlan.Ready
        assertEquals(LaunchPlanner.ACTION_VIEW, plan.spec.action)
        assertEquals("org.ppsspp.ppsspp.PpssppActivity", plan.spec.className)
        assertEquals(rom.documentUri, plan.spec.dataUri)
        assertEquals(rom.documentUri, plan.spec.grantUri)
    }

    @Test fun nethersx2PutsUriInExtra() {
        val plan = LaunchPlanner.plan(Emulators.byId("nethersx2")!!, "xyz.aethersx2.android", rom) as LaunchPlan.Ready
        assertEquals(LaunchPlanner.ACTION_MAIN, plan.spec.action)
        assertEquals(rom.documentUri, plan.spec.stringExtras["bootPath"])
    }

    @Test fun retroarchGetsPathAndCore() {
        val plan = LaunchPlanner.plan(Emulators.byId("retroarch_snes")!!, "com.retroarch.aarch64", rom) as LaunchPlan.Ready
        assertEquals("/storage/emulated/0/ROMs/a.sfc", plan.spec.stringExtras["ROM"])
        assertEquals("/data/data/com.retroarch.aarch64/cores/snes9x_libretro_android.so", plan.spec.stringExtras["LIBRETRO"])
    }

    @Test fun retroarchRejectsCloudProviders() {
        val cloud = rom.copy(authority = "com.google.android.apps.docs.storage")
        assertTrue(LaunchPlanner.plan(Emulators.byId("retroarch_gba")!!, "com.retroarch", cloud) is LaunchPlan.Failed)
    }

    @Test fun missingEmulatorFails() {
        val plan = LaunchPlanner.plan(Emulators.byId("ppsspp")!!, null, rom)
        assertTrue(plan is LaunchPlan.Failed)
    }

    @Test fun chooserWorksWithoutPackage() {
        val plan = LaunchPlanner.plan(Emulators.byId("chooser")!!, null, rom) as LaunchPlan.Ready
        assertTrue(plan.spec.useChooser)
        assertEquals(null, plan.spec.packageName)
    }
}
