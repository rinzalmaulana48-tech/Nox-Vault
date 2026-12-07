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
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.util.concurrent.TimeUnit

sealed interface Screen {
    data object Home : Screen
    data class Detail(val gameId: Long) : Screen
    data class Setup(val section: String) : Screen
    data object Search : Screen
}

object SetupSection {
    const val DISPLAY = "tampilan"
    const val AUDIO = "audio"
    const val ART = "sampul"
    const val CONSOLE = "console"
    const val ANDROID = Platforms.ANDROID_ID
    const val ABOUT = "tentang"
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

    val tabs: StateFlow<List<HomeTab>> = games.map { list -> buildTabs(list.orEmpty()) }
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

    init {
        container.sfx // muat efek suara sejak awal supaya ketukan pertama sudah berbunyi
        Jobs.schedulePeriodicScan(app)
        viewModelScope.launch {
            combine(settings.musicMode.flow, settings.musicUri.flow, settings.musicVolume.flow) { m, u, v -> Triple(m, u, v) }
                .collect { (mode, uri, volume) -> container.music.configure(mode, uri, volume) }
        }
    }

    fun onResume() {
        container.music.onForeground()
        settlePlaySession()
        viewModelScope.launch {
            runCatching { repo.refreshAndroidGames() }
            refreshEmulators()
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
        if (minutes in 1..720) viewModelScope.launch { repo.addPlayMinutes(id, minutes) }
    }

    private fun refreshEmulators() {
        _installed.value = Emulators.list.associate { it.id to launcher.installedPackage(it) }
    }

    // Suara

    fun sfx(s: Sfx) {
        if (settings.sfxOn.value) container.sfx.play(s, settings.sfxVolume.value)
    }

    // Tab dan daftar game

    private fun buildTabs(all: List<GameEntity>): List<HomeTab> {
        val tabs = mutableListOf(HomeTab(Platforms.RECENT_ID, "Terbaru"))
        if (all.any { it.isFavorite }) tabs += HomeTab(Platforms.FAVORITES_ID, "Favorit")
        val present = all.map { it.platformId }.toSet()
        Platforms.all.filter { it.id in present }.forEach { tabs += HomeTab(it.id, it.shortName) }
        return tabs
    }

    /** Tab yang benar-benar dipakai: kalau tab tersimpan sudah tidak ada (misalnya platformnya kosong), kembali ke Terbaru. */
    fun activeTab(tabs: List<HomeTab>, stored: String): String =
        if (tabs.any { it.id == stored }) stored else Platforms.RECENT_ID

    fun visibleGames(all: List<GameEntity>, tab: String, sort: SortOrder): List<GameEntity> {
        val filtered = when (tab) {
            Platforms.RECENT_ID -> return all.sortedWith(
                compareByDescending<GameEntity> { it.lastPlayed ?: 0L }.thenByDescending { it.addedAt }.thenBy { it.title.lowercase() },
            )
            Platforms.FAVORITES_ID -> all.filter { it.isFavorite }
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

    fun toggleTheme() = settings.dark.set(!settings.dark.value)

    fun setView(view: GameView) {
        if (settings.view.value == view) return
        settings.view.set(view)
        sfx(Sfx.TAB)
    }

    private fun cycleView() {
        val all = GameView.entries
        setView(all[(settings.view.value.ordinal + 1) % all.size])
        notify("Tampilan: ${settings.view.value.label}")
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

    fun setupTargetFor(tab: String): String = when (tab) {
        Platforms.RECENT_ID, Platforms.FAVORITES_ID -> SetupSection.DISPLAY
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
            val rom = RomRef(uri, game.romDocId ?: "", Uri.parse(uri).authority)
            when (val plan = LaunchPlanner.plan(emulator, installed, rom)) {
                is LaunchPlan.Failed -> {
                    sfx(Sfx.BACK)
                    val store = emulator.packages.firstOrNull()
                    _message.value = if (installed == null && emulator.onPlayStore && store != null) {
                        UiMessage(plan.reason, isError = true, actionLabel = "Pasang", action = MessageAction.OpenStore(store))
                    } else {
                        UiMessage(plan.reason, isError = true, actionLabel = "Atur emulator", action = MessageAction.OpenSetup(platform.id))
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
                _message.value = UiMessage("Membuka ${game.title}")
            }
            is LaunchResult.Failed -> {
                val action = if (game.platformId == Platforms.ANDROID_ID) null else MessageAction.OpenSetup(game.platformId)
                _message.value = UiMessage(result.message, isError = true, actionLabel = action?.let { "Atur emulator" }, action = action)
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

    fun setCustomImage(game: GameEntity, uri: Uri?, background: Boolean) {
        viewModelScope.launch {
            repo.setCustomImage(game.id, uri, background)
            notify(
                when {
                    uri == null -> if (background) "Latar game dikembalikan." else "Sampul dikembalikan."
                    background -> "Latar ${game.title} diganti."
                    else -> "Sampul ${game.title} diganti."
                },
            )
        }
    }

    fun refetchArt(game: GameEntity) {
        viewModelScope.launch {
            repo.resetArt(game.id)
            Jobs.fetchArt(getApplication())
            notify("Mencari ulang gambar ${game.title}.")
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
        }.getOrNull() ?: "File musik"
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
                AppsState.Error("Daftar aplikasi tidak bisa dibaca.")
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
                Jobs.fetchArt(getApplication())
                ScanStatus.Done(r.found, r.failedFolders)
            } catch (e: SecurityException) {
                ScanStatus.Error("Izin folder ditolak. Pilih ulang foldernya.")
            } catch (e: Exception) {
                ScanStatus.Error("Pemindaian gagal: ${e.message ?: "kesalahan tidak dikenal"}")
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
                Detection.Error("Izin folder ditolak. Coba pilih lagi.")
            } catch (e: Exception) {
                Detection.Error("Folder tidak bisa dibaca.")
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
}
