package com.nox.noxvault.ui.theme

import android.content.Context
import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.core.graphics.ColorUtils
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.remember
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.nox.noxvault.R
import com.nox.noxvault.settings.Accent
import com.nox.noxvault.settings.ThemeMode

/** Token warna. Satu aksen, dipilih pengguna (bawaan amber). */
@Immutable
data class NoxColors(
    val bg: Color,
    val surface: Color,
    val surface2: Color,
    val ink: Color,
    val muted: Color,
    val line: Color,
    val accent: Color,
    val accentInk: Color,
    /** Warna cincin fokus dan teks aksen. Di tema terang lebih gelap supaya kontrasnya cukup. */
    val ring: Color,
    val err: Color,
    val isDark: Boolean,
)

/**
 * Satu warna aksen: isi tombol, teks di atasnya, dan versi teks/cincin untuk tema gelap dan terang.
 * Enam warna pertama dipilih tangan. Sisanya diturunkan dari satu warna isi oleh [derivedAccent],
 * yang menggeser kecerahan sampai kontrasnya cukup: teks di tombol minimal 7:1, teks aksen di latar minimal 4.5:1.
 */
data class AccentSet(val fill: Long, val ink: Long, val ringDark: Long, val ringLight: Long)

private const val DARK_BG = 0xFF121316.toInt()
private const val LIGHT_BG = 0xFFF2F0EB.toInt()

/** Aksen dari rona dan saturasi warna [base]. */
fun derivedAccent(base: Int): AccentSet {
    val hsl = FloatArray(3)
    ColorUtils.colorToHSL(base, hsl)
    val h = hsl[0]
    val sat = hsl[1]
    fun color(l: Float, s: Float = sat) = ColorUtils.HSLToColor(floatArrayOf(h, s, l.coerceIn(0f, 1f)))
    val ink = color(0.07f, minOf(sat, 0.5f))
    var fillL = maxOf(hsl[2], 0.55f)
    while (ColorUtils.calculateContrast(ink, color(fillL)) < 7.0 && fillL < 0.95f) fillL += 0.01f
    var darkL = maxOf(fillL, 0.6f)
    while (ColorUtils.calculateContrast(color(darkL), DARK_BG) < 4.8 && darkL < 0.97f) darkL += 0.01f
    var lightL = 0.42f
    while (ColorUtils.calculateContrast(color(lightL), LIGHT_BG) < 4.8 && lightL > 0.05f) lightL -= 0.01f
    fun long(c: Int) = c.toLong() and 0xFFFFFFFFL
    return AccentSet(long(color(fillL)), long(ink), long(color(darkL)), long(color(lightL)))
}

/** Aksen bawaan. WALLPAPER dan CUSTOM butuh info dari luar, jadi lihat [resolveAccent]. */
fun accentSet(a: Accent, hue: Float = 200f): AccentSet = when (a) {
    Accent.AMBER -> AccentSet(0xFFF5A524, 0xFF17120A, 0xFFF5A524, 0xFF965A00)
    Accent.BLUE -> AccentSet(0xFF5AA9FF, 0xFF0A1424, 0xFF6DB5FF, 0xFF1C5FB0)
    Accent.GREEN -> AccentSet(0xFF3DD68C, 0xFF06180F, 0xFF46DB93, 0xFF1B7A4A)
    Accent.PINK -> AccentSet(0xFFFF7EB6, 0xFF230A16, 0xFFFF8CBE, 0xFFB02E6B)
    Accent.PURPLE -> AccentSet(0xFFB39DFF, 0xFF150F2B, 0xFFBBA7FF, 0xFF6343D6)
    Accent.RED -> AccentSet(0xFFFF7A66, 0xFF220B07, 0xFFFF8775, 0xFFB53A28)
    Accent.ORANGE -> derivedAccent(0xFFFF8A3D.toInt())
    Accent.YELLOW -> derivedAccent(0xFFF2D13A.toInt())
    Accent.LIME -> derivedAccent(0xFFA6E34A.toInt())
    Accent.TEAL -> derivedAccent(0xFF2DD4BF.toInt())
    Accent.CYAN -> derivedAccent(0xFF4FD5F5.toInt())
    Accent.INDIGO -> derivedAccent(0xFF8C9CFF.toInt())
    Accent.SILVER -> derivedAccent(0xFFD4D7DD.toInt())
    Accent.CUSTOM -> derivedAccent(hueColor(hue))
    // Tanpa Android 12, wallpaper tidak memberi warna: pakai amber.
    Accent.WALLPAPER -> accentSet(Accent.AMBER)
}

/** Warna cerah dari satu rona, untuk aksen pilihan sendiri dan slidernya. */
fun hueColor(hue: Float): Int = ColorUtils.HSLToColor(floatArrayOf(hue.coerceIn(0f, 360f), 0.85f, 0.62f))

/** Aksen yang dipakai, termasuk warna wallpaper (Material You) di Android 12 ke atas. */
fun resolveAccent(context: Context, a: Accent, hue: Float): AccentSet =
    if (a == Accent.WALLPAPER && Build.VERSION.SDK_INT >= 31) {
        derivedAccent(dynamicDarkColorScheme(context).primary.toArgb())
    } else {
        accentSet(a, hue)
    }

/** Warna isi aksen, untuk contoh warna di pengaturan. */
fun accentSwatch(set: AccentSet): Color = Color(set.fill)

fun noxColors(dark: Boolean, black: Boolean = false, accent: Accent = Accent.AMBER): NoxColors =
    noxColors(dark, black, accentSet(accent))

fun noxColors(dark: Boolean, black: Boolean, a: AccentSet): NoxColors {
    return when {
        dark && black -> NoxColors(
            bg = Color(0xFF000000), surface = Color(0xFF0E0F11), surface2 = Color(0xFF1B1D21),
            ink = Color(0xFFF2F0EC), muted = Color(0xFFA3A5AC), line = Color(0xFF26282E),
            accent = Color(a.fill), accentInk = Color(a.ink), ring = Color(a.ringDark), err = Color(0xFFFF8F7A), isDark = true,
        )
        dark -> NoxColors(
            bg = Color(0xFF121316), surface = Color(0xFF1C1E23), surface2 = Color(0xFF272A31),
            ink = Color(0xFFF2F0EC), muted = Color(0xFFA9ABB2), line = Color(0xFF30333B),
            accent = Color(a.fill), accentInk = Color(a.ink), ring = Color(a.ringDark), err = Color(0xFFFF8F7A), isDark = true,
        )
        else -> NoxColors(
            bg = Color(0xFFF2F0EB), surface = Color(0xFFFFFFFF), surface2 = Color(0xFFE4E0D8),
            ink = Color(0xFF16171A), muted = Color(0xFF55585F), line = Color(0xFFD3CFC6),
            accent = Color(a.fill), accentInk = Color(a.ink), ring = Color(a.ringLight), err = Color(0xFFB3261E), isDark = false,
        )
    }
}

val DarkNox = noxColors(dark = true)

object NoxFonts {
    val body = FontFamily(
        Font(R.font.barlow_regular, FontWeight.Normal),
        Font(R.font.barlow_medium, FontWeight.Medium),
        Font(R.font.barlow_semibold, FontWeight.SemiBold),
    )
    val display = FontFamily(
        Font(R.font.barlow_semicondensed_semibold, FontWeight.SemiBold),
        Font(R.font.barlow_semicondensed_bold, FontWeight.Bold),
    )
}

val LocalNox = staticCompositionLocalOf { DarkNox }

object Nox {
    val colors: NoxColors @Composable get() = LocalNox.current
}

@Composable
fun NoxTheme(mode: ThemeMode, accent: Accent, hue: Float = 200f, content: @Composable () -> Unit) {
    val system = isSystemInDarkTheme()
    val context = LocalContext.current
    val dark = when (mode) {
        ThemeMode.DARK, ThemeMode.BLACK -> true
        ThemeMode.LIGHT -> false
        ThemeMode.SYSTEM -> system
    }
    val c = remember(dark, mode, accent, hue) { noxColors(dark, mode == ThemeMode.BLACK, resolveAccent(context, accent, hue)) }
    val scheme = if (dark) {
        darkColorScheme(primary = c.accent, onPrimary = c.accentInk, background = c.bg, surface = c.surface, onSurface = c.ink, error = c.err)
    } else {
        lightColorScheme(primary = c.ring, onPrimary = Color.White, background = c.bg, surface = c.surface, onSurface = c.ink, error = c.err)
    }
    MaterialTheme(colorScheme = scheme) {
        CompositionLocalProvider(
            LocalNox provides c,
            LocalContentColor provides c.ink,
            LocalTextStyle provides TextStyle(fontFamily = NoxFonts.body, fontSize = 14.sp, color = c.ink),
            content = content,
        )
    }
}
