package com.nox.noxvault.ui.theme

import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.nox.noxvault.R

/** Token warna yang sama dengan desain di kanvas. Satu aksen: amber. */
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
)

val DarkNox = NoxColors(
    bg = Color(0xFF121316), surface = Color(0xFF1C1E23), surface2 = Color(0xFF272A31),
    ink = Color(0xFFF2F0EC), muted = Color(0xFFA9ABB2), line = Color(0xFF30333B),
    accent = Color(0xFFF5A524), accentInk = Color(0xFF17120A), ring = Color(0xFFF5A524), err = Color(0xFFFF8F7A),
)

val LightNox = NoxColors(
    bg = Color(0xFFF2F0EB), surface = Color(0xFFFFFFFF), surface2 = Color(0xFFE4E0D8),
    ink = Color(0xFF16171A), muted = Color(0xFF55585F), line = Color(0xFFD3CFC6),
    accent = Color(0xFFF5A524), accentInk = Color(0xFF17120A), ring = Color(0xFFA86400), err = Color(0xFFB3261E),
)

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
fun NoxTheme(dark: Boolean, content: @Composable () -> Unit) {
    val c = if (dark) DarkNox else LightNox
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
