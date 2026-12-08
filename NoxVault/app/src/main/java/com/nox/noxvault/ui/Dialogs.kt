package com.nox.noxvault.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import coil.compose.AsyncImage
import com.nox.noxvault.R
import com.nox.noxvault.art.ImageKind
import com.nox.noxvault.art.OnlineImage
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import com.nox.noxvault.i18n.plural
import com.nox.noxvault.i18n.tr

/** Kolom isian satu baris dengan gaya NoxVault. */
@Composable
internal fun NoxTextField(
    value: String,
    onChange: (String) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    placeholder: String = tr("Belum diisi", "Not set"),
    secret: Boolean = false,
    onDone: (() -> Unit)? = null,
) {
    val c = Nox.colors
    Box(
        modifier
            .heightIn(min = 44.dp)
            .background(c.surface2, RoundedCornerShape(8.dp))
            .padding(horizontal = 12.dp),
        contentAlignment = Alignment.CenterStart,
    ) {
        if (value.isEmpty()) Text(placeholder, fontSize = 14.sp, color = c.muted)
        BasicTextField(
            value = value,
            onValueChange = onChange,
            singleLine = true,
            textStyle = TextStyle(color = c.ink, fontSize = 14.sp, fontFamily = NoxFonts.body),
            cursorBrush = SolidColor(c.ring),
            visualTransformation = if (secret) PasswordVisualTransformation() else VisualTransformation.None,
            keyboardOptions = KeyboardOptions(
                autoCorrectEnabled = false,
                keyboardType = if (secret) KeyboardType.Password else KeyboardType.Text,
                imeAction = if (onDone != null) ImeAction.Done else ImeAction.Default,
            ),
            keyboardActions = KeyboardActions(onDone = { onDone?.invoke() }),
            modifier = Modifier.fillMaxWidth().semantics { contentDescription = label },
        )
    }
}

@Composable
fun CollectionDialogHost(vm: LauncherViewModel) {
    val games by vm.games.collectAsStateWithLifecycle()
    val id by vm.collectionGame.collectAsStateWithLifecycle()
    val game = id?.let { g -> games?.firstOrNull { it.id == g } } ?: return
    CollectionDialog(vm, game)
}

/** Centang koleksi untuk satu game, atau buat koleksi baru berisi game ini. */
@Composable
private fun CollectionDialog(vm: LauncherViewModel, game: GameEntity) {
    val c = Nox.colors
    val collections by vm.collections.collectAsStateWithLifecycle()
    val members by vm.members.collectAsStateWithLifecycle()
    var name by remember { mutableStateOf("") }
    var adding by remember { mutableStateOf(false) }
    fun create() {
        if (name.isNotBlank()) {
            vm.createCollection(name, game.id)
            name = ""
            adding = false
        }
    }
    NoxDialog(tr("Koleksi untuk ${game.title}", "Collections for ${game.title}"), onDismiss = { vm.closeCollections() }) {
        if (collections.isEmpty()) {
            Text(tr("Belum ada koleksi. Buat satu, misalnya \"Sedang dimainkan\" atau \"RPG\". Koleksi muncul sebagai tab di beranda.", "No collections yet. Make one, like \"Now playing\" or \"RPG\". Collections show up as tabs on the home screen."), fontSize = 14.sp, color = c.muted)
        } else {
            Column(Modifier.heightIn(max = 220.dp).verticalScroll(rememberScrollState())) {
                collections.forEach { col ->
                    val inside = game.id in members[col.id].orEmpty()
                    Row(
                        Modifier
                            .fillMaxWidth()
                            .heightIn(min = 48.dp)
                            .semantics { stateDescription = if (inside) tr("Ada di koleksi", "In collection") else tr("Tidak ada di koleksi", "Not in collection") }
                            .noxClickable(role = Role.Checkbox, onClick = { vm.setInCollection(col.id, game.id, !inside) })
                            .padding(horizontal = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        CheckBox(inside)
                        Text(col.name, fontSize = 15.sp, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(tr("${members[col.id]?.size ?: 0} game", "${plural(members[col.id]?.size ?: 0, "game")}"), fontSize = 13.sp, color = c.muted)
                    }
                }
            }
        }
        // Kolom nama baru baru muncul setelah diminta: fokus D-pad awal tetap di daftar koleksi.
        if (adding) {
            val field = remember { FocusRequester() }
            LaunchedEffect(Unit) { runCatching { field.requestFocus() } }
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                NoxTextField(
                    name, { name = it.take(40) }, tr("Nama koleksi baru", "New collection name"), Modifier.width(300.dp).focusRequester(field),
                    placeholder = tr("Nama koleksi baru", "New collection name"), onDone = ::create,
                )
                NoxButton(tr("Buat", "Create"), onClick = ::create, primary = true, enabled = name.isNotBlank())
            }
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.End)) {
            if (!adding) NoxButton(tr("Koleksi baru", "New collection"), onClick = { adding = true }, icon = R.drawable.ic_plus, primary = collections.isEmpty())
            NoxButton(tr("Selesai", "Done"), onClick = { vm.closeCollections() }, primary = collections.isNotEmpty())
        }
    }
}

@Composable
internal fun CheckBox(checked: Boolean) {
    val c = Nox.colors
    Box(
        Modifier
            .size(22.dp)
            .then(
                if (checked) Modifier.background(c.accent, RoundedCornerShape(5.dp))
                else Modifier.border(2.dp, c.muted, RoundedCornerShape(5.dp)),
            ),
        contentAlignment = Alignment.Center,
    ) { if (checked) NoxIcon(R.drawable.ic_check, null, tint = c.accentInk, size = 16.dp) }
}

@Composable
fun OnlineImagesHost(vm: LauncherViewModel) {
    val games by vm.games.collectAsStateWithLifecycle()
    val state by vm.onlineImages.collectAsStateWithLifecycle()
    val s = state ?: return
    val game = games?.firstOrNull { it.id == s.gameId } ?: return
    OnlineImagesDialog(vm, game, s)
}

/**
 * Semua gambar dari LaunchBox dan GameTDB untuk satu game, dikelompokkan per jenis.
 * Pilih satu gambar, lalu pakai sebagai sampul atau latar.
 */
@Composable
private fun OnlineImagesDialog(vm: LauncherViewModel, game: GameEntity, state: OnlineImages) {
    val c = Nox.colors
    val context = LocalContext.current
    var picked by remember(state) { mutableStateOf<OnlineImage?>(null) }
    Dialog(onDismissRequest = { vm.closeOnlineImages() }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier
                .widthIn(max = 860.dp)
                .fillMaxWidth(0.92f)
                .heightIn(max = 560.dp)
                .background(c.surface, RoundedCornerShape(16.dp))
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(tr("Gambar online", "Online images"), fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 21.sp)
                    Text(tr("${game.title}, dari LaunchBox dan GameTDB", "${game.title}, from LaunchBox and GameTDB"), fontSize = 13.sp, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
                NoxIconButton(R.drawable.ic_close, tr("Tutup", "Close"), onClick = { vm.closeOnlineImages() })
            }
            when (state) {
                is OnlineImages.Loading -> Box(Modifier.fillMaxWidth().height(220.dp), contentAlignment = Alignment.Center) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Spinner()
                        Text(tr("Mencari gambar...", "Searching for images..."), fontSize = 14.sp, color = c.muted)
                    }
                }
                is OnlineImages.Failed -> Column(
                    Modifier.fillMaxWidth().height(220.dp),
                    verticalArrangement = Arrangement.Center,
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Text(state.message, fontSize = 14.sp, color = c.muted)
                    Spacer(Modifier.height(10.dp))
                    NoxButton(tr("Coba lagi", "Try again"), onClick = { vm.openOnlineImages(game) }, primary = true, icon = R.drawable.ic_refresh)
                }
                is OnlineImages.Loaded -> {
                    val groups = ImageKind.entries.mapNotNull { k -> state.images.filter { it.kind == k }.takeIf { it.isNotEmpty() }?.let { k to it } }
                    LazyVerticalGrid(
                        columns = GridCells.Adaptive(120.dp),
                        modifier = Modifier.weight(1f, fill = false),
                        contentPadding = PaddingValues(bottom = 4.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp),
                    ) {
                        groups.forEach { (kind, list) ->
                            item(span = { GridItemSpan(maxLineSpan) }) { SectionLabel("${kind.label} (${list.size})") }
                            items(list, key = { it.url }) { img -> ImageChoice(img, img == picked) { picked = img } }
                        }
                    }
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        val p = picked
                        Text(
                            if (p == null) tr("Pilih satu gambar.", "Pick an image.") else "${p.caption}, ${p.source}",
                            fontSize = 13.sp, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f),
                        )
                        state.page?.let { NoxButton(tr("Buka LaunchBox", "Open LaunchBox"), onClick = { vm.openUrl(it, context) }) }
                        if (p?.kind == ImageKind.LOGO) {
                            NoxButton(tr("Jadikan logo", "Use as logo"), onClick = { vm.useOnlineLogo(game, p) }, primary = true)
                        } else {
                            NoxButton(tr("Jadikan latar", "Use as background"), onClick = { p?.let { vm.useOnlineImage(game, it, background = true) } }, enabled = p != null)
                            NoxButton(tr("Jadikan sampul", "Use as cover"), onClick = { p?.let { vm.useOnlineImage(game, it, background = false) } }, primary = true, enabled = p != null)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ImageChoice(image: OnlineImage, selected: Boolean, onClick: () -> Unit) {
    val c = Nox.colors
    val shape = RoundedCornerShape(8.dp)
    Column {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(if (image.kind == ImageKind.COVER) 0.72f else 1.4f)
                .then(if (selected) Modifier.border(3.dp, c.ring, shape) else Modifier)
                .semantics { stateDescription = if (selected) tr("Dipilih", "Selected") else "" }
                .noxClickable(shape = shape, role = Role.RadioButton, onClick = onClick)
                .background(c.surface2),
        ) {
            AsyncImage(
                model = image.thumbUrl,
                contentDescription = image.caption,
                contentScale = if (image.kind == ImageKind.LOGO) ContentScale.Fit else ContentScale.Crop,
                modifier = Modifier.fillMaxSize().padding(if (selected) 3.dp else 0.dp).clip(RoundedCornerShape(6.dp)),
            )
        }
        Text(image.caption, fontSize = 11.sp, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.width(140.dp))
    }
}
