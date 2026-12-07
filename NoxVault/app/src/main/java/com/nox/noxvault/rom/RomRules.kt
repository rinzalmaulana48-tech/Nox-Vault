package com.nox.noxvault.rom

import com.nox.noxvault.model.Platform

/** Aturan murni (tanpa Android) untuk mengenali file ROM dan merapikan judulnya. */
object RomRules {
    const val EXTERNAL_STORAGE_AUTHORITY = "com.android.externalstorage.documents"

    private val tagPattern = Regex("""\s*[(\[][^)\]]*[)\]]""")
    private val spaces = Regex("""\s+""")

    fun extensionOf(name: String): String = name.substringAfterLast('.', "").lowercase()

    fun matches(fileName: String, platform: Platform): Boolean =
        !fileName.startsWith(".") && extensionOf(fileName) in platform.extensions

    /**
     * "Chrono_Trigger (USA) [!].sfc" menjadi "Chrono Trigger".
     * Tanda disk seperti "(Disc 2)" dipertahankan supaya tiap disk tetap bisa dibedakan.
     * File EBOOT.PBP memakai nama folder induknya.
     */
    fun cleanTitle(fileName: String, parentName: String? = null): String {
        val base = fileName.substringBeforeLast('.', fileName)
        val source = if (base.equals("EBOOT", ignoreCase = true) && !parentName.isNullOrBlank()) parentName else base
        val cleaned = source
            .replace(tagPattern) { m -> if (m.value.contains("disc", ignoreCase = true)) " " + m.value.trim() else "" }
            .replace('_', ' ')
            .replace(spaces, " ")
            .trim()
        return cleaned.ifEmpty { source.trim() }
    }

    /** Ubah document id SAF ("primary:ROMs/snes/a.sfc") ke path file untuk emulator yang butuh path. */
    fun documentIdToPath(authority: String?, documentId: String): String? {
        if (authority != EXTERNAL_STORAGE_AUTHORITY) return null
        val volume = documentId.substringBefore(':', "")
        if (volume.isEmpty()) return null
        val relative = documentId.substringAfter(':', "")
        val root = when (volume) {
            "primary" -> "/storage/emulated/0"
            "home" -> "/storage/emulated/0/Documents"
            else -> "/storage/$volume"
        }
        return if (relative.isEmpty()) root else "$root/$relative"
    }

    /** Label folder yang mudah dibaca, misalnya "Memori internal / ROMs/psp". */
    fun folderLabel(treeDocumentId: String): String {
        val volume = treeDocumentId.substringBefore(':', "")
        val relative = treeDocumentId.substringAfter(':', treeDocumentId)
        val where = when {
            volume == "primary" -> "Memori internal"
            volume == "home" -> "Documents"
            volume.isNotEmpty() -> "Kartu SD"
            else -> ""
        }
        return listOf(where, relative).filter { it.isNotBlank() }.joinToString(" / ").ifEmpty { treeDocumentId }
    }
}
