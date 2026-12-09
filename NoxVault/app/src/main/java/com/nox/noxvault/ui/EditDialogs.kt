package com.nox.noxvault.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.i18n.tr
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.rom.RomRules
import com.nox.noxvault.settings.BackgroundEffect
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import kotlin.math.roundToInt

@Composable
fun RenameDialogHost(vm: LauncherViewModel) {
    val games by vm.games.collectAsStateWithLifecycle()
    val id by vm.renameGame.collectAsStateWithLifecycle()
    val game = id?.let { g -> games?.firstOrNull { it.id == g } } ?: return
    RenameDialog(game, onSave = { vm.rename(game, it) }, onDismiss = { vm.closeRename() })
}

/** Ganti nama game di perpustakaan. Nama file atau aplikasinya tidak ikut berubah. */
@Composable
internal fun RenameDialog(game: GameEntity, onSave: (String?) -> Unit, onDismiss: () -> Unit) {
    val c = Nox.colors
    var name by remember(game.id) { mutableStateOf(game.title) }
    val field = remember { FocusRequester() }
    LaunchedEffect(Unit) { runCatching { field.requestFocus() } }
    fun save() {
        if (name.isNotBlank()) onSave(name)
    }
    NoxDialog(tr("Ganti nama", "Rename"), onDismiss = onDismiss) {
        NoxTextField(
            name, { name = it.take(120) }, tr("Nama game", "Game name"),
            Modifier.fillMaxWidth().focusRequester(field),
            placeholder = tr("Nama game", "Game name"), onDone = ::save,
        )
        val original = when {
            game.packageName != null -> tr("label aplikasinya", "the app's label")
            game.fileName != null -> "\"${RomRules.cleanTitle(game.fileName)}\""
            else -> null
        }
        Text(
            buildString {
                append(tr("Hanya nama di NoxVault yang berubah, file game-nya tidak.", "Only the name in NoxVault changes, not the game file."))
                if (game.customTitle != null && original != null) {
                    append(" ")
                    append(tr("Nama asli: $original.", "Original name: $original."))
                }
            },
            fontSize = 13.sp, color = c.muted,
        )
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.End)) {
            if (game.customTitle != null) {
                NoxButton(tr("Pakai nama asli", "Use original name"), onClick = { onSave(null) })
            }
            NoxButton(tr("Batal", "Cancel"), onClick = onDismiss)
            NoxButton(tr("Simpan", "Save"), onClick = ::save, primary = true, enabled = name.isNotBlank())
        }
    }
}

@Composable
fun FrameEditorHost(vm: LauncherViewModel) {
    val games by vm.games.collectAsStateWithLifecycle()
    val edit by vm.frameEdit.collectAsStateWithLifecycle()
    val e = edit ?: return
    val game = games?.firstOrNull { it.id == e.gameId } ?: return
    FrameEditor(vm, game, e.kind)
}

/** Gambar latar yang dipakai game ini, untuk editor posisi latar. */
fun backgroundOf(game: GameEntity): String? = game.customBackground ?: game.artUrl ?: game.cover

/**
 * Atur posisi dan ukuran sampul, latar, atau logo satu game.
 * Sentuh: geser dengan jari, cubit untuk memperbesar. Gamepad: tombol geser dan perbesar.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun FrameEditor(vm: LauncherViewModel, game: GameEntity, kind: FrameKind) {
    val c = Nox.colors
    val density = LocalDensity.current
    var edit by remember(game.id, kind) { mutableStateOf(game.frame(kind)) }
    var frameSize by remember { mutableStateOf(Size.Zero) }
    var src by remember { mutableStateOf<Size?>(null) }
    val whole = !Covers.style.fill
    val logoHeight = 72.dp
    val logoHeightPx = with(density) { logoHeight.toPx() }

    /** Geser gambar dx, dy piksel, mengikuti arah jari. */
    fun pan(dx: Float, dy: Float) {
        val s = src ?: return
        if (frameSize.width <= 0f || s.width <= 0f || s.height <= 0f) return
        edit = if (kind == FrameKind.LOGO) {
            val boxH = logoHeightPx * edit.zoom
            val contentW = minOf(frameSize.width, s.width / s.height * boxH)
            edit.copy(
                x = edit.x + Framing.biasDelta(frameSize.width, contentW, dx),
                y = edit.y + dy / (logoHeightPx * 0.5f),
            ).clamped(kind)
        } else {
            val content = ZoomScale(edit.zoom, fit = kind == FrameKind.COVER && whole).contentSize(s, frameSize)
            edit.copy(
                x = edit.x + Framing.biasDelta(frameSize.width, content.width, dx),
                y = edit.y + Framing.biasDelta(frameSize.height, content.height, dy),
            ).clamped(kind)
        }
    }

    fun zoomBy(factor: Float) {
        edit = edit.copy(zoom = edit.zoom * factor).clamped(kind)
    }

    val gestures = Modifier.pointerInput(kind) {
        detectTransformGestures { _, panChange, zoomChange, _ ->
            if (zoomChange != 1f) zoomBy(zoomChange)
            pan(panChange.x, panChange.y)
        }
    }

    Dialog(onDismissRequest = { vm.closeFrameEditor() }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Row(
            Modifier
                .fillMaxWidth(0.94f)
                .fillMaxHeight(0.92f)
                .background(c.surface, RoundedCornerShape(16.dp))
                .padding(16.dp),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            // Pratinjau
            Box(
                Modifier.weight(1f).fillMaxHeight().background(c.bg, RoundedCornerShape(12.dp)).clip(RoundedCornerShape(12.dp)),
                contentAlignment = Alignment.Center,
            ) {
                when (kind) {
                    FrameKind.COVER -> GameCover(
                        vm, game,
                        modifier = Modifier
                            .padding(12.dp)
                            .fillMaxHeight()
                            .aspectRatio(Covers.style.ratio, matchHeightConstraintsFirst = true)
                            .clip(RoundedCornerShape(12.dp))
                            .onSizeChanged { frameSize = Size(it.width.toFloat(), it.height.toFloat()) }
                            .then(gestures),
                        frame = edit,
                        onImageSize = { src = it },
                    )
                    FrameKind.BACKGROUND -> {
                        val url = backgroundOf(game)
                        val config = LocalConfiguration.current
                        val ratio = (config.screenWidthDp.toFloat() / config.screenHeightDp.coerceAtLeast(1)).coerceIn(1f, 2.4f)
                        val look = rememberBackgroundLook(vm).copy(effect = BackgroundEffect.SHARP, motion = false)
                        Box(
                            Modifier
                                .padding(12.dp)
                                .fillMaxWidth()
                                .aspectRatio(ratio)
                                .clip(RoundedCornerShape(10.dp))
                                .onSizeChanged { frameSize = Size(it.width.toFloat(), it.height.toFloat()) }
                                .then(gestures),
                        ) {
                            if (url != null) BackgroundImage(url, look, Modifier.fillMaxSize(), edit, onImageSize = { src = it })
                        }
                    }
                    FrameKind.LOGO -> {
                        val bg = backgroundOf(game)
                        val look = rememberBackgroundLook(vm)
                        Box(Modifier.fillMaxSize()) {
                            if (bg != null) BackgroundImage(bg, look.copy(motion = false), Modifier.fillMaxSize(), game.bgFrame)
                            Scrim(look.dim, false)
                            Column(Modifier.fillMaxSize().padding(24.dp), verticalArrangement = Arrangement.Center) {
                                Text(Platforms.byId(game.platformId)?.name ?: "", fontSize = 13.sp, color = c.muted)
                                Box(
                                    Modifier
                                        .fillMaxWidth()
                                        .height(logoHeight * 2.6f)
                                        .onSizeChanged { frameSize = Size(it.width.toFloat(), it.height.toFloat()) }
                                        .then(gestures),
                                    contentAlignment = Alignment.CenterStart,
                                ) {
                                    game.logo?.let { LogoImage(it, edit, logoHeight, game.title, onImageSize = { s -> src = s }) }
                                }
                                Text(tr("Main  ·  Favorit  ·  Koleksi", "Play  ·  Favorite  ·  Collections"), fontSize = 13.sp, color = c.muted)
                            }
                        }
                    }
                }
            }

            // Tombol simpan selalu terlihat di bawah; kontrol di atasnya bisa digulir.
            Column(Modifier.width(300.dp).fillMaxHeight(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Column(
                    Modifier.weight(1f).verticalScroll(rememberScrollState()),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    Text(
                        when (kind) {
                            FrameKind.COVER -> tr("Atur sampul", "Adjust cover")
                            FrameKind.BACKGROUND -> tr("Atur latar", "Adjust background")
                            FrameKind.LOGO -> tr("Atur logo", "Adjust logo")
                        },
                        fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 21.sp,
                    )
                    Text(
                        if (kind == FrameKind.LOGO) {
                            tr(
                                "Geser dengan jari, cubit untuk mengubah ukuran, atau pakai tombol di bawah.",
                                "Drag with your finger, pinch to resize, or use the buttons below.",
                            )
                        } else {
                            tr(
                                "Geser dengan jari, cubit untuk memperbesar, atau pakai tombol di bawah. Gambar yang sudah pas bisa digeser setelah diperbesar.",
                                "Drag with your finger, pinch to zoom, or use the buttons below. An image that already fits can move once you zoom in.",
                            )
                        },
                        fontSize = 13.sp, lineHeight = 18.sp, color = c.muted,
                    )
                    val label = tr("Ukuran", "Size")
                    val min = Framing.minZoom(kind)
                    val max = Framing.maxZoom(kind)
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(label, fontSize = 14.sp, modifier = Modifier.width(64.dp))
                        Slider(
                            value = edit.zoom.coerceIn(min, max),
                            onValueChange = { edit = edit.copy(zoom = it).clamped(kind) },
                            valueRange = min..max,
                            colors = SliderDefaults.colors(thumbColor = c.ring, activeTrackColor = c.ring, inactiveTrackColor = c.line),
                            modifier = Modifier.weight(1f).semantics { contentDescription = label },
                        )
                        Text("${(edit.zoom * 100).roundToInt()}%", fontSize = 14.sp, color = c.muted, modifier = Modifier.width(48.dp))
                    }
                    val step = if (frameSize.width > 0f) frameSize.width * 0.06f else 24f
                    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        NoxButton(tr("Perkecil", "Smaller"), onClick = { zoomBy(1f / 1.1f) })
                        NoxButton(tr("Perbesar", "Bigger"), onClick = { zoomBy(1.1f) })
                    }
                    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        NoxButton(tr("Kiri", "Left"), onClick = { pan(-step, 0f) })
                        NoxButton(tr("Kanan", "Right"), onClick = { pan(step, 0f) })
                        NoxButton(tr("Atas", "Up"), onClick = { pan(0f, -step) })
                        NoxButton(tr("Bawah", "Down"), onClick = { pan(0f, step) })
                    }
                    if (kind == FrameKind.LOGO) {
                        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            NoxButton(tr("Rata kiri", "Align left"), onClick = { edit = edit.copy(x = -1f) })
                            NoxButton(tr("Tengah", "Center"), onClick = { edit = edit.copy(x = 0f) })
                            NoxButton(tr("Rata kanan", "Align right"), onClick = { edit = edit.copy(x = 1f) })
                        }
                    }
                }
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    NoxButton(tr("Atur ulang", "Reset"), onClick = { edit = Framing.default(kind) })
                    NoxButton(tr("Batal", "Cancel"), onClick = { vm.closeFrameEditor() })
                    NoxButton(
                        tr("Simpan", "Save"),
                        onClick = { vm.saveFrame(game, kind, edit.takeIf { it != Framing.default(kind) }) },
                        primary = true,
                    )
                }
            }
        }
    }
}
