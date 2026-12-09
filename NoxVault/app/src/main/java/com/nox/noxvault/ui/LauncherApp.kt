package com.nox.noxvault.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.R
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import kotlinx.coroutines.delay
import com.nox.noxvault.i18n.tr

@Composable
fun LauncherApp(vm: LauncherViewModel) {
    val screen by vm.screen.collectAsStateWithLifecycle()
    val message by vm.message.collectAsStateWithLifecycle()

    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) { vm.onResume() }
    LifecycleEventEffect(Lifecycle.Event.ON_PAUSE) { vm.onPause() }
    BackHandler(enabled = screen != Screen.Home) { vm.back() }
    val coverShape by vm.settings.coverShape.flow.collectAsStateWithLifecycle()
    val coverSize by vm.settings.coverSize.flow.collectAsStateWithLifecycle()
    val coverFill by vm.settings.coverFill.flow.collectAsStateWithLifecycle()
    val coverStyle = remember(coverShape, coverSize, coverFill) { CoverStyle(coverShape.ratio, coverSize.scale, coverFill) }

    CompositionLocalProvider(LocalCoverStyle provides coverStyle) { AppContent(vm, screen, message) }
}

@Composable
private fun AppContent(vm: LauncherViewModel, screen: Screen, message: UiMessage?) {
    Box(Modifier.fillMaxSize()) {
        BackgroundFor(vm, screen)
        Box(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.displayCutout)) {
            when (val s = screen) {
                Screen.Home -> HomeScreen(vm)
                is Screen.Detail -> DetailScreen(vm, s.gameId)
                is Screen.Setup -> SetupScreen(vm, s.section)
                Screen.Search -> SearchScreen(vm)
                Screen.Stats -> StatsScreen(vm)
            }
        }
        message?.let { MessageBar(vm, it, Modifier.align(Alignment.BottomCenter).padding(bottom = 64.dp)) }
        GameMenuHost(vm)
        CollectionDialogHost(vm)
        OnlineImagesHost(vm)
        RenameDialogHost(vm)
        FrameEditorHost(vm)
    }
}

/** Dipisah supaya pergantian game terpilih hanya menggambar ulang latar, bukan seluruh layar. */
@Composable
private fun BackgroundFor(vm: LauncherViewModel, screen: Screen) {
    val games by vm.games.collectAsStateWithLifecycle()
    val focusedId by vm.focusedGameId.collectAsStateWithLifecycle()
    val id = when (screen) {
        Screen.Home -> focusedId
        is Screen.Detail -> screen.gameId
        else -> null
    }
    val game = remember(games, id) { id?.let { i -> games?.firstOrNull { it.id == i } } }
    val preview by vm.settings.videoPreview.flow.collectAsStateWithLifecycle()
    val index by vm.videoIndex.collectAsStateWithLifecycle()
    val video = remember(preview, index, game) { if (preview && game != null) vm.videoFor(game) else null }
    ScreenBackground(vm, game, dim = screen !is Screen.Home, video = video)
}

@Composable
private fun GameMenuHost(vm: LauncherViewModel) {
    val games by vm.games.collectAsStateWithLifecycle()
    val menuId by vm.menuGame.collectAsStateWithLifecycle()
    val game = menuId?.let { id -> games?.firstOrNull { it.id == id } } ?: return
    GameMenu(vm, game)
}

/** Bar atas untuk layar selain beranda: tombol kembali dan judul. */
@Composable
fun ScreenHeader(vm: LauncherViewModel, title: String, trailing: @Composable RowScope.() -> Unit = {}) {
    Row(
        Modifier.fillMaxWidth().height(56.dp).padding(horizontal = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        NoxIconButton(R.drawable.ic_back, tr("Kembali", "Back"), onClick = { vm.back() })
        Text(title, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 20.sp)
        Spacer(Modifier.weight(1f))
        trailing()
        ClockBattery()
        Spacer(Modifier.size(8.dp))
    }
}

/** Bar bawah berisi petunjuk tombol. */
@Composable
fun HintBar(content: @Composable RowScope.() -> Unit) {
    val c = Nox.colors
    Row(
        Modifier
            .fillMaxWidth()
            .height(56.dp)
            .drawBehind { drawLine(c.line, Offset(24.dp.toPx(), 0f), Offset(size.width - 24.dp.toPx(), 0f), 1.dp.toPx()) }
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp),
        content = content,
    )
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
        NoxIconButton(R.drawable.ic_close, tr("Tutup pesan", "Dismiss message"), onClick = { vm.dismissMessage(message.id) }, tint = c.muted)
    }
}

@Composable
fun Dot(size: androidx.compose.ui.unit.Dp, color: androidx.compose.ui.graphics.Color) {
    Box(Modifier.size(size).background(color, CircleShape))
}
