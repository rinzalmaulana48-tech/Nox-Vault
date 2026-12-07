package com.nox.noxvault.ui

import android.app.Application
import android.content.Context
import android.net.Uri
import android.view.KeyEvent
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.nox.noxvault.NoxVaultApp
import com.nox.noxvault.data.InstalledApp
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
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

sealed interface Screen {
    data object Home : Screen
    data class Detail(val gameId: Long) : Screen
    data class Setup(val platformId: String) : Screen
}

sealed interface MessageAction {
    data class OpenStore(val packageName: String) : MessageAction
    data class OpenSetup(val platformId: String) : MessageAction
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

class LauncherViewModel(app: Application) : AndroidViewModel(app) {
    private val container = (app as NoxVaultApp).container
    private val repo = container.repository
    private val launcher = container.launcher
    val icons = container.icons
    private val prefs = app.getSharedPreferences("noxvault", Context.MODE_PRIVATE)

    /** null berarti database belum selesai dibaca (status memuat). */
    val games: StateFlow<List<GameEntity>?> =
        repo.allGames.stateIn(viewModelScope, SharingStarted.Eagerly, null)
    val folders: StateFlow<List<RomFolderEntity>> =
        repo.folders.stateIn(viewModelScope, SharingStarted.Eagerly, emptyList())
    val emulatorChoices: StateFlow<Map<String, String>> =
        repo.emulatorChoices.stateIn(viewModelScope, SharingStarted.Eagerly, emptyMap())

    private val _platform = MutableStateFlow(prefs.getString(KEY_PLATFORM, Platforms.ALL_ID) ?: Platforms.ALL_ID)
    val platform = _platform.asStateFlow()
    private val _focused = MutableStateFlow<Long?>(null)
    val focusedGameId = _focused.asStateFlow()
    private val _screen = MutableStateFlow<Screen>(Screen.Home)
    val screen = _screen.asStateFlow()
    private val _dark = MutableStateFlow(prefs.getBoolean(KEY_DARK, true))
    val isDark = _dark.asStateFlow()
    private val _message = MutableStateFlow<UiMessage?>(null)
    val message = _message.asStateFlow()
    private val _scan = MutableStateFlow<Map<String, ScanStatus>>(emptyMap())
    val scanStatus = _scan.asStateFlow()
    private val _installed = MutableStateFlow<Map<String, String?>>(emptyMap())
    /** emulatorId ke nama paket yang terpasang, atau null kalau belum terpasang. */
    val installedEmulators = _installed.asStateFlow()
    private val _apps = MutableStateFlow<AppsState>(AppsState.Loading)
    val apps = _apps.asStateFlow()

    fun onResume() {
        viewModelScope.launch {
            runCatching { repo.refreshAndroidGames() }
            refreshEmulators()
        }
    }

    private fun refreshEmulators() {
        _installed.value = Emulators.list.associate { it.id to launcher.installedPackage(it) }
    }

    // Navigasi dan pilihan

    fun visibleGames(all: List<GameEntity>, platformId: String): List<GameEntity> =
        all.filter { platformId == Platforms.ALL_ID || it.platformId == platformId }
            .sortedWith(compareByDescending<GameEntity> { it.lastPlayed ?: 0L }.thenBy { it.title.lowercase() })

    fun selectPlatform(id: String) {
        _platform.value = id
        prefs.edit().putString(KEY_PLATFORM, id).apply()
    }

    fun focus(id: Long) { _focused.value = id }

    fun open(screen: Screen) { _screen.value = screen }

    fun back(): Boolean {
        if (_screen.value == Screen.Home) return false
        _screen.value = Screen.Home
        return true
    }

    fun toggleTheme() {
        val next = !_dark.value
        _dark.value = next
        prefs.edit().putBoolean(KEY_DARK, next).apply()
    }

    fun setupTargetFor(platformId: String): String =
        if (platformId == Platforms.ALL_ID) Platforms.psp.id else platformId

    fun onGamepadButton(keyCode: Int) {
        if (_screen.value != Screen.Home) return
        val focused = _focused.value
        when (keyCode) {
            KeyEvent.KEYCODE_BUTTON_X -> if (focused != null) open(Screen.Detail(focused))
            KeyEvent.KEYCODE_BUTTON_Y -> if (focused != null) toggleFavorite(focused)
            KeyEvent.KEYCODE_BUTTON_L1 -> cyclePlatform(-1)
            KeyEvent.KEYCODE_BUTTON_R1 -> cyclePlatform(1)
        }
    }

    private fun cyclePlatform(step: Int) {
        val ids = listOf(Platforms.ALL_ID) + Platforms.all.map { it.id }
        val i = ids.indexOf(_platform.value).coerceAtLeast(0)
        selectPlatform(ids[(i + step + ids.size) % ids.size])
    }

    // Aksi game

    fun toggleFavorite(id: Long) {
        viewModelScope.launch { repo.toggleFavorite(id) }
    }

    fun emulatorFor(platform: Platform): Emulator {
        val chosen = emulatorChoices.value[platform.id]?.let(Emulators::byId)
        if (chosen != null) return chosen
        val options = platform.emulatorIds.mapNotNull(Emulators::byId)
        return options.firstOrNull { it.packages.isNotEmpty() && _installed.value[it.id] != null } ?: options.first()
    }

    fun play(game: GameEntity, context: Context) {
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
                    val store = emulator.packages.firstOrNull()
                    _message.value = if (installed == null && emulator.onPlayStore && store != null) {
                        UiMessage(plan.reason, isError = true, actionLabel = "Pasang", action = MessageAction.OpenStore(store))
                    } else {
                        UiMessage(plan.reason, isError = true, actionLabel = "Atur emulator", action = MessageAction.OpenSetup(platform.id))
                    }
                    return
                }
                is LaunchPlan.Ready -> launcher.launchRom(context, plan.spec)
            }
        }
        when (result) {
            LaunchResult.Started -> {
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
            is MessageAction.OpenSetup -> open(Screen.Setup(action.platformId))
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

    // Pengaturan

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
        viewModelScope.launch { repo.setAppIncluded(packageName, included) }
    }

    fun addFolder(uri: Uri, platformId: String) = runScan(platformId) { repo.addFolder(uri, platformId) }

    fun rescan(platformId: String) = runScan(platformId) { repo.scanPlatform(platformId) }

    fun removeFolder(folder: RomFolderEntity) {
        viewModelScope.launch {
            repo.removeFolder(folder)
            _scan.update { it - folder.platformId }
        }
    }

    private fun runScan(platformId: String, block: suspend () -> com.nox.noxvault.data.ScanOutcome) {
        _scan.update { it + (platformId to ScanStatus.Scanning) }
        viewModelScope.launch {
            val status = try {
                val r = block()
                ScanStatus.Done(r.found, r.failedFolders)
            } catch (e: SecurityException) {
                ScanStatus.Error("Izin folder ditolak. Pilih ulang foldernya.")
            } catch (e: Exception) {
                ScanStatus.Error("Pemindaian gagal: ${e.message ?: "kesalahan tidak dikenal"}")
            }
            _scan.update { it + (platformId to status) }
        }
    }

    fun setEmulator(platformId: String, emulatorId: String) {
        viewModelScope.launch { repo.setEmulator(platformId, emulatorId) }
    }

    private companion object {
        const val KEY_PLATFORM = "platform"
        const val KEY_DARK = "dark"
    }
}
