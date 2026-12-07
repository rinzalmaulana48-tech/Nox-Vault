package com.nox.noxvault

import android.graphics.Bitmap
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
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
        File(dir, "$name.png").outputStream().use {
            rule.onRoot().captureToImage().asAndroidBitmap().compress(Bitmap.CompressFormat.PNG, 100, it)
        }
    }

    @Test fun screens() {
        shot("0-kosong")
        seed()
        rule.waitForIdle()
        rule.onNodeWithText("Semua").performClick()
        shot("1-beranda-gelap")
        rule.onNodeWithText("Detail").performClick()
        shot("2-detail")
        rule.onNodeWithText("Ganti emulator").performClick()
        shot("3-pengaturan-psp")
        rule.onNodeWithText("Kembali", useUnmergedTree = true).performClick()
        rule.onNodeWithText("GBA").performClick()
        rule.onNodeWithText("Golden Sun").performClick()
        shot("4-gba-terang-sebelum")
        rule.onNodeWithContentDescriptionCompat("Ganti ke tema terang")
        shot("5-gba-terang")
    }

    private fun androidx.compose.ui.test.junit4.AndroidComposeTestRule<*, *>.onNodeWithContentDescriptionCompat(label: String) {
        onNode(androidx.compose.ui.test.hasContentDescription(label)).performClick()
    }
}
