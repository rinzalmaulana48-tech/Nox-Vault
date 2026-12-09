package com.nox.noxvault.ui

import androidx.activity.ComponentActivity
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertTextEquals
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasContentDescription
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextReplacement
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.i18n.Lang
import com.nox.noxvault.i18n.Language
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.annotation.Config

/**
 * Dialog ganti nama diuji di sini, bukan di ScreenshotTest: Robolectric tidak pernah idle
 * kalau kotak teks ada di dalam Dialog pada ukuran layar landscape yang dipakai ScreenshotTest.
 */
@RunWith(AndroidJUnit4::class)
@Config(sdk = [34])
class RenameDialogTest {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()

    private val game = GameEntity(platformId = "ps2", sourceKey = "k", title = "Okami", fileName = "Okami (USA).iso", addedAt = 0)
    private val saved = mutableListOf<String?>()
    private var dismissed = false

    private fun show(g: GameEntity) {
        Lang.apply(Language.INDONESIAN)
        rule.setContent { RenameDialog(g, onSave = { saved += it }, onDismiss = { dismissed = true }) }
    }

    private fun button(text: String) = rule.onNode(hasText(text) and hasClickAction())

    @Test fun savesNewName() {
        show(game)
        val field = rule.onNode(hasContentDescription("Nama game"))
        field.assertTextEquals("Okami")
        field.performTextReplacement("Okami HD")
        button("Simpan").performClick()
        assertEquals(listOf<String?>("Okami HD"), saved)
    }

    @Test fun blankNameCannotBeSaved() {
        show(game)
        rule.onNode(hasContentDescription("Nama game")).performTextReplacement("   ")
        button("Simpan").assertIsNotEnabled()
        assertTrue(saved.isEmpty())
    }

    @Test fun originalNameOnlyOfferedForCustomTitle() {
        show(game)
        assertTrue(rule.onAllNodes(hasText("Pakai nama asli")).fetchSemanticsNodes().isEmpty())
    }

    @Test fun resetToOriginalName() {
        show(game.copy(title = "Okami HD", customTitle = "Okami HD"))
        rule.onNode(hasText("Nama asli", substring = true)).assertExists()
        button("Pakai nama asli").performClick()
        assertEquals(listOf<String?>(null), saved)
    }

    @Test fun cancelCloses() {
        show(game)
        button("Batal").performClick()
        assertTrue(dismissed)
        assertTrue(saved.isEmpty())
    }
}
