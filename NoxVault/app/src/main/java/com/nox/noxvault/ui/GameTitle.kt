package com.nox.noxvault.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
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
        Box(modifier.fillMaxWidth().height(logoHeight)) {
            AsyncImage(
                model = logo,
                contentDescription = game.title,
                contentScale = ContentScale.Fit,
                alignment = Alignment.CenterStart,
                onError = { failed = true },
                modifier = Modifier.fillMaxWidth().height(logoHeight),
            )
        }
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
