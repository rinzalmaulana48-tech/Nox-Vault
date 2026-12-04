// Lokasi v2 (bagian 3): pabrik bir, gang speakeasy, toko bunga, rumah sakit, pelabuhan, peta.
import React from 'react';
import {OL, rnd} from '../cap/kit';
import {P, R, Ln, Bricks, Barrel, Flowers, Wreath, Ship, Skyline, StreetLamp, Window} from '../cap/world';
import {LG, Shaft, Pool, HangLamp, Frame} from './loc';

const BIG = (fill: string) => R(-700, -700, 3320, 2480, fill, 0);

export const Brewery: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    {BIG('#4a3428')}
    <Bricks x={-700} y={-400} w={3320} h={1300} c="#5a3a2c" id={uid + 'b'} />
    {[200, 900, 1600].map((x, i) => <g key={i}>{R(x - 220, 100, 440, 700, '#b87a3a', 6, 30)}{R(x - 220, 180, 440, 30, '#8a5a2a', 4)}{R(x - 220, 680, 440, 30, '#8a5a2a', 4)}<ellipse cx={x} cy={110} rx={220} ry={40} fill="#c88a4a" stroke={OL} strokeWidth={6} />{Ln(`M${x} 60 L${x} -200`, '#6a6a70', 20)}<path d={`M${x - 160} 300 L${x - 160} 600`} stroke="rgba(255,255,255,0.2)" strokeWidth={30} /></g>)}
    {Array.from({length: 5}).map((_, i) => Ln(`M${100 + i * 80} ${-100 + (f * 3 + i * 40) % 200} q20 -30 0 -60`, 'rgba(255,255,255,0.25)', 10))}
    {R(-700, 860, 3320, 900, '#3a2a22', 0)}
    {[-300, -60, 1980, 2220].map((x, i) => <Barrel key={i} x={x} y={900} s={1.4} />)}
    {[-180, 2100].map((x, i) => <Barrel key={'u' + i} x={x} y={700} s={1.4} />)}
    <HangLamp x={550} y={40} id={uid + 'l1'} c="#3a3a40" /><HangLamp x={1250} y={40} id={uid + 'l2'} c="#3a3a40" />
  </g>
);

// gang dengan pintu speakeasy berlubang intip
export const Alley: React.FC<{uid: string; peek?: number; door?: number; f?: number}> = ({uid, peek = 0, door = 0, f = 0}) => (
  <g>
    {BIG('#1a1220')}
    <Bricks x={-700} y={-400} w={3320} h={1300} c="#3a2a30" id={uid + 'b'} />
    {R(-700, 900, 3320, 900, '#24202a', 0)}
    {Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={-200 + i * 520} cy={1000 + (i % 2) * 60} rx={160} ry={20} fill="#3a3448" opacity={0.6} />)}
    {/* pintu */}
    {R(700, 200, 520, 720, '#2a1810', 8)}
    {door > 0 ? <>{R(720, 220, 480, 700, '#ffcf7a', 0)}<Pool id={uid + 'dp'} x={960} y={950} rx={500 * door} ry={120} c="#ffcf7a" o={0.6} /></> : null}
    <g transform={`translate(${720 + door * 380} 0) scale(${1 - door * 0.8} 1)`}>
      {R(0, 220, 480, 700, '#5a3420', 6)}
      {[0, 1, 2].map((k) => R(40, 260 + k * 220, 400, 180, '#4a2a18', 4, 6))}
      {R(170, 330, 140, 60, peek > 0 ? '#1a0c08' : '#3a2010', 4, 4)}
      {peek > 0 ? <g opacity={peek}><ellipse cx={210} cy={360} rx={18} ry={12} fill="#f4ead8" /><circle cx={212} cy={362} r={7} fill="#1a1010" /><ellipse cx={270} cy={360} rx={18} ry={12} fill="#f4ead8" /><circle cx={272} cy={362} r={7} fill="#1a1010" /></g> : null}
      <circle cx={420} cy={580} r={16} fill="#c8a050" stroke={OL} strokeWidth={3} />
    </g>
    {R(680, 180, 560, 40, '#2a1810', 6)}
    <HangLamp x={960} y={60} id={uid + 'hl'} c="#3a3a40" len={120} />
    {[-400, 1700].map((x, i) => <g key={i}>{R(x, 700, 160, 220, '#4a4a52', 4, 6)}{R(x - 10, 690, 180, 30, '#5a5a62', 4, 6)}</g>)}
  </g>
);

// toko bunga O'Banion (interior)
export const FlowerShop: React.FC<{uid: string; f?: number; mess?: number}> = ({uid, f = 0, mess = 0}) => (
  <g>
    {BIG('#d8e4d0')}
    {Array.from({length: 40}).map((_, i) => R(-700 + i * 84, -700, 30, 1600, '#c8d8c0', 0))}
    {R(-700, 860, 3320, 900, '#a8a090', 0)}
    {Array.from({length: 30}).map((_, i) => Array.from({length: 10}).map((__, k) => (i + k) % 2 ? <rect key={i + '-' + k} x={-700 + i * 110} y={860 + k * 110} width={110} height={110} fill="#988f80" /> : null))}
    {/* rak bunga */}
    {[0, 1].map((r) => <g key={r}>{R(-600, 300 + r * 240, 2200 + 1200, 20, '#6a4a30', 3)}{Array.from({length: 16}).map((_, k) => <g key={k}>{R(-560 + k * 220, 210 + r * 240, 90, 90, '#b87a4a', 3, 6)}<Flowers x={-515 + k * 220} y={230 + r * 240} s={0.55} f={f + k * 7} c={[['#c8283c', '#f0f0e6', '#e8b040'], ['#c84a8a', '#f0f0e6', '#e86a3a'], ['#f0e8f0', '#c8a0d8', '#f0d040']][(k + r) % 3]} /></g>)}</g>)}
    {R(1200, 80, 600, 120, '#2e5a3e', 4, 6)}<text x={1500} y={160} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={52} fill="#f6f0e0">SCHOFIELD</text>
    <Wreath x={-300} y={700} s={1.0} />
    {mess > 0 ? Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={-200 + rnd(uid + i) * 2400} cy={900 + rnd(uid + 'y' + i) * 500} rx={22} ry={12} fill={['#c8283c', '#f0f0e6', '#e8b040', '#c84a8a'][i % 4]} stroke={OL} strokeWidth={2} transform={`rotate(${rnd(uid + 'r' + i) * 180} ${-200 + rnd(uid + i) * 2400} ${900 + rnd(uid + 'y' + i) * 500})`} opacity={mess} />) : null}
    <Pool id={uid + 'p'} x={960} y={400} rx={1000} ry={600} c="#fffbe8" o={0.25} />
  </g>
);
// meja konter toko (depan, menutupi pinggang)
export const Counter: React.FC<{x?: number; y?: number; w?: number; c?: string}> = ({x = 960, y = 800, w = 1600, c = '#6a4a30'}) => (
  <g>{R(x - w / 2 - 20, y - 20, w + 40, 40, '#8a6a48', 4)}{R(x - w / 2, y + 20, w, 900, c, 4)}{Array.from({length: Math.floor(w / 200)}).map((_, i) => R(x - w / 2 + 30 + i * 200, y + 60, 170, 220, '#5a3a24', 3, 4))}</g>
);

// kamar rumah sakit + ranjang dengan orang berbaring (kepala di kiri)
export const Hospital: React.FC<{uid: string}> = ({uid}) => (
  <g>
    {BIG('#c8d8d4')}
    {R(-700, 560, 3320, 300, '#a8c0b8', 0)}{R(-700, 552, 3320, 14, '#7a9088', 3)}
    {R(-700, 860, 3320, 900, '#8a9a94', 0)}
    {R(1300, 140, 420, 360, '#e8f4f8', 8)}{Ln('M1510 140 L1510 500 M1300 320 L1720 320', '#6a8080', 8)}
    <Shaft id={uid + 's'} x={1510} y={500} w={400} len={500} ang={40} o={0.3} />
    {/* tiang infus */}
    {Ln('M200 160 L200 860', '#8a8a90', 10)}{R(150, 160, 100, 140, '#e8f0f4', 4, 20)}{Ln('M200 300 C200 500 400 600 520 680', '#a8c8d8', 4)}
    <Frame x={600} y={220} w={260} h={190} c="#8a8a80"><circle cx={730} cy={315} r={50} fill="#c8a0a0" /></Frame>
  </g>
);
export const BedFront: React.FC<{x: number; y: number; w?: number; part?: 'back' | 'front'}> = ({x, y, w = 1300, part = 'front'}) => part === 'back' ? (
  <g>
    {R(x - w / 2 - 40, y - 260, 40, 660, '#9aa0a8', 4, 10)}
    {R(x - w / 2, y - 20, w, 60, '#f0f4f4', 4, 30)}
    <ellipse cx={x - w / 2 + 170} cy={y - 50} rx={170} ry={60} fill="#ffffff" stroke={OL} strokeWidth={4} />
  </g>
) : (
  <g>
    {P(`M${x - w / 2 + 330} ${y - 40} C${x - w / 2 + 360} ${y - 150} ${x + w / 2 - 100} ${y - 160} ${x + w / 2} ${y - 60} L${x + w / 2} ${y + 40} L${x - w / 2 + 300} ${y + 40} Z`, '#dfe8f0')}
    {Ln(`M${x - w / 2 + 420} ${y - 90} C${x} ${y - 120} ${x + 200} ${y - 110} ${x + w / 2 - 80} ${y - 70}`, '#b8c8d4', 5)}
    {R(x - w / 2, y + 40, w, 140, '#e8ecec', 4)}
    {Ln(`M${x - w / 2 + 40} ${y + 180} L${x - w / 2 + 40} ${y + 400} M${x + w / 2 - 40} ${y + 180} L${x + w / 2 - 40} ${y + 400}`, '#8a8a90', 16)}
  </g>
);

// pelabuhan + kapal uap
export const Harbor: React.FC<{uid: string; f?: number; shipX?: number}> = ({uid, f = 0, shipX = 1100}) => (
  <g>
    <defs><LG id={uid + 's'} c={['#8ab4d8', '#f0dcc0']} /></defs>
    {BIG(`url(#${uid}s)`)}
    <Skyline far y={560} c="#8a9ab0" seed={uid + 'k'} lit={0} />
    {R(-700, 560, 3320, 1300, '#3a6a8a', 0)}
    {Array.from({length: 14}).map((_, i) => Ln(`M${-600 + i * 260 + (f * 2) % 260} ${620 + (i % 4) * 60} l100 0`, 'rgba(255,255,255,0.35)', 5))}
    <Ship x={shipX} y={600} s={1.4} f={f} />
    {R(-700, 820, 1300, 900, '#6a5a4a', 0)}{Array.from({length: 10}).map((_, i) => R(-680 + i * 130, 800, 40, 140, '#4a3a2a', 3))}
    {Array.from({length: 7}).map((_, i) => Ln(`M-700 ${840 + i * 30} L600 ${840 + i * 30}`, 'rgba(0,0,0,0.15)', 3))}
  </g>
);

// peta Chicago bergaya (danau kanan, sungai bercabang)
export const ChiMap: React.FC<{uid: string; north?: string; south?: string; fill?: number; label?: boolean}> = ({uid, north = '#3a8a4a', south = '#b8283a', fill = 0, label = true}) => (
  <g>
    {BIG('#e8dcc0')}
    {Array.from({length: 30}).map((_, i) => Ln(`M${-700 + i * 120} -700 L${-700 + i * 120} 1780 M-700 ${-700 + i * 120} L2620 ${-700 + i * 120}`, 'rgba(120,100,70,0.15)', 2))}
    {P('M1450 -700 C1380 0 1420 500 1360 1100 C1340 1400 1400 1600 1420 1780 L2620 1780 L2620 -700 Z', '#8ab4cc')}
    {P('M-700 -700 L1450 -700 C1380 0 1420 330 1395 430 L-700 430 Z', north, 4, {opacity: 0.55})}
    {P('M-700 470 L1392 470 C1370 800 1340 1100 1360 1780 L-700 1780 Z', south, 4, {opacity: 0.55 + fill * 0.3})}
    {fill > 0 ? P('M-700 -700 L1450 -700 C1380 0 1420 330 1395 430 L-700 430 Z', south, 0, {opacity: fill * 0.7}) : null}
    {Ln('M1395 450 L700 450 L560 200 M700 450 L520 760', '#5a8ab0', 26)}
    {label ? <>
      <text x={500} y={200} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={90} fill="#f6f0e0" stroke={OL} strokeWidth={6} paintOrder="stroke">NORTH SIDE</text>
      <text x={500} y={900} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={90} fill="#f6f0e0" stroke={OL} strokeWidth={6} paintOrder="stroke">SOUTH SIDE</text>
      <text x={1700} y={500} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={50} fill="#4a6a80">LAKE MICHIGAN</text>
    </> : null}
  </g>
);
