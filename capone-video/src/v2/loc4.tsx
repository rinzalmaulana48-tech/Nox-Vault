// Lokasi v2 (bagian 4): stadion, dapur umum, hotel Lexington, lorong, kelab malam, ruang sidang.
import React from 'react';
import {OL, rnd} from '../cap/kit';
import {P, R, Ln, Bricks, Skyline, StreetLamp, Sky, Window} from '../cap/world';
import {LG, Shaft, Pool, HangLamp, Frame} from './loc';

const BIG = (fill: string) => R(-700, -700, 3320, 2480, fill, 0);

export const Ballpark: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <defs><LG id={uid + 's'} c={['#7ab8e0', '#e8f0f0']} /></defs>
    {BIG(`url(#${uid}s)`)}
    {P('M-700 160 L2620 160 L2620 700 L-700 700 Z', '#2e4a6a')}
    {Array.from({length: 7}).map((_, r) => Array.from({length: 60}).map((_, i) => <circle key={r + '-' + i} cx={-680 + i * 56 + (r % 2) * 28} cy={210 + r * 70} r={18} fill={['#e8b996', '#c88a6a', '#f0d0b0', '#a86a4a'][Math.floor(rnd(uid + r + i) * 4)]} opacity={0.9} transform={`translate(0 ${Math.sin(f / 4 + i + r) * 3})`} />))}
    {Array.from({length: 7}).map((_, r) => Ln(`M-700 ${236 + r * 70} L2620 ${236 + r * 70}`, '#24405a', 14))}
    {R(-700, 690, 3320, 40, '#2a5a3a', 4)}
    {R(-700, 730, 3320, 1100, '#4a8a4a', 0)}
    {Array.from({length: 12}).map((_, i) => R(-700 + i * 300, 730, 150, 1100, '#438043', 0))}
    {P('M400 1100 C600 860 1300 860 1500 1100 Z', '#c89a6a', 0)}
    {[[-300, 120], [1900, 120]].map(([x, y], i) => <g key={i}>{Ln(`M${x} ${y} L${x} -300`, '#4a4a52', 12)}{R(x - 120, -400, 240, 120, '#3a3a42', 4)}{Array.from({length: 8}).map((_, k) => <circle key={k} cx={x - 90 + (k % 4) * 60} cy={-370 + Math.floor(k / 4) * 60} r={18} fill="#fff8d8" />)}</g>)}
  </g>
);

export const SoupKitchen: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    {BIG('#9aa0a8')}
    <Bricks x={-700} y={-300} w={3320} h={1200} c="#6a5a52" id={uid + 'b'} />
    {R(300, 160, 1320, 150, '#f0e8d4', 5)}
    <text x={960} y={225} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={62} fill="#2a2024">FREE SOUP · COFFEE & DOUGHNUTS</text>
    <text x={960} y={290} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill="#8a2a2a">FOR THE UNEMPLOYED</text>
    {R(300, 340, 1320, 540, '#3a2a24', 5)}
    {R(360, 400, 560, 420, '#ffe0a0', 4)}{R(1000, 400, 560, 420, '#ffe0a0', 4)}
    <Pool id={uid + 'p'} x={960} y={900} rx={900} ry={120} c="#ffe0a0" o={0.4} />
    {R(-700, 880, 3320, 60, '#8a8a8a', 4)}{R(-700, 940, 3320, 900, '#5a5a60', 0)}
  </g>
);

export const Lexington: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <Sky id={uid + 'sk'} top="#120a24" bot="#4a2a4a" stars moon={[1600, 160, 60]} />
    <Skyline far y={800} c="#2a1a34" seed={uid + 'a'} lit={0.4} />
    {R(360, 40, 1200, 900, '#8a5a44', 6)}
    <Bricks x={360} y={40} w={1200} h={900} c="#8a5a44" id={uid + 'br'} />
    {R(340, 20, 1240, 50, '#c8b090', 5)}{R(340, 330, 1240, 26, '#c8b090', 4)}
    {Array.from({length: 4}).map((_, r) => Array.from({length: 8}).map((_, c) => { const on = rnd(uid + r + c) < 0.5; return <g key={r + '-' + c}>{R(420 + c * 140, 110 + r * 150 + (r > 1 ? 40 : 0), 80, 110, on ? '#ffd88a' : '#2a2438', 3)}{R(412 + c * 140, 214 + r * 150 + (r > 1 ? 40 : 0), 96, 12, '#d8c8b0', 2)}</g>; }))}
    {R(1540, -60, 40, 400, '#2a2024', 3)}{R(1580, -60, 150, 380, '#2a2024', 4)}
    {'LEXINGTON'.split('').map((ch, i) => <text key={i} x={1655} y={-20 + i * 40} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={36} fill="#ff9a5a" opacity={0.85 + 0.15 * Math.sin(f / 3 + i)}>{ch}</text>)}
    {R(760, 760, 400, 180, '#2a1410', 5)}{R(700, 720, 520, 50, '#7a2a2a', 4)}
    <Pool id={uid + 'p'} x={960} y={960} rx={600} ry={120} c="#ffcf7a" o={0.5} />
    {R(-700, 940, 3320, 900, '#2a2630', 0)}{R(-700, 930, 3320, 20, '#5a5660', 3)}
    <StreetLamp x={200} y={960} id={uid + 'l1'} /><StreetLamp x={1720} y={960} id={uid + 'l2'} />
  </g>
);

// lorong hotel dengan pintu tanpa nama di ujung (perspektif)
export const Hallway: React.FC<{uid: string}> = ({uid}) => (
  <g>
    {BIG('#3a1e20')}
    {P('M-700 -700 L760 300 L760 800 L-700 1780 Z', '#5a2a2a')}
    {P('M2620 -700 L1160 300 L1160 800 L2620 1780 Z', '#4e2424')}
    {P('M-700 -700 L2620 -700 L1160 300 L760 300 Z', '#2a1414')}
    {P('M-700 1780 L760 800 L1160 800 L2620 1780 Z', '#6a1a22')}
    {Ln('M960 800 L960 1780', '#c8a050', 10)}
    {R(760, 300, 400, 500, '#4a2a22', 4)}
    {R(820, 350, 280, 450, '#2a1610', 5)}{R(850, 380, 220, 180, '#3a2016', 3, 4)}{R(850, 590, 220, 180, '#3a2016', 3, 4)}
    <circle cx={1060} cy={580} r={10} fill="#c8a050" stroke={OL} strokeWidth={3} />
    {[0, 1, 2].map((i) => { const t = (i + 1) / 4; const xl = -700 + (760 + 700) * t, yt = -700 + 1000 * t; return <g key={i}><rect x={xl - 60 * (1 - t)} y={yt + 300 * (1 - t) * 0.6} width={80 * (1 - t) + 20} height={600 * (1 - t) + 200} fill="#2a1610" stroke={OL} strokeWidth={3} /><ellipse cx={xl + 40} cy={yt + 140} rx={20} ry={10} fill="#ffcf7a" /></g>; })}
    <Pool id={uid + 'p'} x={960} y={360} rx={500} ry={300} c="#ffcf7a" o={0.3} />
  </g>
);

export const Nightclub: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <defs><LG id={uid + 'w'} c={['#2a0e2a', '#0e0610']} /></defs>
    {BIG(`url(#${uid}w)`)}
    {Array.from({length: 18}).map((_, i) => P(`M${-700 + i * 190} -700 C${-640 + i * 190} 200 ${-700 + i * 190} 600 ${-660 + i * 190} 900 L${-560 + i * 190} 900 C${-600 + i * 190} 600 ${-540 + i * 190} 200 ${-600 + i * 190} -700 Z`, i % 2 ? '#5a1a2a' : '#4a1424', 0))}
    {R(-700, 880, 3320, 900, '#1a0c14', 0)}
    {Array.from({length: 20}).map((_, i) => <circle key={i} cx={-600 + i * 180} cy={-60 + Math.sin(i) * 20} r={14} fill="#ffe8a0" opacity={0.6 + 0.4 * Math.sin(f / 5 + i)} />)}
    <Shaft id={uid + 's1'} x={200} y={-200} w={200} len={1400} ang={-24} c="#fff4d0" o={0.25} />
    <Shaft id={uid + 's2'} x={1720} y={-200} w={200} len={1400} ang={24} c="#fff4d0" o={0.25} />
    {[200, 1720].map((x, i) => <g key={i}>{R(x - 200, 760, 400, 30, '#e8e0d0', 3, 10)}{R(x - 20, 790, 40, 200, '#2a2024', 3)}<circle cx={x} cy={740} r={20} fill="#ffcf7a" /></g>)}
  </g>
);

// ruang sidang (juri, hakim)
export const Courtroom: React.FC<{uid: string}> = ({uid}) => (
  <g>
    {BIG('#6a4430')}
    {Array.from({length: 22}).map((_, i) => R(-680 + i * 160, -300, 140, 900, '#7a5038', 3, 4))}
    {R(-700, 600, 3320, 30, '#4a2a1a', 4)}
    {R(560, 60, 800, 120, '#c8a050', 5)}<text x={960} y={140} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={56} fill="#3a2a1a">IN GOD WE TRUST</text>
    <circle cx={960} cy={330} r={110} fill="#e8c870" stroke={OL} strokeWidth={5} /><circle cx={960} cy={330} r={70} fill="#c8a050" stroke={OL} strokeWidth={3} />
    {R(-700, 630, 3320, 1200, '#5a3422', 0)}
    <Pool id={uid + 'p'} x={960} y={300} rx={1000} ry={600} o={0.22} />
  </g>
);
