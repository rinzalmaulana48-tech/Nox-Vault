package com.nox.noxvault.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.BiasAlignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import coil.compose.AsyncImage
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.model.Framing
import com.nox.noxvault.ui.theme.NoxFonts

/**
 * Judul game: logo kalau setelan "Judul game" memakai logo dan game ini punya logo, selain itu teks.
 * Kalau logo gagal dimuat (misalnya tanpa internet), judul teks yang tampil.
 */
@Composable
fun GameTitle(
    vm: LauncherViewModel,
    game: GameEntity,
    fontSize: TextUnit,
    lineHeight: TextUnit,
    logoHeight: Dp,
    maxLines: Int,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
) {
    val useLogo by vm.settings.titleLogo.flow.collectAsStateWithLifecycle()
    val logo = game.logo.takeIf { useLogo }
    var failed by remember(logo) { mutableStateOf(false) }
    if (logo != null && !failed) {
        LogoImage(logo, game.logoFrame, logoHeight, game.title, modifier, onError = { failed = true })
    } else {
        Text(
            game.title,
            color = color,
            fontFamily = NoxFonts.display,
            fontWeight = FontWeight.Bold,
            fontSize = fontSize,
            lineHeight = lineHeight,
            maxLines = maxLines,
            overflow = TextOverflow.Ellipsis,
            modifier = modifier,
        )
    }
}

/**
 * Logo dengan ukuran dan letak pilihan pengguna: tinggi kotak logo ikut zoom,
 * x mengatur letak mendatar (kiri sampai kanan), y menggeser naik turun setengah tinggi logo.
 */
@Composable
fun LogoImage(
    url: String,
    frame: Framing,
    logoHeight: Dp,
    contentDescription: String?,
    modifier: Modifier = Modifier,
    onError: (() -> Unit)? = null,
    onImageSize: ((androidx.compose.ui.geometry.Size) -> Unit)? = null,
) {
    val height = logoHeight * frame.zoom
    Box(modifier.fillMaxWidth().height(height).offset(y = logoHeight * 0.5f * frame.y)) {
        AsyncImage(
            model = url,
            contentDescription = contentDescription,
            contentScale = ContentScale.Fit,
            alignment = BiasAlignment(frame.x, 0f),
            onError = { onError?.invoke() },
            onSuccess = { st -> onImageSize?.invoke(st.painter.intrinsicSize) },
            modifier = Modifier.fillMaxWidth().height(height),
        )
    }
}
