package com.nox.noxvault.ui

import android.graphics.Matrix
import android.graphics.SurfaceTexture
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.net.Uri
import android.view.Surface
import android.view.TextureView
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.compose.collectAsStateWithLifecycle

/**
 * Video pratinjau berulang yang mengisi area (dipotong di tengah, seperti ContentScale.Crop).
 * Tanpa suara kecuali pengguna menyalakan "Suara video"; selama bersuara musik latar dikecilkan.
 * Kalau file gagal diputar, lapisan ini tetap transparan dan gambar latar yang terlihat.
 */
@Composable
fun VideoLayer(vm: LauncherViewModel, uri: String, modifier: Modifier) {
    val sound by vm.settings.videoSound.flow.collectAsStateWithLifecycle()
    var ready by remember(uri) { mutableStateOf(false) }
    val alpha by animateFloatAsState(if (ready) 1f else 0f, tween(500), label = "video")
    val holder = remember(uri) { PlayerHolder() }

    DisposableEffect(uri) {
        onDispose {
            holder.release()
            vm.duckMusic(false)
        }
    }
    SideEffect {
        holder.setSound(sound)
        vm.duckMusic(ready && sound)
    }

    AndroidView(
        factory = { context ->
            TextureView(context).apply {
                surfaceTextureListener = object : TextureView.SurfaceTextureListener {
                    override fun onSurfaceTextureAvailable(texture: SurfaceTexture, width: Int, height: Int) {
                        holder.start(context, Uri.parse(uri), Surface(texture), this@apply) { ready = true }
                    }
                    override fun onSurfaceTextureSizeChanged(texture: SurfaceTexture, width: Int, height: Int) = holder.fit(this@apply)
                    override fun onSurfaceTextureDestroyed(texture: SurfaceTexture): Boolean {
                        holder.release()
                        return true
                    }
                    override fun onSurfaceTextureUpdated(texture: SurfaceTexture) = Unit
                }
            }
        },
        modifier = modifier.alpha(alpha),
    )
}

private class PlayerHolder {
    private var player: MediaPlayer? = null
    private var surface: Surface? = null
    private var videoW = 0
    private var videoH = 0
    private var sound = false

    fun start(context: android.content.Context, uri: Uri, surface: Surface, view: TextureView, onReady: () -> Unit) {
        release()
        this.surface = surface
        player = try {
            MediaPlayer().apply {
                setAudioAttributes(
                    AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_GAME).setContentType(AudioAttributes.CONTENT_TYPE_MOVIE).build(),
                )
                setDataSource(context, uri)
                setSurface(surface)
                isLooping = true
                applyVolume(this)
                setOnVideoSizeChangedListener { _, w, h ->
                    videoW = w
                    videoH = h
                    fit(view)
                }
                setOnPreparedListener {
                    it.start()
                    onReady()
                }
                setOnErrorListener { _, _, _ -> true }
                prepareAsync()
            }
        } catch (e: Exception) {
            null
        }
    }

    fun setSound(on: Boolean) {
        sound = on
        player?.let { runCatching { applyVolume(it) } }
    }

    private fun applyVolume(p: MediaPlayer) = if (sound) p.setVolume(0.8f, 0.8f) else p.setVolume(0f, 0f)

    /** Skala video supaya menutupi seluruh area tanpa gepeng. */
    fun fit(view: TextureView) {
        val w = view.width.toFloat()
        val h = view.height.toFloat()
        if (videoW == 0 || videoH == 0 || w == 0f || h == 0f) return
        val scale = maxOf(w / videoW, h / videoH)
        val sx = videoW * scale / w
        val sy = videoH * scale / h
        view.setTransform(Matrix().apply { setScale(sx, sy, w / 2, h / 2) })
    }

    fun release() {
        player?.let { runCatching { it.release() } }
        player = null
        surface?.release()
        surface = null
    }
}
