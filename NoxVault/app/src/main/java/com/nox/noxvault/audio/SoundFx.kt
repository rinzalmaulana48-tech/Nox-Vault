package com.nox.noxvault.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.SoundPool
import com.nox.noxvault.R
import java.util.concurrent.ConcurrentHashMap

enum class Sfx(val res: Int) {
    MOVE(R.raw.sfx_move),
    TAB(R.raw.sfx_tab),
    SELECT(R.raw.sfx_select),
    BACK(R.raw.sfx_back),
    LAUNCH(R.raw.sfx_launch),
    FAVORITE(R.raw.sfx_favorite),
}

/**
 * Efek suara antarmuka (Kenney Interface Sounds, CC0).
 * Memakai jalur suara game (volume media), bukan suara sistem: di banyak HP suara sistem
 * dimatikan atau sangat pelan, jadi efeknya dulu tidak terdengar.
 */
class SoundFx(context: Context) {
    private val pool = SoundPool.Builder()
        .setMaxStreams(6)
        .setAudioAttributes(
            AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_GAME)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build(),
        )
        .build()
    private val loaded = ConcurrentHashMap.newKeySet<Int>()
    private val ids: Map<Sfx, Int>
    private var lastMoveAt = 0L

    init {
        pool.setOnLoadCompleteListener { _, sampleId, status -> if (status == 0) loaded += sampleId }
        ids = Sfx.entries.associateWith { pool.load(context, it.res, 1) }
    }

    fun play(sfx: Sfx, volume: Float) {
        if (volume <= 0f) return
        // Geser cepat jangan sampai suaranya menumpuk.
        if (sfx == Sfx.MOVE) {
            val now = System.currentTimeMillis()
            if (now - lastMoveAt < 40) return
            lastMoveAt = now
        }
        val id = ids[sfx] ?: return
        if (id !in loaded) return
        pool.play(id, volume, volume, 1, 0, 1f)
    }
}
