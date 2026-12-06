// Set lokasi LONDON ERA VICTORIA (1870–1891) untuk video Moriarty. Koordinat dunia 1920x1080, overscan -700..2620.
import React from 'react';
import {OL, rnd} from '../cap/kit';
import {shade} from '../cap/chars';
import {P, R, Ln, Sky, Glow, Bricks, Floor, Window, StreetLamp} from '../cap/world';
import {Shelf, Frame, Pool, Shaft, LG, Armchair} from '../v2/loc';

const BIG = (fill: string, o = 1) => R(-700, -700, 3320, 2480, fill, 0, 0, {opacity: o});

// ---------- kabut bergerak (lapisan depan/latar) ----------
export const Fog: React.FC<{f?: number; o?: number; y?: number; c?: string; uid: string}> = ({f = 0, o = 0.45, y = 600, c = '#b8c0c8', uid}) => (
  <g opacity={o}>
    <defs><linearGradient id={uid + 'fg'} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.5" stopColor={c} stopOpacity={0.55} /><stop offset="1" stopColor={c} stopOpacity={0.8} /></linearGradient></defs>
    <rect x={-700} y={y - 300} width={3320} height={1800} fill={`url(#${uid}fg)`} />
    {Array.from({length: 9}).map((_, i) => {
      const x = ((i * 430 + f * (0.6 + rnd(uid + i) * 0.8)) % 3000) - 600;
      return <ellipse key={i} cx={x} cy={y + rnd(uid + 'y' + i) * 260 - 60} rx={340 + rnd(uid + 'r' + i) * 220} ry={60 + rnd(uid + 'h' + i) * 50} fill={c} opacity={0.35} />;
    })}
  </g>
);

// ---------- siluet kota: Big Ben, Westminster, kubah St Paul, atap & cerobong ----------
const BigBen = ({x, y, s = 1, c, lit = true}: {x: number; y: number; s?: number; c: string; lit?: boolean}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-60 0 L-60 -560 L60 -560 L60 0 Z', c, 0)}
    {P('M-74 -560 L74 -560 L74 -700 L-74 -700 Z', c, 0)}
    <circle cx={0} cy={-630} r={50} fill={lit ? '#ffe8a8' : c} stroke={shade(c, 0.7)} strokeWidth={6} />
    {lit ? <>{Ln('M0 -630 L0 -662', '#3a2a20', 5)}{Ln('M0 -630 L22 -622', '#3a2a20', 5)}</> : null}
    {P('M-80 -700 L80 -700 L40 -790 L0 -900 L-40 -790 Z', c, 0)}
    {P('M-4 -900 L4 -900 L2 -960 L-2 -960 Z', c, 0)}
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={-40} y={-520 + i * 80} width={80} height={10} fill={shade(c, 0.8)} />)}
  </g>
);
const Dome = ({x, y, s = 1, c}: {x: number; y: number; s?: number; c: string}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-240 0 L-240 -160 L240 -160 L240 0 Z', c, 0)}
    {P('M-150 -160 L-150 -250 L150 -250 L150 -160 Z', c, 0)}
    {P('M-140 -250 C-140 -420 140 -420 140 -250 Z', c, 0)}
    {P('M-24 -390 L24 -390 L16 -470 L-16 -470 Z', c, 0)}
    {P('M-4 -470 L4 -470 L0 -520 Z', c, 0)}
    {P('M-320 0 L-320 -220 L-270 -280 L-220 -220 L-220 0 Z', c, 0)}{P('M220 0 L220 -220 L270 -280 L320 -220 L320 0 Z', c, 0)}
  </g>
);
const Roofs = ({y, c, seed, lit = 0.3, win = '#ffd27a', f = 0}: {y: number; c: string; seed: string; lit?: number; win?: string; f?: number}) => {
  const out: React.ReactNode[] = [];
  let x = -700;
  let i = 0;
  while (x < 2620) {
    const w = 160 + rnd(seed + i) * 200, h = 160 + rnd(seed + 'h' + i) * 220;
    const pitch = rnd(seed + 'p' + i) > 0.5;
    out.push(<g key={i}>
      {P(pitch ? `M${x} ${y} L${x} ${y - h} L${x + w / 2} ${y - h - 70} L${x + w} ${y - h} L${x + w} ${y} Z` : `M${x} ${y} L${x} ${y - h} L${x + w} ${y - h} L${x + w} ${y} Z`, c, 0)}
      {[0.2, 0.7].map((k, j) => <g key={j}>{R(x + w * k, y - h - (pitch ? 40 : 0) - 70, 26, 70, c, 0)}{Array.from({length: 3}).map((_, q) => <rect key={q} x={x + w * k + 2 + q * 8} y={y - h - (pitch ? 40 : 0) - 80} width={5} height={12} fill={shade(c, 1.3)} />)}
        {rnd(seed + 'sm' + i + j) > 0.6 ? <ellipse cx={x + w * k + 13 + Math.sin((f + i * 30) / 30) * 8} cy={y - h - (pitch ? 40 : 0) - 110} rx={26} ry={16} fill="#8a8a96" opacity={0.25} /> : null}</g>)}
      {Array.from({length: Math.floor(h / 70)}).map((_, r) => Array.from({length: Math.floor(w / 60)}).map((__, q) => rnd(seed + 'w' + i + r + q) < lit ? <rect key={r + '-' + q} x={x + 22 + q * 60} y={y - h + 30 + r * 70} width={22} height={32} fill={win} opacity={0.85} /> : null))}
    </g>);
    x += w + 6; i++;
  }
  return <g>{out}</g>;
};
export const LonSky: React.FC<{uid: string; f?: number; dusk?: boolean; fog?: number; moon?: boolean; river?: boolean}> = ({uid, f = 0, dusk, fog = 0.4, moon = true, river = true}) => (
  <g>
    <Sky id={uid + 's'} top={dusk ? '#2a2040' : '#0e1428'} bot={dusk ? '#c86a4a' : '#3a4060'} stars={!dusk} />
    {moon && !dusk ? <><Glow id={uid + 'mg'} x={1500} y={230} r={260} c="#e8e4d0" o={0.35} /><circle cx={1500} cy={230} r={70} fill="#f2eedc" /></> : null}
    <Roofs y={760} c={dusk ? '#3a2a3a' : '#1e2438'} seed={uid + 'a'} lit={0.15} f={f} />
    <BigBen x={520} y={760} s={0.95} c={dusk ? '#2e2232' : '#181c2c'} />
    <Dome x={1260} y={760} s={1} c={dusk ? '#2e2232' : '#181c2c'} />
    <Roofs y={860} c={dusk ? '#241a26' : '#121626'} seed={uid + 'b'} lit={0.3} f={f} />
    {river ? <>{R(-700, 860, 3320, 400, dusk ? '#4a3040' : '#1a2438', 0)}{Array.from({length: 14}).map((_, i) => <rect key={i} x={((i * 260 + f * 1.2) % 2800) - 500} y={890 + (i % 4) * 40} width={120} height={6} fill="#ffd27a" opacity={0.35} />)}</> : null}
    <Fog uid={uid + 'fo'} f={f} o={fog} y={780} />
  </g>
);

// ---------- jalan London berkabut: deretan rumah teras, lampu gas, batu bulat ----------
const Terrace = ({x, w, y, c, door, seed, lit, num}: {x: number; w: number; y: number; c: string; door: string; seed: string; lit: number; num?: string}) => (
  <g>
    {R(x, y - 760, w, 760, c, 4)}
    {R(x - 6, y - 780, w + 12, 30, shade(c, 0.8), 4)}
    {[0, 1, 2].map((r) => [0, 1].map((q) => {
      const wx = x + 40 + q * (w - 160) , wy = y - 700 + r * 200;
      return r === 2 && q === 0 ? null : <g key={r + '-' + q}>
        {R(wx, wy, 80, 140, rnd(seed + r + q) < lit ? '#ffd88a' : '#2a3048', 4)}{Ln(`M${wx + 40} ${wy} L${wx + 40} ${wy + 140} M${wx} ${wy + 70} L${wx + 80} ${wy + 70}`, OL, 3)}
        {R(wx - 8, wy + 140, 96, 12, shade(c, 1.2), 3)}
      </g>;
    }))}
    {R(x + 34, y - 250, 96, 230, door, 4, 4)}
    <path d={`M${x + 34} ${y - 250} C${x + 40} ${y - 300} ${x + 124} ${y - 300} ${x + 130} ${y - 250} Z`} fill="#ffd88a" stroke={OL} strokeWidth={3} />
    {num ? <text x={x + 82} y={y - 262} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={26} fill="#2a2024">{num}</text> : null}
    <circle cx={x + 112} cy={y - 140} r={6} fill="#d8b860" stroke={OL} strokeWidth={2} />
    {R(x + 20, y - 20, 124, 20, '#9a948a', 3)}
    {Array.from({length: Math.floor((w - 170) / 26)}).map((_, i) => Ln(`M${x + 170 + i * 26} ${y} L${x + 170 + i * 26} ${y - 70}`, '#1a1a1e', 4))}
    {Ln(`M${x + 166} ${y - 64} L${x + w - 10} ${y - 64}`, '#1a1a1e', 5)}
  </g>
);
export const Cab: React.FC<{x: number; y: number; s?: number; f?: number; flip?: boolean}> = ({x, y, s = 1, f = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* kuda */}
    <g transform={`translate(-330 0)`}>
      {P('M-120 -230 C-140 -300 40 -320 80 -260 L120 -360 L160 -350 L140 -230 C130 -200 90 -190 70 -200 L-100 -190 Z', '#3a2a22')}
      {[[-100, 0], [-60, 1], [40, 0], [70, 1]].map(([lx, k], i) => Ln(`M${lx} -200 L${lx + Math.sin(f / 4 + k * 3) * 14} 0`, '#3a2a22', 16))}
      {Ln('M-120 -230 C-150 -200 -160 -150 -150 -110', '#1a1210', 10)}
    </g>
    {P('M-220 -150 L120 -150 L120 -60 L-220 -60 Z', '#1e1c24')}
    {P('M-60 -420 L140 -420 L160 -150 L-80 -150 Z', '#22202a')}
    {R(-40, -380, 120, 130, '#ffd88a', 4)}
    {P('M120 -440 L200 -440 L210 -410 L120 -410 Z', '#1a1820')}
    {Ln('M-220 -150 L-300 -200', '#3a2a22', 8)}
    <g transform={`rotate(${(f * 6) % 360} 0 -60)`}><circle cx={0} cy={-60} r={140} fill="none" stroke="#1a1820" strokeWidth={14} />{[0, 45, 90, 135].map((a) => <path key={a} d="M-140 -60 L140 -60" stroke="#1a1820" strokeWidth={6} transform={`rotate(${a} 0 -60)`} />)}</g>
  </g>
);
export const LonStreet: React.FC<{uid: string; f?: number; time?: 'day' | 'dusk' | 'night'; fog?: number; cab?: number | null; num?: string; seed?: string}> = ({uid, f = 0, time = 'night', fog = 0.45, cab = null, num, seed = 'ls'}) => {
  const night = time === 'night';
  const cols = ['#5a3a30', '#e2d6bc', '#4e3630', '#d8cab0', '#5e4034', '#e6dcc4'];
  return (
    <g>
      <Sky id={uid + 's'} top={night ? '#0e1428' : time === 'dusk' ? '#3a2a48' : '#8a96a6'} bot={night ? '#3a4060' : time === 'dusk' ? '#d08a5a' : '#c8ccd0'} />
      <Roofs y={330} c={night ? '#1e2438' : '#6a7080'} seed={uid + 'r'} lit={night ? 0.2 : 0} f={f} />
      {Array.from({length: 8}).map((_, i) => <Terrace key={i} x={-660 + i * 430} w={426} y={880} c={cols[(i + seed.length) % cols.length]} door={['#1e2a4a', '#2a1a1a', '#1a3a2a', '#3a1a2a'][i % 4]} seed={uid + seed + i} lit={night ? 0.55 : 0.05} num={i === 3 ? num : undefined} />)}
      {R(-700, 880, 3320, 60, '#8a847a', 4)}
      {R(-700, 940, 3320, 600, night ? '#2e2c34' : '#5a5650', 0)}
      {Array.from({length: 60}).map((_, i) => <ellipse key={i} cx={-680 + (i % 30) * 112 + (Math.floor(i / 30) % 2) * 56} cy={980 + Math.floor(i / 30) * 60} rx={48} ry={16} fill="none" stroke={night ? '#22202a' : '#4a4640'} strokeWidth={3} />)}
      {[-300, 560, 1420, 2280].map((x, i) => <StreetLamp key={i} id={uid + 'l' + i} x={x} y={930} on={time !== 'day'} h={560} />)}
      {night ? <Pool id={uid + 'p'} x={960} y={980} rx={900} ry={120} o={0.18} /> : null}
      {cab !== null ? <Cab x={cab} y={1030} s={0.9} f={f} /> : null}
      <Fog uid={uid + 'fo'} f={f} o={fog} y={850} c={night ? '#9aa4b4' : '#d0d4d8'} />
    </g>
  );
};

// ---------- ruang kerja Moriarty: kayu gelap, rak buku, jendela kabut, lampu gas ----------
export const Study: React.FC<{uid: string; f?: number; dim?: number; window?: boolean}> = ({uid, f = 0, dim = 0, window = true}) => (
  <g>
    {BIG('#22302a')}
    {Array.from({length: 40}).map((_, i) => <path key={i} d={`M${-700 + i * 90} -700 L${-700 + i * 90} 1780`} stroke="#1a2620" strokeWidth={30} opacity={0.6} />)}
    {R(-700, 620, 3320, 1200, '#3a2216', 4)}
    {Array.from({length: 22}).map((_, i) => R(-680 + i * 150, 650, 120, 260, '#4a2c1c', 3, 4))}
    {R(-700, 600, 3320, 30, '#5a3420', 4)}
    <Shelf x={-140} y={60} w={560} h={600} seed={uid + 'sh'} c="#3a2216" />
    {window ? <Window id={uid + 'w'} x={1060} y={80} w={520} h={480} sky="#1a2236" frame="#3a2216">
      <g transform="translate(1060 80) scale(0.27)"><LonSky uid={uid + 'ls'} f={f} fog={0.6} /></g>
    </Window> : null}
    {window ? <>{P('M1020 50 C1050 250 1040 450 1070 600 L1120 600 C1090 440 1100 250 1080 50 Z', '#5a1a24')}{P('M1620 50 C1590 250 1600 450 1570 600 L1520 600 C1550 440 1540 250 1560 50 Z', '#5a1a24')}</> : null}
    <Frame x={560} y={150} w={300} h={220} c="#7a5a2a"><rect x={560} y={150} width={300} height={220} fill="#3a4a5a" /><path d="M560 300 L640 230 L720 290 L800 220 L860 270 L860 370 L560 370 Z" fill="#5a6a5a" /></Frame>
    {[900, 1820].map((x, i) => <g key={i}>
      <Glow id={uid + 'g' + i} x={x} y={330} r={260} c="#ffc870" o={0.4} />
      {R(x - 6, 330, 12, 80, '#c8a040', 3)}{P(`M${x - 26} 330 C${x - 30} 280 ${x + 30} 280 ${x + 26} 330 Z`, '#fff2c0')}
    </g>)}
    <Floor y={940} c="#2a1a12" plank />
    {P('M-200 990 L2100 990 L2300 1200 L-400 1200 Z', '#5a1a24', 3)}
    {dim ? BIG('#05060c', dim) : null}
  </g>
);
// meja tulis besar (tampak depan) + benda
export const WDesk: React.FC<{x?: number; y?: number; w?: number; uid: string; lamp?: boolean; papers?: boolean}> = ({x = 960, y = 820, w = 1100, uid, lamp = true, papers = true}) => (
  <g>
    {lamp ? <g transform={`translate(${x + w * 0.36} ${y})`}><Glow id={uid + 'lg'} x={0} y={-150} r={340} c="#ffcf7a" o={0.45} />{R(-8, -170, 16, 170, '#c8a040', 3)}{P('M-50 -170 C-46 -240 46 -240 50 -170 Z', '#2e6a4a')}<ellipse cx={0} cy={-170} rx={50} ry={10} fill="#fff0b8" /></g> : null}
    {papers ? <>{R(x - w * 0.3, y - 22, 220, 26, '#efe6d0', 3)}{R(x - w * 0.27, y - 40, 200, 22, '#e6dcc4', 3)}<g transform={`translate(${x - w * 0.05} ${y - 20})`}>{R(-60, -8, 120, 16, '#2a2024', 2)}{Ln('M40 -6 L90 -60', '#2a2024', 4)}</g></> : null}
    {R(x - w / 2, y, w, 50, '#5a3420', 4)}
    {R(x - w / 2 + 30, y + 50, w - 60, 400, '#3e2416', 4)}
    {[0.25, 0.75].map((k, i) => <g key={i}>{R(x - w / 2 + w * k - 120, y + 90, 240, 80, '#4a2c1c', 3)}<circle cx={x - w / 2 + w * k} cy={y + 130} r={8} fill="#d8b860" stroke={OL} strokeWidth={2} /></g>)}
  </g>
);

// ---------- peta London + jaring laba-laba ----------
const PLACES: [string, number, number][] = [['WESTMINSTER', 640, 640], ['MAYFAIR', 520, 420], ['SOHO', 760, 380], ['THE CITY', 1160, 470], ['WHITECHAPEL', 1440, 430], ['LAMBETH', 760, 800], ['SOUTHWARK', 1180, 720], ['KENSINGTON', 260, 560], ['ISLINGTON', 1100, 200], ['DOCKS', 1640, 660], ['MARYLEBONE', 520, 260], ['CHELSEA', 380, 780]];
export const WebMap: React.FC<{uid: string; f?: number; t?: number; cx?: number; cy?: number; hot?: number; spider?: boolean; cut?: number}> = ({uid, f = 0, t = 1, cx = 900, cy = 470, hot = -1, spider = true, cut = -1}) => {
  const n = 22;
  return (
    <g>
      {BIG('#2a1a12')}
      {R(-60, -60, 2040, 1200, '#e6d6b0', 0)}
      {Array.from({length: 30}).map((_, i) => <circle key={i} cx={rnd(uid + 'x' + i) * 1920} cy={rnd(uid + 'y' + i) * 1080} r={20 + rnd(uid + 'r' + i) * 60} fill="#c8b48a" opacity={0.25} />)}
      {/* jalan-jalan */}
      {Array.from({length: 26}).map((_, i) => Ln(`M${rnd(uid + 'a' + i) * 1920} ${rnd(uid + 'b' + i) * 1080} Q${rnd(uid + 'c' + i) * 1920} ${rnd(uid + 'd' + i) * 1080} ${rnd(uid + 'e' + i) * 1920} ${rnd(uid + 'g' + i) * 1080}`, '#b8a27a', 5, 0.8))}
      {/* Thames */}
      <path d="M-100 700 C200 640 380 860 640 760 C860 680 900 560 1100 620 C1300 680 1420 760 1620 640 C1760 560 1880 600 2040 560" fill="none" stroke="#6a8aa0" strokeWidth={70} />
      <path d="M-100 700 C200 640 380 860 640 760 C860 680 900 560 1100 620 C1300 680 1420 760 1620 640 C1760 560 1880 600 2040 560" fill="none" stroke="#8aaac0" strokeWidth={20} opacity={0.6} />
      {PLACES.map(([s, x, y]) => <text key={s} x={x} y={y} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={28} fill="#5a4630" letterSpacing={3}>{s}</text>)}
      <text x={1780} y={1020} textAnchor="end" fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#5a4630">LONDON · 1891</text>
      {/* jaring: jari-jari + lingkaran */}
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.1, L = 1300 * Math.min(1, t * 1.4);
        const qv = i === hot ? Math.sin(f * 1.3) * 10 : 0;
        if (i === cut) return null;
        return <path key={i} d={`M${cx} ${cy} Q${cx + Math.cos(a) * L * 0.5 + qv} ${cy + Math.sin(a) * L * 0.5 - qv} ${cx + Math.cos(a) * L} ${cy + Math.sin(a) * L}`} stroke={i === hot ? '#ff3a4a' : '#b01e2e'} strokeWidth={i === hot ? 6 : 3.5} fill="none" opacity={0.85} />;
      })}
      {[90, 180, 290, 420, 580].map((r, j) => t * 1.4 > 0.4 + j * 0.15 ? <polygon key={j} points={Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 + 0.1; const rr = r * (1 + Math.sin(i * 1.7 + j) * 0.05); return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(' ')} fill="none" stroke="#b01e2e" strokeWidth={2.5} opacity={0.7} /> : null)}
      {Array.from({length: 16}).map((_, i) => { const a = rnd(uid + 'na' + i) * Math.PI * 2, r = 200 + rnd(uid + 'nr' + i) * 700; return t > 0.5 ? <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={9} fill="#2a1010" stroke="#e6d6b0" strokeWidth={2} /> : null; })}
      {spider ? <Spider x={cx} y={cy} s={0.9} f={f} /> : <circle cx={cx} cy={cy} r={18} fill="#b01e2e" stroke={OL} strokeWidth={3} />}
      {/* pinggiran kertas tua */}
      <rect x={-60} y={-60} width={2040} height={1200} fill="none" stroke="#8a6a40" strokeWidth={60} opacity={0.35} />
    </g>
  );
};
export const Spider: React.FC<{x: number; y: number; s?: number; f?: number; c?: string}> = ({x, y, s = 1, f = 0, c = '#140c10'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((k) => [0, 1, 2, 3].map((j) => {
      const a = -50 + j * 32, w = Math.sin(f / 6 + j) * 3;
      return <path key={k + '-' + j} d={`M0 0 Q${k * 60} ${-30 + j * 22 + w} ${k * 90} ${a * 0.9 + w} L${k * 120} ${a * 1.6 + 20 + w}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />;
    }))}
    <ellipse cx={0} cy={26} rx={30} ry={38} fill={c} /><circle cx={0} cy={-16} r={20} fill={c} />
    <path d="M-10 18 L10 18 L0 40 Z" fill="#b01e2e" />
  </g>
);

// ---------- 221B Baker Street: ruang duduk ----------
export const BakerSt: React.FC<{uid: string; f?: number; dim?: number}> = ({uid, f = 0, dim = 0}) => (
  <g>
    {BIG('#5a2e2a')}
    {Array.from({length: 60}).map((_, i) => <g key={i} transform={`translate(${-700 + (i % 15) * 230 + (Math.floor(i / 15) % 2) * 115} ${-600 + Math.floor(i / 15) * 260})`}><path d="M0 0 C20 -30 40 -30 40 0 C40 30 20 30 0 0 Z" fill="#6a3a32" /></g>)}
    {R(-700, 640, 3320, 1200, '#3e2418', 4)}
    <Shelf x={-300} y={100} w={460} h={560} seed={uid + 'b1'} c="#3a2216" />
    <Shelf x={1780} y={100} w={460} h={560} seed={uid + 'b2'} c="#3a2216" />
    {/* perapian */}
    {R(700, 300, 520, 40, '#6a4a3a', 4)}
    {R(720, 340, 480, 420, '#4a3428', 4)}
    {R(800, 450, 320, 310, '#140a08', 4)}
    {Array.from({length: 5}).map((_, i) => { const h = 70 + Math.sin(f / 3 + i * 1.7) * 26; return <path key={i} d={`M${830 + i * 55} 740 C${820 + i * 55} ${740 - h * 0.6} ${850 + i * 55} ${740 - h} ${858 + i * 55} ${740 - h - 20} C${872 + i * 55} ${740 - h} ${900 + i * 55} ${740 - h * 0.5} ${886 + i * 55} 740 Z`} fill={i % 2 ? '#ff9a2a' : '#ffd04a'} />; })}
    <Glow id={uid + 'fire'} x={960} y={660} r={420} c="#ff9a3a" o={0.42} />
    {/* jam di atas perapian, biola, pipa */}
    {R(920, 220, 80, 80, '#7a5a2a', 3, 8)}<circle cx={960} cy={258} r={28} fill="#f2ead6" stroke={OL} strokeWidth={3} />
    <g transform="translate(1110 290) rotate(-12)">{P('M0 0 C-30 -10 -30 -50 0 -54 C10 -70 30 -70 34 -50 C60 -50 60 -10 34 0 Z', '#9a4a1a')}{Ln('M16 -54 L16 -130', '#2a1a10', 5)}</g>
    <Window id={uid + 'w'} x={300} y={130} w={300} h={420} sky="#1a2236" frame="#3a2216"><g transform="translate(300 130) scale(0.22)"><LonStreet uid={uid + 'st'} f={f} fog={0.6} /></g></Window>
    <Floor y={900} c="#2e1a12" plank />
    {P('M200 960 L1720 960 L1900 1200 L20 1200 Z', '#6a2a24', 3)}
    {dim ? BIG('#05060c', dim) : null}
  </g>
);
export const Door221B: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <Bricks x={-700} y={-700} w={3320} h={2480} c="#5a3a30" id={uid + 'br'} />
    {R(720, 120, 480, 820, '#2a2a2e', 6)}
    {R(780, 300, 360, 640, '#1a2a4a', 5, 4)}
    {[0, 1].map((r) => [0, 1].map((q) => R(810 + q * 170, 330 + r * 300, 130, 260, '#20325a', 3, 4)))}
    <path d="M780 300 C790 180 1130 180 1140 300 Z" fill="#ffd88a" stroke={OL} strokeWidth={5} />
    {Array.from({length: 7}).map((_, i) => Ln(`M960 300 L${960 + Math.cos(Math.PI + (i / 6) * Math.PI) * 170} ${300 + Math.sin(Math.PI + (i / 6) * Math.PI) * 110}`, OL, 3))}
    <text x={960} y={286} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={50} fill="#2a2024">221B</text>
    <circle cx={960} cy={620} r={26} fill="#d8b860" stroke={OL} strokeWidth={4} />
    {R(680, 940, 560, 50, '#9a948a', 4)}{R(640, 990, 640, 60, '#8a847a', 4)}
    <StreetLamp id={uid + 'lp'} x={1520} y={1000} h={640} />
    <Fog uid={uid + 'fo'} f={f} o={0.5} y={900} />
  </g>
);

// ---------- universitas: ruang kuliah gotik + koridor batu ----------
const Arch = ({x, y, w, h, c, sky}: {x: number; y: number; w: number; h: number; c: string; sky: string}) => (
  <g>
    {P(`M${x - 14} ${y + h} L${x - 14} ${y + w * 0.6} C${x - 14} ${y - 30} ${x + w + 14} ${y - 30} ${x + w + 14} ${y + w * 0.6} L${x + w + 14} ${y + h} Z`, c)}
    {P(`M${x} ${y + h} L${x} ${y + w * 0.6} C${x} ${y - 6} ${x + w} ${y - 6} ${x + w} ${y + w * 0.6} L${x + w} ${y + h} Z`, sky)}
    {Ln(`M${x + w / 2} ${y + 10} L${x + w / 2} ${y + h} M${x} ${y + h * 0.55} L${x + w} ${y + h * 0.55}`, c, 8)}
  </g>
);
export const Lecture: React.FC<{uid: string; lines?: string[]; f?: number; at?: number; flag?: boolean}> = ({uid, lines = ['(a + b)ⁿ = Σ C(n,k) aⁿ⁻ᵏ bᵏ', 'n = 21'], f = 99, at = 0, flag}) => (
  <g>
    {BIG('#6a5a48')}
    <Bricks x={-700} y={-700} w={3320} h={1340} c="#7a6a56" id={uid + 'st'} bw={120} bh={60} />
    {[-420, 1820, 2220].map((x, i) => <Arch key={i} x={x} y={80} w={260} h={520} c="#4a3a2a" sky="#c8d4dc" />)}
    <Shaft id={uid + 'sh'} x={1950} y={360} w={260} len={700} ang={38} o={0.3} />
    {R(-700, 600, 3320, 1200, '#4a3020', 4)}
    {Array.from({length: 22}).map((_, i) => R(-680 + i * 150, 630, 120, 240, '#5a3a26', 3, 4))}
    <g transform="translate(0 0)">{R(140, 90, 1520, 560, '#7a4a2a', 5, 8)}{R(170, 120, 1460, 500, '#2e4a3e', 4)}
      {lines.map((t, i) => <text key={i} x={900} y={250 + i * 140} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={96} fill="#f0f0e6">{t.slice(0, Math.max(0, Math.floor((f - at - i * 20) / 1.1)))}</text>)}</g>
    {flag ? <g transform="translate(1690 130) scale(0.8)">{Ln('M0 0 L0 520', '#3a2a1a', 8)}{R(0, 0, 220, 140, '#1e2a5a', 3)}{Ln('M0 0 L220 140 M220 0 L0 140', '#f2f2f2', 22)}{Ln('M110 0 L110 140 M0 70 L220 70', '#f2f2f2', 34)}{Ln('M110 0 L110 140 M0 70 L220 70', '#c8283c', 18)}{Ln('M0 0 L220 140 M220 0 L0 140', '#c8283c', 7)}</g> : null}
    <Floor y={900} c="#3a2618" plank />
  </g>
);
// meja kuliah bertingkat (latar depan, untuk mahasiswa duduk)
export const Benches: React.FC<{y: number; c?: string}> = ({y, c = '#4a2c1c'}) => <g>{R(-700, y, 3320, 60, shade(c, 1.2), 4)}{R(-700, y + 60, 3320, 600, c, 4)}</g>;
export const Corridor: React.FC<{uid: string; f?: number; dim?: number}> = ({uid, dim = 0}) => (
  <g>
    {BIG('#5a4e40')}
    {Array.from({length: 7}).map((_, i) => {
      const k = 1 - i * 0.13, cx = 960, w = 1500 * k, h = 1100 * k, y0 = 960 - (960 - 560) * (1 - k) - 0;
      return <g key={i} opacity={1 - i * 0.04}>
        {P(`M${cx - w / 2 - 80 * k} ${y0 + 120 * k} L${cx - w / 2 - 80 * k} ${y0 - h * 0.62} C${cx - w / 2} ${y0 - h * 1.05} ${cx + w / 2} ${y0 - h * 1.05} ${cx + w / 2 + 80 * k} ${y0 - h * 0.62} L${cx + w / 2 + 80 * k} ${y0 + 120 * k} L${cx + w / 2} ${y0 + 120 * k} L${cx + w / 2} ${y0 - h * 0.6} C${cx + w / 2 - 40 * k} ${y0 - h * 0.95} ${cx - w / 2 + 40 * k} ${y0 - h * 0.95} ${cx - w / 2} ${y0 - h * 0.6} L${cx - w / 2} ${y0 + 120 * k} Z`, shade('#8a7a62', 1 - i * 0.06), 4 * k)}
        {i % 2 === 0 ? <><Glow id={uid + 'gl' + i} x={cx - w / 2 + 30} y={y0 - h * 0.4} r={160 * k} c="#ffc870" o={0.35} /><Glow id={uid + 'gr' + i} x={cx + w / 2 - 30} y={y0 - h * 0.4} r={160 * k} c="#ffc870" o={0.35} /></> : null}
      </g>;
    }).reverse()}
    {P('M-700 1080 L760 640 L1160 640 L2620 1080 Z', '#4a3e30', 0)}
    {Array.from({length: 10}).map((_, i) => Ln(`M${-700 + i * 370} 1080 L${760 + i * 44} 640`, '#3a3024', 3, 0.6))}
    {R(1300, 380, 160, 200, '#c8b890', 3)}{Array.from({length: 5}).map((_, i) => R(1316 + (i % 2) * 70, 396 + Math.floor(i / 2) * 60, 56, 46, '#f2ead6', 2))}
    {dim ? BIG('#05060c', dim) : null}
  </g>
);

// ---------- masa kecil: kamar anak & halaman ----------
export const Nursery: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    {BIG('#d8c8a0')}
    {Array.from({length: 80}).map((_, i) => <circle key={i} cx={-700 + (i % 16) * 210 + (Math.floor(i / 16) % 2) * 105} cy={-600 + Math.floor(i / 16) * 180} r={10} fill="#b8a478" />)}
    {R(-700, 660, 3320, 1200, '#8a6a4a', 4)}
    <Window id={uid + 'w'} x={1240} y={120} w={420} h={460} sky="#a8c4d8" frame="#f2ead6"><rect x={1240} y={420} width={420} height={160} fill="#7a9a6a" /><circle cx={1580} cy={200} r={40} fill="#fff4c8" /></Window>
    <Shaft id={uid + 'sh'} x={1450} y={560} w={420} len={600} ang={36} o={0.3} />
    {/* rak mainan: tentara kayu */}
    {R(80, 240, 620, 30, '#6a4a2a', 4)}{R(80, 420, 620, 30, '#6a4a2a', 4)}
    {Array.from({length: 7}).map((_, i) => <ToySoldier key={i} x={130 + i * 84} y={240} s={0.5} c={i % 2 ? '#c8283c' : '#2a4a8a'} />)}
    {Array.from({length: 5}).map((_, i) => R(120 + i * 110, 340 + (i % 2) * 10, 70 + (i % 3) * 10, 80, ['#7a2a2a', '#2a4a6a', '#5a6a3a'][i % 3], 3))}
    <Floor y={940} c="#7a5a3a" plank />
  </g>
);
export const ToySoldier: React.FC<{x: number; y: number; s?: number; c?: string; r?: number}> = ({x, y, s = 1, c = '#c8283c', r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {R(-22, -40, 44, 40, '#1e2a4a', 3)}{R(-26, -140, 52, 100, c, 3, 6)}{Ln('M-26 -110 L26 -110', '#f2e6a0', 5)}
    <circle cx={0} cy={-162} r={22} fill="#f0c8a0" stroke={OL} strokeWidth={3} />{R(-22, -230, 44, 56, '#1a1a1e', 3, 8)}
    {R(26, -150, 10, 120, '#6a4a2a', 2)}
  </g>
);
export const Garden: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <Sky id={uid + 's'} top="#7a9ac0" bot="#d8e0e6" />
    {Array.from({length: 5}).map((_, i) => <ellipse key={i} cx={((i * 520 + f * 0.6) % 3000) - 600} cy={150 + (i % 3) * 60} rx={160} ry={40} fill="#fff" opacity={0.75} />)}
    <Bricks x={-700} y={420} w={3320} h={360} c="#8a5a44" id={uid + 'w'} />
    {R(-700, 400, 3320, 30, '#a8a090', 4)}
    <g transform="translate(1500 780)">{R(-30, -420, 60, 420, '#5a3a24', 4)}<circle cx={0} cy={-480} r={200} fill="#4a7a3a" stroke={OL} strokeWidth={4} /><circle cx={-130} cy={-400} r={130} fill="#56883e" stroke={OL} strokeWidth={4} /><circle cx={140} cy={-410} r={140} fill="#4e823c" stroke={OL} strokeWidth={4} /></g>
    {R(-700, 780, 3320, 900, '#6a9a4a', 0)}
    {R(-700, 900, 3320, 900, '#c8b898', 0)}{Ln('M-700 900 L2620 900', OL, 4)}
    {Array.from({length: 40}).map((_, i) => <circle key={i} cx={rnd(uid + 'gx' + i) * 1920} cy={920 + rnd(uid + 'gy' + i) * 140} r={5} fill="#a89878" />)}
  </g>
);

// ---------- Air Terjun Reichenbach (Swiss) ----------
export const Falls: React.FC<{uid: string; f?: number; dusk?: boolean}> = ({uid, f = 0, dusk}) => (
  <g>
    <Sky id={uid + 's'} top={dusk ? '#3a2a4a' : '#7a8aa0'} bot={dusk ? '#d0906a' : '#d8dee4'} />
    {P('M-700 600 L-200 200 L200 420 L600 120 L1000 380 L1500 80 L2000 360 L2620 160 L2620 800 L-700 800 Z', dusk ? '#4a3a52' : '#8a9aaa', 0)}
    {P('M1500 80 L1560 150 L1460 170 Z M600 120 L650 170 L560 180 Z', '#f2f2f6', 0)}
    {P('M-700 1100 L-700 200 L300 260 L560 420 L640 1100 Z', '#4a4440')}
    {P('M2620 1100 L2620 240 L1500 300 L1280 440 L1200 1100 Z', '#3e3a36')}
    {Array.from({length: 12}).map((_, i) => Ln(`M${-600 + i * 90} ${300 + rnd(uid + i) * 200} l${60 + rnd(uid + 'k' + i) * 60} ${180}`, '#2e2a28', 4, 0.6))}
    <defs><clipPath id={uid + 'wc'}><path d="M600 300 L1260 300 L1240 1100 L620 1100 Z" /></clipPath></defs>
    <rect x={600} y={300} width={660} height={800} fill="#cfe2ec" />
    <g clipPath={`url(#${uid}wc)`}>{Array.from({length: 24}).map((_, i) => { const x = 610 + i * 28; const off = (f * 22 + rnd(uid + 'o' + i) * 400) % 400; return <g key={i}>{[0, 1, 2, 3].map((q) => <rect key={q} x={x} y={300 + ((q * 400 + off) % 1200) - 400} width={14} height={180 + rnd(uid + 'l' + i) * 120} fill={i % 3 ? '#ffffff' : '#9ac4d8'} opacity={0.8} />)}</g>; })}</g>
    <ellipse cx={930} cy={1060} rx={520} ry={140} fill="#f2f6f8" opacity={0.85} />
    {Array.from({length: 8}).map((_, i) => <ellipse key={i} cx={700 + i * 80} cy={1000 - ((f * 2 + i * 40) % 160)} rx={90} ry={40} fill="#fff" opacity={0.4} />)}
    {/* jalan setapak di tebing */}
    {P('M-700 760 L560 760 L600 800 L-700 800 Z', '#6a5e52', 3)}
  </g>
);

// ---------- rumah pedesaan Sussex (malam) ----------
export const Manor: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <Sky id={uid + 's'} top="#0c1226" bot="#2a3452" stars moon={[1600, 180, 60]} />
    {Array.from({length: 7}).map((_, i) => <circle key={i} cx={-400 + i * 450} cy={640} r={240} fill="#121a22" />)}
    <g transform="translate(960 760)">
      {P('M-620 0 L-620 -320 L-500 -440 L-380 -320 L-380 -380 L-260 -500 L-140 -380 L140 -380 L260 -500 L380 -380 L380 -320 L500 -440 L620 -320 L620 0 Z', '#3a3228')}
      {[-500, -260, 260, 500].map((x, i) => Ln(`M${x} -440 L${x} 0`, '#2a241c', 6))}
      {Array.from({length: 10}).map((_, i) => R(-560 + i * 116, -280 + (i % 2) * 0, 60, 90, i === 6 ? '#ffd27a' : i % 3 ? '#ffcf6a' : '#1a1a22', 3))}
      {Array.from({length: 10}).map((_, i) => R(-560 + i * 116, -150, 60, 90, i % 4 === 1 ? '#ffcf6a' : '#1a1a22', 3))}
      {R(-60, -120, 120, 120, '#2a1a12', 4)}
      {[-560, -140, 140, 560].map((x, i) => R(x - 18, -560 + (i % 2) * 40, 36, 90, '#3a3228', 3))}
    </g>
    {/* parit (Birlstone) */}
    {R(-700, 780, 3320, 140, '#1a2a3e', 0)}{Array.from({length: 10}).map((_, i) => <rect key={i} x={((i * 300 + f) % 2800) - 500} y={820 + (i % 3) * 30} width={140} height={5} fill="#ffcf6a" opacity={0.4} />)}
    {R(-700, 920, 3320, 400, '#141c16', 0)}
    <Fog uid={uid + 'fo'} f={f} o={0.4} y={820} />
  </g>
);

// ---------- Scotland Yard ----------
export const YardRoom: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    {BIG('#4a5048')}
    {R(-700, 640, 3320, 1200, '#3a3024', 4)}
    <Window id={uid + 'w'} x={1300} y={120} w={420} h={440} sky="#6a7480" frame="#3a3024"><g transform="translate(1300 120) scale(0.22)"><LonStreet uid={uid + 'st'} f={f} time="day" fog={0.7} /></g></Window>
    {R(160, 110, 880, 520, '#c8b48a', 4)}
    {Array.from({length: 8}).map((_, i) => <g key={i}>{R(200 + (i % 4) * 210, 150 + Math.floor(i / 4) * 240, 160, 200, '#f2ead6', 3)}<circle cx={280 + (i % 4) * 210} cy={220 + Math.floor(i / 4) * 240} r={36} fill="#8a7a6a" /><text x={280 + (i % 4) * 210} y={320 + Math.floor(i / 4) * 240} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={26} fill="#5a1a1a">WANTED</text><circle cx={280 + (i % 4) * 210} cy={156 + Math.floor(i / 4) * 240} r={8} fill="#c8283c" /></g>)}
    {R(-500, 300, 380, 600, '#5a4a38', 4)}{[0, 1, 2].map((i) => <g key={i}>{R(-480, 330 + i * 190, 340, 160, '#6a5844', 3)}{R(-340, 400 + i * 190, 60, 18, '#c8a040', 2)}</g>)}
    <Glow id={uid + 'g'} x={1150} y={300} r={240} c="#ffc870" o={0.3} />
    <Floor y={940} c="#2e261c" plank />
  </g>
);

// ---------- lorong & dermaga gelap (dunia kejahatan) ----------
export const Docks: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <Sky id={uid + 's'} top="#0a0e1a" bot="#2a3040" />
    <Bricks x={-700} y={-200} w={1500} h={1200} c="#3a2a26" id={uid + 'b1'} />
    <Bricks x={1300} y={-200} w={1400} h={1200} c="#342624" id={uid + 'b2'} />
    {R(-700, -200, 1500, 1200, 'rgba(0,0,0,0.25)', 0)}
    {[[-200, 200], [200, 520], [1500, 260], [1900, 560]].map(([x, y], i) => <g key={i}>{R(x, y, 160, 200, '#ffcf6a', 4)}{Ln(`M${x + 80} ${y} L${x + 80} ${y + 200} M${x} ${y + 100} L${x + 160} ${y + 100}`, OL, 3)}</g>)}
    {R(800, 300, 500, 700, '#1a2232', 0)}
    {[0, 1, 2].map((i) => <rect key={i} x={860 + i * 140} y={600 + ((f * 0.5 + i * 60) % 60)} width={60} height={5} fill="#ffcf6a" opacity={0.4} />)}
    <StreetLamp id={uid + 'l'} x={700} y={940} h={600} />
    {[[1180, 940], [1300, 880], [1240, 820]].map(([x, y], i) => <g key={i}>{R(x - 70, y - 120, 140, 120, '#6a4a2a', 4)}{Ln(`M${x - 70} ${y - 60} L${x + 70} ${y - 60} M${x - 70} ${y - 120} L${x + 70} ${y}`, '#4a3018', 4)}</g>)}
    {R(-700, 940, 3320, 600, '#1e1c22', 0)}{Ln('M-700 940 L2620 940', OL, 4)}
    {Array.from({length: 12}).map((_, i) => <ellipse key={i} cx={-400 + i * 260} cy={1000 + (i % 3) * 30} rx={90} ry={10} fill="#ffcf6a" opacity={0.12} />)}
    <Fog uid={uid + 'fo'} f={f} o={0.5} y={880} />
  </g>
);

export {Armchair};
