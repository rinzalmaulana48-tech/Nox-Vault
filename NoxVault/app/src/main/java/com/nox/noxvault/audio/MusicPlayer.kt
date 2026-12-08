package com.nox.noxvault.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.net.Uri
import com.nox.noxvault.R
import com.nox.noxvault.settings.MusicMode
import com.nox.noxvault.i18n.tr

/** Musik latar yang berulang. Berhenti saat aplikasi ditinggal (misalnya saat game dibuka). */
class MusicPlayer(private val context: Context) {
    private var player: MediaPlayer? = null
    private var source: Pair<MusicMode, String>? = null
    private var foreground = false
    private var volume = 0.4f
    private var ducked = false
    private val effective get() = if (ducked) volume * 0.15f else volume
    var lastError: String? = null
        private set

    fun configure(mode: MusicMode, uri: String, volume: Float) {
        this.volume = volume
        player?.setVolume(effective, effective)
        val wanted = mode to uri
        if (wanted == source) return
        release()
        source = wanted
        lastError = null
        if (mode == MusicMode.OFF || (mode == MusicMode.CUSTOM && uri.isBlank())) return
        player = try {
            val mp = if (mode == MusicMode.BUILTIN) {
                MediaPlayer.create(context, R.raw.music_nox_ambient)
            } else {
                MediaPlayer().apply {
                    setDataSource(context, Uri.parse(uri))
                    prepare()
                }
            }
            mp?.apply {
                setAudioAttributes(
                    AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_GAME)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build(),
                )
                isLooping = true
                setVolume(effective, effective)
            }
        } catch (e: Exception) {
            lastError = tr("File musik tidak bisa diputar.", "The music file can't be played.")
            null
        }
        if (foreground) player?.start()
    }

    fun onForeground() {
        foreground = true
        player?.let { if (!it.isPlaying) it.start() }
    }

    fun onBackground() {
        foreground = false
        player?.let { if (it.isPlaying) it.pause() }
    }

    /** Kecilkan musik selama video pratinjau bersuara diputar. */
    fun duck(on: Boolean) {
        if (ducked == on) return
        ducked = on
        player?.setVolume(effective, effective)
    }

    private fun release() {
        player?.release()
        player = null
    }
}
