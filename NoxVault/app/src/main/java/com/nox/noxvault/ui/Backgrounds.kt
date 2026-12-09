package com.nox.noxvault.ui

import android.graphics.Bitmap
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.FilterQuality
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import coil.compose.AsyncImage
import coil.request.ImageRequest
import coil.size.Size as CoilSize
import coil.transform.Transformation
import kotlinx.coroutines.delay
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Framing
import com.nox.noxvault.settings.BackgroundEffect
import com.nox.noxvault.settings.BackgroundMode
import com.nox.noxvault.settings.BackgroundTone
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.ColorMatrix
import androidx.compose.ui.graphics.graphicsLayer
import com.nox.noxvault.settings.BackgroundPreset
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxColors
import kotlin.random.Random

/** Pilihan tampilan gambar latar yang sedang aktif. */
data class BackgroundLook(
    val effect: BackgroundEffect,
    val tone: BackgroundTone,
    val dim: Float,
    val motion: Boolean,
)

@Composable
fun rememberBackgroundLook(vm: LauncherViewModel): BackgroundLook {
    val effect by vm.settings.backgroundEffect.flow.collectAsStateWithLifecycle()
    val tone by vm.settings.backgroundTone.flow.collectAsStateWithLifecycle()
    val dim by vm.settings.backgroundDim.flow.collectAsStateWithLifecycle()
    val motion by vm.settings.backgroundMotion.flow.collectAsStateWithLifecycle()
    return remember(effect, tone, dim, motion) { BackgroundLook(effect, tone, dim, motion) }
}

/**
 * Latar seluruh layar. Urutan: latar khusus game ini, lalu mode global
 * (gambar game, gambar sendiri, atau latar NoxVault). Selalu diberi lapisan gelap/terang
 * supaya teks di atasnya tetap terbaca. Kalau game punya video pratinjau, video diputar
 * di atas gambar setelah game dipilih sebentar.
 */
@Composable
fun ScreenBackground(vm: LauncherViewModel, game: GameEntity?, dim: Boolean = false, video: String? = null) {
    val mode by vm.settings.backgroundMode.flow.collectAsStateWithLifecycle()
    val preset by vm.settings.backgroundPreset.flow.collectAsStateWithLifecycle()
    val customUri by vm.settings.backgroundUri.flow.collectAsStateWithLifecycle()
    val look = rememberBackgroundLook(vm)
    val url: String? = game?.customBackground ?: when (mode) {
        BackgroundMode.GAME -> game?.artUrl ?: game?.cover
        BackgroundMode.CUSTOM -> customUri.ifBlank { null }
        BackgroundMode.PRESET -> null
    }
    // Posisi pilihan pengguna hanya berlaku untuk gambar milik game itu, bukan latar umum.
    val fromGame = game != null && (game.customBackground != null || mode == BackgroundMode.GAME)
    val target: BackgroundShot? = url?.let { BackgroundShot(it, if (fromGame) game!!.bgFrame else Framing.BACKGROUND_DEFAULT) }
    // Saat game digeser cepat, latar baru ganti setelah berhenti sebentar. Tanpa ini tiap game
    // yang dilewati memicu unduh gambar dan animasi pudar, dan itu yang terasa patah-patah.
    var shown by remember { mutableStateOf(target) }
    LaunchedEffect(target) {
        if (shown != target) delay(260)
        shown = target
    }
    // Video baru diputar kalau game tidak diganti selama 1,5 detik.
    var playing by remember { mutableStateOf<String?>(null) }
    LaunchedEffect(video) {
        playing = null
        if (video != null) {
            delay(1500)
            playing = video
        }
    }
    val c = Nox.colors
    Box(Modifier.fillMaxSize().background(c.bg)) {
        Crossfade(targetState = shown, animationSpec = tween(300), label = "latar") { shot ->
            if (shot == null) PresetBackground(preset, Modifier.fillMaxSize()) else BackgroundImage(shot.url, look, Modifier.fillMaxSize(), shot.frame)
        }
        playing?.let { VideoLayer(vm, it, Modifier.fillMaxSize()) }
        Scrim(look.dim, dim)
    }
}

/** Gambar latar yang sedang tampil beserta posisinya. */
data class BackgroundShot(val url: String, val frame: Framing)

/** Lapisan pembaca: lebih pekat di bawah, tempat sampul dan teks info. */
@Composable
fun Scrim(level: Float, extra: Boolean, modifier: Modifier = Modifier.fillMaxSize()) {
    val c = Nox.colors
    val top = (level + if (extra) 0.14f else 0f).coerceIn(0.2f, 0.95f)
    val brush = remember(c, top) {
        Brush.verticalGradient(
            listOf(
                c.bg.copy(alpha = top),
                c.bg.copy(alpha = (top + 0.06f).coerceAtMost(0.96f)),
                c.bg.copy(alpha = maxOf(0.92f, top)),
            ),
        )
    }
    Box(modifier.background(brush))
}

/**
 * Gambar latar dengan efek pilihan pengguna.
 * Buram: diperkecil ke 72 piksel lalu di-blur di CPU sekali saja (hasilnya masuk cache Coil), jauh lebih ringan
 * daripada blur GPU di tiap frame. Piksel: diperkecil ke 40 piksel lalu diperbesar tanpa penghalusan.
 * Warna diubah dengan ColorFilter saat digambar, tanpa membuat bitmap baru.
 */
@Composable
fun BackgroundImage(
    url: String,
    look: BackgroundLook,
    modifier: Modifier,
    frame: Framing = Framing.BACKGROUND_DEFAULT,
    onImageSize: ((androidx.compose.ui.geometry.Size) -> Unit)? = null,
) {
    val context = LocalContext.current
    val c = Nox.colors
    val request = remember(url, look.effect) {
        ImageRequest.Builder(context).data(url).apply {
            when (look.effect) {
                BackgroundEffect.BLUR -> size(72).transformations(SoftBlur)
                BackgroundEffect.PIXEL -> size(40)
                BackgroundEffect.SHARP -> size(1280)
            }
        }.build()
    }
    val filter = remember(look.tone, c.accent) { toneFilter(look.tone, c.accent) }
    val zoom = if (look.motion) {
        val t = rememberInfiniteTransition(label = "gerak")
        t.animateFloat(0f, 1f, infiniteRepeatable(tween(24_000, easing = LinearEasing), RepeatMode.Reverse), label = "t")
    } else {
        null
    }
    AsyncImage(
        model = request,
        contentDescription = null,
        contentScale = ZoomScale(frame.zoom),
        alignment = frame.alignment(),
        onSuccess = if (onImageSize == null) null else { st -> onImageSize(st.painter.intrinsicSize) },
        filterQuality = if (look.effect == BackgroundEffect.PIXEL) FilterQuality.None else FilterQuality.Low,
        colorFilter = filter,
        modifier = modifier.then(
            if (zoom == null) {
                Modifier
            } else {
                Modifier.graphicsLayer {
                    val p = zoom.value
                    scaleX = 1.06f + 0.06f * p
                    scaleY = 1.06f + 0.06f * p
                    translationX = (p - 0.5f) * size.width * 0.04f
                }
            },
        ),
    )
}

private fun toneFilter(tone: BackgroundTone, accent: Color): ColorFilter? = when (tone) {
    BackgroundTone.ORIGINAL -> null
    BackgroundTone.MONO -> ColorFilter.colorMatrix(ColorMatrix().apply { setToSaturation(0f) })
    BackgroundTone.SEPIA -> ColorFilter.colorMatrix(
        ColorMatrix(
            floatArrayOf(
                0.393f, 0.769f, 0.189f, 0f, 0f,
                0.349f, 0.686f, 0.168f, 0f, 0f,
                0.272f, 0.534f, 0.131f, 0f, 0f,
                0f, 0f, 0f, 1f, 0f,
            ),
        ),
    )
    // Terang gelap gambar dipakai, warnanya diganti warna aksen.
    BackgroundTone.ACCENT -> ColorFilter.colorMatrix(
        ColorMatrix(
            floatArrayOf(
                0.299f * accent.red, 0.587f * accent.red, 0.114f * accent.red, 0f, 0f,
                0.299f * accent.green, 0.587f * accent.green, 0.114f * accent.green, 0f, 0f,
                0.299f * accent.blue, 0.587f * accent.blue, 0.114f * accent.blue, 0f, 0f,
                0f, 0f, 0f, 1f, 0f,
            ),
        ),
    )
}

/** Blur kotak tiga kali pada bitmap kecil: hasilnya mirip blur gaussian. */
private object SoftBlur : Transformation {
    override val cacheKey = "soft-blur-3"

    override suspend fun transform(input: Bitmap, size: CoilSize): Bitmap {
        val src = if (input.config == Bitmap.Config.ARGB_8888 && input.isMutable) input else input.copy(Bitmap.Config.ARGB_8888, true)
        val w = src.width
        val h = src.height
        val px = IntArray(w * h)
        src.getPixels(px, 0, w, 0, 0, w, h)
        val tmp = IntArray(w * h)
        repeat(3) {
            boxPass(px, tmp, w, h, 3, horizontal = true)
            boxPass(tmp, px, w, h, 3, horizontal = false)
        }
        src.setPixels(px, 0, w, 0, 0, w, h)
        return src
    }

    private fun boxPass(from: IntArray, to: IntArray, w: Int, h: Int, r: Int, horizontal: Boolean) {
        val lines = if (horizontal) h else w
        val len = if (horizontal) w else h
        for (line in 0 until lines) {
            for (i in 0 until len) {
                var a = 0; var rr = 0; var g = 0; var b = 0; var n = 0
                for (k in -r..r) {
                    val j = (i + k).coerceIn(0, len - 1)
                    val p = if (horizontal) from[line * w + j] else from[j * w + line]
                    a += p ushr 24; rr += (p shr 16) and 0xFF; g += (p shr 8) and 0xFF; b += p and 0xFF; n++
                }
                val out = ((a / n) shl 24) or ((rr / n) shl 16) or ((g / n) shl 8) or (b / n)
                if (horizontal) to[line * w + i] = out else to[i * w + line] = out
            }
        }
    }
}

@Composable
fun PresetBackground(preset: BackgroundPreset, modifier: Modifier) {
    val c = Nox.colors
    Canvas(modifier.background(c.bg)) {
        when (preset) {
            BackgroundPreset.VAULT -> drawVault(c)
            BackgroundPreset.NIGHT -> drawNight(c)
            BackgroundPreset.SCANLINE -> drawScanlines(c)
            BackgroundPreset.PLAIN -> Unit
        }
    }
}

/** Pintu brankas raksasa di kanan, diambil dari konsep logo pertama. */
private fun DrawScope.drawVault(c: NoxColors) {
    val center = Offset(size.width * 0.80f, size.height * 0.58f)
    val unit = size.minDimension
    val line = c.line
    listOf(0.95f, 0.78f, 0.62f).forEachIndexed { i, r ->
        drawCircle(line.copy(alpha = 0.55f - i * 0.1f), radius = unit * r, center = center, style = Stroke(width = (6 - i * 2).dp.toPx()))
    }
    drawCircle(
        line.copy(alpha = 0.7f), radius = unit * 0.86f, center = center,
        style = Stroke(width = 5.dp.toPx(), pathEffect = PathEffect.dashPathEffect(floatArrayOf(6.dp.toPx(), 14.dp.toPx()))),
    )
    // Roda pengunci: jari-jari tipis, satu ruas amber sebagai satu-satunya aksen.
    for (k in 0 until 8) {
        val a = Math.toRadians(k * 45.0 + 12)
        val inner = unit * 0.18f
        val outer = unit * 0.55f
        drawLine(
            line.copy(alpha = 0.35f),
            Offset(center.x + inner * Math.cos(a).toFloat(), center.y + inner * Math.sin(a).toFloat()),
            Offset(center.x + outer * Math.cos(a).toFloat(), center.y + outer * Math.sin(a).toFloat()),
            strokeWidth = 3.dp.toPx(),
        )
    }
    drawArc(
        c.accent.copy(alpha = 0.22f), startAngle = 200f, sweepAngle = 48f, useCenter = false,
        topLeft = Offset(center.x - unit * 0.78f, center.y - unit * 0.78f),
        size = androidx.compose.ui.geometry.Size(unit * 1.56f, unit * 1.56f),
        style = Stroke(width = 6.dp.toPx()),
    )
}

/** Nox = malam: bintang acak tetap (seed) dan bulan sabit di pojok kanan atas. */
private fun DrawScope.drawNight(c: NoxColors) {
    drawRect(Brush.verticalGradient(listOf(c.surface, c.bg)))
    val rnd = Random(42)
    repeat(140) {
        val x = rnd.nextFloat() * size.width
        val y = rnd.nextFloat() * size.height * 0.85f
        val r = (0.6f + rnd.nextFloat() * 1.4f).dp.toPx()
        drawCircle(c.ink.copy(alpha = 0.10f + rnd.nextFloat() * 0.35f), r, Offset(x, y))
    }
    val moon = Offset(size.width * 0.84f, size.height * 0.24f)
    val mr = size.minDimension * 0.13f
    drawCircle(c.ink.copy(alpha = 0.30f), mr, moon)
    drawCircle(c.surface, mr * 0.88f, Offset(moon.x + mr * 0.42f, moon.y - mr * 0.30f))
}

/** Garis CRT halus dan pita cahaya diagonal, nuansa konsol lama. */
private fun DrawScope.drawScanlines(c: NoxColors) {
    drawRect(
        Brush.linearGradient(
            listOf(c.bg, c.surface2.copy(alpha = 0.9f), c.bg),
            start = Offset(0f, size.height),
            end = Offset(size.width, 0f),
        ),
    )
    val step = 4.dp.toPx()
    var y = 0f
    while (y < size.height) {
        drawLine(Color.Black.copy(alpha = 0.16f), Offset(0f, y), Offset(size.width, y), strokeWidth = 1.dp.toPx())
        y += step
    }
}
