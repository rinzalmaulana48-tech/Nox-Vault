package com.nox.noxvault

import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.nox.noxvault.data.db.AppDatabase
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.annotation.Config

/** Nama sendiri dan posisi gambar tersimpan di database. */
@RunWith(AndroidJUnit4::class)
@Config(sdk = [34])
class GameDaoEditTest {
    private val db = Room.inMemoryDatabaseBuilder(ApplicationProvider.getApplicationContext(), AppDatabase::class.java)
        .allowMainThreadQueries().build()
    private val dao = db.gameDao()

    @After fun close() = db.close()

    private fun insert(): GameEntity = runBlocking {
        dao.upsertAll(listOf(GameEntity(platformId = "ps2", sourceKey = "k", title = "Okami", fileName = "Okami (USA).iso", addedAt = 0)))
        dao.getAll().single()
    }

    @Test fun newGameHasDefaults() {
        val g = insert()
        assertNull(g.customTitle)
        assertEquals(Framing.COVER_DEFAULT, g.coverFrame)
        assertEquals(Framing.BACKGROUND_DEFAULT, g.bgFrame)
        assertEquals(Framing.LOGO_DEFAULT, g.logoFrame)
    }

    @Test fun renameAndReset() = runBlocking {
        val g = insert()
        dao.setTitle(g.id, "Okami HD", "Okami HD")
        dao.getAll().single().let {
            assertEquals("Okami HD", it.title)
            assertEquals("Okami HD", it.customTitle)
        }
        dao.setTitle(g.id, "Okami", null)
        dao.getAll().single().let {
            assertEquals("Okami", it.title)
            assertNull(it.customTitle)
        }
    }

    @Test fun framesAreStoredPerKind() = runBlocking {
        val g = insert()
        dao.setCoverFrame(g.id, 1.5f, 0.25f, -0.5f)
        dao.setLogoFrame(g.id, 0.8f, 0f, 0.1f)
        val r = dao.getAll().single()
        assertEquals(Framing(1.5f, 0.25f, -0.5f), r.frame(FrameKind.COVER))
        assertEquals(Framing.BACKGROUND_DEFAULT, r.frame(FrameKind.BACKGROUND))
        assertEquals(Framing(0.8f, 0f, 0.1f), r.frame(FrameKind.LOGO))
    }
}
