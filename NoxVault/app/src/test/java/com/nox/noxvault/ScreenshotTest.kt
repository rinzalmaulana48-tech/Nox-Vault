package com.nox.noxvault

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Shader
import android.view.View
import androidx.compose.ui.test.hasAnyDescendant
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasScrollAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.longClick
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.performScrollToNode
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTouchInput
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.nox.noxvault.data.db.CollectionEntity
import com.nox.noxvault.data.db.CollectionGameEntity
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.PlaySessionEntity
import com.nox.noxvault.data.db.RaGameEntity
import com.nox.noxvault.data.db.RomFolderEntity
import com.nox.noxvault.i18n.Language
import java.io.File
import kotlinx.coroutines.runBlocking
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode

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

    /** Logo pengganti: teks tebal dengan garis tepi di atas latar transparan, seperti Clear Logo. */
    private fun fakeLogo(name: String, label: String, fill: Int): String {
        val w = 600
        val h = 180
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bmp)
        val stroke = Paint().apply {
            color = 0xFF1A1010.toInt(); textSize = 130f; isAntiAlias = true; isFakeBoldText = true
            style = Paint.Style.STROKE; strokeWidth = 14f
        }
        val text = Paint().apply { color = fill; textSize = 130f; isAntiAlias = true; isFakeBoldText = true }
        canvas.drawText(label, 20f, 140f, stroke)
        canvas.drawText(label, 20f, 140f, text)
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
        db.folderDao().put(RomFolderEntity(folder.replace("ps2", "switch"), "switch", "Memori internal / ROMs/switch"))
        db.folderDao().put(RomFolderEntity(folder.replace("ps2", "psvita"), "psvita", "Memori internal / ROMs/psvita"))
        fun rom(
            id: Long, p: String, title: String, file: String, played: Long?, fav: Boolean = false,
            cover: String? = null, art: String? = null, release: Long? = null, genre: String? = null,
            dev: String? = null, pub: String? = null, summary: String? = null, minutes: Long = 0, logo: String? = null,
        ) = GameEntity(
            id = id, platformId = p, sourceKey = "doc:$file", title = title,
            romUri = "content://com.android.externalstorage.documents/tree/x/document/primary%3A$file",
            romDocId = "primary:ROMs/$file", fileName = file, sizeBytes = 512L * 1024 * 1024,
            folderUri = folder, isFavorite = fav, lastPlayed = played, addedAt = now,
            coverUrl = cover, artUrl = art, releaseDate = release, genre = genre, developer = dev, publisher = pub,
            summary = summary, artCheckedAt = now, playMinutes = minutes, playCount = if (minutes > 0) 3 else 0,
            logoUrl = logo,
        )
        val okamiCover = fakeArt("okami", 300, 400, 0xFFB23A2E.toInt(), 0xFF2B1B3D.toInt(), "OKAMI")
        val okamiArt = fakeArt("okami-art", 640, 360, 0xFFE0A96D.toInt(), 0xFF7A2E2E.toInt(), "")
        val sotcCover = fakeArt("sotc", 300, 400, 0xFF5B6B73.toInt(), 0xFF1E262B.toInt(), "SOTC")
        val okamiLogo = fakeLogo("okami-logo", "OKAMI", 0xFFF4EDE0.toInt())
        val pataponCover = fakeArt("patapon", 300, 400, 0xFFF2F2F2.toInt(), 0xFF202020.toInt(), "PATAPON")
        db.gameDao().upsertAll(
            listOf(
                rom(
                    1, "ps2", "Okami", "Okami (USA).iso", now - 1 * day, fav = true, cover = okamiCover, art = okamiArt, logo = okamiLogo,
                    release = 1_158_710_400L, genre = "Petualangan", dev = "Clover Studio", pub = "Capcom",
                    summary = "Dewi matahari Amaterasu turun ke bumi dalam wujud serigala putih untuk memulihkan Nippon dari kutukan.",
                ),
                rom(2, "ps2", "Shadow of the Colossus", "Shadow of the Colossus (USA).iso", now - 4 * day, cover = sotcCover, minutes = 135),
                rom(3, "ps2", "Ratchet & Clank", "Ratchet & Clank (USA).iso", null),
                rom(4, "psp", "Patapon", "Patapon (USA).iso", now - 2 * day, cover = pataponCover),
                rom(5, "psp", "LocoRoco", "LocoRoco (Europe).cso", null),
                rom(6, "snes", "Chrono Trigger", "Chrono Trigger (USA).sfc", now - 30 * day),
                rom(7, "gba", "Golden Sun", "Golden Sun (USA).gba", null),
                rom(8, "psx", "Final Fantasy VII", "Final Fantasy VII (USA).m3u", null),
                rom(9, "switch", "Hollow Knight", "Hollow Knight.nsp", null),
                rom(10, "psvita", "Persona 4 Golden", "Persona 4 Golden [PCSE00120].psvita", null).copy(titleId = "PCSE00120"),
            ),
        )
        val col = db.collectionDao().insert(CollectionEntity(name = "Sedang dimainkan", createdAt = now))
        listOf(1L, 4L).forEach { db.collectionDao().addMember(CollectionGameEntity(col, it, now)) }
        val hour = 3_600_000L
        db.sessionDao().insertAll(
            listOf(
                PlaySessionEntity(gameId = 1, startedAt = now - 1 * day, minutes = 95),
                PlaySessionEntity(gameId = 1, startedAt = now - 3 * day, minutes = 40),
                PlaySessionEntity(gameId = 2, startedAt = now - 4 * day, minutes = 135),
                PlaySessionEntity(gameId = 4, startedAt = now - 2 * day, minutes = 25),
                PlaySessionEntity(gameId = 4, startedAt = now - 2 * day + 5 * hour, minutes = 30),
                PlaySessionEntity(gameId = 6, startedAt = now - 30 * day, minutes = 60),
            ),
        )
        db.raDao().putAll(listOf(RaGameEntity(1, 123, "Okami", null, 40, 12, 4, now)))
    }

    private fun shot(name: String) {
        // Coil memuat gambar di thread lain; beri waktu sebelum merender.
        repeat(6) {
            rule.waitForIdle()
            Thread.sleep(150)
        }
        rule.waitForIdle()
        val dir = File("build/screenshots").apply { mkdirs() }
        val main = rule.activity.window.decorView
        val bitmap = Bitmap.createBitmap(main.width, main.height, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)
        // Gambar semua jendela (termasuk dialog menu game) sesuai urutan dan posisinya.
        for (view in rootViews().ifEmpty { listOf(main) }) {
            if (view.width == 0 || !view.isShown) continue
            val loc = IntArray(2).also { view.getLocationOnScreen(it) }
            if (view !== main) canvas.drawColor(0x99000000.toInt())
            canvas.save()
            canvas.translate(loc[0].toFloat(), loc[1].toFloat())
            view.draw(canvas)
            canvas.restore()
        }
        File(dir, "$name.png").outputStream().use { bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    @Suppress("UNCHECKED_CAST")
    private fun rootViews(): List<View> = runCatching {
        val cls = Class.forName("android.view.WindowManagerGlobal")
        val global = cls.getMethod("getInstance").invoke(null)
        val field = cls.getDeclaredField("mViews").apply { isAccessible = true }
        (field.get(global) as List<View>).toList()
    }.getOrDefault(emptyList())

    // Tab dirender lebih dulu dari sampul, jadi node pertama yang cocok adalah tabnya.
    private fun click(text: String) =
        rule.onAllNodes(hasText(text) and hasClickAction()).onFirst().performClick()

    private fun clickDesc(desc: String) =
        rule.onAllNodes(hasContentDescription(desc) and hasClickAction()).onFirst().performClick()

    @Test fun screens() {
        File("build/screenshots").deleteRecursively()
        // Robolectric memakai locale en-US; paksa bahasa Indonesia untuk sebagian besar gambar.
        settings().language.set(Language.INDONESIAN)
        shot("00-kosong")
        seed()
        shot("01-galeri-terbaru")
        click("PS2")
        shot("02-galeri-ps2")
        rule.onAllNodes(hasContentDescription("Sampul Okami") and hasClickAction()).onFirst().performTouchInput { longClick() }
        shot("03-menu-game")
        click("Koleksi")
        shot("03b-koleksi-dialog")
        click("Selesai")
        rule.onAllNodes(hasContentDescription("Sampul Okami") and hasClickAction()).onFirst().performTouchInput { longClick() }
        click("Detail dan gambar")
        shot("04-detail")
        rule.onAllNodes(hasText("Pakai teks")).onFirst().performScrollTo()
        shot("04b-detail-logo")
        // 0.6: atur posisi sampul, latar, dan logo. Dialog ganti nama diuji di RenameDialogTest.
        rule.onAllNodes(hasText("Atur sampul") and hasClickAction()).onFirst().performScrollTo().performClick()
        repeat(4) { click("Perbesar") }
        repeat(3) { click("Kanan") }
        shot("04d-atur-sampul")
        click("Simpan")
        rule.onAllNodes(hasText("Atur latar") and hasClickAction()).onFirst().performScrollTo().performClick()
        repeat(3) { click("Perbesar") }
        repeat(2) { click("Atas") }
        shot("04e-atur-latar")
        click("Simpan")
        rule.onAllNodes(hasText("Atur logo") and hasClickAction()).onFirst().performScrollTo().performClick()
        click("Tengah")
        repeat(3) { click("Perkecil") }
        shot("04f-atur-logo")
        click("Simpan")
        rule.onAllNodes(hasText("Main") and hasClickAction()).onFirst().performScrollTo()
        shot("04g-detail-setelah-diatur")
        rule.onAllNodes(hasText("Ganti emulator") and hasClickAction()).onFirst().performScrollTo().performClick()
        shot("05-pengaturan-console")
        click("Tambah ROM")
        shot("05b-pilih-konsol")
        click("Batal")
        click("Nintendo Switch")
        shot("05c-emulator-switch")
        click("PlayStation Vita")
        shot("05d-emulator-vita")
        click("Tampilan")
        shot("06-pengaturan-tampilan")
        rule.onNode(hasText("Gerak pelan")).performScrollTo()
        shot("06b-pengaturan-efek-latar")
        click("Audio")
        shot("07-pengaturan-audio")
        click("Sampul")
        shot("08-pengaturan-sampul")
        click("Koleksi")
        shot("08b-pengaturan-koleksi")
        click("Achievement")
        shot("08c-pengaturan-achievement")
        click("Data")
        shot("08d-pengaturan-data")
        click("Tentang")
        shot("09-pengaturan-tentang")
        click("Tampilan")
        click("Grid")
        clickDesc("Kembali")
        // Tab baris atas bisa digeser; TERBARU sudah keluar layar karena ada tab Switch.
        rule.onAllNodes(hasScrollAction() and hasAnyDescendant(hasText("PS2"))).onFirst().performScrollToNode(hasText("TERBARU"))
        click("TERBARU")
        shot("10-grid")
        clickDesc("Tampilan: Grid. Ganti tampilan")
        click("Gelembung")
        shot("11-gelembung")
        clickDesc("Tampilan: Gelembung. Ganti tampilan")
        click("Daftar")
        shot("12-daftar")
        clickDesc("Tampilan: Daftar. Ganti tampilan")
        click("Rak")
        shot("13-rak")
        click("SEDANG DIMAINKAN")
        shot("13b-tab-koleksi")
        clickDesc("Statistik main")
        shot("13c-statistik")
        clickDesc("Kembali")
        click("Pengaturan")
        click("Tampilan")
        click("Terang")
        click("Biru")
        click("Galeri")
        click("Latar NoxVault")
        clickDesc("Kembali")
        click("PSP")
        shot("14-galeri-terang-psp")
        clickDesc("Cari game")
        rule.onNode(hasContentDescription("Kolom pencarian")).performTextInput("o")
        shot("15-cari")
        clickDesc("Kembali")
        click("Pengaturan")
        click("Tampilan")
        click("Gelap")
        click("Hijau muda")
        rule.onAllNodes(hasText("Steam 2:3") and hasClickAction()).onFirst().performScrollTo().performClick()
        shot("16-pengaturan-bentuk-sampul")
        rule.onAllNodes(hasText("Grid") and hasClickAction()).onFirst().performScrollTo().performClick()
        clickDesc("Kembali")
        shot("17-grid-steam")
        clickDesc("Tampilan: Grid. Ganti tampilan")
        click("Galeri")
        shot("17b-galeri-steam")
        click("Pengaturan")
        click("Tampilan")
        rule.onAllNodes(hasText("Pilih sendiri") and hasClickAction()).onFirst().performScrollTo().performClick()
        shot("18-warna-sendiri")
        rule.onAllNodes(hasText("English") and hasClickAction()).onFirst().performScrollTo().performClick()
        shot("19-settings-english")
        click("Console")
        shot("19b-console-english")
        clickDesc("Back")
        shot("20-home-english")
        settings().language.set(Language.INDONESIAN)
    }

    private fun settings() = (rule.activity.application as NoxVaultApp).container.settings
}
