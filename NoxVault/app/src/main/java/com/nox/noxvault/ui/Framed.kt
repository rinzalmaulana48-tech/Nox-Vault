package com.nox.noxvault.ui

import androidx.compose.ui.Alignment
import androidx.compose.ui.BiasAlignment
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.ScaleFactor
import com.nox.noxvault.model.Framing

/**
 * Penuhi bingkai (atau muat utuh kalau fit) lalu perbesar zoom kali.
 * Dipadukan dengan [frameAlignment], bagian gambar yang tampil bisa dipilih tepat.
 */
data class ZoomScale(val zoom: Float, val fit: Boolean = false) : ContentScale {
    override fun computeScaleFactor(srcSize: Size, dstSize: Size): ScaleFactor {
        if (srcSize.width <= 0f || srcSize.height <= 0f) return ScaleFactor(1f, 1f)
        val w = dstSize.width / srcSize.width
        val h = dstSize.height / srcSize.height
        val s = (if (fit) minOf(w, h) else maxOf(w, h)) * zoom
        return ScaleFactor(s, s)
    }

    /** Ukuran gambar setelah diskalakan, untuk menghitung geseran. */
    fun contentSize(src: Size, dst: Size): Size {
        val f = computeScaleFactor(src, dst)
        return Size(src.width * f.scaleX, src.height * f.scaleY)
    }
}

fun Framing.alignment(): Alignment = BiasAlignment(x, y)
