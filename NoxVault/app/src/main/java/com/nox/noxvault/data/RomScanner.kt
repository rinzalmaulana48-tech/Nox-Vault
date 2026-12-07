package com.nox.noxvault.data

import android.content.Context
import android.net.Uri
import android.provider.DocumentsContract
import android.provider.DocumentsContract.Document
import com.nox.noxvault.model.Platform
import com.nox.noxvault.rom.RomRules
import java.io.IOException

data class FoundRom(
    val documentUri: String,
    val documentId: String,
    val fileName: String,
    val parentName: String?,
    val sizeBytes: Long?,
)

/** Menelusuri folder SAF lewat DocumentsContract (lebih cepat dari DocumentFile.listFiles). */
class RomScanner(private val context: Context) {

    fun scan(treeUri: Uri, platform: Platform, maxDepth: Int = 4): List<FoundRom> {
        val rootId = DocumentsContract.getTreeDocumentId(treeUri)
        val out = mutableListOf<FoundRom>()
        walk(treeUri, rootId, null, 0, maxDepth, platform, out)
        return out
    }

    private fun walk(
        treeUri: Uri,
        documentId: String,
        folderName: String?,
        depth: Int,
        maxDepth: Int,
        platform: Platform,
        out: MutableList<FoundRom>,
    ) {
        val children = DocumentsContract.buildChildDocumentsUriUsingTree(treeUri, documentId)
        val projection = arrayOf(
            Document.COLUMN_DOCUMENT_ID,
            Document.COLUMN_DISPLAY_NAME,
            Document.COLUMN_MIME_TYPE,
            Document.COLUMN_SIZE,
        )
        val cursor = context.contentResolver.query(children, projection, null, null, null)
            ?: throw IOException("Folder tidak bisa dibaca")
        cursor.use { c ->
            while (c.moveToNext()) {
                val id = c.getString(0) ?: continue
                val name = c.getString(1) ?: continue
                val mime = c.getString(2)
                val size = if (c.isNull(3)) null else c.getLong(3)
                if (mime == Document.MIME_TYPE_DIR) {
                    if (depth < maxDepth && !name.startsWith(".")) {
                        walk(treeUri, id, name, depth + 1, maxDepth, platform, out)
                    }
                } else if (RomRules.matches(name, platform)) {
                    val uri = DocumentsContract.buildDocumentUriUsingTree(treeUri, id)
                    out += FoundRom(uri.toString(), id, name, folderName, size)
                }
            }
        }
    }
}
