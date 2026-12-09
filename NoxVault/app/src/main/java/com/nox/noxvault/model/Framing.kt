package com.nox.noxvault.model

import kotlin.math.abs

/** Gambar mana yang diatur posisinya. */
enum class FrameKind { COVER, BACKGROUND, LOGO }

/**
 * Posisi dan ukuran satu gambar di dalam bingkainya.
 * zoom: 1 = ukuran normal. x dan y dari -1 sampai 1: bagian gambar yang tampil
 * (-1 tepi kiri/atas, 0 tengah, 1 tepi kanan/bawah). Untuk logo, x adalah letak mendatar
 * dan y geser naik turun.
 */
data class Framing(val zoom: Float = 1f, val x: Float = 0f, val y: Float = 0f) {
    fun clamped(kind: FrameKind): Framing = copy(
        zoom = zoom.coerceIn(minZoom(kind), maxZoom(kind)),
        x = x.coerceIn(-1f, 1f),
        y = y.coerceIn(-1f, 1f),
    )

    companion object {
        val COVER_DEFAULT = Framing()
        val BACKGROUND_DEFAULT = Framing()
        /** Logo bawaan rata kiri, sama seperti sebelum ada pengaturan ini. */
        val LOGO_DEFAULT = Framing(1f, -1f, 0f)

        fun default(kind: FrameKind) = when (kind) {
            FrameKind.COVER -> COVER_DEFAULT
            FrameKind.BACKGROUND -> BACKGROUND_DEFAULT
            FrameKind.LOGO -> LOGO_DEFAULT
        }

        fun minZoom(kind: FrameKind) = if (kind == FrameKind.LOGO) 0.4f else 1f
        fun maxZoom(kind: FrameKind) = if (kind == FrameKind.LOGO) 2.5f else 4f

        /**
         * Perubahan x atau y saat gambar digeser `drag` piksel. Gambar ikut jari:
         * kalau gambar lebih besar dari bingkai, bagian yang tampil bergeser ke arah sebaliknya.
         */
        fun biasDelta(frame: Float, content: Float, drag: Float): Float {
            val room = frame - content
            return if (abs(room) < 1f) 0f else 2f * drag / room
        }
    }
}
