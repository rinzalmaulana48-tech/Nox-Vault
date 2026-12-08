package com.nox.noxvault.i18n

import java.util.Locale

/** Bahasa tampilan. Ikuti sistem: Indonesia kalau bahasa HP Indonesia, selain itu Inggris. */
enum class Language(private val id: String, private val en: String) {
    SYSTEM("Ikuti sistem", "Follow system"),
    INDONESIAN("Bahasa Indonesia", "Bahasa Indonesia"),
    ENGLISH("English", "English"),
    ;

    val label: String get() = tr(id, en)
}

/**
 * Bahasa yang sedang dipakai. Teks ditulis berpasangan di kode, `tr("Main", "Play")`,
 * supaya terjemahannya selalu berdampingan dengan teks aslinya dan bisa dipakai di luar Compose.
 * Akar tampilan dibuat ulang saat bahasa diganti (lihat MainActivity).
 */
object Lang {
    @Volatile var english: Boolean = false
        private set

    fun apply(language: Language, systemLocale: Locale = Locale.getDefault()) {
        english = when (language) {
            Language.INDONESIAN -> false
            Language.ENGLISH -> true
            Language.SYSTEM -> systemLocale.language !in setOf("in", "id")
        }
    }

    /** Locale untuk tanggal, misalnya "20 Sep 2006" atau "Sep 20, 2006". */
    val locale: Locale get() = if (english) Locale.US else Locale("id", "ID")
}

fun tr(id: String, en: String): String = if (Lang.english) en else id

/** Bentuk jamak bahasa Inggris sederhana: "1 game", "3 games". */
fun plural(n: Number, word: String): String = if (n.toLong() == 1L) "1 $word" else "$n ${word}s"
