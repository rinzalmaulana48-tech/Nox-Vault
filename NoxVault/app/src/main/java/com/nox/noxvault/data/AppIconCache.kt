package com.nox.noxvault.data

import android.content.pm.PackageManager
import android.util.LruCache
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.core.graphics.drawable.toBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class AppIconCache(private val pm: PackageManager) {
    private val cache = LruCache<String, ImageBitmap>(96)

    fun peek(packageName: String): ImageBitmap? = cache.get(packageName)

    suspend fun load(packageName: String): ImageBitmap? = cache.get(packageName) ?: withContext(Dispatchers.IO) {
        runCatching {
            pm.getApplicationIcon(packageName).toBitmap(192, 192).asImageBitmap()
        }.getOrNull()?.also { cache.put(packageName, it) }
    }
}
