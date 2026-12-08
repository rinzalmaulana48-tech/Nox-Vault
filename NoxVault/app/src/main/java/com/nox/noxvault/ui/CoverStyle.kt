package com.nox.noxvault.ui

import androidx.compose.runtime.Composable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.min

/** Bentuk dan ukuran sampul dari Pengaturan > Tampilan, dibagikan ke semua tampilan game. */
data class CoverStyle(
    /** Lebar dibagi tinggi, misalnya 0.75 untuk 3:4. */
    val ratio: Float = 0.75f,
    /** Pengali ukuran untuk Grid, Rak, Gelembung, dan Cari. */
    val scale: Float = 1f,
    /** true: gambar dipotong memenuhi bentuk. false: gambar utuh di atas versi buramnya. */
    val fill: Boolean = true,
) {
    val wide: Boolean get() = ratio > 1f

    /** Lebar sampul untuk tinggi tertentu. */
    fun widthFor(height: Dp): Dp = height * ratio

    /**
     * Ukuran sampul yang muat di dalam kotak maxWidth x maxHeight tanpa mengubah bentuknya.
     * Dipakai untuk sampul besar (menu game, Detail) supaya bentuk lebar tidak memakan layar.
     */
    fun fit(maxWidth: Dp, maxHeight: Dp): Pair<Dp, Dp> {
        val height = min(maxHeight, maxWidth / ratio)
        return height * ratio to height
    }
}

val LocalCoverStyle = staticCompositionLocalOf { CoverStyle() }

object Covers {
    val style: CoverStyle @Composable get() = LocalCoverStyle.current
}
