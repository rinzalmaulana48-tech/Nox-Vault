package com.nox.noxvault.data

import android.content.Context
import android.net.Uri
import android.provider.DocumentsContract
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.rom.RomRules
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/**
 * Daftar video pratinjau di satu folder pilihan pengguna (sampai 3 tingkat subfolder).
 * Video dicocokkan dengan game dari nama file ROM atau judulnya, misalnya
 * "Okami (USA).mp4" untuk "Okami (USA).iso". Tata letak folder ES-DE (videos/ps2/...) juga terbaca.
 */
class VideoIndex(private val context: Context) {
    private val extensions = setOf("mp4", "webm", "mkv", "3gp", "m4v", "mov")

    /** Kunci pencocokan ke URI video. */
    suspend fun build(treeUri: String): Map<String, String> = withContext(Dispatchers.IO) {
        if (treeUri.isBlank()) return@withContext emptyMap()
        val tree = Uri.parse(treeUri)
        val out = HashMap<String, String>()
        fun walk(docId: String, depth: Int) {
            val children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, docId)
            context.contentResolver.query(
                children,
                arrayOf(DocumentsContract.Document.COLUMN_DOCUMENT_ID, DocumentsContract.Document.COLUMN_DISPLAY_NAME, DocumentsContract.Document.COLUMN_MIME_TYPE),
                null, null, null,
            )?.use { c ->
                while (c.moveToNext()) {
                    val id = c.getString(0)
                    val name = c.getString(1) ?: continue
                    if (c.getString(2) == DocumentsContract.Document.MIME_TYPE_DIR) {
                        if (depth < 3) walk(id, depth + 1)
                    } else if (RomRules.extensionOf(name) in extensions) {
                        val uri = DocumentsContract.buildDocumentUriUsingTree(tree, id).toString()
                        val base = name.substringBeforeLast('.')
                        out.putIfAbsent(base.lowercase(), uri)
                        out.putIfAbsent(RomRules.matchKey(base), uri)
                    }
                }
            }
        }
        runCatching { walk(DocumentsContract.getTreeDocumentId(tree), 0) }
        out
    }

    companion object {
        /** Video untuk satu game: pilihan sendiri dulu, lalu nama file ROM yang sama, lalu judul yang sama. */
        fun find(index: Map<String, String>, game: GameEntity): String? {
            game.customVideo?.let { return it }
            if (index.isEmpty()) return null
            game.fileName?.substringBeforeLast('.')?.let { base ->
                index[base.lowercase()]?.let { return it }
                index[RomRules.matchKey(base)]?.let { return it }
            }
            return index[RomRules.matchKey(game.title)]
        }
    }
}
