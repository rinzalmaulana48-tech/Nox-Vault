package com.nox.noxvault.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nox.noxvault.data.db.GameEntity
import com.nox.noxvault.i18n.Lang
import com.nox.noxvault.data.db.PlaySessionEntity
import com.nox.noxvault.model.Platforms
import com.nox.noxvault.ui.theme.Nox
import com.nox.noxvault.ui.theme.NoxFonts
import java.util.Calendar
import com.nox.noxvault.i18n.tr

private data class DayTotal(val label: String, val longLabel: String, val minutes: Long)

private data class Stats(
    val totalMinutes: Long,
    val weekMinutes: Long,
    val weekSessions: Int,
    val played: Int,
    val days: List<DayTotal>,
    val topGames: List<Pair<GameEntity, Long>>,
    val platforms: List<Pair<String, Long>>,
)

private val dayShort get() = if (Lang.english) listOf("Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat") else listOf("Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab")
private val dayLong get() = if (Lang.english) {
    listOf("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday")
} else {
    listOf("Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu")
}

private fun buildStats(games: List<GameEntity>, sessions: List<PlaySessionEntity>, now: Long): Stats {
    val cal = Calendar.getInstance().apply {
        timeInMillis = now
        set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
    }
    val todayStart = cal.timeInMillis
    // Tujuh hari terakhir, dari 6 hari lalu sampai hari ini.
    val days = (6 downTo 0).map { back ->
        val c = (cal.clone() as Calendar).apply { add(Calendar.DAY_OF_YEAR, -back) }
        val start = c.timeInMillis
        val end = (c.clone() as Calendar).apply { add(Calendar.DAY_OF_YEAR, 1) }.timeInMillis
        val dow = c.get(Calendar.DAY_OF_WEEK) - 1
        DayTotal(
            if (back == 0) tr("Hari ini", "Today") else dayShort[dow],
            if (back == 0) tr("Hari ini", "Today") else if (back == 1) tr("Kemarin", "Yesterday") else dayLong[dow],
            sessions.filter { it.startedAt in start until end }.sumOf { it.minutes },
        )
    }
    val weekStart = todayStart - 6 * 24 * 60 * 60 * 1000L
    val week = sessions.filter { it.startedAt >= weekStart }
    val perGame = minutesPerGame(games, sessions)
    val withTime = games.filter { (perGame[it.id] ?: 0L) > 0 }
    return Stats(
        totalMinutes = withTime.sumOf { perGame.getValue(it.id) },
        weekMinutes = week.sumOf { it.minutes },
        weekSessions = week.size,
        played = games.count { it.playCount > 0 || (perGame[it.id] ?: 0L) > 0 },
        days = days,
        topGames = withTime.map { it to perGame.getValue(it.id) }.sortedByDescending { it.second }.take(8),
        platforms = withTime.groupBy { it.platformId }
            .map { (id, list) -> (Platforms.byId(id)?.name ?: id) to list.sumOf { perGame.getValue(it.id) } }
            .sortedByDescending { it.second },
    )
}

/**
 * Waktu main per game. Sesi baru tercatat sejak 0.4, sedangkan total di game sudah ada sejak 0.3,
 * jadi diambil yang lebih besar supaya waktu lama tidak hilang dan sesi baru tidak dihitung dua kali.
 */
private fun minutesPerGame(games: List<GameEntity>, sessions: List<PlaySessionEntity>): Map<Long, Long> {
    val fromSessions = sessions.groupBy { it.gameId }.mapValues { (_, l) -> l.sumOf { it.minutes } }
    return games.associate { it.id to maxOf(it.playMinutes, fromSessions[it.id] ?: 0L) }
}

private fun duration(minutes: Long): String = playTimeText(minutes) ?: tr("0 menit", "0 min")

@Composable
fun StatsScreen(vm: LauncherViewModel) {
    val games by vm.games.collectAsStateWithLifecycle()
    val sessions by vm.sessions.collectAsStateWithLifecycle()
    val list = games
    Column(Modifier.fillMaxSize()) {
        ScreenHeader(vm, tr("Statistik", "Stats"))
        when {
            list == null -> CenterMessage(tr("Memuat", "Loading"), loading = true)
            list.none { it.playMinutes > 0 } && sessions.isEmpty() -> CenterMessage(
                tr("Belum ada waktu main", "No play time yet"),
                tr("Waktu main tercatat saat kamu membuka game dari NoxVault lalu kembali lagi. Mainkan satu game, nanti angkanya muncul di sini.", "Play time is recorded when you open a game from NoxVault and come back. Play a game and the numbers will show up here."),
            )
            else -> {
                val stats = remember(list, sessions) { buildStats(list, sessions, System.currentTimeMillis()) }
                StatsBody(stats)
            }
        }
    }
}

@Composable
private fun StatsBody(stats: Stats) {
    Row(
        Modifier.fillMaxSize().padding(start = 28.dp, end = 28.dp, bottom = 12.dp),
        horizontalArrangement = Arrangement.spacedBy(32.dp),
    ) {
        Column(Modifier.weight(1.1f).fillMaxHeight().verticalScroll(rememberScrollState())) {
            Row(horizontalArrangement = Arrangement.spacedBy(24.dp)) {
                StatTile(tr("Total waktu main", "Total play time"), duration(stats.totalMinutes), Modifier.weight(1f))
                StatTile(tr("7 hari terakhir", "Last 7 days"), duration(stats.weekMinutes), Modifier.weight(1f))
            }
            Spacer(Modifier.height(10.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(24.dp)) {
                StatTile(tr("Sesi 7 hari terakhir", "Sessions, last 7 days"), stats.weekSessions.toString(), Modifier.weight(1f))
                StatTile(tr("Game pernah dimainkan", "Games played"), stats.played.toString(), Modifier.weight(1f))
            }
            Spacer(Modifier.height(18.dp))
            SectionLabel(tr("Waktu main per hari", "Play time per day"))
            DayChart(stats.days)
            if (stats.weekSessions == 0) {
                Text(
                    tr("Grafik ini mulai terisi dari sesi main sesudah pembaruan 0.4. Waktu main sebelumnya tetap dihitung di total.", "This chart fills in with sessions played since update 0.4. Earlier play time still counts in the total."),
                    fontSize = 12.sp, color = Nox.colors.muted, modifier = Modifier.padding(top = 6.dp),
                )
            }
            if (stats.platforms.size > 1) {
                Spacer(Modifier.height(18.dp))
                SectionLabel(tr("Per konsol", "By console"))
                val max = stats.platforms.first().second
                stats.platforms.forEach { (name, minutes) -> BarRow(name, minutes, max) }
            }
        }
        Column(Modifier.weight(1f).fillMaxHeight().verticalScroll(rememberScrollState())) {
            SectionLabel(tr("Paling lama dimainkan", "Most played"))
            val max = stats.topGames.firstOrNull()?.second ?: 1L
            stats.topGames.forEach { (game, minutes) -> BarRow(game.title, minutes, max) }
        }
    }
}

@Composable
private fun StatTile(label: String, value: String, modifier: Modifier = Modifier) {
    val c = Nox.colors
    Column(modifier) {
        Text(label, fontSize = 12.sp, color = c.muted)
        Text(value, fontFamily = NoxFonts.display, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    }
}

/**
 * Batang per hari, satu warna (aksen). Ketuk batang untuk melihat angkanya; hari ini terpilih di awal.
 * Angka tidak ditulis di tiap batang supaya grafiknya tetap bersih.
 */
@Composable
private fun DayChart(days: List<DayTotal>) {
    val c = Nox.colors
    var selected by remember { mutableIntStateOf(days.lastIndex) }
    val max = days.maxOf { it.minutes }.coerceAtLeast(1L)
    val chartHeight = 96.dp
    Text(
        "${days[selected].longLabel}: ${duration(days[selected].minutes)}",
        fontSize = 14.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(bottom = 6.dp),
    )
    Row(
        Modifier
            .fillMaxWidth()
            .height(chartHeight)
            .drawBehind {
                // Garis dasar tipis, tanpa grid.
                drawLine(c.line, Offset(0f, size.height), Offset(size.width, size.height), 1.dp.toPx())
            },
        horizontalArrangement = Arrangement.spacedBy(10.dp),
        verticalAlignment = Alignment.Bottom,
    ) {
        days.forEachIndexed { i, d ->
            val isSel = i == selected
            Box(
                Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .semantics {
                        this.selected = isSel
                        contentDescription = "${d.longLabel}, ${duration(d.minutes)}"
                    }
                    .noxClickable(role = Role.Button, onClick = { selected = i }),
                contentAlignment = Alignment.BottomCenter,
            ) {
                val fraction = d.minutes.toFloat() / max
                Box(
                    Modifier
                        .width(28.dp)
                        .height(if (d.minutes == 0L) 2.dp else (chartHeight * fraction).coerceAtLeast(4.dp))
                        .clip(RoundedCornerShape(topStart = 4.dp, topEnd = 4.dp))
                        .background(if (isSel) c.ring else c.ring.copy(alpha = 0.55f)),
                )
            }
        }
    }
    Row(Modifier.fillMaxWidth().padding(top = 4.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        days.forEachIndexed { i, d ->
            Text(
                d.label, fontSize = 12.sp, maxLines = 1,
                color = if (i == selected) c.ink else c.muted,
                fontWeight = if (i == selected) FontWeight.SemiBold else FontWeight.Normal,
                textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                modifier = Modifier.weight(1f),
            )
        }
    }
}

/** Satu baris: nama, batang mendatar sebanding dengan nilai terbesar, dan waktunya dalam teks. */
@Composable
private fun BarRow(label: String, minutes: Long, max: Long) {
    val c = Nox.colors
    Column(Modifier.fillMaxWidth().heightIn(min = 44.dp).padding(vertical = 4.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(label, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f))
            Spacer(Modifier.width(8.dp))
            Text(duration(minutes), fontSize = 13.sp, color = c.muted)
        }
        Spacer(Modifier.height(4.dp))
        Box(Modifier.fillMaxWidth().height(6.dp)) {
            Box(
                Modifier
                    .fillMaxWidth((minutes.toFloat() / max.coerceAtLeast(1L)).coerceIn(0.02f, 1f))
                    .height(6.dp)
                    .clip(RoundedCornerShape(topEnd = 4.dp, bottomEnd = 4.dp))
                    .background(c.ring),
            )
        }
    }
}
