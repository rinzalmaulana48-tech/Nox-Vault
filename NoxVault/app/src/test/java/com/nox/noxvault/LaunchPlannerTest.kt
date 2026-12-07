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
        assertEquals(listOf("org.ppsspp.ppsspp.PpssppActivity"), plan.spec.classNames)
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

    @Test fun armsx2OpensWithData() {
        val plan = LaunchPlanner.plan(Emulators.byId("armsx2")!!, "come.nanodata.armsx2", rom) as LaunchPlan.Ready
        assertEquals(LaunchPlanner.ACTION_VIEW, plan.spec.action)
        assertEquals("come.nanodata.armsx2", plan.spec.packageName)
        assertTrue("com.armsx2.MainActivity" in plan.spec.classNames)
        assertEquals(rom.documentUri, plan.spec.dataUri)
    }

    @Test fun armsx2NightlyUsesItsOwnActivity() {
        val plan = LaunchPlanner.plan(Emulators.byId("armsx2")!!, "com.armsx2.nightly", rom) as LaunchPlan.Ready
        assertEquals(listOf("com.armsx2.MainActivity"), plan.spec.classNames)
    }

    @Test fun pizzaBoySendsRomUriExtra() {
        val plan = LaunchPlanner.plan(Emulators.byId("pizzaboy")!!, "it.dbtecno.pizzaboygba", rom) as LaunchPlan.Ready
        assertEquals(LaunchPlanner.ACTION_MAIN, plan.spec.action)
        assertEquals(null, plan.spec.dataUri)
        assertEquals(rom.documentUri, plan.spec.stringExtras["rom_uri"])
        assertEquals(rom.documentUri, plan.spec.grantUri)
    }

    @Test fun duckstationDisablesResume() {
        val plan = LaunchPlanner.plan(Emulators.byId("duckstation")!!, "com.github.stenzek.duckstation", rom) as LaunchPlan.Ready
        assertEquals(rom.documentUri, plan.spec.stringExtras["bootPath"])
        assertEquals(false, plan.spec.boolExtras["resumeState"])
    }

    @Test fun dolphinUsesLeanbackCategory() {
        val plan = LaunchPlanner.plan(Emulators.byId("dolphin")!!, "org.dolphinemu.dolphinemu", rom) as LaunchPlan.Ready
        assertEquals(rom.documentUri, plan.spec.stringExtras["AutoStartFile"])
        assertTrue(plan.spec.categories.any { it.endsWith("LEANBACK_LAUNCHER") })
    }

    @Test fun everyPlatformHasAKnownEmulatorAndChooser() {
        com.nox.noxvault.model.Platforms.consoles.forEach { p ->
            assertTrue(p.id, p.emulatorIds.all { Emulators.byId(it) != null })
            assertEquals(p.id, "chooser", p.emulatorIds.last())
        }
        assertTrue("armsx2" in com.nox.noxvault.model.Platforms.byId("ps2")!!.emulatorIds)
    }
}
