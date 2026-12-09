package com.nox.noxvault.ui

import androidx.annotation.DrawableRes
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.draw.blur
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.nox.noxvault.R
import com.nox.noxvault.i18n.tr
import com.nox.noxvault.data.AppIconCache
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import java.text.DateFormat
import java.util.Date
import java.util.concurrent.TimeUnit

/** Bisa diklik dan difokus D-pad, dengan cincin fokus yang jelas. */
fun Modifier.noxClickable(
    shape: Shape = RoundedCornerShape(8.dp),
    enabled: Boolean = true,
    role: Role = Role.Button,
    onFocus: (() -> Unit)? = null,
    onClick: () -> Unit,
): Modifier = composed {
    var focused by remember { mutableStateOf(false) }
    val ring = Nox.colors.ring
    this
        .then(if (focused) Modifier.border(3.dp, ring, shape) else Modifier)
        .onFocusChanged {
            focused = it.isFocused
            if (it.isFocused) onFocus?.invoke()
        }
        .clip(shape)
        .clickable(enabled = enabled, role = role, onClick = onClick)
}

@Composable
fun NoxIcon(@DrawableRes id: Int, contentDescription: String?, tint: Color = Nox.colors.ink, size: Dp = 20.dp) {
    Icon(painterResource(id), contentDescription, tint = tint, modifier = Modifier.size(size))
}

@Composable
fun NoxButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    primary: Boolean = false,
    @DrawableRes icon: Int? = null,
    enabled: Boolean = true,
    /** Warna latar tombol biasa; ganti kalau tombol duduk di atas permukaan surface2. */
    container: Color? = null,
) {
    val c = Nox.colors
    val bg = if (primary) c.accent else container ?: c.surface2
    val fg = if (primary) c.accentInk else c.ink
    Row(
        modifier
            .heightIn(min = 44.dp)
            .noxClickable(enabled = enabled, onClick = onClick)
            .background(if (enabled) bg else bg.copy(alpha = 0.45f))
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        if (icon != null) NoxIcon(icon, null, tint = fg, size = 18.dp)
        Text(
            text,
            color = if (enabled) fg else fg.copy(alpha = 0.6f),
            fontFamily = NoxFonts.display,
            fontWeight = FontWeight.SemiBold,
            fontSize = 15.sp,
            maxLines = 1,
        )
    }
}

@Composable
fun NoxIconButton(@DrawableRes icon: Int, label: String, onClick: () -> Unit, tint: Color = Nox.colors.ink) {
    Box(
        Modifier.size(44.dp).noxClickable(onClick = onClick),
        contentAlignment = Alignment.Center,
    ) { NoxIcon(icon, label, tint = tint) }
}

@Composable
fun Spinner(size: Dp = 16.dp) {
    CircularProgressIndicator(
        modifier = Modifier.size(size),
        color = Nox.colors.ring,
        trackColor = Nox.colors.line,
        strokeWidth = 2.dp,
    )
}

@Composable
fun CenterMessage(
    title: String,
    body: String? = null,
    loading: Boolean = false,
    actions: @Composable () -> Unit = {},
) {
    Box(Modifier.fillMaxSize().padding(24.dp), contentAlignment = Alignment.Center) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            if (loading) {
                Spinner(24.dp)
                Spacer(Modifier.height(12.dp))
            }
            Text(title, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 20.sp, textAlign = TextAlign.Center)
            if (body != null) {
                Spacer(Modifier.height(6.dp))
                Text(body, color = Nox.colors.muted, fontSize = 14.sp, textAlign = TextAlign.Center, modifier = Modifier.width(360.dp))
            }
            Spacer(Modifier.height(14.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { actions() }
        }
    }
}

@Composable
fun rememberAppIcon(cache: AppIconCache, packageName: String?): ImageBitmap? {
    val state by produceState(initialValue = packageName?.let(cache::peek), packageName) {
        value = packageName?.let { cache.load(it) }
    }
    return state
}

@Composable
fun AppIconImage(cache: AppIconCache, packageName: String?, size: Dp, contentDescription: String? = null) {
    val bmp = rememberAppIcon(cache, packageName)
    if (bmp != null) {
        Image(bmp, contentDescription, modifier = Modifier.size(size))
    } else {
        Box(Modifier.size(size).clip(RoundedCornerShape(size / 4)).background(Nox.colors.line))
    }
}

@Composable
fun LogoMark(size: Dp = 28.dp) {
    Image(painterResource(R.drawable.ic_logo), contentDescription = tr("Logo NoxVault", "NoxVault logo"), modifier = Modifier.size(size))
}

@Composable
fun SectionLabel(text: String, modifier: Modifier = Modifier) {
    Text(
        text,
        modifier = modifier,
        color = Nox.colors.muted,
        fontFamily = NoxFonts.display,
        fontWeight = FontWeight.SemiBold,
        fontSize = 13.sp,
        letterSpacing = 0.4.sp,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis,
    )
}

/** "Terakhir dimainkan kemarin". Versi pendek tanpa awalan: "Kemarin". */
fun lastPlayedText(time: Long?, now: Long = System.currentTimeMillis(), short: Boolean = false): String {
    if (time == null) return if (short) tr("Belum pernah", "Never") else tr("Belum pernah dimainkan", "Never played")
    val days = TimeUnit.MILLISECONDS.toDays(now - time)
    val whenText = when {
        days < 1 -> tr("hari ini", "today")
        days < 2 -> tr("kemarin", "yesterday")
        days < 30 -> tr("$days hari lalu", "$days days ago")
        else -> DateFormat.getDateInstance(DateFormat.MEDIUM, com.nox.noxvault.i18n.Lang.locale).format(Date(time))
    }
    return if (short) whenText.replaceFirstChar { it.uppercase() } else tr("Terakhir dimainkan $whenText", "Last played $whenText")
}

fun sizeText(bytes: Long?): String {
    if (bytes == null || bytes <= 0) return tr("Tidak diketahui", "Unknown")
    val mb = bytes / (1024.0 * 1024.0)
    return if (mb >= 1024) String.format("%.1f GB", mb / 1024) else String.format("%.0f MB", mb.coerceAtLeast(1.0))
}

// Komponen versi 0.2

/** Sampul game. Tanpa gambar (atau gagal dimuat): kartu judul untuk konsol, ikon aplikasi untuk Android. */
@Composable
fun GameCover(
    vm: LauncherViewModel,
    game: com.nox.noxvault.data.db.GameEntity,
    modifier: Modifier = Modifier,
    compact: Boolean = false,
    /** Ukuran unduhan gambar dalam piksel. Isi kalau sampul nanti diperbesar dengan graphicsLayer. */
    loadSizePx: Int = 0,
    /** Untuk sampul bulat: judul di tengah, tanpa label platform dan lencana favorit di pojok. */
    round: Boolean = false,
    /** Untuk gambar mini di samping judul: tanpa sampul cukup label platform di tengah. */
    thumb: Boolean = false,
    /** Posisi gambar. Bawaan: yang disimpan untuk game ini. Editor posisi mengisi nilai sementara. */
    frame: com.nox.noxvault.model.Framing = game.coverFrame,
    /** Dipanggil dengan ukuran asli gambar setelah dimuat (untuk editor posisi). */
    onImageSize: ((androidx.compose.ui.geometry.Size) -> Unit)? = null,
) {
    val c = Nox.colors
    Box(modifier.background(c.surface2)) {
        val platform = com.nox.noxvault.model.Platforms.byId(game.platformId)
        if (thumb && game.packageName == null) {
            Text(
                platform?.shortName ?: "",
                fontSize = 10.sp, fontWeight = FontWeight.SemiBold, color = c.muted, maxLines = 1,
                modifier = Modifier.align(Alignment.Center),
            )
        } else if (round) {
            if (game.packageName != null) {
                Box(Modifier.align(Alignment.Center)) { AppIconImage(vm.icons, game.packageName, 48.dp) }
            } else {
                Text(
                    game.title,
                    fontFamily = NoxFonts.display, fontWeight = FontWeight.SemiBold,
                    fontSize = 13.sp, lineHeight = 14.sp, maxLines = 3, overflow = TextOverflow.Ellipsis,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.align(Alignment.Center).padding(horizontal = 14.dp),
                )
            }
        } else if (game.packageName != null) {
            Column(Modifier.fillMaxSize().padding(8.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                Spacer(Modifier.weight(1f))
                AppIconImage(vm.icons, game.packageName, if (compact) 40.dp else 56.dp)
                Spacer(Modifier.weight(1f))
                Text(
                    game.title, fontSize = if (compact) 11.sp else 13.sp, lineHeight = 14.sp, maxLines = 2,
                    overflow = TextOverflow.Ellipsis, textAlign = TextAlign.Center,
                )
            }
        } else {
            Text(
                platform?.shortName ?: "", fontSize = 10.sp, color = c.muted, fontWeight = FontWeight.SemiBold,
                modifier = Modifier.align(Alignment.TopStart).padding(8.dp),
            )
            Text(
                game.title,
                fontFamily = NoxFonts.display, fontWeight = FontWeight.SemiBold,
                fontSize = if (compact) 12.sp else 15.sp, lineHeight = if (compact) 13.sp else 16.sp,
                maxLines = 4, overflow = TextOverflow.Ellipsis,
                modifier = Modifier.align(Alignment.BottomStart).padding(8.dp),
            )
        }
        val cover = game.cover
        if (cover != null) {
            val context = androidx.compose.ui.platform.LocalContext.current
            // Sampul yang diperbesar diunduh lebih tajam, sampai 2048 piksel.
            val sizePx = if (loadSizePx <= 0) 0 else (loadSizePx * frame.zoom).toInt().coerceAtMost(maxOf(loadSizePx, 2048))
            val model = remember(cover, sizePx) {
                if (sizePx <= 0) cover else coil.request.ImageRequest.Builder(context).data(cover).size(sizePx).build()
            }
            val whole = !LocalCoverStyle.current.fill && !round && !thumb
            if (whole) {
                // Gambar utuh: sisa ruang diisi salinan buram dan gelap dari gambar yang sama.
                coil.compose.AsyncImage(
                    model = model,
                    contentDescription = null,
                    contentScale = androidx.compose.ui.layout.ContentScale.Crop,
                    modifier = Modifier.fillMaxSize().blur(18.dp),
                )
                Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.45f)))
            }
            coil.compose.AsyncImage(
                model = model,
                contentDescription = tr("Sampul ${game.title}", "${game.title} cover"),
                contentScale = ZoomScale(frame.zoom, fit = whole),
                alignment = frame.alignment(),
                onSuccess = if (onImageSize == null) null else { st -> onImageSize(st.painter.intrinsicSize) },
                modifier = Modifier.fillMaxSize(),
            )
        }
        if (game.isFavorite && !round && !thumb) {
            Box(
                Modifier.align(Alignment.TopEnd).padding(5.dp).size(20.dp).background(c.bg.copy(alpha = 0.75f), RoundedCornerShape(10.dp)),
                contentAlignment = Alignment.Center,
            ) { NoxIcon(R.drawable.ic_star_filled, tr("Favorit", "Favorite"), tint = c.ring, size = 13.dp) }
        }
    }
}

/** Jam dan baterai di pojok kanan atas, seperti layar utama konsol. */
@Composable
fun ClockBattery() {
    val c = Nox.colors
    val context = androidx.compose.ui.platform.LocalContext.current
    val now by produceState(System.currentTimeMillis()) {
        while (true) {
            value = System.currentTimeMillis()
            kotlinx.coroutines.delay(15_000)
        }
    }
    val battery by produceState(-1, now) {
        value = runCatching {
            val i = context.registerReceiver(null, android.content.IntentFilter(android.content.Intent.ACTION_BATTERY_CHANGED))
            val level = i?.getIntExtra(android.os.BatteryManager.EXTRA_LEVEL, -1) ?: -1
            val scale = i?.getIntExtra(android.os.BatteryManager.EXTRA_SCALE, 100) ?: 100
            if (level < 0) -1 else level * 100 / scale
        }.getOrDefault(-1)
    }
    val time = remember(now) { java.text.SimpleDateFormat("HH:mm", java.util.Locale.getDefault()).format(Date(now)) }
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        Text(time, fontSize = 16.sp, fontWeight = FontWeight.Medium)
        if (battery >= 0) {
            Text("·", color = c.muted)
            NoxIcon(R.drawable.ic_battery, null, tint = c.ink, size = 18.dp)
            Text("$battery%", fontSize = 16.sp, fontWeight = FontWeight.Medium)
        }
    }
}

/** Glyph tombol gamepad (A, B, X, Y, L1, R1). */
@Composable
fun PadGlyph(key: String, filled: Boolean = false) {
    val c = Nox.colors
    val shape = if (key.length == 1) androidx.compose.foundation.shape.CircleShape else RoundedCornerShape(7.dp)
    Box(
        Modifier
            .height(24.dp)
            .widthIn(min = 24.dp)
            .then(if (filled) Modifier.background(c.ink, shape) else Modifier.border(1.5.dp, c.ink.copy(alpha = 0.8f), shape))
            .padding(horizontal = 5.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text(key, fontSize = 11.sp, fontWeight = FontWeight.Bold, color = if (filled) c.bg else c.ink)
    }
}

/** Satu petunjuk di bar bawah. Bisa diketuk, jadi pengguna layar sentuh tetap bisa memakainya. */
@Composable
fun HintButton(key: String, label: String, onClick: (() -> Unit)?, @DrawableRes icon: Int? = null) {
    val content: @Composable () -> Unit = {
        Row(
            Modifier.padding(horizontal = 8.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            if (icon != null) NoxIcon(icon, null, size = 20.dp) else PadGlyph(key)
            Text(label, fontSize = 15.sp, fontWeight = FontWeight.Medium)
        }
    }
    if (onClick == null) Box { content() } else Box(Modifier.heightIn(min = 44.dp).noxClickable(onClick = onClick), contentAlignment = Alignment.Center) { content() }
}

/** Pilihan berbentuk chip untuk pengaturan. */
@Composable
fun ChoiceChip(label: String, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    Box(
        Modifier
            .heightIn(min = 40.dp)
            .noxClickable(role = Role.RadioButton, onClick = onClick)
            .background(if (selected) c.ink else c.surface2)
            .padding(horizontal = 14.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text(label, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = if (selected) c.bg else c.ink)
    }
}

fun releaseText(seconds: Long?): String? = seconds?.let {
    java.text.SimpleDateFormat(tr("d MMM yyyy", "MMM d, yyyy"), com.nox.noxvault.i18n.Lang.locale).format(Date(it * 1000))
}

/**
 * Klik untuk tile game: ketuk sekali langsung main, tahan untuk membuka menu game.
 * Fokus D-pad memanggil [onFocus] supaya game itu jadi game terpilih.
 */
@OptIn(androidx.compose.foundation.ExperimentalFoundationApi::class)
fun Modifier.gameTile(
    shape: Shape,
    title: String,
    onFocus: () -> Unit,
    onClick: () -> Unit,
    onLongClick: () -> Unit,
): Modifier = composed {
    val haptic = androidx.compose.ui.platform.LocalHapticFeedback.current
    this
        .onFocusChanged { if (it.isFocused) onFocus() }
        .clip(shape)
        .combinedClickable(
            onClickLabel = tr("Main $title", "Play $title"),
            onLongClickLabel = tr("Menu $title", "$title menu"),
            onLongClick = {
                haptic.performHapticFeedback(androidx.compose.ui.hapticfeedback.HapticFeedbackType.LongPress)
                onLongClick()
            },
            onClick = onClick,
        )
}

fun playTimeText(minutes: Long): String? = when {
    minutes <= 0 -> null
    minutes < 60 -> tr("$minutes menit", "$minutes min")
    else -> {
        val h = minutes / 60
        val m = minutes % 60
        if (m == 0L || h >= 10) tr("$h jam", "$h h") else tr("$h jam $m menit", "$h h $m min")
    }
}
