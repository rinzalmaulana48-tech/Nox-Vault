package com.nox.noxvault.audio

import android.content.Context
import android.media.AudioAttributes
import android.media.SoundPool
import com.nox.noxvault.R

enum class Sfx(val res: Int) {
    MOVE(R.raw.sfx_move),
    TAB(R.raw.sfx_tab),
    SELECT(R.raw.sfx_select),
    BACK(R.raw.sfx_back),
    LAUNCH(R.raw.sfx_launch),
    FAVORITE(R.raw.sfx_favorite),
}

/** Efek suara antarmuka (Kenney Interface Sounds, CC0). */
class SoundFx(context: Context) {
    private val pool = SoundPool.Builder()
        .setMaxStreams(4)
        .setAudioAttributes(
            AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ASSISTANCE_SONIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build(),
        )
        .build()
    private val ids = Sfx.entries.associateWith { pool.load(context, it.res, 1) }
    private var lastMoveAt = 0L

    fun play(sfx: Sfx, volume: Float) {
        if (volume <= 0f) return
        // Geser cepat (tombol ditahan) jangan sampai suaranya menumpuk.
        if (sfx == Sfx.MOVE) {
            val now = System.currentTimeMillis()
            if (now - lastMoveAt < 45) return
            lastMoveAt = now
        }
        val id = ids[sfx] ?: return
        pool.play(id, volume, volume, 1, 0, 1f)
    }
}
