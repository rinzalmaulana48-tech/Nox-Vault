package com.nox.noxvault

import android.graphics.Bitmap
import android.graphics.Canvas
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.performClick
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.RomFolderEntity
import kotlinx.coroutines.runBlocking
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File

/**
 * Merender layar di JVM (Robolectric) lalu menyimpan PNG ke build/screenshots.
 * Jalankan: ./gradlew testDebugUnitTest --tests "*ScreenshotTest*"
 */
@RunWith(AndroidJUnit4::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w915dp-h412dp-land-xhdpi")
class ScreenshotTest {
    @get:Rule val rule = createAndroidComposeRule<MainActivity>()

    private fun seed() = runBlocking {
        val db = (rule.activity.application as NoxVaultApp).container.db
        val day = 86_400_000L
        val now = System.currentTimeMillis()
        val folder = "content://com.android.externalstorage.documents/tree/primary%3AROMs%2Fpsp"
        db.folderDao().put(RomFolderEntity(folder, "psp", "Memori internal / ROMs/psp"))
        fun rom(id: Long, p: String, title: String, file: String, played: Long?, fav: Boolean = false) = GameEntity(
            id = id, platformId = p, sourceKey = "doc:$file", title = title,
            romUri = "content://com.android.externalstorage.documents/tree/x/document/primary%3A$file",
            romDocId = "primary:ROMs/$file", fileName = file, sizeBytes = 512L * 1024 * 1024,
            folderUri = folder, isFavorite = fav, lastPlayed = played, addedAt = now,
        )
        db.gameDao().upsertAll(
            listOf(
                rom(1, "psp", "Patapon", "Patapon (USA).iso", now - 2 * day, fav = true),
                rom(2, "psp", "LocoRoco", "LocoRoco (Europe).cso", now - 9 * day),
                rom(3, "ps2", "Okami", "Okami (USA).iso", null),
                rom(4, "ps2", "Shadow of the Colossus", "Shadow of the Colossus (USA).iso", null),
                rom(5, "snes", "Chrono Trigger", "Chrono Trigger (USA).sfc", now - 30 * day),
                rom(6, "snes", "Super Metroid", "Super Metroid.sfc", null),
                rom(7, "gba", "Golden Sun", "Golden Sun (USA).gba", null),
            ),
        )
    }

    private fun shot(name: String) {
        rule.waitForIdle()
        val dir = File("build/screenshots").apply { mkdirs() }
        val view = rule.activity.window.decorView
        val bitmap = Bitmap.createBitmap(view.width, view.height, Bitmap.Config.ARGB_8888)
        view.draw(Canvas(bitmap))
        File(dir, "$name.png").outputStream().use { bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    // Rail dan tab dirender lebih dulu dari sampul, jadi node pertama adalah tombol platform.
    private fun click(text: String) =
        rule.onAllNodes(hasText(text) and hasClickAction()).onFirst().performClick()

    @Test fun screens() {
        shot("0-kosong")
        seed()
        rule.waitForIdle()
        click("Semua")
        shot("1-beranda-gelap")
        click("Detail")
        shot("2-detail")
        click("Ganti emulator")
        shot("3-pengaturan-psp")
        click("Android")
        shot("4-pengaturan-android")
        rule.onNode(hasContentDescription("Kembali") and hasClickAction()).performClick()
        click("GBA")
        shot("5-beranda-gba")
        rule.onNode(hasContentDescription("Ganti ke tema terang")).performClick()
        click("Semua")
        shot("6-beranda-terang")
        click("PS2")
        rule.onNode(hasContentDescription("Pengaturan")).performClick()
        shot("7-pengaturan-ps2-terang")
    }
}
