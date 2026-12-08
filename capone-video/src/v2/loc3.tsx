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
    {/* pipa atas */}
    {Ln('M-700 40 L2620 40', '#8a6a4a', 26)}{Ln('M-700 40 L2620 40', '#b88a5a', 10)}
    {[200, 900, 1600].map((x, i) => <g key={i}>
      {/* tangki tembaga silinder dengan kubah, paku keling, katup, pengukur */}
      {Ln(`M${x - 180} 800 L${x - 200} 860 M${x + 180} 800 L${x + 200} 860`, '#3a3a40', 14)}
      {R(x - 220, 160, 440, 640, '#b8743a', 6)}
      {R(x - 220, 160, 90, 640, '#d0904e', 0)}{R(x + 130, 160, 90, 640, '#9a5e2e', 0)}
      {R(x - 220, 160, 440, 640, 'none', 6)}
      <path d={`M${x - 220} 162 C${x - 220} 40 ${x + 220} 40 ${x + 220} 162 Z`} fill="#c88446" stroke={OL} strokeWidth={6} />
      {Ln(`M${x} 70 L${x} 40`, '#8a6a4a', 22)}
      {[240, 460, 680].map((yy) => <g key={yy}>{R(x - 224, yy - 10, 448, 20, '#8a5428', 4)}{Array.from({length: 9}).map((_, k) => <circle key={k} cx={x - 200 + k * 50} cy={yy} r={4} fill="#e8b070" />)}</g>)}
      {R(x - 50, 330, 100, 90, '#2a2024', 4, 50)}<circle cx={x} cy={375} r={34} fill="#3a3038" stroke="#c8a050" strokeWidth={6} />
      <g transform={`translate(${x + 140} 560)`}><circle r={30} fill="#f4f0e4" stroke={OL} strokeWidth={4} />{Ln(`M0 0 L${Math.cos(f / 10 + i) * 20} ${-12 - Math.abs(Math.sin(f / 10 + i)) * 10}`, '#b8283a', 3)}</g>
      {Ln(`M${x + 220} 720 L${x + 300} 720 L${x + 300} 860`, '#8a6a4a', 20)}
      <g transform={`translate(${x + 300} 760) rotate(${f * 2})`}><circle r={26} fill="none" stroke="#b8283a" strokeWidth={8} />{Ln('M-26 0 L26 0 M0 -26 L0 26', '#b8283a', 5)}</g>
      <text x={x} y={620} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={40} fill="#5a3014">{['MASH', 'BREW', 'AGE'][i]}</text>
    </g>)}
    {/* lorong pejalan (catwalk) */}
    {R(-700, 120, 3320, 16, '#3a3a40', 3)}{Array.from({length: 60}).map((_, k) => Ln(`M${-700 + k * 56} 120 L${-700 + k * 56} 70`, '#3a3a40', 4))}{Ln('M-700 70 L2620 70', '#3a3a40', 6)}
    {/* uap */}
    {[200, 900, 1600].map((x, i) => [0, 1, 2].map((k) => { const t = ((f * 2 + k * 40 + i * 13) % 120) / 120; return <circle key={i + '-' + k} cx={x + Math.sin(t * 6 + k) * 30} cy={40 - t * 260} r={30 + t * 60} fill="#f0ece4" opacity={0.45 * (1 - t)} />; }))}
    {R(-700, 860, 3320, 900, '#3a2a22', 0)}
    {[-420, -200, 20, 1900, 2120, 2340].map((x, i) => <Barrel key={i} x={x} y={900} s={1.3} label={i % 2 ? 'XXX' : undefined} />)}
    {[-310, -90, 2010, 2230].map((x, i) => <Barrel key={'u' + i} x={x} y={720} s={1.3} />)}
    {[-200, 2120].map((x, i) => <Barrel key={'t' + i} x={x} y={540} s={1.3} />)}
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
    {/* blok-blok kota + jalan utama */}
    <defs><clipPath id={uid + 'land'}><path d="M-700 -700 L1450 -700 C1380 0 1420 500 1360 1100 C1340 1400 1400 1600 1420 1780 L-700 1780 Z" /></clipPath></defs>
    <g clipPath={`url(#${uid}land)`}>
      {Array.from({length: 20}).map((_, i) => Array.from({length: 23}).map((__, k) => <rect key={i + '-' + k} x={-690 + i * 110} y={-690 + k * 110} width={88} height={88} rx={6} fill="rgba(255,248,230,0.28)" stroke="rgba(60,40,30,0.25)" strokeWidth={2} />))}
      {Ln('M-700 1500 L1100 480', 'rgba(250,240,220,0.9)', 16)}{Ln('M-700 -300 L1100 420', 'rgba(250,240,220,0.9)', 16)}
      {Ln('M-700 1500 L1100 480 M-700 -300 L1100 420', 'rgba(60,40,30,0.35)', 3)}
      {[-370, 290, 950].map((x) => Ln(`M${x} -700 L${x} 1780`, 'rgba(250,240,220,0.9)', 14))}
      {[-150, 1060].map((y) => Ln(`M-700 ${y} L1500 ${y}`, 'rgba(250,240,220,0.9)', 14))}
      {/* taman */}
      {[[-280, -380, 200, 150], [380, 1120, 220, 180], [1180, 760, 150, 260]].map(([x, y, w, h], i) => <rect key={'pk' + i} x={x} y={y} width={w} height={h} rx={10} fill="#7aa65a" stroke={OL} strokeWidth={3} opacity={0.85} />)}
      {/* bangunan kecil di Loop */}
      {Array.from({length: 10}).map((_, i) => <rect key={'lb' + i} x={1080 + (i % 5) * 50} y={480 + Math.floor(i / 5) * 70} width={36} height={48} fill="#8a8a94" stroke={OL} strokeWidth={2} />)}
    </g>
    {Ln('M1395 450 L700 450 L560 200 M700 450 L520 760', '#5a8ab0', 26)}
    {Array.from({length: 6}).map((_, k) => Ln(`M${520 + k * 150} 440 L${520 + k * 150} 460`, '#4a3a2a', 4))}
    {/* mawar mata angin */}
    <g transform="translate(1900 1150)"><circle r={110} fill="#f4ecd8" stroke={OL} strokeWidth={4} />{P('M0 -100 L22 0 L0 100 L-22 0 Z', '#b8283a', 3)}{P('M-100 0 L0 -22 L100 0 L0 22 Z', '#3a3a42', 3)}<text y={-120} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={40} fill={OL}>N</text></g>
    {/* bingkai kertas tua */}
    {R(-660, -660, 3240, 2400, 'none', 14)}
    {label ? <>
      <text x={500} y={200} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={90} fill="#f6f0e0" stroke={OL} strokeWidth={6} paintOrder="stroke">NORTH SIDE</text>
      <text x={500} y={900} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={90} fill="#f6f0e0" stroke={OL} strokeWidth={6} paintOrder="stroke">SOUTH SIDE</text>
      <text x={1700} y={500} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={50} fill="#4a6a80">LAKE MICHIGAN</text>
      <text x={1200} y={640} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={32} fill="#2a2024">THE LOOP</text>
      <text x={-100} y={1240} textAnchor="middle" fontFamily="Playfair Display" fontStyle="italic" fontSize={34} fill="#3a2a24">Cicero</text>
      <text x={500} y={-60} textAnchor="middle" fontFamily="Playfair Display" fontStyle="italic" fontSize={34} fill="#3a2a24">Little Sicily</text>
      <text x={1060} y={380} textAnchor="middle" fontFamily="Playfair Display" fontStyle="italic" fontSize={30} fill="#3a2a24">Chicago River</text>
    </> : null}
  </g>
);
