package com.nox.noxvault

import androidx.compose.ui.geometry.Size
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing
import com.nox.noxvault.ui.ZoomScale
import org.junit.Assert.assertEquals
import org.junit.Test

class FramingTest {
    @Test fun defaultsMatchOldLayout() {
        val g = GameEntity(platformId = "ps2", sourceKey = "k", title = "Okami", addedAt = 0)
        assertEquals(Framing(1f, 0f, 0f), g.coverFrame)
        assertEquals(Framing(1f, 0f, 0f), g.bgFrame)
        // Logo dulu selalu rata kiri.
        assertEquals(Framing(1f, -1f, 0f), g.logoFrame)
        FrameKind.entries.forEach { assertEquals(Framing.default(it), g.frame(it)) }
    }

    @Test fun clampKeepsValuesInRange() {
        assertEquals(Framing(4f, 1f, -1f), Framing(9f, 3f, -2f).clamped(FrameKind.COVER))
        assertEquals(Framing(1f, 0f, 0f), Framing(0.2f, 0f, 0f).clamped(FrameKind.BACKGROUND))
        assertEquals(0.4f, Framing(0.1f).clamped(FrameKind.LOGO).zoom, 0f)
    }

    @Test fun cropScaleFillsFrameThenZooms() {
        // Gambar 400x300 di bingkai 300x400: Crop memperbesar sampai tinggi pas.
        val src = Size(400f, 300f)
        val dst = Size(300f, 400f)
        val base = ZoomScale(1f).contentSize(src, dst)
        assertEquals(400f, base.height, 0.01f)
        assertEquals(533.33f, base.width, 0.01f)
        val zoomed = ZoomScale(2f).contentSize(src, dst)
        assertEquals(800f, zoomed.height, 0.01f)
        // Utuh: lebar pas bingkai.
        assertEquals(300f, ZoomScale(1f, fit = true).contentSize(src, dst).width, 0.01f)
    }

    @Test fun draggingFollowsTheFinger() {
        // Gambar lebih lebar dari bingkai: geser jari ke kanan = tampilkan bagian kiri (x turun).
        val d = Framing.biasDelta(frame = 300f, content = 500f, drag = 50f)
        assertEquals(-0.5f, d, 0.0001f)
        // Seret sejauh seluruh kelebihan = pindah dari tepi kanan ke tepi kiri.
        assertEquals(-2f, Framing.biasDelta(300f, 500f, 200f), 0.0001f)
        // Gambar lebih kecil dari bingkai (logo): geser kanan = logo ke kanan (x naik).
        assertEquals(0.5f, Framing.biasDelta(500f, 300f, 50f), 0.0001f)
        // Gambar pas bingkai: tidak bisa digeser.
        assertEquals(0f, Framing.biasDelta(300f, 300f, 50f), 0f)
    }
}
