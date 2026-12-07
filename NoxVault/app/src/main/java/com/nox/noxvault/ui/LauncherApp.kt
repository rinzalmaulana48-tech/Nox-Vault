package com.nox.noxvault.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.displayCutout
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import kotlinx.coroutines.delay

@Composable
fun LauncherApp(vm: LauncherViewModel) {
    val screen by vm.screen.collectAsStateWithLifecycle()
    val message by vm.message.collectAsStateWithLifecycle()
    val c = Nox.colors

    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) { vm.onResume() }
    BackHandler(enabled = screen != Screen.Home) { vm.back() }

    Box(
        Modifier
            .fillMaxSize()
            .background(c.bg)
            .windowInsetsPadding(WindowInsets.displayCutout),
    ) {
        Column(Modifier.fillMaxSize()) {
            Header(vm)
            Box(Modifier.weight(1f).fillMaxWidth()) {
                when (val s = screen) {
                    Screen.Home -> HomeScreen(vm)
                    is Screen.Detail -> DetailScreen(vm, s.gameId)
                    is Screen.Setup -> SetupScreen(vm, s.platformId)
                }
            }
            FooterHints(screen)
        }
        message?.let { MessageBar(vm, it, Modifier.align(Alignment.BottomCenter).padding(bottom = 40.dp)) }
    }
}

@Composable
private fun Header(vm: LauncherViewModel) {
    val c = Nox.colors
    val dark by vm.isDark.collectAsStateWithLifecycle()
    val platform by vm.platform.collectAsStateWithLifecycle()
    Row(
        Modifier
            .fillMaxWidth()
            .height(48.dp)
            .drawBehind { drawLine(c.line, Offset(0f, size.height), Offset(size.width, size.height), 1.dp.toPx()) }
            .padding(horizontal = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Row(Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            LogoMark()
            Text(
                buildAnnotatedString {
                    append("Nox")
                    withStyle(SpanStyle(color = c.ring)) { append("Vault") }
                },
                fontFamily = NoxFonts.display,
                fontWeight = FontWeight.Bold,
                fontSize = 18.sp,
            )
        }
        NoxIconButton(
            if (dark) R.drawable.ic_sun else R.drawable.ic_moon,
            if (dark) "Ganti ke tema terang" else "Ganti ke tema gelap",
            onClick = vm::toggleTheme,
        )
        NoxIconButton(R.drawable.ic_settings, "Pengaturan", onClick = {
            vm.open(Screen.Setup(vm.setupTargetFor(platform)))
        })
    }
}

@Composable
private fun FooterHints(screen: Screen) {
    val c = Nox.colors
    val hints = when (screen) {
        Screen.Home -> listOf("A" to "Main", "X" to "Detail", "Y" to "Favorit", "L1 R1" to "Platform")
        else -> listOf("A" to "Pilih", "B" to "Kembali")
    }
    Row(
        Modifier
            .fillMaxWidth()
            .height(28.dp)
            .drawBehind { drawLine(c.line, Offset(0f, 0f), Offset(size.width, 0f), 1.dp.toPx()) }
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        hints.forEach { (key, label) ->
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Box(
                    Modifier
                        .height(18.dp)
                        .widthIn(min = 18.dp)
                        .border(1.5.dp, c.muted, if (key.length == 1) CircleShape else RoundedCornerShape(9.dp))
                        .padding(horizontal = 4.dp),
                    contentAlignment = Alignment.Center,
                ) { Text(key, fontSize = 10.sp, fontWeight = FontWeight.SemiBold, color = c.muted) }
                Text(label, fontSize = 12.sp, color = c.muted)
            }
        }
    }
}

@Composable
private fun MessageBar(vm: LauncherViewModel, message: UiMessage, modifier: Modifier) {
    val c = Nox.colors
    val context = LocalContext.current
    LaunchedEffect(message.id) {
        delay(if (message.action != null) 6000 else 2500)
        vm.dismissMessage(message.id)
    }
    Row(
        modifier
            .widthIn(max = 560.dp)
            .background(c.surface2, RoundedCornerShape(10.dp))
            .border(1.dp, if (message.isError) c.err else c.line, RoundedCornerShape(10.dp))
            .padding(start = 14.dp, end = 4.dp, top = 4.dp, bottom = 4.dp)
            .semantics { liveRegion = LiveRegionMode.Polite },
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Text(message.text, fontSize = 14.sp, modifier = Modifier.weight(1f, fill = false))
        val action = message.action
        if (action != null && message.actionLabel != null) {
            NoxButton(message.actionLabel, onClick = { vm.runAction(action, context) }, primary = true)
        }
        NoxIconButton(R.drawable.ic_close, "Tutup pesan", onClick = { vm.dismissMessage(message.id) }, tint = c.muted)
    }
}

@Composable
fun Dot(size: androidx.compose.ui.unit.Dp, color: androidx.compose.ui.graphics.Color) {
    Box(Modifier.size(size).background(color, CircleShape))
}
