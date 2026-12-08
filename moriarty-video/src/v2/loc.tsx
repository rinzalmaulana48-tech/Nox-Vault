// Lokasi v2: latar detail dengan cahaya (dunia 1920x1080, boleh keluar margin 700).
import React from 'react';
import {OL} from '../cap/kit';
import {P, R, Ln, Sky, Glow, Building, Skyline, Bricks, Window, StreetLamp, Palm, Desk, DeskLamp, Bars, Cot, BarberChair, BarberPole, Bottle, Flowers, Car} from '../cap/world';
import {rnd} from '../cap/kit';

export {P, R, Ln, Glow, Bricks, Window, StreetLamp, Palm, Desk, DeskLamp, Bars, Cot, BarberChair, BarberPole, Bottle, Flowers, Car, Building, Skyline, Sky};

export const LG: React.FC<{id: string; c: [string, string]; x2?: number; y2?: number}> = ({id, c, x2 = 0, y2 = 1}) => (
  <linearGradient id={id} x1={0} y1={0} x2={x2} y2={y2}><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
);
const BIG = (fill: string) => R(-700, -700, 3320, 2480, fill, 0);

// sinar cahaya miring dari jendela
export const Shaft: React.FC<{id: string; x: number; y: number; w: number; len: number; ang?: number; c?: string; o?: number}> = ({id, x, y, w, len, ang = 30, c = '#fff2c8', o = 0.22}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <defs><LG id={id} c={[c, 'rgba(255,255,255,0)']} /></defs>
    <path d={`M${-w / 2} 0 L${w / 2} 0 L${w * 0.9} ${len} L${-w * 0.9} ${len} Z`} fill={`url(#${id})`} opacity={o} />
  </g>
);
// genangan cahaya lampu (elips di lantai/dinding)
export const Pool: React.FC<{id: string; x: number; y: number; rx: number; ry: number; c?: string; o?: number}> = ({id, x, y, rx, ry, c = '#ffe2a0', o = 0.35}) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} />
  </g>
);
export const HangLamp: React.FC<{x: number; y: number; id: string; c?: string; len?: number; on?: boolean}> = ({x, y, id, c = '#2e5a3e', len = 160, on = true}) => (
  <g>
    {Ln(`M${x} ${y - len} L${x} ${y}`, OL, 4)}
    {P(`M${x - 70} ${y + 50} C${x - 60} ${y} ${x + 60} ${y} ${x + 70} ${y + 50} Z`, c)}
    {on ? <><ellipse cx={x} cy={y + 52} rx={40} ry={9} fill="#fff4c8" /><Pool id={id} x={x} y={y + 300} rx={420} ry={360} o={0.3} /></> : null}
  </g>
);
export const Frame: React.FC<{x: number; y: number; w: number; h: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h, c = '#8a5a2a', children}) => (
  <g>{R(x - 14, y - 14, w + 28, h + 28, c, 4, 4)}{R(x, y, w, h, '#e8dcc0', 3)}{children}</g>
);
export const Shelf: React.FC<{x: number; y: number; w: number; h: number; seed: string; c?: string}> = ({x, y, w, h, seed, c = '#5a3420'}) => {
  const rows = Math.floor(h / 120);
  const books: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    let bx = x + 16;
    while (bx < x + w - 40) {
      const bw = 18 + rnd(seed + r + bx) * 22, bh = 70 + rnd(seed + 'h' + r + bx) * 30;
      const col = ['#7a2a2a', '#2a4a6a', '#5a6a3a', '#8a6a2a', '#4a2a4a', '#2a2a2a'][Math.floor(rnd(seed + 'c' + r + bx) * 6)];
      books.push(<rect key={`${r}-${bx}`} x={bx} y={y + r * 120 + 110 - bh} width={bw} height={bh} fill={col} stroke={OL} strokeWidth={2} />);
      bx += bw + 2;
    }
  }
  return <g>{R(x, y, w, h, c)}{Array.from({length: rows}).map((_, r) => R(x + 8, y + r * 120 + 8, w - 16, 104, '#2a1810', 0))}{books}{Array.from({length: rows}).map((_, r) => R(x, y + r * 120 + 108, w, 14, c, 3))}</g>;
};

// ===================== SET: kota malam (Chicago) =====================
export const CityNight: React.FC<{uid: string; f?: number; dusk?: boolean; moon?: boolean}> = ({uid, dusk, moon = true}) => (
  <g>
    <Sky top={dusk ? '#2a1838' : '#140c22'} bot={dusk ? '#c86a5a' : '#4a2a4a'} id={uid + 'sk'} stars={!dusk} moon={moon ? [1560, 210, 70] : undefined} />
    <Skyline y={700} c={dusk ? '#4a2a48' : '#2a1a34'} far seed={uid + 'a'} lit={0.25} />
    <Skyline y={820} c={dusk ? '#2e1a30' : '#1d1226'} seed={uid + 'b'} lit={0.5} />
  </g>
);

// ===================== SET: jalan bata (Brooklyn/Chicago) =====================
export const Street: React.FC<{uid: string; time?: 'day' | 'dusk' | 'night'; f?: number; snow?: boolean; shops?: string[]; laundry?: boolean}> = ({uid, time = 'dusk', f = 0, snow, shops = ['BAKERY', 'TAILOR', 'BARBER'], laundry = true}) => {
  const sky = time === 'day' ? ['#9ac4d8', '#e8d8b8'] : time === 'dusk' ? ['#3a2848', '#e0906a'] : ['#120a1c', '#2e1a34'];
  const wall = time === 'night' ? ['#4a2a26', '#3a1e1c', '#2e2030'] : ['#8a4a36', '#7a5a46', '#6a3e34'];
  const lit = time === 'day' ? 0 : time === 'dusk' ? 0.35 : 0.6;
  return (
    <g>
      <defs><LG id={uid + 'sky'} c={sky as [string, string]} /></defs>
      {R(-700, -700, 3320, 1700, `url(#${uid}sky)`, 0)}
      <Skyline y={560} c={time === 'day' ? '#8a96a6' : time === 'dusk' ? '#5a3a58' : '#221830'} far seed={uid + 'fk'} lit={lit * 0.6} />
      {[[-640, 560, 520, wall[0]], [-100, 600, 480, wall[1]], [400, 560, 440, wall[2]], [860, 600, 520, wall[0]], [1400, 560, 480, wall[1]], [1900, 600, 560, wall[2]]].map(([x, w, h, c], i) => (
        <g key={i}>
          <Bricks x={x as number} y={860 - (h as number) - 260} w={w as number} h={(h as number) + 260} c={c as string} id={uid + 'b' + i} />
          {R((x as number) - 10, 860 - (h as number) - 290, (w as number) + 20, 34, '#3a2420', 4)}
          {Array.from({length: Math.floor((w as number) / 30)}).map((_, q) => <rect key={'d' + q} x={(x as number) + 6 + q * 30} y={860 - (h as number) - 256} width={16} height={14} fill="#4a3028" stroke={OL} strokeWidth={2} />)}
          {R((x as number) - 4, 860 - (h as number) - 242, (w as number) + 8, 10, '#5a3a30', 2)}
          {R((x as number), 590, w as number, 10, '#3a2420', 2)}
          {Array.from({length: 3}).map((_, r) => Array.from({length: Math.floor((w as number) / 140)}).map((__, k) => {
            const wx = (x as number) + 40 + k * 140, wy = 860 - (h as number) - 220 + r * 150;
            const on = rnd(uid + i + r + k) < lit;
            return <g key={`${r}-${k}`}>{R(wx, wy, 70, 100, on ? '#ffd88a' : time === 'day' ? '#8ab4c8' : '#2a2438', 4)}{R(wx - 6, wy + 96, 82, 10, '#d8c8b0', 3)}{Ln(`M${wx + 35} ${wy} L${wx + 35} ${wy + 100} M${wx} ${wy + 50} L${wx + 70} ${wy + 50}`, OL, 2.5)}</g>;
          }))}
          {/* tangga darurat */}
          {i % 2 === 0 ? <g>{[0, 1, 2].map((r) => <g key={r}>{R((x as number) + 60, 860 - (h as number) - 120 + r * 150, 200, 8, '#1d1820', 0)}{Ln(`M${(x as number) + 60} ${860 - (h as number) - 160 + r * 150} L${(x as number) + 260} ${860 - (h as number) - 160 + r * 150}`, '#1d1820', 4)}{Array.from({length: 9}).map((_, q) => Ln(`M${(x as number) + 60 + q * 25} ${860 - (h as number) - 160 + r * 150} L${(x as number) + 60 + q * 25} ${860 - (h as number) - 120 + r * 150}`, '#1d1820', 2))}</g>)}</g> : null}
          {/* toko */}
          {R(x as number, 640, w as number, 220, '#2a1c1a', 4)}
          {R((x as number) + 30, 690, (w as number) - 140, 150, time === 'day' ? '#a8c8d0' : '#ffcf7a', 4)}
          {R((x as number) + (w as number) - 96, 700, 70, 160, '#4a2a1e', 4)}
          {P(`M${(x as number) - 10} 640 L${(x as number) + (w as number) + 10} 640 L${(x as number) + (w as number) - 10} 600 L${(x as number) + 10} 600 Z`, i % 2 ? '#2e5a3e' : '#8a2a2a')}
          {Array.from({length: Math.floor((w as number) / 40)}).map((_, q) => <path key={q} d={`M${(x as number) + q * 40 + 20} 600 L${(x as number) + q * 40 + 20} 640`} stroke="rgba(255,255,255,0.35)" strokeWidth={14} />)}
          <text x={(x as number) + (w as number) / 2 - 40} y={675} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={26} fill="#f6e6c0">{shops[i % shops.length]}</text>
        </g>
      ))}
      {laundry ? [[-300, 300], [700, 330], [1500, 280]].map(([x, y], i) => (
        <g key={i}>
          {Ln(`M${x} ${y} Q${x + 260} ${y + 60} ${x + 520} ${y}`, '#1d1820', 2.5)}
          {[0.15, 0.32, 0.5, 0.68, 0.85].map((t, k) => { const px = x + 520 * t, py = y + 60 * 4 * t * (1 - t) * 0.5 + 8; return <rect key={k} x={px - 22} y={py} width={44} height={50 + (k % 2) * 16} fill={['#e8e0d0', '#9ab0c8', '#c86a5a', '#f0e8a8', '#a8c8a0'][k]} stroke={OL} strokeWidth={2.5} transform={`rotate(${Math.sin(f / 20 + k) * 3} ${px} ${py})`} />; })}
        </g>
      )) : null}
      {/* trotoar + jalan batu */}
      {R(-700, 860, 3320, 60, '#6a6260', 4)}
      {R(-700, 920, 3320, 900, time === 'night' ? '#2a2630' : '#4a4448', 0)}
      {R(-700, 914, 3320, 12, '#8a8280', 2)}
      <ellipse cx={1500} cy={1010} rx={70} ry={16} fill="#3a3438" stroke={OL} strokeWidth={3} />
      {time !== 'day' ? <ellipse cx={600} cy={990} rx={180} ry={18} fill="#ffd88a" opacity={0.18} /> : null}
      {Array.from({length: 40}).map((_, i) => Ln(`M${-700 + i * 90} 930 L${-760 + i * 90} 1780`, 'rgba(0,0,0,0.2)', 3))}
      {Array.from({length: 10}).map((_, i) => Ln(`M-700 ${960 + i * 70} L2620 ${960 + i * 70}`, 'rgba(0,0,0,0.15)', 3))}
      {/* tiang listrik + kabel */}
      {[-40, 1180, 2380].map((px, i) => <g key={'pole' + i}>{R(px - 9, 120, 18, 760, '#4a3424', 3)}{R(px - 80, 150, 160, 12, '#4a3424', 3)}{R(px - 60, 196, 120, 10, '#4a3424', 3)}{[-70, -30, 30, 70].map((o) => <rect key={o} x={px + o - 4} y={138} width={8} height={12} fill="#d8e0e0" stroke={OL} strokeWidth={1.5} />)}</g>)}
      {[-70, -30, 30, 70].map((o, k) => <path key={'w' + k} d={`M${-40 + o} 140 Q${570 + o} ${200 + k * 6} ${1180 + o} 140 Q${1780 + o} ${200 + k * 6} ${2380 + o} 140`} fill="none" stroke="#1d1820" strokeWidth={2} />)}
      {/* papan nama vertikal */}
      <g transform="translate(1040 300)">{R(-8, -20, 16, 30, '#2a1c1a', 2)}{R(-34, 10, 68, 230, time === 'day' ? '#c8b070' : '#2a1c1a', 4, 6)}{'HOTEL'.split('').map((ch, k) => <text key={k} x={0} y={56 + k * 42} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={36} fill={time === 'day' ? '#5a2a1a' : '#ffb070'}>{ch}</text>)}</g>
      {time !== 'day' ? <Glow x={1040} y={420} r={160} c="#ffb070" o={0.25} id={uid + 'hg'} /> : null}
      {/* poster di dinding */}
      {[[-240, 520, '#e8d8b0', 'BOXING'], [560, 500, '#c8d8c0', 'DANCE'], [1660, 520, '#e8c0a0', 'RAFFLE']].map(([px, py, c, t], i) => <g key={'po' + i} transform={`rotate(${i % 2 ? 2 : -2} ${px} ${py})`}>{R(px as number, py as number, 84, 70, c as string, 3)}<text x={(px as number) + 42} y={(py as number) + 30} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={17} fill="#5a2a1a">{t}</text>{R((px as number) + 12, (py as number) + 40, 60, 6, '#8a6a5a', 0)}{R((px as number) + 12, (py as number) + 52, 44, 6, '#8a6a5a', 0)}</g>)}
      {/* trotoar: hidran, tong sampah, kios koran, peti */}
      <g transform="translate(640 872)">{P('M-16 0 L-16 -44 C-16 -62 16 -62 16 -44 L16 0 Z', '#b83a2a')}{R(-26, -40, 52, 12, '#9a2a1e', 3, 4)}{R(-22, -4, 44, 10, '#9a2a1e', 3)}<circle cx={0} cy={-60} r={6} fill="#9a2a1e" stroke={OL} strokeWidth={2.5} /></g>
      <g transform="translate(1300 872)">{P('M-30 0 L-34 -78 L34 -78 L30 0 Z', '#6a6a66')}{R(-38, -88, 76, 12, '#5a5a56', 3, 4)}{[-18, 0, 18].map((o) => Ln(`M${o} -70 L${o} -8`, 'rgba(0,0,0,0.3)', 3))}{P('M-20 -90 L-6 -108 L12 -96 L20 -88 Z', '#e8e0c8', 2)}</g>
      <g transform="translate(1840 872)">{R(-90, -150, 180, 150, '#3a5a3a', 4)}{P('M-104 -150 L104 -150 L90 -186 L-90 -186 Z', '#2a4a2a')}<text x={0} y={-160} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={20} fill="#f6e6c0">NEWS</text>{[-60, -20, 20, 60].map((o, k) => <g key={k}>{R(o - 18, -130, 36, 46, '#efe6cf', 2)}{R(o - 14, -124, 28, 6, '#2a2024', 0)}{R(o - 14, -112, 20, 4, '#8a8070', 0)}</g>)}{R(-80, -70, 160, 50, '#2a3a2a', 3)}</g>
      <g transform="translate(-260 872)">{R(-70, -64, 90, 64, '#a07a4a', 3)}{R(-10, -110, 80, 46, '#b08a5a', 3)}{Ln('M-70 -32 L20 -32 M-10 -88 L70 -88', '#6a4a2a', 2)}</g>
      <StreetLamp x={250} y={880} id={uid + 'l1'} on={time !== 'day'} />
      <StreetLamp x={1550} y={880} id={uid + 'l2'} on={time !== 'day'} />
      {snow ? <g>{R(-700, 852, 3320, 20, '#f0f0f6', 0)}{Array.from({length: 80}).map((_, i) => <circle key={i} cx={(rnd(uid + 's' + i) * 3320 - 700 + f * 0.6) % 2620} cy={(rnd(uid + 'y' + i) * 1100 - 100 + f * (2 + rnd(uid + 'v' + i) * 2)) % 1100} r={3 + rnd(uid + 'r' + i) * 4} fill="#fff" opacity={0.85} />)}</g> : null}
    </g>
  );
};

// ===================== SET: kantor (Capone / Torrio) =====================
export const Office: React.FC<{uid: string; night?: boolean; city?: boolean; wall?: string}> = ({uid, night = true, city = true, wall = '#5a2a2a'}) => (
  <g>
    <defs><LG id={uid + 'w'} c={[wall, '#2a1414']} /></defs>
    {BIG(`url(#${uid}w)`)}
    {/* panel kayu bawah */}
    {R(-700, 620, 3320, 1200, '#4a2a1a', 0)}
    {Array.from({length: 22}).map((_, i) => R(-680 + i * 160, 650, 140, 200, '#5a3422', 3, 4))}
    {R(-700, 610, 3320, 20, '#2a1810', 3)}
    {/* jendela besar dengan kota */}
    <g>
      {R(500, 120, 920, 470, night ? '#140c22' : '#9ac4d8', 0)}
      <svg x={500} y={120} width={920} height={470} viewBox="500 120 920 470"><g>
        {night ? <rect x={500} y={120} width={920} height={470} fill={`url(#${uid}cs)`} /> : null}
        <defs><LG id={uid + 'cs'} c={['#1a1030', '#6a3a4a']} /></defs>
        {city ? <><Skyline y={560} c={night ? '#2a1a34' : '#6a7a8a'} far seed={uid + 'o1'} lit={night ? 0.4 : 0} /><Skyline y={640} c={night ? '#1d1226' : '#4a5a6a'} seed={uid + 'o2'} lit={night ? 0.6 : 0} /></> : null}
        {night ? <circle cx={1300} cy={200} r={36} fill="#f4ecd0" opacity={0.9} /> : null}
      </g></svg>
      {R(490, 110, 940, 490, 'none', 16, 2)}
      {Ln('M960 110 L960 600 M490 355 L1430 355', '#3a2014', 14)}
      {R(470, 590, 980, 24, '#3a2014', 4)}
      {/* tirai */}
      {P('M400 90 C440 260 430 500 470 640 L560 640 C530 460 540 240 520 90 Z', '#7a1a26')}
      {P('M1520 90 C1480 260 1490 500 1450 640 L1360 640 C1390 460 1380 240 1400 90 Z', '#7a1a26')}
      {R(380, 70, 1160, 30, '#c8a050', 4, 6)}
    </g>
    <Shelf x={-500} y={180} w={720} h={440} seed={uid + 'sh'} />
    <Frame x={1660} y={220} w={260} h={330} c="#c8a050"><text x={1790} y={410} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={40} fill="#8a6a40">$</text></Frame>
    <Pool id={uid + 'p'} x={960} y={500} rx={900} ry={520} c={night ? '#ffcf88' : '#fff6e0'} o={0.18} />
  </g>
);
// meja besar di depan (menutupi kaki)
export const BigDesk: React.FC<{x?: number; y?: number; w?: number; c?: string; items?: boolean; uid: string}> = ({x = 960, y = 760, w = 1100, c = '#5a2e1a', items = true, uid}) => (
  <g>
    {P(`M${x - w / 2 - 30} ${y} L${x + w / 2 + 30} ${y} L${x + w / 2 + 50} ${y + 40} L${x - w / 2 - 50} ${y + 40} Z`, '#7a4026')}
    {R(x - w / 2, y + 40, w, 800, c, 4)}
    {R(x - w / 2 + 40, y + 80, w / 2 - 70, 220, '#4a2414', 3, 6)}{R(x + 30, y + 80, w / 2 - 70, 220, '#4a2414', 3, 6)}
    <circle cx={x - w / 4} cy={y + 190} r={10} fill="#c8a050" stroke={OL} strokeWidth={2} /><circle cx={x + w / 4} cy={y + 190} r={10} fill="#c8a050" stroke={OL} strokeWidth={2} />
    {items ? <g>
      <DeskLamp x={x - w / 2 + 120} y={y} id={uid + 'dl'} s={0.9} />
      {R(x + w / 2 - 300, y - 30, 160, 30, '#e8dcc0', 3)}{R(x + w / 2 - 290, y - 46, 140, 18, '#f0e8d4', 3)}
      {P(`M${x + 120} ${y - 6} L${x + 200} ${y - 6} L${x + 196} ${y - 40} L${x + 124} ${y - 40} Z`, '#1d1820')}
    </g> : null}
  </g>
);

// ===================== SET: garasi (Clark St.) =====================
export const Garage: React.FC<{uid: string; dark?: boolean}> = ({uid, dark}) => (
  <g>
    <defs><LG id={uid + 'g'} c={[dark ? '#3a2420' : '#6a3a2c', dark ? '#1a1012' : '#3a2020']} /></defs>
    {BIG(`url(#${uid}g)`)}
    <Bricks x={-700} y={-200} w={3320} h={1100} c={dark ? '#4a2a24' : '#7a4434'} id={uid + 'br'} />
    {R(-700, 880, 3320, 900, '#4a4448', 0)}
    {Array.from({length: 12}).map((_, i) => Ln(`M${-700 + i * 300} 880 L${-900 + i * 300} 1780`, 'rgba(0,0,0,0.25)', 4))}
    <path d="M-700 880 L2620 880" stroke="#2a2428" strokeWidth={10} />
    {[200, 960, 1720].map((x, i) => <g key={i}>{Ln(`M${x} -100 L${x} 80`, OL, 4)}{P(`M${x - 50} 110 C${x - 40} 76 ${x + 40} 76 ${x + 50} 110 Z`, '#3a3a40')}<ellipse cx={x} cy={112} rx={30} ry={7} fill="#fff2c0" /><Pool id={uid + 'p' + i} x={x} y={500} rx={360} ry={420} o={dark ? 0.12 : 0.22} /></g>)}
    {R(1450, 300, 360, 250, '#2a3440', 6)}{Ln('M1630 300 L1630 550 M1450 425 L1810 425', OL, 6)}
    <Shaft id={uid + 'sh'} x={1630} y={540} w={300} len={500} ang={18} o={0.18} />
  </g>
);

// ===================== SET: sel penjara =====================
export const Cell: React.FC<{uid: string; alc?: boolean; tally?: number; light?: number}> = ({uid, alc = true, tally = 0, light = 0.5}) => (
  <g>
    <defs><LG id={uid + 'c'} c={[alc ? '#7a7e84' : '#8a8478', alc ? '#3a3e44' : '#4a4438']} /></defs>
    {BIG(`url(#${uid}c)`)}
    {Array.from({length: 14}).map((_, i) => Ln(`M-700 ${-200 + i * 90} L2620 ${-200 + i * 90}`, 'rgba(0,0,0,0.12)', 3))}
    {R(-700, 900, 3320, 900, alc ? '#4a4e54' : '#5a5448', 0)}
    {Ln('M-700 900 L2620 900', '#2a2a30', 8)}
    {/* jendela kecil berjeruji tinggi */}
    {R(1300, 120, 220, 160, '#cfe0e8', 6)}{Array.from({length: 5}).map((_, i) => Ln(`M${1300 + 44 * (i + 0.5)} 120 L${1300 + 44 * (i + 0.5)} 280`, '#2a2a30', 8))}
    <Shaft id={uid + 'sh'} x={1410} y={280} w={240} len={760} ang={28} o={light * 0.5} />
    {/* bayangan jeruji jendela di lantai */}
    {Array.from({length: 5}).map((_, i) => <path key={'bs' + i} d={`M${1520 + i * 60} 900 L${1560 + i * 60} 900 L${1960 + i * 80} 1400 L${1910 + i * 80} 1400 Z`} fill="#000" opacity={0.14 + light * 0.1} />)}
    {/* rak dinding: buku, cangkir, foto */}
    {R(700, 420, 300, 16, '#6a6a70', 3)}{[0, 1, 2].map((k) => R(720 + k * 34, 350, 28, 70, ['#7a3a2a', '#3a5a6a', '#6a6a3a'][k], 2, 3))}{R(850, 386, 34, 34, '#e8e8e4', 3, 6)}
    <g transform="rotate(4 960 340)">{R(910, 290, 70, 90, '#f0ece0', 2)}{R(918, 298, 54, 60, '#a89878', 0)}<circle cx={945} cy={320} r={12} fill="#6a5a4a" /></g>
    {/* tulisan & goresan */}
    <text x={300} y={640} fontFamily="Caveat" fontSize={40} fill="rgba(30,30,40,0.5)" transform="rotate(-4 300 640)">J.R. 1931</text>
    {Ln('M1100 520 l60 40 M1120 500 l40 70', 'rgba(30,30,40,0.35)', 3)}
    <Cot x={460} y={850} w={560} />
    {/* wastafel + toilet */}
    {R(1200, 560, 160, 70, '#e8e8e4', 4, 12)}{R(1270, 630, 20, 160, '#c8c8c4', 3)}{R(1266, 530, 28, 30, '#a8a8a4', 3, 4)}
    {R(1460, 760, 140, 140, '#d8d8d4', 4, 20)}{R(1475, 740, 110, 30, '#e8e8e4', 3, 10)}
    {Array.from({length: Math.floor(tally / 5)}).map((_, g) => <g key={g}>{[0, 1, 2, 3].map((k) => Ln(`M${180 + g * 90 + k * 14} ${400 + Math.floor(g / 8) * 80} l0 56`, '#2a2a30', 4))}{Ln(`M${174 + g * 90} ${436 + Math.floor(g / 8) * 80} l64 -22`, '#2a2a30', 4)}</g>)}
  </g>
);

// ===================== SET: kantor Treasury (Wilson) =====================
export const Treasury: React.FC<{uid: string; night?: boolean}> = ({uid, night}) => (
  <g>
    <defs><LG id={uid + 'w'} c={[night ? '#2e3a34' : '#6a7a6a', night ? '#141a16' : '#3a4a3e']} /></defs>
    {BIG(`url(#${uid}w)`)}
    {R(-700, 640, 3320, 1200, night ? '#2a2018' : '#4a3a2a', 0)}
    {Array.from({length: 6}).map((_, i) => <g key={i}>{R(-560 + i * 210, 300, 180, 560, '#5a5a52', 4, 4)}{[0, 1, 2, 3].map((k) => <g key={k}>{R(-545 + i * 210, 320 + k * 132, 150, 112, '#6a6a62', 3, 3)}{R(-490 + i * 210, 360 + k * 132, 40, 12, '#c8b070', 2, 3)}</g>)}</g>)}
    {R(1300, 140, 420, 380, night ? '#1a1830' : '#b8d0d8', 8)}{Ln('M1510 140 L1510 520 M1300 330 L1720 330', '#3a3a32', 10)}
    {night ? <circle cx={1640} cy={210} r={30} fill="#f4ecd0" /> : null}
    <Frame x={980} y={180} w={200} h={150} c="#6a5a3a"><text x={1080} y={270} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={34} fill="#4a4030">U.S.</text></Frame>
  </g>
);

// ===================== SET: rumah Palm Island (luar) =====================
export const Mansion: React.FC<{uid: string; f?: number; sunset?: boolean}> = ({uid, f = 0, sunset = true}) => (
  <g>
    <defs><LG id={uid + 's'} c={sunset ? ['#ff9a6a', '#ffe0a8'] : ['#7ac0e0', '#e0f0f4']} /></defs>
    {BIG(`url(#${uid}s)`)}
    {sunset ? <circle cx={1500} cy={520} r={140} fill="#fff0c0" opacity={0.85} /> : null}
    {R(-700, 600, 3320, 400, sunset ? '#e07a6a' : '#4a9ab8', 0)}
    {Array.from({length: 10}).map((_, i) => Ln(`M${-600 + i * 360 + (f % 40)} ${640 + (i % 3) * 30} l120 0`, 'rgba(255,255,255,0.4)', 4))}
    {/* dermaga + perahu di teluk */}
    {R(-560, 690, 520, 18, '#8a6a4a', 3)}{[-540, -420, -300, -180, -60].map((x) => R(x, 700, 12, 60, '#6a4a30', 2))}
    <g transform={`translate(-300 ${684 + Math.sin(f / 12) * 3})`}>{P('M-120 0 L120 0 L96 30 L-100 30 Z', '#f4f0e8')}{R(-50, -34, 80, 34, '#d8d0c0', 3, 6)}{Ln('M-120 14 L120 14', '#3a6a8a', 4)}</g>
    {/* halaman */}
    {R(-700, 760, 3320, 1000, '#7aa65a', 0)}
    {Array.from({length: 30}).map((_, i) => Ln(`M${-700 + i * 120} ${900 + (i % 3) * 30} l20 -14`, 'rgba(40,80,30,0.35)', 3))}
    {/* rumah utama gaya Mediterania: dua lantai, atap genteng, loggia berlengkung */}
    {R(1500, 470, 300, 310, '#efe2cc', 5)}
    {P('M1480 476 L1650 410 L1820 476 Z', '#c86a4a')}
    {[1540, 1680].map((x) => <g key={x}>{R(x, 540, 80, 110, '#3a5a6a', 4, 40)}{R(x - 26, 540, 24, 110, '#4a7a5a', 3)}{R(x + 82, 540, 24, 110, '#4a7a5a', 3)}</g>)}
    {R(380, 330, 1120, 450, '#f4ead8', 5)}
    {R(380, 330, 60, 450, '#e4d6be', 0)}{R(1440, 330, 60, 450, '#e4d6be', 0)}
    {R(1180, 170, 70, 130, '#e8dcc4', 4)}{R(1170, 160, 90, 20, '#c86a4a', 3)}
    {P('M330 340 L540 250 L1380 250 L1550 340 Z', '#c86a4a')}
    {[0, 1, 2, 3].map((r) => <path key={r} d={Array.from({length: 40}).map((_, k) => { const y = 268 + r * 20; const x0 = 520 - r * 50 + k * ((880 + r * 100) / 40); return `M${x0} ${y} q${(880 + r * 100) / 80} 12 ${(880 + r * 100) / 40} 0`; }).join(' ')} fill="none" stroke="#9a4a32" strokeWidth={2.5} />)}
    {R(370, 336, 1140, 14, '#d8c8b0', 3)}
    {/* lantai atas: jendela lengkung + daun jendela hijau */}
    {[470, 640, 1180, 1350].map((x) => <g key={x}>{R(x, 390, 90, 130, '#3a5a6a', 4, 45)}{Ln(`M${x + 45} 395 L${x + 45} 520 M${x} 455 L${x + 90} 455`, '#e8e0d0', 4)}{R(x - 28, 400, 26, 120, '#4a7a5a', 3)}{R(x + 92, 400, 26, 120, '#4a7a5a', 3)}{R(x - 10, 520, 110, 14, '#d8c8b0', 3)}</g>)}
    {/* balkon tengah */}
    {R(820, 400, 280, 120, '#3a5a6a', 4, 60)}{Ln('M960 405 L960 520', '#e8e0d0', 4)}
    {R(790, 520, 340, 16, '#d8c8b0', 3)}{Array.from({length: 12}).map((_, k) => R(800 + k * 28, 536, 10, 46, '#d8c8b0', 2, 4))}{R(790, 580, 340, 12, '#d8c8b0', 3)}
    {R(380, 592, 1120, 12, '#d8c8b0', 3)}
    {/* lantai bawah: jendela kiri/kanan, loggia 3 lengkung di tengah */}
    {[470, 640, 1180, 1350].map((x) => <g key={'d' + x}>{R(x, 630, 90, 120, '#3a5a6a', 4)}{Ln(`M${x + 45} 630 L${x + 45} 750 M${x} 690 L${x + 90} 690`, '#e8e0d0', 4)}{R(x - 28, 630, 26, 120, '#4a7a5a', 3)}{R(x + 92, 630, 26, 120, '#4a7a5a', 3)}</g>)}
    {[820, 920, 1020].map((x) => <g key={'a' + x}>{R(x, 620, 80, 160, '#5a4434', 4, 40)}</g>)}
    {R(940, 680, 40, 100, '#8a5a3a', 3)}<circle cx={972} cy={730} r={4} fill="#d8b860" />
    {[812, 904, 1004, 1104].map((x) => R(x - 6, 610, 18, 170, '#efe2cc', 3))}
    {/* bugenvil + semak */}
    {[[400, 770, 70], [560, 780, 60], [1360, 780, 60], [1500, 775, 80], [1740, 780, 70]].map(([x, y, r], i) => <g key={'h' + i}><circle cx={x} cy={y - r * 0.5} r={r} fill="#3a6a3a" stroke={OL} strokeWidth={4} />{Array.from({length: 7}).map((_, k) => <circle key={k} cx={x + Math.cos(k * 1.7) * r * 0.6} cy={y - r * 0.5 + Math.sin(k * 1.7) * r * 0.5} r={9} fill="#d84a8a" stroke={OL} strokeWidth={2} />)}</g>)}
    {/* tembok depan + gerbang besi */}
    {R(-700, 850, 1460, 60, '#f0e4cc', 4)}{R(1160, 850, 1460, 60, '#f0e4cc', 4)}{R(-700, 842, 1460, 12, '#c86a4a', 3)}{R(1160, 842, 1460, 12, '#c86a4a', 3)}
    {R(740, 790, 50, 120, '#efe2cc', 4)}{R(1130, 790, 50, 120, '#efe2cc', 4)}{R(732, 780, 66, 16, '#c86a4a', 3)}{R(1122, 780, 66, 16, '#c86a4a', 3)}
    {Array.from({length: 13}).map((_, k) => Ln(`M${800 + k * 26} 820 L${800 + k * 26} 910`, '#1d1820', 4))}{Ln('M790 830 Q960 790 1130 830 M790 900 L1130 900', '#1d1820', 5)}
    {R(870, 910, 180, 900, '#e8d8b0', 0)}
    <Palm x={140} y={860} s={1.35} f={f} /><Palm x={1820} y={860} s={1.45} f={f + 30} /><Palm x={2000} y={880} s={1.0} f={f + 60} />
  </g>
);
// ruang tenang di dalam rumah Florida
export const QuietRoom: React.FC<{uid: string; f?: number; dim?: number}> = ({uid, f = 0, dim = 0}) => (
  <g>
    <defs><LG id={uid + 'w'} c={['#e8d8c0', '#b8a088']} /></defs>
    {BIG(`url(#${uid}w)`)}
    {Array.from({length: 46}).map((_, i) => <g key={'wp' + i}>{Ln(`M${-700 + i * 72} -20 L${-700 + i * 72} 560`, 'rgba(120,90,60,0.18)', 10)}{[0, 1, 2, 3].map((k) => <circle key={k} cx={-664 + i * 72} cy={60 + k * 130 + (i % 2) * 65} r={7} fill="rgba(140,100,70,0.28)" />)}</g>)}
    {R(-700, -700, 3320, 700, '#e8dcc8', 0)}{R(-700, -10, 3320, 26, '#f6eee0', 4)}{R(-700, 16, 3320, 10, '#d8c8b0', 2)}
    {R(-700, 560, 3320, 220, '#7a5a3e', 4)}{Array.from({length: 22}).map((_, i) => R(-660 + i * 160, 590, 120, 160, '#86664a', 3, 4))}{R(-700, 552, 3320, 14, '#5a3e2a', 3)}
    {R(-700, 820, 3320, 1000, '#8a6a4a', 0)}
    {Array.from({length: 24}).map((_, i) => Ln(`M${-700 + i * 140} 820 L${-900 + i * 160} 1780`, 'rgba(0,0,0,0.12)', 3))}
    {R(-700, 780, 3320, 40, '#f0e4d0', 3)}
    <ellipse cx={560} cy={980} rx={620} ry={110} fill="#7a2a2a" stroke={OL} strokeWidth={4} /><ellipse cx={560} cy={980} rx={540} ry={86} fill="none" stroke="#c8a060" strokeWidth={6} />
    <Frame x={180} y={170} w={220} h={170} c="#8a6a3a"><rect x={190} y={180} width={200} height={150} fill="#c8b890" /><path d="M190 300 L260 230 L320 280 L360 250 L390 290 L390 330 L190 330 Z" fill="#7a8a5a" /></Frame>
    <Frame x={480} y={230} w={130} h={170} c="#8a6a3a"><rect x={490} y={240} width={110} height={150} fill="#d8c8a8" /><circle cx={545} cy={300} r={30} fill="#8a6a5a" /><rect x={515} y={330} width={60} height={60} fill="#5a4a4a" /></Frame>
    {/* meja samping + lampu + radio */}
    {R(800, 640, 200, 20, '#5a3a24', 4)}{R(820, 660, 16, 150, '#5a3a24', 3)}{R(964, 660, 16, 150, '#5a3a24', 3)}
    {R(886, 560, 28, 80, '#c8a050', 3)}{P('M840 560 L960 560 L930 480 L870 480 Z', '#f0dca0')}<Glow x={900} y={540} r={150} c="#ffe0a0" o={0.3} id={uid + 'lg'} />
    {R(-40, 520, 200, 280, '#6a4026', 4, 30)}{R(-10, 560, 140, 120, '#c8a070', 3, 60)}{Array.from({length: 5}).map((_, k) => Ln(`M${0 + k * 30} 570 L${0 + k * 30} 670`, '#6a4026', 3))}<circle cx={30} cy={730} r={14} fill="#c8a050" stroke={OL} strokeWidth={3} /><circle cx={90} cy={730} r={14} fill="#c8a050" stroke={OL} strokeWidth={3} />
    {R(1100, 160, 560, 520, '#ffd8a0', 8)}
    <svg x={1100} y={160} width={560} height={520} viewBox="1100 160 560 520"><rect x={1100} y={160} width={560} height={520} fill="#ffb880" /><circle cx={1420} cy={560} r={90} fill="#fff0c0" /><rect x={1100} y={560} width={560} height={140} fill="#e08a6a" /><Palm x={1220} y={700} s={0.9} f={f} sil c="#5a2a2a" /></svg>
    {Ln('M1380 160 L1380 680 M1100 420 L1660 420', '#f0e4d0', 14)}
    {P('M1060 120 C1090 300 1080 560 1110 720 L1170 720 C1140 540 1150 300 1130 120 Z', '#f6eee0')}{P('M1700 120 C1670 300 1680 560 1650 720 L1590 720 C1620 540 1610 300 1630 120 Z', '#f6eee0')}
    <Shaft id={uid + 'sh'} x={1380} y={680} w={520} len={500} ang={50} c="#ffd8a0" o={0.35} />
    {/* kipas langit-langit */}
    <g transform={`translate(700 90)`}>{R(-30, -76, 60, 12, '#c8a050', 3, 4)}{Ln('M0 -66 L0 0', OL, 5)}<g transform={`scale(1 0.25) rotate(${(f * 9) % 360})`}>{[0, 90, 180, 270].map((r) => <path key={r} d="M0 0 L200 -20 L210 20 Z" fill="#6a4a30" stroke={OL} strokeWidth={4} transform={`rotate(${r})`} />)}</g><circle r={18} fill="#c8a050" stroke={OL} strokeWidth={3} /></g>
    {dim ? R(-700, -700, 3320, 2480, '#0c0810', 0, 0, {opacity: dim}) : null}
  </g>
);
export const Armchair: React.FC<{x: number; y: number; c?: string; s?: number; front?: boolean}> = ({x, y, c = '#7a3a2a', s = 1, front}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {!front ? <>{P('M-220 -620 C-220 -700 220 -700 220 -620 L236 0 L-236 0 Z', c)}<path d="M-180 -600 C-160 -650 160 -650 180 -600 L196 -30 L-196 -30 Z" fill="rgba(0,0,0,0.12)" />{Ln('M-120 -560 L-120 -60 M0 -580 L0 -60 M120 -560 L120 -60', 'rgba(0,0,0,0.18)', 4)}</> : P('M-220 -620 C-220 -700 220 -700 220 -620 L230 -120 L-230 -120 Z', c)}
    {front ? <>{P('M-280 -300 C-300 -360 -230 -380 -210 -330 L-200 0 L-280 0 Z', c)}{P('M280 -300 C300 -360 230 -380 210 -330 L200 0 L280 0 Z', c)}{P('M-230 -120 L230 -120 L230 -10 L-230 -10 Z', c)}</> : null}
    {!front ? <>{P('M-280 -300 C-300 -360 -230 -380 -210 -330 L-200 0 L-280 0 Z', c)}{P('M280 -300 C300 -360 230 -380 210 -330 L200 0 L280 0 Z', c)}{P('M-230 -260 L230 -260 L230 -120 L-230 -120 Z', c)}</> : null}
    {R(-240, -10, 30, 30, '#3a2014', 3)}{R(210, -10, 30, 30, '#3a2014', 3)}
  </g>
);

// titik pinggul layar untuk figur duduk (x,y kaki; h tinggi)
export const hipY = (y: number, h: number) => y - 446 * (h / 1736);
// bangku/kursi sederhana di belakang figur duduk (tampak depan)
export const Seat: React.FC<{x: number; y: number; h: number; w?: number; c?: string}> = ({x, y, h, w, c = '#5a3a26'}) => {
  const k = h / 1736, hy = hipY(y, h), ww = w ?? 620 * k, sc = shadeC(c);
  return <g>{R(x - ww / 2, hy - 30 * k, ww, 300 * k, sc, 3, 8)}{R(x - ww / 2 - 10 * k, hy - 50 * k, ww + 20 * k, 60 * k, c, 3, 8)}{R(x - ww / 2 + 10 * k, hy + 270 * k, 30 * k, y - hy - 270 * k, sc, 3)}{R(x + ww / 2 - 40 * k, hy + 270 * k, 30 * k, y - hy - 270 * k, sc, 3)}</g>;
};
const shadeC = (c: string) => { const n = parseInt(c.slice(1), 16); const m = (v: number) => Math.round(v * 0.72); return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => m(v).toString(16).padStart(2, '0')).join(''); };
