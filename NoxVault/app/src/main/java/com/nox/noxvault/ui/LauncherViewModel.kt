package com.nox.noxvault.ui

import android.app.Application
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.OpenableColumns
import android.view.KeyEvent
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import androidx.work.WorkInfo
import androidx.work.WorkManager
import com.nox.noxvault.NoxVaultApp
import com.nox.noxvault.audio.Sfx
import com.nox.noxvault.data.DetectedFolder
import com.nox.noxvault.data.InstalledApp
import com.nox.noxvault.data.ScanOutcome
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.data.db.RomFolderEntity
import com.nox.noxvault.launch.LaunchPlan
import com.nox.noxvault.launch.LaunchPlanner
import com.nox.noxvault.launch.LaunchResult
import com.nox.noxvault.launch.RomRef
import com.nox.noxvault.model.FrameKind
import com.nox.noxvault.model.Framing
import com.nox.noxvault.model.Emulator
import com.nox.noxvault.model.Emulators
import com.nox.noxvault.model.Platform
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.settings.GameView
import com.nox.noxvault.settings.SortOrder
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.asSharedFlow
import com.nox.noxvault.work.Jobs
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.util.concurrent.TimeUnit
import com.nox.noxvault.i18n.plural
import com.nox.noxvault.i18n.tr

sealed interface Screen {
    data object Home : Screen
    data class Detail(val gameId: Long) : Screen
    data class Setup(val section: String) : Screen
    data object Search : Screen
    data object Stats : Screen
}

object SetupSection {
    const val DISPLAY = "tampilan"
    const val AUDIO = "audio"
    const val ART = "sampul"
    const val CONSOLE = "console"
    const val ANDROID = Platforms.ANDROID_ID
    const val COLLECTIONS = "koleksi"
    const val ACHIEVEMENTS = "achievement"
    const val DATA = "data"
    const val ABOUT = "tentang"
}

/** Tab koleksi buatan pengguna memakai ID "col:<id>". */
object CollectionTabs {
    private const val PREFIX = "col:"
    fun id(collectionId: Long) = "$PREFIX$collectionId"
    fun parse(tab: String): Long? = if (tab.startsWith(PREFIX)) tab.removePrefix(PREFIX).toLongOrNull() else null
}

sealed interface OnlineImages {
    val gameId: Long
    data class Loading(override val gameId: Long) : OnlineImages
    data class Loaded(override val gameId: Long, val images: List<com.nox.noxvault.art.OnlineImage>, val page: String?) : OnlineImages
    data class Failed(override val gameId: Long, val message: String) : OnlineImages
}

sealed interface RaDetailState {
    data object Loading : RaDetailState
    data class Loaded(val detail: com.nox.noxvault.ra.RaGameDetail) : RaDetailState
    data class Failed(val message: String) : RaDetailState
}

sealed interface RaAccount {
    data object Idle : RaAccount
    data object Working : RaAccount
    data class Done(val text: String) : RaAccount
    data class Failed(val message: String) : RaAccount
}

/** Satu tab di bar atas: Terbaru, Favorit, lalu platform yang punya game. */
data class HomeTab(val id: String, val label: String)

sealed interface MessageAction {
    data class OpenStore(val packageName: String) : MessageAction
    data class OpenSetup(val section: String) : MessageAction
}

data class UiMessage(
    val text: String,
    val isError: Boolean = false,
    val actionLabel: String? = null,
    val action: MessageAction? = null,
    val id: Long = System.nanoTime(),
)

sealed interface ScanStatus {
    data object Scanning : ScanStatus
    data class Done(val found: Int, val failedFolders: List<String>) : ScanStatus
    data class Error(val message: String) : ScanStatus
}

sealed interface AppsState {
    data object Loading : AppsState
    data class Loaded(val apps: List<InstalledApp>, val included: Set<String>) : AppsState
    data class Error(val message: String) : AppsState
}

sealed interface Detection {
    data object Running : Detection
    data class Found(val tree: Uri, val folders: List<DetectedFolder>) : Detection
    data object Empty : Detection
    data class Error(val message: String) : Detection
}

data class ArtStatus(val pending: Int, val running: Boolean, val done: Int, val total: Int)

class LauncherViewModel(app: Application) : AndroidViewModel(app) {
    private val container = (app as NoxVaultApp).container
    private val repo = container.repository
    private val launcher = container.launcher
    val settings = container.settings
    val icons = container.icons

    /** null berarti database belum selesai dibaca (status memuat). */
    val games: StateFlow<List<GameEntity>?> =
        repo.allGames.stateIn(viewModelScope, SharingStarted.Eagerly, null)
    val folders: StateFlow<List<RomFolderEntity>> =
        repo.folders.stateIn(viewModelScope, SharingStarted.Eagerly, emptyList())
    val emulatorChoices: StateFlow<Map<String, String>> =
        repo.emulatorChoices.stateIn(viewModelScope, SharingStarted.Eagerly, emptyMap())

    val collections: StateFlow<List<com.nox.noxvault.data.db.CollectionEntity>> =
        repo.collections.stateIn(viewModelScope, SharingStarted.Eagerly, emptyList())

    /** ID koleksi ke ID game di dalamnya. */
    val members: StateFlow<Map<Long, Set<Long>>> = repo.collectionMembers
        .map { list -> list.groupBy({ it.collectionId }, { it.gameId }).mapValues { it.value.toSet() } }
        .stateIn(viewModelScope, SharingStarted.Eagerly, emptyMap())

    val sessions: StateFlow<List<com.nox.noxvault.data.db.PlaySessionEntity>> =
        repo.sessions.stateIn(viewModelScope, SharingStarted.Lazily, emptyList())

    /** ID game ke progres RetroAchievements. */
    val achievements: StateFlow<Map<Long, com.nox.noxvault.data.db.RaGameEntity>> = container.achievements.progress
        .map { list -> list.associateBy { it.gameId } }
        .stateIn(viewModelScope, SharingStarted.Eagerly, emptyMap())

    val tabs: StateFlow<List<HomeTab>> = combine(games, collections) { list, cols -> buildTabs(list.orEmpty(), cols) }
        .stateIn(viewModelScope, SharingStarted.Eagerly, listOf(HomeTab(Platforms.RECENT_ID, "Terbaru")))

    private val _focused = MutableStateFlow<Long?>(null)
    val focusedGameId = _focused.asStateFlow()
    private val _screen = MutableStateFlow<Screen>(Screen.Home)
    val screen = _screen.asStateFlow()
    private val _message = MutableStateFlow<UiMessage?>(null)
    val message = _message.asStateFlow()
    private val _scan = MutableStateFlow<Map<String, ScanStatus>>(emptyMap())
    val scanStatus = _scan.asStateFlow()
    private val _installed = MutableStateFlow<Map<String, String?>>(emptyMap())
    /** emulatorId ke nama paket yang terpasang, atau null kalau belum terpasang. */
    val installedEmulators = _installed.asStateFlow()
    private val _apps = MutableStateFlow<AppsState>(AppsState.Loading)
    val apps = _apps.asStateFlow()
    val query = MutableStateFlow("")

    /** Game yang menunya sedang terbuka (tekan lama atau tombol X). */
    private val _menuGame = MutableStateFlow<Long?>(null)
    val menuGame = _menuGame.asStateFlow()

    /** Permintaan agar tampilan menggulir ke game tertentu (misalnya dari tombol Acak). */
    private val _scrollTo = MutableSharedFlow<Long>(extraBufferCapacity = 1)
    val scrollTo = _scrollTo.asSharedFlow()

    val artStatus: StateFlow<ArtStatus> = combine(
        repo.pendingArt,
        WorkManager.getInstance(app).getWorkInfosForUniqueWorkFlow(Jobs.ART),
    ) { pending, infos ->
        val running = infos.firstOrNull { it.state == WorkInfo.State.RUNNING }
        ArtStatus(
            pending = pending,
            running = running != null,
            done = running?.progress?.getInt("done", 0) ?: 0,
            total = running?.progress?.getInt("total", 0) ?: 0,
        )
    }.stateIn(viewModelScope, SharingStarted.Eagerly, ArtStatus(0, false, 0, 0))

    // Dideklarasikan sebelum init: blok init langsung mengisinya.
    private val _videoIndex = MutableStateFlow<Map<String, String>>(emptyMap())
    val videoIndex = _videoIndex.asStateFlow()

    init {
        container.sfx // muat efek suara sejak awal supaya ketukan pertama sudah berbunyi
        Jobs.schedulePeriodicScan(app)
        viewModelScope.launch {
            combine(settings.musicMode.flow, settings.musicUri.flow, settings.musicVolume.flow) { m, u, v -> Triple(m, u, v) }
                .collect { (mode, uri, volume) -> container.music.configure(mode, uri, volume) }
        }
        viewModelScope.launch {
            settings.videoFolder.flow.collect { folder -> _videoIndex.value = container.videos.build(folder) }
        }
    }

    // Video pratinjau

    fun videoFor(game: GameEntity?): String? =
        game?.let { com.nox.noxvault.data.VideoIndex.find(_videoIndex.value, it) }

    fun duckMusic(on: Boolean) = container.music.duck(on)

    fun setVideoFolder(uri: Uri?) {
        if (uri != null) persist(uri)
        settings.videoFolder.set(uri?.toString() ?: "")
        if (uri != null) {
            viewModelScope.launch {
                kotlinx.coroutines.delay(300)
                val n = container.videos.build(uri.toString()).values.distinct().size
                notify(if (n == 0) tr("Tidak ada file video di folder itu.", "No video files in that folder.") else tr("$n video ditemukan.", "$n videos found."), isError = n == 0)
            }
        }
    }

    fun setCustomVideo(game: GameEntity, uri: Uri?) {
        viewModelScope.launch {
            repo.setCustomVideo(game.id, uri?.toString())
            notify(if (uri == null) tr("Video pratinjau ${game.title} dihapus.", "Preview video for ${game.title} removed.") else tr("Video pratinjau ${game.title} dipasang.", "Preview video for ${game.title} set."))
        }
    }

    fun openUrl(url: String, context: Context) {
        try {
            context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        } catch (_: android.content.ActivityNotFoundException) {
            notify(tr("Tidak ada aplikasi untuk membuka tautan ini.", "No app can open this link."), isError = true)
        }
    }

    fun onResume() {
        container.music.onForeground()
        settlePlaySession()
        viewModelScope.launch {
            runCatching { repo.refreshAndroidGames() }
            refreshEmulators()
        }
        // Progres achievement diperbarui paling sering tiap 6 jam, sesudah koleksi selesai dibaca.
        if (System.currentTimeMillis() - settings.raLastSync.value > TimeUnit.HOURS.toMillis(6)) {
            viewModelScope.launch {
                games.first { it != null }
                syncRa(quiet = true)
            }
        }
        // Pindai ulang folder ROM kalau sudah lebih dari 30 menit sejak terakhir.
        if (System.currentTimeMillis() - settings.lastScanAt.value > TimeUnit.MINUTES.toMillis(30)) {
            Jobs.scanNow(getApplication())
        } else {
            Jobs.fetchArt(getApplication())
        }
    }

    fun onPause() = container.music.onBackground()

    /** Waktu main = dari game dibuka sampai kembali ke NoxVault. Lebih dari 12 jam dianggap lupa ditutup. */
    private fun settlePlaySession() {
        val id = settings.sessionGame.value
        if (id == 0L) return
        val minutes = (System.currentTimeMillis() - settings.sessionStart.value) / 60_000
        settings.sessionGame.set(0L)
        if (minutes in 1..720) viewModelScope.launch { repo.addPlaySession(id, settings.sessionStart.value, minutes) }
    }

    private fun refreshEmulators() {
        _installed.value = Emulators.list.associate { it.id to launcher.installedPackage(it) }
    }

    // Suara

    fun sfx(s: Sfx) {
        if (settings.sfxOn.value) container.sfx.play(s, settings.sfxVolume.value)
    }

    // Tab dan daftar game

    private fun buildTabs(all: List<GameEntity>, cols: List<com.nox.noxvault.data.db.CollectionEntity>): List<HomeTab> {
        val tabs = mutableListOf(HomeTab(Platforms.RECENT_ID, "Terbaru"))
        if (all.any { it.isFavorite }) tabs += HomeTab(Platforms.FAVORITES_ID, "Favorit")
        if (all.isNotEmpty()) cols.forEach { tabs += HomeTab(CollectionTabs.id(it.id), it.name) }
        val present = all.map { it.platformId }.toSet()
        Platforms.all.filter { it.id in present }.forEach { tabs += HomeTab(it.id, it.shortName) }
        return tabs
    }

    /** Tab yang benar-benar dipakai: kalau tab tersimpan sudah tidak ada (misalnya platformnya kosong), kembali ke Terbaru. */
    fun activeTab(tabs: List<HomeTab>, stored: String): String =
        if (tabs.any { it.id == stored }) stored else Platforms.RECENT_ID

    fun visibleGames(all: List<GameEntity>, tab: String, sort: SortOrder, members: Map<Long, Set<Long>> = emptyMap()): List<GameEntity> {
        val collection = CollectionTabs.parse(tab)
        val filtered = when {
            tab == Platforms.RECENT_ID -> return all.sortedWith(
                compareByDescending<GameEntity> { it.lastPlayed ?: 0L }.thenByDescending { it.addedAt }.thenBy { it.title.lowercase() },
            )
            tab == Platforms.FAVORITES_ID -> all.filter { it.isFavorite }
            collection != null -> members[collection].orEmpty().let { ids -> all.filter { it.id in ids } }
            else -> all.filter { it.platformId == tab }
        }
        return when (sort) {
            SortOrder.RECENT -> filtered.sortedWith(compareByDescending<GameEntity> { it.lastPlayed ?: 0L }.thenBy { it.title.lowercase() })
            SortOrder.AZ -> filtered.sortedBy { it.title.lowercase() }
            SortOrder.ADDED -> filtered.sortedByDescending { it.addedAt }
        }
    }

    fun search(all: List<GameEntity>, text: String): List<GameEntity> {
        val q = text.trim().lowercase()
        if (q.isEmpty()) return emptyList()
        return all.filter { it.title.lowercase().contains(q) || (it.fileName?.lowercase()?.contains(q) == true) }
            .sortedWith(compareBy<GameEntity> { !it.title.lowercase().startsWith(q) }.thenBy { it.title.lowercase() })
    }

    fun selectTab(id: String) {
        if (settings.tab.value == id) return
        settings.tab.set(id)
        sfx(Sfx.TAB)
    }

    private fun cycleTab(step: Int) {
        val list = tabs.value
        val current = list.indexOfFirst { it.id == activeTab(list, settings.tab.value) }.coerceAtLeast(0)
        selectTab(list[(current + step + list.size) % list.size].id)
    }

    fun focus(id: Long) {
        val prev = _focused.value
        if (prev == id) return
        _focused.value = id
        if (prev != null) sfx(Sfx.MOVE)
    }

    fun open(screen: Screen) {
        if (_screen.value == screen) return
        _screen.value = screen
        sfx(Sfx.SELECT)
    }

    fun back(): Boolean {
        if (_screen.value == Screen.Home) return false
        _screen.value = Screen.Home
        sfx(Sfx.BACK)
        return true
    }

    /** Dari hasil pencarian: pindah ke tab platform game itu dan pilih game-nya. */
    fun showInHome(game: GameEntity) {
        settings.tab.set(game.platformId)
        _focused.value = game.id
        _screen.value = Screen.Home
        sfx(Sfx.SELECT)
    }

    fun openCollectionTab(collectionId: Long) {
        settings.tab.set(CollectionTabs.id(collectionId))
        _screen.value = Screen.Home
        sfx(Sfx.SELECT)
    }

    fun setView(view: GameView) {
        if (settings.view.value == view) return
        settings.view.set(view)
        sfx(Sfx.TAB)
    }

    private fun cycleView() {
        val all = GameView.entries
        setView(all[(settings.view.value.ordinal + 1) % all.size])
        notify(tr("Tampilan: ${settings.view.value.label}", "View: ${settings.view.value.label}"))
    }

    fun openMenu(id: Long) {
        _focused.value = id
        _menuGame.value = id
        sfx(Sfx.SELECT)
    }

    /** Dari menu game ke layar lain, tanpa bunyi tutup menu. */
    fun menuOpen(screen: Screen) {
        _menuGame.value = null
        open(screen)
    }

    fun closeMenu() {
        if (_menuGame.value == null) return
        _menuGame.value = null
        sfx(Sfx.BACK)
    }

    /** Pilih game acak dari daftar yang sedang tampil. */
    fun randomGame(visible: List<GameEntity>) {
        if (visible.isEmpty()) return
        val pool = visible.filter { it.id != _focused.value }.ifEmpty { visible }
        val pick = pool.random()
        _focused.value = pick.id
        _scrollTo.tryEmit(pick.id)
        sfx(Sfx.SELECT)
    }

    fun setupTargetFor(tab: String): String = when {
        tab == Platforms.RECENT_ID || tab == Platforms.FAVORITES_ID -> SetupSection.DISPLAY
        CollectionTabs.parse(tab) != null -> SetupSection.COLLECTIONS
        else -> tab
    }

    fun onGamepadButton(keyCode: Int) {
        when (keyCode) {
            KeyEvent.KEYCODE_BUTTON_START -> {
                open(Screen.Setup(setupTargetFor(settings.tab.value)))
                return
            }
            KeyEvent.KEYCODE_BUTTON_SELECT -> {
                open(Screen.Search)
                return
            }
        }
        if (_screen.value != Screen.Home) return
        val focused = _focused.value
        when (keyCode) {
            KeyEvent.KEYCODE_BUTTON_X -> if (focused != null) openMenu(focused)
            KeyEvent.KEYCODE_BUTTON_Y -> if (focused != null) toggleFavorite(focused)
            KeyEvent.KEYCODE_BUTTON_L1 -> cycleTab(-1)
            KeyEvent.KEYCODE_BUTTON_R1 -> cycleTab(1)
            KeyEvent.KEYCODE_BUTTON_THUMBR -> cycleView()
        }
    }

    // Aksi game

    fun toggleFavorite(id: Long) {
        sfx(Sfx.FAVORITE)
        viewModelScope.launch { repo.toggleFavorite(id) }
    }

    fun emulatorFor(platform: Platform): Emulator {
        val chosen = emulatorChoices.value[platform.id]?.let(Emulators::byId)
        if (chosen != null) return chosen
        val options = platform.emulatorIds.mapNotNull(Emulators::byId)
        return options.firstOrNull { it.packages.isNotEmpty() && _installed.value[it.id] != null } ?: options.first()
    }

    fun play(game: GameEntity, context: Context) {
        _menuGame.value = null
        val result = if (game.platformId == Platforms.ANDROID_ID) {
            launcher.launchApp(context, game.packageName ?: return)
        } else {
            val platform = Platforms.byId(game.platformId) ?: return
            val emulator = emulatorFor(platform)
            val installed = launcher.installedPackage(emulator)
            val uri = game.romUri ?: return
            val rom = RomRef(uri, game.romDocId ?: "", Uri.parse(uri).authority, game.titleId)
            when (val plan = LaunchPlanner.plan(emulator, installed, rom)) {
                is LaunchPlan.Failed -> {
                    sfx(Sfx.BACK)
                    val store = emulator.packages.firstOrNull()
                    _message.value = if (installed == null && emulator.onPlayStore && store != null) {
                        UiMessage(plan.reason, isError = true, actionLabel = tr("Pasang", "Install"), action = MessageAction.OpenStore(store))
                    } else {
                        UiMessage(plan.reason, isError = true, actionLabel = tr("Atur emulator", "Set up emulator"), action = MessageAction.OpenSetup(platform.id))
                    }
                    return
                }
                is LaunchPlan.Ready -> {
                    sfx(Sfx.LAUNCH)
                    launcher.launchRom(context, plan.spec)
                }
            }
        }
        when (result) {
            LaunchResult.Started -> {
                if (game.platformId == Platforms.ANDROID_ID) sfx(Sfx.LAUNCH)
                settings.sessionGame.set(game.id)
                settings.sessionStart.set(System.currentTimeMillis())
                viewModelScope.launch { repo.markPlayed(game.id) }
                _message.value = UiMessage(tr("Membuka ${game.title}", "Opening ${game.title}"))
            }
            is LaunchResult.Failed -> {
                val action = if (game.platformId == Platforms.ANDROID_ID) null else MessageAction.OpenSetup(game.platformId)
                _message.value = UiMessage(result.message, isError = true, actionLabel = action?.let { tr("Atur emulator", "Set up emulator") }, action = action)
            }
        }
    }

    fun runAction(action: MessageAction, context: Context) {
        _message.value = null
        when (action) {
            is MessageAction.OpenStore -> launcher.openStore(context, action.packageName)
            is MessageAction.OpenSetup -> open(Screen.Setup(action.section))
        }
    }

    fun openStore(packageName: String, context: Context) = launcher.openStore(context, packageName)

    fun openAppInfo(packageName: String, context: Context) = launcher.openAppInfo(context, packageName)

    fun notify(text: String, isError: Boolean = false) {
        _message.value = UiMessage(text, isError = isError)
    }

    fun dismissMessage(id: Long) {
        _message.update { if (it?.id == id) null else it }
    }

    // Gambar

    fun setCustomImage(game: GameEntity, uri: Uri?, background: Boolean) = setImage(game, uri?.toString(), background)

    /** [value] berupa URI galeri, alamat gambar online, atau null untuk kembali ke gambar otomatis. */
    fun setImage(game: GameEntity, value: String?, background: Boolean) {
        viewModelScope.launch {
            repo.setCustomImage(game.id, value, background)
            notify(
                when {
                    value == null -> if (background) tr("Latar game dikembalikan.", "Game background restored.") else tr("Sampul dikembalikan.", "Cover restored.")
                    background -> tr("Latar ${game.title} diganti.", "Background for ${game.title} changed.")
                    else -> tr("Sampul ${game.title} diganti.", "Cover for ${game.title} changed.")
                },
            )
        }
    }

    /** [value] berupa URI galeri, alamat logo online, atau null untuk kembali ke logo otomatis. */
    fun setLogo(game: GameEntity, value: String?) {
        viewModelScope.launch {
            repo.setCustomLogo(game.id, value)
            notify(if (value == null) tr("Logo ${game.title} dikembalikan ke logo otomatis.", "Logo for ${game.title} set back to the automatic logo.") else tr("Logo ${game.title} diganti.", "Logo for ${game.title} changed."))
        }
    }

    /** Game ini memakai judul teks walau tampilan logo aktif. */
    fun setTextTitle(game: GameEntity, text: Boolean) {
        viewModelScope.launch {
            repo.setHideLogo(game.id, text)
            notify(if (text) tr("${game.title} memakai judul teks.", "${game.title} now uses a text title.") else tr("${game.title} memakai logo.", "${game.title} now uses its logo."))
        }
    }

    // Ganti nama

    /** Game yang dialog ganti namanya sedang terbuka. */
    private val _renameGame = MutableStateFlow<Long?>(null)
    val renameGame = _renameGame.asStateFlow()

    fun openRename(gameId: Long) {
        _menuGame.value = null
        _renameGame.value = gameId
        sfx(Sfx.SELECT)
    }

    fun closeRename() {
        if (_renameGame.value != null) sfx(Sfx.BACK)
        _renameGame.value = null
    }

    /** [name] null atau kosong = pakai lagi nama dari file atau aplikasi. */
    fun rename(game: GameEntity, name: String?) {
        val clean = name?.trim()?.ifEmpty { null }
        _renameGame.value = null
        if (clean == game.title && game.customTitle != null) return
        viewModelScope.launch {
            repo.renameGame(game, clean)
            if (clean == null) {
                notify(tr("Nama ${game.title} dikembalikan ke nama aslinya.", "${game.title} is back to its original name."))
                // Nama asli dibaca lagi dari file (atau label aplikasi) lewat pemindaian.
                if (game.platformId == Platforms.ANDROID_ID) repo.refreshAndroidGames() else rescan(game.platformId)
            } else {
                notify(tr("Nama diganti menjadi $clean.", "Renamed to $clean."))
            }
            // Game yang belum punya sampul dicari ulang memakai nama barunya.
            if (game.customCover == null && game.coverUrl == null) {
                repo.resetArt(game.id)
                Jobs.fetchArt(getApplication())
            }
        }
    }

    // Atur posisi gambar

    data class FrameEdit(val gameId: Long, val kind: FrameKind)

    private val _frameEdit = MutableStateFlow<FrameEdit?>(null)
    val frameEdit = _frameEdit.asStateFlow()

    fun openFrameEditor(gameId: Long, kind: FrameKind) {
        _menuGame.value = null
        _frameEdit.value = FrameEdit(gameId, kind)
        sfx(Sfx.SELECT)
    }

    fun closeFrameEditor() {
        if (_frameEdit.value != null) sfx(Sfx.BACK)
        _frameEdit.value = null
    }

    /** [frame] null = kembali ke posisi bawaan. */
    fun saveFrame(game: GameEntity, kind: FrameKind, frame: Framing?) {
        _frameEdit.value = null
        viewModelScope.launch {
            repo.setFrame(game.id, kind, frame)
            val what = when (kind) {
                FrameKind.COVER -> tr("sampul", "cover")
                FrameKind.BACKGROUND -> tr("latar", "background")
                FrameKind.LOGO -> "logo"
            }
            notify(
                if (frame == null) {
                    tr("Posisi $what ${game.title} dikembalikan.", "${game.title} $what position reset.")
                } else {
                    tr("Posisi $what ${game.title} disimpan.", "${game.title} $what position saved.")
                },
            )
        }
    }

    fun refetchArt(game: GameEntity) {
        viewModelScope.launch {
            repo.resetArt(game.id)
            Jobs.fetchArt(getApplication())
            notify(tr("Mencari ulang gambar ${game.title}.", "Searching images for ${game.title} again."))
        }
    }

    fun fetchArtNow() = Jobs.fetchArt(getApplication())

    fun refetchAllArt() {
        viewModelScope.launch {
            repo.resetArtAll()
            Jobs.fetchArt(getApplication())
        }
    }

    private fun persist(uri: Uri) = runCatching {
        getApplication<Application>().contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
    }

    fun setBackgroundImage(uri: Uri?) {
        if (uri != null) persist(uri)
        settings.backgroundUri.set(uri?.toString() ?: "")
    }

    fun setMusicFile(uri: Uri) {
        persist(uri)
        val name = runCatching {
            getApplication<Application>().contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)
                ?.use { c -> if (c.moveToFirst()) c.getString(0) else null }
        }.getOrNull() ?: tr("File musik", "Music file")
        settings.musicName.set(name)
        settings.musicUri.set(uri.toString())
        viewModelScope.launch {
            kotlinx.coroutines.delay(400)
            container.music.lastError?.let { notify(it, isError = true) }
        }
    }

    // Pengaturan platform

    fun loadApps() {
        _apps.value = AppsState.Loading
        viewModelScope.launch {
            _apps.value = try {
                val list = repo.launchableApps()
                val included = (games.value ?: emptyList())
                    .filter { it.platformId == Platforms.ANDROID_ID }
                    .mapNotNull { it.packageName }.toSet()
                AppsState.Loaded(list, included)
            } catch (e: Exception) {
                AppsState.Error(tr("Daftar aplikasi tidak bisa dibaca.", "Could not read the app list."))
            }
        }
    }

    fun setAppIncluded(packageName: String, included: Boolean) {
        _apps.update { s ->
            if (s is AppsState.Loaded) s.copy(included = if (included) s.included + packageName else s.included - packageName) else s
        }
        viewModelScope.launch {
            repo.setAppIncluded(packageName, included)
            Jobs.fetchArt(getApplication())
        }
    }

    fun addFolder(uri: Uri, platformId: String) = runScan(platformId) { repo.addFolder(uri, platformId) }

    fun rescan(platformId: String) = runScan(platformId) { repo.scanPlatform(platformId) }

    fun removeFolder(folder: RomFolderEntity) {
        viewModelScope.launch {
            repo.removeFolder(folder)
            _scan.update { it - folder.platformId }
        }
    }

    private fun runScan(platformId: String, block: suspend () -> ScanOutcome) {
        _scan.update { it + (platformId to ScanStatus.Scanning) }
        viewModelScope.launch {
            val status = try {
                val r = block()
                val restored = runCatching { container.backup.applyPending() }.getOrDefault(0)
                if (restored > 0) notify(tr("Data cadangan dipasang untuk $restored game.", "Backup data applied to ${plural(restored, "game")}."))
                Jobs.fetchArt(getApplication())
                ScanStatus.Done(r.found, r.failedFolders)
            } catch (e: SecurityException) {
                ScanStatus.Error(tr("Izin folder ditolak. Pilih ulang foldernya.", "Folder permission was denied. Pick the folder again."))
            } catch (e: Exception) {
                ScanStatus.Error(tr("Pemindaian gagal: ${e.message ?: "kesalahan tidak dikenal"}", "Scan failed: ${e.message ?: "unknown error"}"))
            }
            _scan.update { it + (platformId to status) }
        }
    }

    // Deteksi konsol dari folder ROMs

    private val _detection = MutableStateFlow<Detection?>(null)
    val detection = _detection.asStateFlow()

    fun detectFolders(uri: Uri) {
        _detection.value = Detection.Running
        viewModelScope.launch {
            _detection.value = try {
                val found = repo.detectConsoleFolders(uri)
                if (found.isEmpty()) {
                    repo.releaseIfUnused(uri)
                    Detection.Empty
                } else {
                    Detection.Found(uri, found)
                }
            } catch (e: SecurityException) {
                Detection.Error(tr("Izin folder ditolak. Coba pilih lagi.", "Folder permission was denied. Try picking it again."))
            } catch (e: Exception) {
                Detection.Error(tr("Folder tidak bisa dibaca.", "Could not read the folder."))
            }
        }
    }

    fun confirmDetection() {
        val found = _detection.value as? Detection.Found ?: return
        _detection.value = null
        sfx(Sfx.SELECT)
        viewModelScope.launch {
            repo.addDetected(found.tree, found.folders)
            found.folders.map { it.platformId }.distinct().forEach { id -> runScan(id) { repo.scanPlatform(id) } }
        }
    }

    fun dismissDetection() {
        val found = _detection.value as? Detection.Found
        _detection.value = null
        if (found != null) viewModelScope.launch { repo.releaseIfUnused(found.tree) }
    }

    fun setEmulator(platformId: String, emulatorId: String) {
        sfx(Sfx.SELECT)
        viewModelScope.launch { repo.setEmulator(platformId, emulatorId) }
    }

    // Gambar online (LaunchBox, GameTDB)

    private val _online = MutableStateFlow<OnlineImages?>(null)
    val onlineImages = _online.asStateFlow()

    fun openOnlineImages(game: GameEntity) {
        _online.value = OnlineImages.Loading(game.id)
        sfx(Sfx.SELECT)
        viewModelScope.launch {
            val r = container.art.onlineImages(game)
            if (_online.value?.gameId != game.id) return@launch
            _online.value = when {
                r.images.isNotEmpty() -> OnlineImages.Loaded(game.id, r.images, r.launchboxPage)
                r.networkError -> OnlineImages.Failed(game.id, tr("Tidak bisa terhubung ke LaunchBox atau GameTDB. Cek internet lalu coba lagi.", "Could not reach LaunchBox or GameTDB. Check your connection and try again."))
                else -> OnlineImages.Failed(game.id, tr("Tidak ada gambar untuk judul ini di LaunchBox atau GameTDB.", "LaunchBox and GameTDB have no images for this title."))
            }
        }
    }

    fun closeOnlineImages() {
        if (_online.value != null) sfx(Sfx.BACK)
        _online.value = null
    }

    fun useOnlineImage(game: GameEntity, image: com.nox.noxvault.art.OnlineImage, background: Boolean) {
        _online.value = null
        sfx(Sfx.SELECT)
        setImage(game, image.url, background)
    }

    fun useOnlineLogo(game: GameEntity, image: com.nox.noxvault.art.OnlineImage) {
        _online.value = null
        sfx(Sfx.SELECT)
        setLogo(game, image.url)
    }

    // Koleksi

    /** Game yang dialog koleksinya sedang terbuka. */
    private val _collectionGame = MutableStateFlow<Long?>(null)
    val collectionGame = _collectionGame.asStateFlow()

    fun openCollections(gameId: Long) {
        _menuGame.value = null
        _collectionGame.value = gameId
        sfx(Sfx.SELECT)
    }

    fun closeCollections() {
        if (_collectionGame.value != null) sfx(Sfx.BACK)
        _collectionGame.value = null
    }

    fun createCollection(name: String, withGame: Long? = null) {
        val clean = name.trim()
        if (clean.isEmpty()) return
        if (collections.value.any { it.name.equals(clean, ignoreCase = true) }) {
            notify(tr("Koleksi \"$clean\" sudah ada.", "The collection \"$clean\" already exists."), isError = true)
            return
        }
        viewModelScope.launch {
            val id = repo.createCollection(clean)
            if (withGame != null) repo.setInCollection(id, withGame, true)
            sfx(Sfx.FAVORITE)
            notify(tr("Koleksi \"$clean\" dibuat.", "Collection \"$clean\" created."))
        }
    }

    fun renameCollection(id: Long, name: String) {
        val clean = name.trim()
        if (clean.isEmpty()) return
        viewModelScope.launch { repo.renameCollection(id, clean) }
    }

    fun deleteCollection(id: Long) {
        val name = collections.value.firstOrNull { it.id == id }?.name ?: return
        if (settings.tab.value == CollectionTabs.id(id)) settings.tab.set(Platforms.RECENT_ID)
        viewModelScope.launch {
            repo.deleteCollection(id)
            sfx(Sfx.BACK)
            notify(tr("Koleksi \"$name\" dihapus. Game di dalamnya tidak ikut terhapus.", "Collection \"$name\" deleted. Its games were not removed."))
        }
    }

    fun setInCollection(collectionId: Long, gameId: Long, inside: Boolean) {
        sfx(if (inside) Sfx.FAVORITE else Sfx.MOVE)
        viewModelScope.launch { repo.setInCollection(collectionId, gameId, inside) }
    }

    // Cadangan

    private val _backupBusy = MutableStateFlow(false)
    val backupBusy = _backupBusy.asStateFlow()

    fun exportBackup(uri: Uri) {
        _backupBusy.value = true
        viewModelScope.launch {
            try {
                val r = container.backup.export(uri)
                notify(tr("Cadangan tersimpan: ${r.games} game, ${r.collections} koleksi, ${r.images} gambar.", "Backup saved: ${plural(r.games, "game")}, ${plural(r.collections, "collection")}, ${plural(r.images, "image")}."))
            } catch (e: Exception) {
                notify(tr("Cadangan gagal disimpan: ${e.message ?: "kesalahan tidak dikenal"}", "Could not save the backup: ${e.message ?: "unknown error"}"), isError = true)
            } finally {
                _backupBusy.value = false
            }
        }
    }

    fun restoreBackup(uri: Uri) {
        _backupBusy.value = true
        viewModelScope.launch {
            try {
                val r = container.backup.restore(uri)
                notify(
                    buildString {
                        append(tr("Dipulihkan untuk ${r.matched} game", "Restored for ${plural(r.matched, "game")}"))
                        if (r.waiting > 0) append(tr(". ${r.waiting} game lagi dipasang setelah folder ROM-nya ditambahkan", ". ${r.waiting} more games will be restored once their ROM folders are added"))
                        append(".")
                    },
                )
            } catch (e: Exception) {
                notify(e.message ?: tr("File cadangan tidak bisa dibaca.", "Could not read the backup file."), isError = true)
            } finally {
                _backupBusy.value = false
            }
        }
    }

    val hasPendingRestore: Boolean get() = container.backup.hasPending

    // RetroAchievements

    private val _raAccount = MutableStateFlow<RaAccount>(RaAccount.Idle)
    val raAccount = _raAccount.asStateFlow()

    fun connectRa() {
        _raAccount.value = RaAccount.Working
        viewModelScope.launch {
            _raAccount.value = try {
                val name = container.achievements.verify()
                if (name != settings.raUser.value) settings.raUser.set(name)
                val n = container.achievements.sync(games.value.orEmpty())
                RaAccount.Done(tr("Terhubung sebagai $name. $n game cocok dengan RetroAchievements.", "Connected as $name. ${plural(n, "game")} matched on RetroAchievements."))
            } catch (e: IllegalStateException) {
                RaAccount.Failed(e.message ?: tr("Gagal terhubung.", "Could not connect."))
            } catch (e: Exception) {
                RaAccount.Failed(tr("Tidak bisa terhubung ke RetroAchievements. Cek internet lalu coba lagi.", "Could not reach RetroAchievements. Check your connection and try again."))
            }
        }
    }

    fun syncRa(quiet: Boolean = false) {
        // Tanpa daftar game, sinkron akan menghapus semua kecocokan.
        if (!container.achievements.configured || games.value.isNullOrEmpty()) return
        if (!quiet) _raAccount.value = RaAccount.Working
        viewModelScope.launch {
            val result = runCatching { container.achievements.sync(games.value.orEmpty()) }
            if (!quiet) {
                _raAccount.value = result.fold(
                    { RaAccount.Done(tr("Diperbarui. $it game cocok dengan RetroAchievements.", "Updated. ${plural(it, "game")} matched on RetroAchievements.")) },
                    { RaAccount.Failed(tr("Gagal memperbarui. Cek internet lalu coba lagi.", "Update failed. Check your connection and try again.")) },
                )
            }
        }
    }

    fun disconnectRa() {
        viewModelScope.launch {
            container.achievements.disconnect()
            _raAccount.value = RaAccount.Idle
            notify(tr("Akun RetroAchievements dilepas.", "RetroAchievements account disconnected."))
        }
    }

    private val _raDetail = MutableStateFlow<Pair<Long, RaDetailState>?>(null)
    val raDetail = _raDetail.asStateFlow()

    fun loadRaDetail(raId: Long) {
        if (_raDetail.value?.first == raId && _raDetail.value?.second is RaDetailState.Loaded) return
        _raDetail.value = raId to RaDetailState.Loading
        viewModelScope.launch {
            val state = try {
                RaDetailState.Loaded(container.achievements.detail(raId))
            } catch (e: Exception) {
                RaDetailState.Failed(tr("Daftar achievement tidak bisa dimuat.", "Could not load the achievement list."))
            }
            if (_raDetail.value?.first == raId) _raDetail.value = raId to state
        }
    }
}
