package com.nox.noxvault.art

import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder

class HttpException(val code: Int, message: String) : IOException(message)

/** HTTP kecil tanpa pustaka tambahan. Semua dipanggil dari thread latar. */
object Http {
    private const val USER_AGENT = "NoxVault/0.2 (Android game launcher)"

    fun get(url: String, headers: Map<String, String> = emptyMap()): String = request("GET", url, headers, null)

    fun post(url: String, body: String, headers: Map<String, String> = emptyMap()): String =
        request("POST", url, headers, body)

    /** true kalau file ada (HTTP 200) tanpa mengunduh isinya. */
    fun exists(url: String): Boolean = try {
        val c = open("HEAD", url, emptyMap())
        val ok = c.responseCode == 200
        c.disconnect()
        ok
    } catch (_: IOException) {
        false
    }

    /** Encode satu segmen path URL: spasi jadi %20, bukan +. */
    fun encodePath(segment: String): String = URLEncoder.encode(segment, "UTF-8").replace("+", "%20")

    private fun open(method: String, url: String, headers: Map<String, String>): HttpURLConnection =
        (URL(url).openConnection() as HttpURLConnection).apply {
            requestMethod = method
            connectTimeout = 15_000
            readTimeout = 20_000
            setRequestProperty("User-Agent", USER_AGENT)
            headers.forEach { (k, v) -> setRequestProperty(k, v) }
        }

    private fun request(method: String, url: String, headers: Map<String, String>, body: String?): String {
        val c = open(method, url, headers)
        try {
            if (body != null) {
                c.doOutput = true
                c.outputStream.use { it.write(body.toByteArray()) }
            }
            val code = c.responseCode
            if (code !in 200..299) throw HttpException(code, "HTTP $code")
            return c.inputStream.bufferedReader().use { it.readText() }
        } finally {
            c.disconnect()
        }
    }
}
