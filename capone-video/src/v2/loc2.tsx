// Lokasi v2 (bagian 2): interior Brooklyn, sekolah, garasi luar, bar, gereja.
import React from 'react';
import {OL, rnd} from '../cap/kit';
import {P, R, Ln, Bricks, Window, Skyline, BarberPole, Bottle, StreetLamp} from '../cap/world';
import {LG, Shaft, Pool, HangLamp, Frame, Shelf} from './loc';
import {Glow} from '../cap/world';

const BIG = (fill: string) => R(-700, -700, 3320, 2480, fill, 0);
const wallpaper = (uid: string, c: string, c2: string) => (
  <g>
    {BIG(c)}
    {Array.from({length: 30}).map((_, i) => Array.from({length: 14}).map((__, k) => <path key={i + '-' + k} d={`M${-680 + i * 112} ${-640 + k * 140} c10 -20 30 -20 40 0 c-10 20 -30 20 -40 0z`} fill={c2} opacity={0.5} />))}
  </g>
);

// flat petak Brooklyn: wallpaper pudar, jendela kecil, rak, kompor
export const Flat: React.FC<{uid: string; night?: boolean; f?: number}> = ({uid, night, f = 0}) => (
  <g>
    {wallpaper(uid, night ? '#5a4a3e' : '#9a8466', night ? '#4a3a30' : '#8a7458')}
    {R(-700, 840, 3320, 1000, '#5a3a26', 0)}
    {Array.from({length: 26}).map((_, i) => Ln(`M${-700 + i * 130} 840 L${-760 + i * 140} 1780`, 'rgba(0,0,0,0.18)', 3))}
    {R(-700, 820, 3320, 24, '#3a2418', 3)}
    <Window id={uid + 'w'} x={1240} y={180} w={300} h={400} sky={night ? '#1a1030' : '#c8d8e0'}><Skyline far y={560} c={night ? '#2a1a34' : '#8a7a7a'} seed={uid + 'sk'} lit={night ? 0.5 : 0} /></Window>
    <Shaft id={uid + 'sh'} x={1390} y={560} w={320} len={420} ang={24} o={night ? 0.1 : 0.22} />
    {/* rak piring */}
    {R(180, 300, 420, 20, '#5a3a22', 3)}{R(180, 440, 420, 20, '#5a3a22', 3)}
    {[220, 300, 380, 460, 540].map((x, i) => <circle key={i} cx={x} cy={262} r={36} fill="#e8e0d0" stroke={OL} strokeWidth={3} />)}
    {[230, 320, 410, 500].map((x, i) => R(x, 370, 50, 70, ['#8a5a3a', '#c8b890', '#5a6a7a', '#a8483a'][i], 3, 6))}
    {/* kompor besi */}
    {R(-420, 560, 320, 280, '#2a2a30', 4, 8)}{R(-400, 520, 280, 50, '#3a3a40', 4)}{R(-300, 160, 60, 360, '#2a2a30', 4)}
    <circle cx={-260} cy={700} r={40} fill="#e07a3a" opacity={0.5 + 0.2 * Math.sin(f / 4)} />
    {/* salib & foto */}
    <Frame x={760} y={240} w={150} h={190} c="#6a4a2a"><rect x={790} y={270} width={90} height={130} fill="#a89878" /></Frame>
    {Ln('M1020 230 L1020 330 M985 262 L1055 262', '#6a4a2a', 10)}
    <HangLamp x={600} y={60} id={uid + 'hl'} c="#5a4a3a" on={!!night} />
    {/* pintu, gantungan topi, kalender, lemari es, baskom */}
    {R(1640, 260, 230, 580, '#5a3a24', 5)}{R(1664, 290, 182, 240, '#6a4630', 3)}{R(1664, 560, 182, 250, '#6a4630', 3)}<circle cx={1830} cy={560} r={10} fill="#c8a050" stroke={OL} strokeWidth={3} />
    {R(1560, 300, 60, 14, '#5a3a22', 3)}{[1570, 1600].map((x) => <circle key={x} cx={x} cy={322} r={6} fill="#3a2418" />)}<path d="M1556 330 C1556 300 1610 300 1610 330 L1620 336 L1546 336 Z" fill="#4a4a52" stroke={OL} strokeWidth={3} />
    {R(1080, 420, 110, 140, '#efe6cf', 3)}{R(1080, 420, 110, 30, '#a8483a', 3)}{Array.from({length: 12}).map((_, k) => R(1090 + (k % 4) * 25, 460 + Math.floor(k / 4) * 30, 16, 20, k === 6 ? '#e8b0a0' : '#e8e0cc', 1))}
    {R(-60, 520, 200, 320, '#c8b890', 4, 8)}{R(-48, 540, 176, 120, '#d8cca8', 3, 6)}{R(-48, 676, 176, 150, '#d8cca8', 3, 6)}{R(100, 590, 14, 40, '#8a8070', 2)}{R(100, 730, 14, 40, '#8a8070', 2)}
    {R(560, 700, 220, 20, '#6a4026', 3)}{R(576, 720, 14, 120, '#6a4026', 3)}{R(750, 720, 14, 120, '#6a4026', 3)}<ellipse cx={670} cy={690} rx={90} ry={22} fill="#c8c8d0" stroke={OL} strokeWidth={3} /><ellipse cx={670} cy={686} rx={70} ry={12} fill="#9ab0c8" />
    {/* plester retak */}
    {Ln('M1180 60 l30 40 l-14 30 l36 50', 'rgba(60,40,30,0.45)', 3)}{Ln('M420 640 l24 30 l-10 26', 'rgba(60,40,30,0.45)', 3)}
    {R(260, 960, 900, 220, '#8a4a3a', 0, 20)}{Array.from({length: 6}).map((_, k) => Ln(`M${290 + k * 150} 980 L${290 + k * 150} 1160`, 'rgba(240,220,180,0.35)', 8))}
    {/* tali jemuran dalam */}
    {Ln('M-700 120 Q300 200 1180 130', '#2a2024', 3)}
    {[0, 1, 2, 3].map((k) => R(-500 + k * 300, 150 + k * 6, 90, 120, ['#e8e0d0', '#9ab0c8', '#d8c8a8', '#c8a8a8'][k], 3))}
  </g>
);

// tukang cukur: cermin, kursi, tiang
export const Barbershop: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    {BIG('#d8cbb0')}
    {Array.from({length: 40}).map((_, i) => R(-700 + i * 84, -700, 40, 1500, '#cbbd9e', 0))}
    {R(-700, 600, 3320, 260, '#f0ece4', 0)}
    {Array.from({length: 40}).map((_, i) => R(-700 + i * 84, 600, 84, 260, i % 2 ? '#2a2a30' : '#f0ece4', 0))}
    {R(-700, 860, 3320, 900, '#e8e4dc', 0)}
    {Array.from({length: 40}).map((_, i) => Array.from({length: 10}).map((__, k) => (i + k) % 2 ? <rect key={i + '-' + k} x={-700 + i * 90} y={860 + k * 90} width={90} height={90} fill="#2a2a30" /> : null))}
    {R(-700, 590, 3320, 18, '#5a3a22', 3)}
    {/* cermin panjang */}
    {R(-300, 150, 1200, 400, '#8a5a3a', 4, 10)}{R(-280, 170, 1160, 360, '#b8ccd4', 3, 4)}
    {Ln('M-100 200 L0 500 M400 200 L500 500', 'rgba(255,255,255,0.4)', 18)}
    {R(-300, 540, 1200, 40, '#6a4026', 4)}
    {[-120, 140, 400, 660].map((x, i) => <g key={i}><Bottle x={x} y={540} s={0.55} c={['#3a7a5a', '#a8483a', '#c8a050', '#4a6a9a'][i]} /></g>)}
    {/* wastafel, toples sisir biru, pisau cukur, sabun busa */}
    {[60, 560].map((x) => <g key={x}><path d={`M${x - 80} 580 L${x + 80} 580 L${x + 60} 640 L${x - 60} 640 Z`} fill="#f4f2ee" stroke={OL} strokeWidth={4} />{R(x - 6, 640, 12, 120, '#c8c0b0', 3)}{R(x - 16, 556, 32, 24, '#c8c0b0', 3, 4)}</g>)}
    <g transform="translate(260 540)">{R(-34, -90, 68, 90, '#4aa0c8', 3, 8)}{R(-38, -100, 76, 16, '#2a2a30', 3, 4)}{[-18, -4, 10, 22].map((o, k) => R(o - 3, -140 + k * 6, 6, 56, '#2a2024', 0))}</g>
    <g transform="translate(-40 540) rotate(-8)">{R(-60, -8, 90, 10, '#e8e8ec', 2, 3)}{R(30, -10, 40, 14, '#3a2418', 2, 4)}</g>
    <g transform="translate(470 540)">{R(-26, -50, 52, 50, '#f4f2ee', 3, 6)}<ellipse cx={0} cy={-56} rx={30} ry={14} fill="#ffffff" stroke={OL} strokeWidth={3} />{R(-4, -110, 8, 50, '#a07a4a', 2)}<ellipse cx={0} cy={-114} rx={12} ry={18} fill="#e8e0d0" stroke={OL} strokeWidth={2.5} /></g>
    {R(920, 220, 16, 260, '#5a3a22', 3)}{P('M928 240 L944 240 L940 460 L924 460 Z', '#8a5a3a', 2)}
    {/* kursi tunggu + koran + gantungan mantel */}
    {[1640, 1840].map((x) => <g key={x}>{R(x - 80, 700, 160, 24, '#6a4026', 4)}{R(x - 80, 560, 160, 140, '#7a4a2e', 4, 10)}{R(x - 70, 724, 12, 120, '#3a2418', 2)}{R(x + 58, 724, 12, 120, '#3a2418', 2)}</g>)}
    <g transform="translate(1660 690) rotate(-6)">{R(-60, -10, 120, 16, '#efe6cf', 2)}{R(-50, -6, 50, 4, '#2a2024', 0)}</g>
    {R(1980, 260, 14, 600, '#5a3a22', 3)}{Ln('M1950 300 L2024 300', '#5a3a22', 6)}<path d="M1940 330 C1940 300 1990 300 1990 330 L2000 336 L1930 336 Z" fill="#6a5a4a" stroke={OL} strokeWidth={3} />
    {/* jam dinding + daftar harga */}
    <g transform="translate(1080 120)"><circle r={58} fill="#f4f0e4" stroke="#6a4026" strokeWidth={10} />{Ln(`M0 0 L0 -40 M0 0 L${Math.sin(f / 60) * 30} ${-Math.cos(f / 60) * 30}`, OL, 4)}</g>
    {R(1560, 300, 220, 190, '#2a2024', 4, 6)}{['HAIRCUT 15¢', 'SHAVE 5¢', 'TONIC 5¢'].map((t, k) => <text key={k} x={1670} y={350 + k * 52} textAnchor="middle" fontFamily="Caveat" fontSize={36} fill="#f0ece0">{t}</text>)}
    <BarberPole x={1500} y={600} f={f} />
    {R(1200, 140, 300, 120, '#2a2024', 4, 6)}<text x={1350} y={218} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill="#f0d890">SHAVE 5¢</text>
    <Pool id={uid + 'p'} x={500} y={300} rx={900} ry={500} o={0.2} />
  </g>
);

// kelas: papan tulis, jendela tinggi, meja
export const Classroom: React.FC<{uid: string; lines?: string[]}> = ({uid, lines = ['7 x 8 = 56', 'c-a-t']}) => (
  <g>
    {BIG('#b8a888')}
    {R(-700, 560, 3320, 300, '#6a4a30', 0)}{R(-700, 552, 3320, 16, '#4a3020', 3)}
    {R(-700, 860, 3320, 900, '#7a5a3a', 0)}
    {Array.from({length: 26}).map((_, i) => Ln(`M-700 ${880 + i * i * 4} L2620 ${880 + i * i * 4}`, 'rgba(0,0,0,0.15)', 3))}
    {R(160, 160, 1100, 400, '#2a3a30', 10, 4)}
    {lines.map((l, i) => <text key={i} x={240} y={270 + i * 110} fontFamily="Caveat" fontWeight={700} fontSize={84} fill="#e8e8dc" opacity={0.85}>{l}</text>)}
    {R(160, 556, 1100, 20, '#8a6a4a', 3)}
    {[1460, 1760].map((x, i) => <g key={i}>{R(x, 120, 220, 380, '#d8e8ec', 8)}{Ln(`M${x + 110} 120 L${x + 110} 500 M${x} 310 L${x + 220} 310`, '#6a4a30', 8)}<Shaft id={uid + 's' + i} x={x + 110} y={500} w={220} len={400} ang={30} o={0.2} /></g>)}
    {/* bendera + jam */}
    <circle cx={-260} cy={220} r={70} fill="#f6f0e0" stroke={OL} strokeWidth={6} />{Ln('M-260 220 L-260 170 M-260 220 L-225 235', OL, 5)}
    {R(-560, 120, 150, 100, '#f0ece4', 3)}{Array.from({length: 6}).map((_, k) => R(-560, 120 + k * 17, 150, 8, k % 2 ? '#f0ece4' : '#b8303a', 0))}{R(-560, 120, 60, 50, '#2a3a7a', 0)}
  </g>
);
// deretan meja kelas (depan)
export const SchoolDesk: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-200 -40 L200 -40 L220 0 L-220 0 Z', '#8a6040')}
    {R(-210, 0, 420, 40, '#6a4426', 4)}
    {Ln('M-180 40 L-180 300 M180 40 L180 300', '#2a2a30', 14)}
    {R(-120, -60, 120, 26, '#e8dcc0', 3)}
  </g>
);

// garasi tampak luar (Clark St.) bersalju
export const GarageExt: React.FC<{uid: string; f?: number; snow?: boolean}> = ({uid, f = 0, snow = true}) => (
  <g>
    <defs><LG id={uid + 'sk'} c={['#8a96a8', '#d8dce0']} /></defs>
    {BIG(`url(#${uid}sk)`)}
    <Skyline far y={520} c="#6a7080" seed={uid + 'a'} lit={0} />
    <Bricks x={-700} y={180} w={1100} h={700} c="#7a5a4a" id={uid + 'b1'} />
    <Bricks x={360} y={240} w={1200} h={640} c="#8a4a3a" id={uid + 'b2'} />
    <Bricks x={1520} y={160} w={1100} h={720} c="#6a5a52" id={uid + 'b3'} />
    {R(360, 200, 1200, 60, '#5a3026', 4)}
    <text x={960} y={330} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={58} fill="#f0e6d0" stroke={OL} strokeWidth={3}>S-M-C CARTAGE CO.</text>
    {R(520, 420, 520, 460, '#4a3a34', 5)}
    {Array.from({length: 8}).map((_, i) => Ln(`M520 ${470 + i * 54} L1040 ${470 + i * 54}`, '#2a2024', 4))}
    {R(1160, 440, 140, 440, '#3a2a24', 5)}
    {R(1360, 420, 140, 200, '#ffe6a8', 4)}{Ln('M1430 420 L1430 620 M1360 520 L1500 520', OL, 5)}
    <text x={1230} y={420} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={34} fill="#2a2024">2122</text>
    {[-300, 1800].map((x, i) => Array.from({length: 3}).map((_, r) => <g key={i + '-' + r}>{R(x + r * 0, 300 + r * 170, 120, 120, '#3a4450', 4)}{Ln(`M${x + 60} ${300 + r * 170} l0 120 M${x} ${360 + r * 170} l120 0`, OL, 3)}</g>))}
    {R(-700, 880, 3320, 60, '#c8ccd4', 4)}{R(-700, 940, 3320, 900, '#5a5a62', 0)}
    {snow ? <g>{R(-700, 930, 3320, 30, '#f4f6fa', 0)}{R(360, 196, 1200, 14, '#fafcff', 0)}
      {Array.from({length: 90}).map((_, i) => <circle key={i} cx={((rnd(uid + 's' + i) * 3320 + f * (0.6 + rnd(uid + 'u' + i))) % 3320) - 700} cy={((rnd(uid + 'y' + i) * 1400 + f * (3 + rnd(uid + 'v' + i) * 2)) % 1400) - 200} r={3 + rnd(uid + 'r' + i) * 5} fill="#fff" opacity={0.85} />)}</g> : null}
    <StreetLamp x={160} y={900} id={uid + 'l'} on={false} />
  </g>
);

// bar / speakeasy (Harvard Inn): meja bar, rak botol, lampu hangat
export const Bar: React.FC<{uid: string; f?: number; sign?: string; dark?: boolean}> = ({uid, f = 0, sign = 'HARVARD INN', dark}) => (
  <g>
    <defs><LG id={uid + 'w'} c={[dark ? '#3a1a1a' : '#6a2a22', dark ? '#1a0c0e' : '#2a1210']} /></defs>
    {BIG(`url(#${uid}w)`)}
    {R(-700, 200, 3320, 22, '#c8a050', 3)}
    {/* rak botol */}
    {R(-200, 240, 1500, 420, '#3a1e14', 4)}
    {[0, 1, 2].map((r) => <g key={r}>{R(-200, 360 + r * 130, 1500, 14, '#6a4026', 3)}{Array.from({length: 18}).map((_, k) => <Bottle key={k} x={-150 + k * 82} y={360 + r * 130} s={0.42} c={['#3a7a5a', '#a8483a', '#c8a050', '#4a6a9a', '#7a3a6a'][(k + r) % 5]} />)}</g>)}
    {R(1400, 220, 500, 400, '#2a1410', 4)}
    <text x={1650} y={330} textAnchor="middle" fontFamily="Pirata One" fontSize={70} fill="#ffcf6a" opacity={0.9 + 0.1 * Math.sin(f / 3)}>{sign.split(' ')[0]}</text>
    <text x={1650} y={420} textAnchor="middle" fontFamily="Pirata One" fontSize={70} fill="#ffcf6a">{sign.split(' ').slice(1).join(' ')}</text>
    {R(-700, 660, 3320, 30, '#7a4026', 4)}
    {R(-700, 690, 3320, 1100, '#4a2416', 0)}
    {Array.from({length: 24}).map((_, i) => R(-680 + i * 150, 720, 130, 200, '#5a2c1a', 3, 6))}
    {[200, 960, 1700].map((x, i) => <HangLamp key={i} x={x} y={60} id={uid + 'h' + i} c="#8a5a2a" />)}
  </g>
);
// meja bar bulat (kafe) di depan — menutupi kaki
export const CafeTable: React.FC<{x: number; y: number; w?: number; cloth?: string}> = ({x, y, w = 600, cloth = '#e8e0d0'}) => (
  <g>
    {P(`M${x - w / 2} ${y} L${x + w / 2} ${y} L${x + w / 2 + 30} ${y + 200} L${x - w / 2 - 30} ${y + 200} Z`, cloth)}
    {Ln(`M${x - w / 2 + 40} ${y + 30} L${x - w / 2 + 20} ${y + 190} M${x + w / 2 - 40} ${y + 30} L${x + w / 2 - 20} ${y + 190}`, 'rgba(0,0,0,0.12)', 10)}
    {R(x - 20, y + 200, 40, 700, '#2a2024', 3)}
  </g>
);

// gereja: jendela kaca patri + bangku
export const Church: React.FC<{uid: string}> = ({uid}) => (
  <g>
    {BIG('#d8c8a8')}
    {R(-700, 860, 3320, 900, '#8a6a4a', 0)}
    {R(860, 0, 200, 1000, '#b8283a', 0)}
    {[300, 960, 1620].map((x, i) => <g key={i}>
      {P(`M${x - 110} 560 L${x - 110} 220 C${x - 110} 120 ${x + 110} 120 ${x + 110} 220 L${x + 110} 560 Z`, '#3a4a8a', 8)}
      {Array.from({length: 12}).map((_, k) => <path key={k} d={`M${x - 100 + (k % 4) * 50} ${240 + Math.floor(k / 4) * 100} l50 0 l-25 90 z`} fill={['#c8303a', '#e8b040', '#3a8a5a', '#8a3a9a'][(k + i) % 4]} opacity={0.85} />)}
      <Shaft id={uid + 's' + i} x={x} y={560} w={220} len={500} ang={14} c="#ffe8c0" o={0.25} />
    </g>)}
    {/* pilar + lengkung */}
    {[-80, 640, 1280, 2000].map((x) => <g key={x}>{R(x - 50, 40, 100, 820, '#e8dcc4', 4)}{R(x - 64, 30, 128, 30, '#d8c8a8', 4)}{R(x - 64, 830, 128, 30, '#d8c8a8', 4)}{Ln(`M${x - 30} 70 L${x - 30} 820 M${x + 20} 70 L${x + 20} 820`, 'rgba(120,100,70,0.25)', 4)}</g>)}
    {/* altar + salib + lilin + bunga */}
    {R(760, 640, 400, 30, '#f6f2ea', 4)}{R(780, 670, 360, 190, '#e8dcc4', 4)}{R(780, 670, 360, 40, '#f6f2ea', 3)}{R(930, 720, 60, 100, '#c8a050', 3)}
    {R(948, 400, 24, 220, '#c8a050', 4)}{R(900, 450, 120, 22, '#c8a050', 4)}
    {[800, 860, 1060, 1120].map((x, k) => <g key={x}>{R(x - 8, 560, 16, 80, '#f6f2ea', 3)}<path d={`M${x} 548 C${x - 6} 540 ${x} 528 ${x} 524 C${x + 2} 532 ${x + 6} 540 ${x} 548 Z`} fill="#ffc850" stroke={OL} strokeWidth={2} /><Glow x={x} y={540} r={40} c="#ffd880" o={0.35} id={uid + 'c' + k} /></g>)}
    {[700, 1220].map((x) => <g key={x}>{R(x - 20, 560, 40, 80, '#c8a050', 3)}{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x + Math.cos(k * 1.3) * 34} cy={530 + Math.sin(k * 1.3) * 26} r={16} fill={k % 2 ? '#f6f2ea' : '#f0c8d0'} stroke={OL} strokeWidth={2.5} />)}</g>)}
    {/* bangku gereja */}
    {Array.from({length: 4}).map((_, r) => <g key={r}>{R(-700, 860 + r * 120, 1460, 70, '#6a3e26', 4)}{R(-700, 900 + r * 120, 1460, 40, '#5a3420', 4)}{R(1160, 860 + r * 120, 1460, 70, '#6a3e26', 4)}{R(1160, 900 + r * 120, 1460, 40, '#5a3420', 4)}</g>)}
  </g>
);
