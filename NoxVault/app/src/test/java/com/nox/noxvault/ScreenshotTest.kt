package com.nox.noxvault

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Shader
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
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
 * Tidak ada akses internet: sampul diganti gambar buatan lokal supaya tata letaknya terlihat.
 */
@RunWith(AndroidJUnit4::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w915dp-h412dp-land-xhdpi")
class ScreenshotTest {
    @get:Rule val rule = createAndroidComposeRule<MainActivity>()

    /** Gambar pengganti sampul: gradasi dua warna dengan judul, cukup untuk menilai komposisi. */
    private fun fakeArt(name: String, w: Int, h: Int, from: Int, to: Int, label: String): String {
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bmp)
        val paint = Paint().apply { shader = LinearGradient(0f, 0f, w.toFloat(), h.toFloat(), from, to, Shader.TileMode.CLAMP) }
        canvas.drawRect(0f, 0f, w.toFloat(), h.toFloat(), paint)
        val text = Paint().apply { color = 0xFFFFFFFF.toInt(); textSize = w / 9f; isAntiAlias = true; isFakeBoldText = true }
        canvas.drawText(label, w * 0.08f, h * 0.88f, text)
        val file = File(rule.activity.cacheDir, "$name.png")
        file.outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
        return file.absolutePath
    }

    private fun seed() = runBlocking {
        val db = (rule.activity.application as NoxVaultApp).container.db
        val day = 86_400_000L
        val now = System.currentTimeMillis()
        val folder = "content://com.android.externalstorage.documents/tree/primary%3AROMs%2Fps2"
        db.folderDao().put(RomFolderEntity(folder, "ps2", "Memori internal / ROMs/ps2"))
        fun rom(
            id: Long, p: String, title: String, file: String, played: Long?, fav: Boolean = false,
            cover: String? = null, art: String? = null, release: Long? = null, genre: String? = null,
            dev: String? = null, pub: String? = null, summary: String? = null,
        ) = GameEntity(
            id = id, platformId = p, sourceKey = "doc:$file", title = title,
            romUri = "content://com.android.externalstorage.documents/tree/x/document/primary%3A$file",
            romDocId = "primary:ROMs/$file", fileName = file, sizeBytes = 512L * 1024 * 1024,
            folderUri = folder, isFavorite = fav, lastPlayed = played, addedAt = now,
            coverUrl = cover, artUrl = art, releaseDate = release, genre = genre, developer = dev, publisher = pub,
            summary = summary, artCheckedAt = now,
        )
        val okamiCover = fakeArt("okami", 300, 400, 0xFFB23A2E.toInt(), 0xFF2B1B3D.toInt(), "OKAMI")
        val okamiArt = fakeArt("okami-art", 640, 360, 0xFFE0A96D.toInt(), 0xFF7A2E2E.toInt(), "")
        val sotcCover = fakeArt("sotc", 300, 400, 0xFF5B6B73.toInt(), 0xFF1E262B.toInt(), "SOTC")
        val pataponCover = fakeArt("patapon", 300, 400, 0xFFF2F2F2.toInt(), 0xFF202020.toInt(), "PATAPON")
        db.gameDao().upsertAll(
            listOf(
                rom(
                    1, "ps2", "Okami", "Okami (USA).iso", now - 1 * day, fav = true, cover = okamiCover, art = okamiArt,
                    release = 1_158_710_400L, genre = "Petualangan", dev = "Clover Studio", pub = "Capcom",
                    summary = "Dewi matahari Amaterasu turun ke bumi dalam wujud serigala putih untuk memulihkan Nippon dari kutukan.",
                ),
                rom(2, "ps2", "Shadow of the Colossus", "Shadow of the Colossus (USA).iso", now - 4 * day, cover = sotcCover),
                rom(3, "ps2", "Ratchet & Clank", "Ratchet & Clank (USA).iso", null),
                rom(4, "psp", "Patapon", "Patapon (USA).iso", now - 2 * day, cover = pataponCover),
                rom(5, "psp", "LocoRoco", "LocoRoco (Europe).cso", null),
                rom(6, "snes", "Chrono Trigger", "Chrono Trigger (USA).sfc", now - 30 * day),
                rom(7, "gba", "Golden Sun", "Golden Sun (USA).gba", null),
                rom(8, "psx", "Final Fantasy VII", "Final Fantasy VII (USA).m3u", null),
            ),
        )
    }

    private fun shot(name: String) {
        // Coil memuat gambar di thread lain; beri waktu sebelum merender.
        repeat(6) {
            rule.waitForIdle()
            Thread.sleep(150)
        }
        rule.waitForIdle()
        val dir = File("build/screenshots").apply { mkdirs() }
        val view = rule.activity.window.decorView
        val bitmap = Bitmap.createBitmap(view.width, view.height, Bitmap.Config.ARGB_8888)
        view.draw(Canvas(bitmap))
        File(dir, "$name.png").outputStream().use { bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    // Tab dirender lebih dulu dari sampul, jadi node pertama yang cocok adalah tabnya.
    private fun click(text: String) =
        rule.onAllNodes(hasText(text) and hasClickAction()).onFirst().performClick()

    @Test fun screens() {
        File("build/screenshots").deleteRecursively()
        shot("0-kosong")
        seed()
        shot("1-beranda-terbaru")
        click("PS2")
        shot("2-beranda-ps2")
        click("Detail")
        shot("3-detail")
        click("Ganti emulator")
        shot("4-pengaturan-ps2")
        click("Tampilan")
        shot("5-pengaturan-tampilan")
        click("Audio")
        shot("6-pengaturan-audio")
        click("Sampul")
        shot("7-pengaturan-sampul")
        click("Tampilan")
        click("Terang")
        click("Latar NoxVault")
        rule.onNode(hasContentDescription("Kembali") and hasClickAction()).performClick()
        click("PSP")
        shot("8-beranda-terang-psp")
        rule.onNode(hasContentDescription("Cari game") and hasClickAction()).performClick()
        rule.onNode(hasContentDescription("Kolom pencarian")).performTextInput("o")
        shot("9-cari")
    }
}
