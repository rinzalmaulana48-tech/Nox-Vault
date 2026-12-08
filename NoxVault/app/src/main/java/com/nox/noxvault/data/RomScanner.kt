package com.nox.noxvault.data

import android.content.Context
import android.net.Uri
import android.provider.DocumentsContract
import android.provider.DocumentsContract.Document
import com.nox.noxvault.model.Platform
import com.nox.noxvault.rom.RomRules
import java.io.IOException
import com.nox.noxvault.i18n.tr

data class FoundRom(
    val documentUri: String,
    val documentId: String,
    val fileName: String,
    val parentName: String?,
    val sizeBytes: Long?,
)

/** Menelusuri folder SAF lewat DocumentsContract (lebih cepat dari DocumentFile.listFiles). */
class RomScanner(private val context: Context) {

    fun scan(treeUri: Uri, platform: Platform, startDocumentId: String? = null, maxDepth: Int = 4): List<FoundRom> {
        val rootId = startDocumentId ?: DocumentsContract.getTreeDocumentId(treeUri)
        val out = mutableListOf<FoundRom>()
        walk(treeUri, rootId, null, 0, maxDepth, platform, out)
        if (!platform.usesM3u) return out
        // Game multi-disk: kalau ada playlist .m3u, file disk yang disebut di dalamnya tidak ditampilkan terpisah.
        val listed = out.filter { RomRules.extensionOf(it.fileName) == "m3u" }.flatMap { m3u ->
            runCatching {
                context.contentResolver.openInputStream(Uri.parse(m3u.documentUri))?.use { input ->
                    RomRules.m3uEntries(String(input.readNBytesCompat(64 * 1024)))
                }.orEmpty()
            }.getOrDefault(emptySet())
        }.toSet()
        return out.filter { RomRules.extensionOf(it.fileName) == "m3u" || it.fileName !in listed }
    }

    /** Subfolder langsung di bawah tree (untuk deteksi konsol dari nama folder). */
    fun childFolders(treeUri: Uri): List<Pair<String, String>> {
        val rootId = DocumentsContract.getTreeDocumentId(treeUri)
        val children = DocumentsContract.buildChildDocumentsUriUsingTree(treeUri, rootId)
        val projection = arrayOf(Document.COLUMN_DOCUMENT_ID, Document.COLUMN_DISPLAY_NAME, Document.COLUMN_MIME_TYPE)
        val cursor = context.contentResolver.query(children, projection, null, null, null)
            ?: throw IOException(tr("Folder tidak bisa dibaca", "Folder can't be read"))
        val out = mutableListOf<Pair<String, String>>()
        cursor.use { c ->
            while (c.moveToNext()) {
                if (c.getString(2) != Document.MIME_TYPE_DIR) continue
                val id = c.getString(0) ?: continue
                val name = c.getString(1) ?: continue
                out += id to name
            }
        }
        return out
    }

    private fun java.io.InputStream.readNBytesCompat(max: Int): ByteArray {
        val buf = java.io.ByteArrayOutputStream()
        val chunk = ByteArray(8192)
        while (buf.size() < max) {
            val n = read(chunk)
            if (n < 0) break
            buf.write(chunk, 0, n)
        }
        return buf.toByteArray()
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
            ?: throw IOException(tr("Folder tidak bisa dibaca", "Folder can't be read"))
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
