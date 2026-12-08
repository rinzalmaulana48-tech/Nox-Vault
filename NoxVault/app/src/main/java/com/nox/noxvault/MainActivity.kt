package com.nox.noxvault

import android.os.Bundle
import android.view.KeyEvent
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import com.nox.noxvault.i18n.Lang
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.ui.LauncherApp
import com.nox.noxvault.ui.LauncherViewModel
import com.nox.noxvault.ui.theme.NoxTheme

class MainActivity : ComponentActivity() {
    private val vm: LauncherViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
        setContent {
            val theme by vm.settings.theme.flow.collectAsStateWithLifecycle()
            val accent by vm.settings.accent.flow.collectAsStateWithLifecycle()
            val hue by vm.settings.accentHue.flow.collectAsStateWithLifecycle()
            val language by vm.settings.language.flow.collectAsStateWithLifecycle()
            Lang.apply(language)
            // Semua teks dibuat ulang saat bahasa diganti.
            key(Lang.english) {
                NoxTheme(theme, accent, hue) { LauncherApp(vm) }
            }
        }
    }

    /** Tombol gamepad: A = pilih, B = kembali, X = menu game, Y = favorit, L1/R1 = ganti tab, R3 = ganti tampilan, Start = pengaturan, Select = cari. */
    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        when (event.keyCode) {
            KeyEvent.KEYCODE_BUTTON_A -> return super.dispatchKeyEvent(
                KeyEvent(
                    event.downTime, event.eventTime, event.action, KeyEvent.KEYCODE_DPAD_CENTER,
                    event.repeatCount, event.metaState, event.deviceId, event.scanCode, event.flags, event.source,
                ),
            )
            KeyEvent.KEYCODE_BUTTON_B -> {
                if (event.action == KeyEvent.ACTION_UP) onBackPressedDispatcher.onBackPressed()
                return true
            }
            KeyEvent.KEYCODE_BUTTON_X, KeyEvent.KEYCODE_BUTTON_Y,
            KeyEvent.KEYCODE_BUTTON_L1, KeyEvent.KEYCODE_BUTTON_R1,
            KeyEvent.KEYCODE_BUTTON_START, KeyEvent.KEYCODE_BUTTON_SELECT,
            KeyEvent.KEYCODE_BUTTON_THUMBR -> {
                if (event.action == KeyEvent.ACTION_UP) vm.onGamepadButton(event.keyCode)
                return true
            }
        }
        return super.dispatchKeyEvent(event)
    }
}
