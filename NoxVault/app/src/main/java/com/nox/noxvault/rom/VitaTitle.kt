package com.nox.noxvault.rom

import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.zip.Inflater

/** Isi param.sfo yang dipakai NoxVault. */
data class VitaInfo(val titleId: String?, val title: String?)

/**
 * Mengenali game PS Vita. Vita3K membuka game yang sudah dipasang di dalamnya lewat Title ID
 * (misalnya PCSE00120), bukan lewat file. Title ID dicari dari nama file, isi file .psvita,
 * atau param.sfo di dalam file .vpk.
 */
object VitaTitle {
    private val idPattern = Regex("""(?<![A-Z0-9])([A-Z]{4}\d{5})(?![0-9])""")

    /** Title ID pertama di sebuah teks, misalnya nama file "Persona 4 Golden [PCSE00120].vpk". */
    fun idIn(text: String): String? = idPattern.find(text.uppercase())?.groupValues?.get(1)

    /** File .psvita (gaya ES-DE): teks berisi Title ID, biasanya satu baris. */
    fun idInPsvitaFile(content: String): String? = idIn(content)

    /** Baca TITLE_ID dan TITLE dari isi param.sfo. */
    fun parseSfo(bytes: ByteArray): VitaInfo? {
        if (bytes.size < 20 || bytes[0] != 0.toByte() || bytes[1] != 'P'.code.toByte() ||
            bytes[2] != 'S'.code.toByte() || bytes[3] != 'F'.code.toByte()
        ) return null
        val b = ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN)
        val keyTable = b.getInt(8)
        val dataTable = b.getInt(12)
        val count = b.getInt(16)
        if (count !in 0..512) return null
        val values = HashMap<String, String>()
        for (i in 0 until count) {
            val entry = 20 + i * 16
            if (entry + 16 > bytes.size) break
            val keyOffset = b.getShort(entry).toInt() and 0xFFFF
            val format = b.getShort(entry + 2).toInt() and 0xFFFF
            val length = b.getInt(entry + 4)
            val dataOffset = b.getInt(entry + 12)
            val key = cString(bytes, keyTable + keyOffset, 64) ?: continue
            if (format != 0x0204 && format != 0x0004) continue
            val start = dataTable + dataOffset
            if (start < 0 || length < 0 || start + length > bytes.size) continue
            values[key] = String(bytes, start, length, Charsets.UTF_8).trimEnd('\u0000').trim()
        }
        val id = values["TITLE_ID"]?.takeIf { it.isNotBlank() }
        val title = values["TITLE"]?.replace('\n', ' ')?.trim()?.takeIf { it.isNotBlank() }
        return if (id == null && title == null) null else VitaInfo(id, title)
    }

    private fun cString(bytes: ByteArray, start: Int, max: Int): String? {
        if (start !in bytes.indices) return null
        var end = start
        while (end < bytes.size && end - start < max && bytes[end] != 0.toByte()) end++
        return String(bytes, start, end - start, Charsets.US_ASCII)
    }

    /** Sumber byte yang bisa dibaca di posisi mana pun (file VPK bisa lebih dari 4 GB). */
    fun interface RandomRead {
        /** Isi buffer dari posisi pos, kembalikan jumlah byte yang terbaca. */
        fun read(pos: Long, into: ByteArray): Int
    }

    /** Ambil param.sfo dari arsip .vpk (ZIP, termasuk ZIP64) tanpa membaca seluruh file. */
    fun sfoFromVpk(size: Long, src: RandomRead): ByteArray? {
        if (size < 22) return null
        val tailLen = minOf(size, 65_557L).toInt()
        val tail = ByteArray(tailLen)
        if (src.read(size - tailLen, tail) < tailLen) return null
        val tb = ByteBuffer.wrap(tail).order(ByteOrder.LITTLE_ENDIAN)
        var eocd = -1
        for (i in tailLen - 22 downTo 0) {
            if (tb.getInt(i) == 0x06054b50) { eocd = i; break }
        }
        if (eocd < 0) return null
        var cdSize = tb.getInt(eocd + 12).toLong() and 0xFFFFFFFFL
        var cdOffset = tb.getInt(eocd + 16).toLong() and 0xFFFFFFFFL
        if (cdOffset == 0xFFFFFFFFL || cdSize == 0xFFFFFFFFL) {
            val locator = eocd - 20
            if (locator < 0 || tb.getInt(locator) != 0x07064b50) return null
            val z64 = tb.getLong(locator + 8)
            val rec = ByteArray(56)
            if (src.read(z64, rec) < 56) return null
            val rb = ByteBuffer.wrap(rec).order(ByteOrder.LITTLE_ENDIAN)
            if (rb.getInt(0) != 0x06064b50) return null
            cdSize = rb.getLong(40)
            cdOffset = rb.getLong(48)
        }
        if (cdSize <= 0 || cdSize > 16L * 1024 * 1024 || cdOffset < 0 || cdOffset + cdSize > size) return null
        val cd = ByteArray(cdSize.toInt())
        if (src.read(cdOffset, cd) < cd.size) return null
        val cb = ByteBuffer.wrap(cd).order(ByteOrder.LITTLE_ENDIAN)
        var p = 0
        while (p + 46 <= cd.size && cb.getInt(p) == 0x02014b50) {
            val method = cb.getShort(p + 10).toInt() and 0xFFFF
            var compSize = cb.getInt(p + 20).toLong() and 0xFFFFFFFFL
            var rawSize = cb.getInt(p + 24).toLong() and 0xFFFFFFFFL
            val nameLen = cb.getShort(p + 28).toInt() and 0xFFFF
            val extraLen = cb.getShort(p + 30).toInt() and 0xFFFF
            val commentLen = cb.getShort(p + 32).toInt() and 0xFFFF
            var localOffset = cb.getInt(p + 42).toLong() and 0xFFFFFFFFL
            if (p + 46 + nameLen > cd.size) return null
            val name = String(cd, p + 46, nameLen, Charsets.UTF_8)
            if (name.equals("sce_sys/param.sfo", ignoreCase = true)) {
                // Nilai ZIP64 ada di extra field 0x0001, urut: ukuran asli, ukuran terkompres, offset.
                var e = p + 46 + nameLen
                val end = e + extraLen
                while (e + 4 <= end && e + 4 <= cd.size) {
                    val tag = cb.getShort(e).toInt() and 0xFFFF
                    val len = cb.getShort(e + 2).toInt() and 0xFFFF
                    if (tag == 0x0001) {
                        var q = e + 4
                        if (rawSize == 0xFFFFFFFFL && q + 8 <= e + 4 + len) { rawSize = cb.getLong(q); q += 8 }
                        if (compSize == 0xFFFFFFFFL && q + 8 <= e + 4 + len) { compSize = cb.getLong(q); q += 8 }
                        if (localOffset == 0xFFFFFFFFL && q + 8 <= e + 4 + len) { localOffset = cb.getLong(q) }
                    }
                    e += 4 + len
                }
                if (compSize > 1024 * 1024 || rawSize > 1024 * 1024) return null
                val local = ByteArray(30)
                if (src.read(localOffset, local) < 30) return null
                val lb = ByteBuffer.wrap(local).order(ByteOrder.LITTLE_ENDIAN)
                if (lb.getInt(0) != 0x04034b50) return null
                val dataStart = localOffset + 30 + (lb.getShort(26).toInt() and 0xFFFF) + (lb.getShort(28).toInt() and 0xFFFF)
                val data = ByteArray(compSize.toInt())
                if (src.read(dataStart, data) < data.size) return null
                return when (method) {
                    0 -> data
                    8 -> inflate(data, rawSize.toInt())
                    else -> null
                }
            }
            p += 46 + nameLen + extraLen + commentLen
        }
        return null
    }

    private fun inflate(data: ByteArray, size: Int): ByteArray? = runCatching {
        val inflater = Inflater(true)
        try {
            inflater.setInput(data)
            val out = ByteArray(size)
            var n = 0
            while (n < size && !inflater.finished()) {
                val r = inflater.inflate(out, n, size - n)
                if (r == 0 && (inflater.needsInput() || inflater.needsDictionary())) break
                n += r
            }
            if (n == size) out else null
        } finally {
            inflater.end()
        }
    }.getOrNull()
}
