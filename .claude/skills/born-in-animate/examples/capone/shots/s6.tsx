// v2 — BAB X (Number 85) + BAB XI (Palm Island) + penutup
import React from 'react';
import {BRAND} from '../brand';
import {AbsoluteFill} from 'remotion';
import {Capone, Torrio, Guard, Mae, MaeOld, SonnyAdult, Gangster, ArmIn} from '../cap/chars';
import {Envelope, Phone, Broom, Bars, Cards, Crown, Ticket, Keys, Calendar, Silhouette, Ship, Photo, Skyline, Mirror, Bottle} from '../cap/world';
import {Cross, rnd} from '../cap/kit';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Tint, Vig, CREAM, RED, GOLD, OL, FONT} from '../v2/core';
import {Street, Office, Pool, Seat, Cell, Mansion, QuietRoom, Armchair, Shaft, LG, HangLamp} from '../v2/loc';
import {Bar} from '../v2/loc2';
import {Harbor} from '../v2/loc3';
import {phoneEar, toBody, reach, inHand, Board, broomPose, KeyRing, sitHands, ChairBack} from '../v2/hands';
import {Extra, walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, ARM, Doc, Txt, Word, Memory, WallShadow, typeOn, R, P, Ln, pr, eo, io, lerp, clamp} from '../v2/tpl';

const BIG = (fill: string) => R(-700, -700, 3320, 2480, fill, 0);
const T = (s: number) => Math.round(s * 30);

// ---------- lokasi khusus ----------
const PrisonExt: React.FC<{uid: string; name: string; f?: number}> = ({uid, name, f = 0}) => (
  <g>
    <defs><LG id={uid + 's'} c={['#8a96a4', '#d8d4c8']} /></defs>
    {BIG(`url(#${uid}s)`)}
    {/* gedung sel di balik tembok: deretan jendela berjeruji + kubah tengah */}
    {R(-400, 60, 2720, 300, '#a89a84', 5)}
    {Array.from({length: 26}).map((_, c) => <g key={c}>{R(-360 + c * 104, 100, 40, 70, '#3a3a42', 2)}{Ln(`M${-347 + c * 104} 100 l0 70 M${-334 + c * 104} 100 l0 70`, '#8a8478', 2)}{R(-360 + c * 104, 210, 40, 70, '#3a3a42', 2)}</g>)}
    {R(800, -100, 320, 170, '#b8ac96', 5)}<path d="M820 -100 C820 -260 1100 -260 1100 -100 Z" fill="#8a9aa0" stroke={OL} strokeWidth={5} />{R(945, -290, 30, 60, '#8a9aa0', 3)}
    {R(-700, 300, 3320, 600, '#b8ae9a', 0)}
    {Array.from({length: 30}).map((_, i) => Ln(`M${-700 + i * 120} 300 L${-700 + i * 120} 900`, 'rgba(0,0,0,0.12)', 4))}
    {Array.from({length: 6}).map((_, i) => Ln(`M-700 ${340 + i * 100} L2620 ${340 + i * 100}`, 'rgba(0,0,0,0.1)', 3))}
    {R(-700, 270, 3320, 40, '#9a907c', 4)}
    {/* kawat berduri */}
    {Array.from({length: 60}).map((_, i) => <circle key={'bw' + i} cx={-680 + i * 56} cy={252} r={20} fill="none" stroke="#3a3a42" strokeWidth={2.5} />)}
    {Array.from({length: 112}).map((_, i) => Ln(`M${-690 + i * 30} 236 l8 -10`, '#3a3a42', 2))}
    {/* menara jaga + lampu sorot + penjaga */}
    {[100, 1820].map((x, i) => <g key={i}>
      {R(x - 70, -40, 140, 340, '#a89e88', 5)}{R(x - 110, -150, 220, 110, '#c8beaa', 5)}{R(x - 90, -130, 180, 70, '#2a2a30', 3)}
      {P(`M${x - 140} -150 L${x} -230 L${x + 140} -150 Z`, '#5a4a3a')}
      <g transform={`translate(${x + (i ? -60 : 60)} -100)`}><circle r={16} fill="#e8b996" stroke={OL} strokeWidth={3} /><path d="M-22 -10 C-22 -30 22 -30 22 -10 Z" fill="#4a5058" stroke={OL} strokeWidth={3} />{R(-18, 14, 36, 30, '#4a5058', 3)}</g>
      <path d={`M${x} -100 L${x + (i ? -1 : 1) * (700 + 200 * Math.sin(f / 40 + i * 2))} 900 L${x + (i ? -1 : 1) * (380 + 200 * Math.sin(f / 40 + i * 2))} 900 Z`} fill="#fff8d8" opacity={0.18} />
      <circle cx={x} cy={-100} r={18} fill="#fff8d0" stroke={OL} strokeWidth={3} />
    </g>)}
    {/* gerbang utama */}
    {R(620, 380, 680, 520, '#8a8070', 6)}{R(660, 420, 600, 480, '#5a5048', 6)}{Array.from({length: 9}).map((_, i) => Ln(`M${700 + i * 62} 440 L${700 + i * 62} 900`, '#2a2a30', 10))}{Ln('M660 560 L1260 560 M660 720 L1260 720', '#2a2a30', 8)}
    {R(560, 310, 800, 80, '#e8e0d0', 4)}<text x={960} y={366} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#2a2024">{name}</text>
    {/* tiang bendera */}
    {R(1500, -60, 12, 360, '#c8c0b0', 3)}<g transform={`translate(1512 -50) skewY(${Math.sin(f / 8) * 4})`}>{Array.from({length: 7}).map((_, k) => R(0, k * 14, 170, 14, k % 2 ? '#f4f0e8' : '#b8283a', 0))}{R(0, 0, 74, 56, '#2a3a6a', 0)}</g>
    {R(-700, 900, 3320, 900, '#6a645a', 0)}
    {P('M700 900 L1220 900 L1700 1800 L220 1800 Z', '#7a746a', 0)}{Ln('M960 920 L960 1800', 'rgba(255,255,255,0.25)', 8)}
    {[[-300, 900], [2200, 900]].map(([x, y], i) => <g key={'tr' + i}>{Ln(`M${x} ${y} L${x} ${y - 300} M${x} ${y - 200} L${x - 80} ${y - 300} M${x} ${y - 160} L${x + 90} ${y - 280} M${x - 40} ${y - 260} L${x - 90} ${y - 330}`, '#3a2a24', 10)}</g>)}
  </g>
);
const Alcatraz: React.FC<{uid: string; f?: number; near?: boolean}> = ({uid, f = 0, near}) => (
  <g>
    <defs><LG id={uid + 's'} c={['#6a7a8a', '#c8ccd0']} /></defs>
    {BIG(`url(#${uid}s)`)}
    {!near ? <g opacity={0.28}><Skyline far y={600} c="#8a96a4" seed={uid + 'k'} lit={0} /></g> : null}
    {!near ? P('M-700 600 C-300 480 100 520 400 600 Z', '#7a8890', 0) : null}
    {R(-700, 600, 3320, 1300, '#3a5a6a', 0)}
    {Array.from({length: 16}).map((_, i) => Ln(`M${-600 + i * 240 + (f * 1.5) % 240} ${660 + (i % 4) * 70} l90 0`, 'rgba(255,255,255,0.3)', 5))}
    <g transform={near ? 'translate(960 760) scale(1.8)' : 'translate(1100 640) scale(0.9)'}>
      {/* tebing batu */}
      {P('M-560 0 C-520 -60 -480 -110 -420 -130 L-380 -170 C-300 -190 -200 -200 -100 -205 C100 -210 300 -190 400 -150 L460 -100 C500 -70 540 -30 560 0 Z', '#7a6e5a')}
      {P('M-420 -130 L-380 -60 L-300 -90 L-240 -30 L-160 -80 L-80 -20 L0 -70 L100 -10 L200 -60 L300 -20 L400 -80 L460 -100 L560 0 L-560 0 Z', '#5e5444', 0)}
      {Ln('M-380 -60 L-360 0 M-160 -80 L-150 0 M100 -10 L110 0 M300 -20 L320 0', '#4a4236', 3)}
      {/* gedung sel panjang */}
      {R(-320, -330, 640, 140, '#e0d8c8', 4)}{R(-330, -342, 660, 16, '#c8c0b0', 3)}
      {Array.from({length: 3}).map((_, r) => Array.from({length: 14}).map((__, c) => R(-300 + c * 44, -318 + r * 40, 18, 26, '#4a4a52', 0)))}
      {R(-260, -390, 200, 60, '#d8d0c0', 4)}{R(60, -380, 160, 50, '#d8d0c0', 4)}
      {/* menara air berkaki */}
      {Ln('M-470 -200 L-450 -330 M-390 -200 L-410 -330 M-470 -260 L-390 -260', '#8a8478', 5)}{R(-480, -400, 100, 70, '#c8c0b0', 4, 6)}{P('M-486 -400 L-430 -430 L-374 -400 Z', '#a8a090')}
      {/* mercusuar */}
      {P('M250 -200 L262 -480 L302 -480 L314 -200 Z', '#f0ece4')}{R(250, -500, 64, 24, '#5a5a62', 3)}{R(258, -548, 48, 48, '#fff4c0', 3)}{P('M252 -548 L282 -580 L312 -548 Z', '#5a5a62')}
      <path d={`M282 -526 L${282 + 900 * Math.cos(f / 20)} ${-526 - 80} L${282 + 900 * Math.cos(f / 20)} ${-526 + 80} Z`} fill="#fff4c0" opacity={0.16} />
      {/* dermaga + gedung dermaga */}
      {R(-520, -90, 260, 70, '#c8c0b0', 4)}<text x={-390} y={-46} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={22} fill="#3a3a42">U.S. PENITENTIARY</text>
      {R(-640, -20, 240, 14, '#6a5a44', 3)}
    </g>
    {Array.from({length: 5}).map((_, i) => <ellipse key={i} cx={(-400 + i * 700 + f * 2) % 3000 - 500} cy={560 + i * 40} rx={600} ry={60} fill="#e8ecf0" opacity={0.35} />)}
    {[[300, 700], [1700, 760]].map(([x, y], i) => <g key={'gl' + i} transform={`translate(${x + Math.sin(f / 30 + i) * 40} ${y})`}><path d="M-30 0 Q-15 -14 0 0 Q15 -14 30 0" fill="none" stroke="#f4f4f4" strokeWidth={4} /></g>)}
  </g>
);
const CellBlock: React.FC<{uid: string}> = ({uid}) => (
  <g>
    {BIG('#5a5e64')}
    {P('M-700 -700 L800 300 L800 760 L-700 1780 Z', '#6a6e74')}
    {P('M2620 -700 L1120 300 L1120 760 L2620 1780 Z', '#62666c')}
    {P('M-700 1780 L800 760 L1120 760 L2620 1780 Z', '#4a4e54')}
    {R(800, 300, 320, 460, '#3a3e44', 4)}
    {Array.from({length: 7}).map((_, i) => { const t = i / 7; const x = -700 + 1500 * t, y0 = -700 + 1000 * t, y1 = 1780 - 1020 * t; return <g key={i}>{Ln(`M${x} ${y0 + 200 * (1 - t)} L${x} ${y1 - 200 * (1 - t)}`, '#2a2a30', 14 * (1 - t) + 3)}{Ln(`M${1920 - x + 0} ${y0 + 200 * (1 - t)} L${1920 - x} ${y1 - 200 * (1 - t)}`, '#2a2a30', 14 * (1 - t) + 3)}</g>; })}
    {Array.from({length: 4}).map((_, i) => <g key={'l' + i}><ellipse cx={960} cy={200 + i * 70} rx={60 - i * 10} ry={12} fill="#fff8e0" opacity={0.8} /></g>)}
    <Pool id={uid + 'p'} x={960} y={900} rx={500} ry={200} c="#fff8e0" o={0.25} />
  </g>
);
const Dock: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    <defs><LG id={uid + 's'} c={['#ff9a6a', '#ffe0a8']} /></defs>
    {BIG(`url(#${uid}s)`)}
    <circle cx={1300} cy={560} r={150} fill="#fff0c0" opacity={0.9} />
    {R(-700, 600, 3320, 1300, '#e07a6a', 0)}
    {Array.from({length: 14}).map((_, i) => Ln(`M${-600 + i * 260 + (f * 1.2) % 260} ${640 + (i % 4) * 60} l110 0`, 'rgba(255,240,200,0.5)', 5))}
    {P('M-700 860 L2620 860 L2620 1780 L-700 1780 Z', '#8a6a4a')}
    {Array.from({length: 20}).map((_, i) => Ln(`M-700 ${880 + i * 40} L2620 ${880 + i * 40}`, 'rgba(0,0,0,0.18)', 4))}
    {[-200, 400, 1500, 2100].map((x, i) => R(x, 700, 50, 200, '#5a4030', 4))}
  </g>
);
const Theater: React.FC<{uid: string; f?: number}> = ({uid, f = 0}) => (
  <g>
    {BIG('#1a1020')}
    {R(-700, 100, 3320, 900, '#3a1e2a', 0)}
    {R(260, 140, 1400, 300, '#f6e6b0', 8)}
    {Array.from({length: 40}).map((_, i) => <circle key={i} cx={280 + (i % 20) * 72} cy={i < 20 ? 160 : 420} r={10} fill="#ffe8a0" opacity={0.5 + 0.5 * ((i + Math.floor(f / 4)) % 2)} />)}
    <text x={960} y={330} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={170} fill="#b8283a" stroke={OL} strokeWidth={6} paintOrder="stroke">SCARFACE</text>
    {R(560, 440, 800, 70, '#2a1a20', 4)}<text x={960} y={490} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill="#f6e6b0">NOW SHOWING</text>
    {[60, 1560].map((x, i) => <g key={i}>{R(x, 560, 300, 420, '#f0e4c4', 5)}<text x={x + 150} y={640} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={56} fill={RED}>SCARFACE</text><Silhouette x={x + 150} y={960} s={0.55} c="#2a1a20" /></g>)}
    {R(-700, 980, 3320, 800, '#2a2430', 0)}
    <Pool id={uid + 'p'} x={960} y={1000} rx={1000} ry={200} c="#ffe8a0" o={0.35} />
  </g>
);

// ---------- BAB X ----------
const C10: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="X" title="Number 85" />;
const P01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 480, z: 1.08}, {x: 960, y: 540, z: 1.0})} bg={<PrisonExt uid="p1p" name="U.S. PENITENTIARY" f={f} />}>
    <LocTag f={f} text="ATLANTA" sub="1932" at={6} />
  </Sc>
);
const SuitFold: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {R(-220, -140, 440, 280, '#2b3557', 5, 10)}{Array.from({length: 10}).map((_, i) => Ln(`M${-200 + i * 44} -130 L${-200 + i * 44} 130`, '#4a5478', 3))}
    {P('M-60 -140 L0 -20 L60 -140 Z', '#f4f0e6')}{P('M-20 -140 L0 -40 L20 -140 Z', '#c8283c', 3)}
    {P('M-120 -140 L-30 20 L-70 -140 Z', '#1f2742')}{P('M120 -140 L30 20 L70 -140 Z', '#1f2742')}
  </g>
);
const P02: React.FC<SP> = ({f, d}) => {
  // tangan petugas mengambil jas terlipat dari kedua tangan Capone
  const g = pr(f, 4, 14, eo), t = pr(f, 16, 44, eo);
  const sx = lerp(960, 1760, t);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#3a3a3a" bg={<Table uid="p2t" c="#6a6a6a" dark="#5a5a5a" />}
      mid={<>
        {ARM.capone({uid: 'p2l', x: 760, y: 1020 + t * 60, ang: 168, s: 1.8, hand: t > 0.1 ? 'open' : 'relax'})}
        {ARM.capone({uid: 'p2r', x: 1160, y: 1030 + t * 60, ang: -168, s: 1.8, hand: t > 0.1 ? 'open' : 'relax', flip: true})}
        <SuitFold x={sx} y={600} s={1.6} />
        {ARM.guard({uid: 'p2a', x: lerp(1500, sx + 160, g), y: lerp(260, 420, g), ang: 60, s: 1.8, hand: g > 0.9 ? 'hold' : 'open'})}
        <g transform="translate(520 900) rotate(-8)">{R(-160, -50, 320, 100, '#f0e8d4', 4)}<text x={0} y={18} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={56} fill="#2a2024">A. Capone</text></g>
      </>}>
      <Cross f={f} at={30} x={520} y={900} s={200} />
    </Sc>
  );
};
const P03: React.FC<SP> = ({f, d}) => {
  const under = <g transform="translate(507 830)"><Board t="40886" sub="U.S.P. ATLANTA" w={400} /></g>;
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 500)} base="#d8d0c0"
      bg={<>{BIG('#cfc6b4')}{Array.from({length: 9}).map((_, i) => <g key={i}>{Ln(`M-700 ${80 + i * 100} L2620 ${80 + i * 100}`, '#a89e8a', 4)}<text x={300} y={70 + i * 100} fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#8a806c">{`${7 - Math.floor(i / 2)}'${(i % 2) * 6}"`}</text></g>)}</>}
      mid={<Capone f={f} uid="p3c" era="prisonAtl" {...MED(960, 1.05)} mouth="frown" eyes="open" pose={{under, ...reach('L', 320, 870, {hand: 'fist'}), ...reach('R', 694, 870, {hand: 'fist'})}} />}>
      <Tint c="#808080" o={1} mode="saturation" />
      <FlashW f={f} at={[6]} d={6} o={0.6} />
    </Sc>
  );
};
const P04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 700)} base="#d8d0c0" bg={<>{BIG('#cfc6b4')}</>}
    mid={<g transform="translate(960 700) scale(2)">{R(-260, -90, 520, 180, '#1d1820', 5)}<text x={0} y={34} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={110} fill="#f6f0e0">40886</text></g>}>
    <Tint c="#808080" o={1} mode="saturation" />
    <Stamp f={f} at={2} x={960} y={300} />
  </Sc>
);
const P05: React.FC<SP> = ({f, d}) => {
  // papan mugshot: nomor 40886 diganti 85 (Alcatraz)
  const sw = f >= 22;
  const sh = f >= 18 && f < 28 ? Math.sin(f * 2) * 4 : 0;
  const under = <g transform={`translate(507 830) rotate(${sh})`}><Board t={sw ? '85' : '40886'} sub={sw ? 'ALCATRAZ' : 'U.S.P. ATLANTA'} w={400} /></g>;
  return (
    <Sc cam={push(f, d, 1.04, 1.16, 960, 600)} base="#d8d0c0"
      bg={<>{BIG('#cfc6b4')}{Array.from({length: 9}).map((_, i) => <g key={i}>{Ln(`M-700 ${80 + i * 100} L2620 ${80 + i * 100}`, '#a89e8a', 4)}<text x={300} y={70 + i * 100} fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#8a806c">{`${7 - Math.floor(i / 2)}'${(i % 2) * 6}"`}</text></g>)}</>}
      mid={<Capone f={f} uid="p5c" era={sw ? 'prisonAlc' : 'prisonAtl'} {...MED(960, 1.05)} mouth="frown" eyes="half" pose={{under, ...reach('L', 320, 870, {hand: 'fist'}), ...reach('R', 694, 870, {hand: 'fist'})}} />}>
      <Tint c="#808080" o={1} mode="saturation" />
      <FlashW f={f} at={[20]} d={6} o={0.7} />
      <Word f={f} at={28} t="SHORTER" x={960} y={140} s={90} />
    </Sc>
  );
};
const P06: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.04}, {x: 1060, y: 520, z: 1.04})} bg={<Alcatraz uid="p6a" f={f} />}>
    <LocTag f={f} text="SAN FRANCISCO BAY" sub="AUGUST 1934" at={6} />
  </Sc>
);
const P07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} bg={<Alcatraz uid="p7a" f={f} />} blur={1}
    mid={<>{[0, 2, 3].map((i) => <Extra key={i} i={i + 300} kind="prisoner" f={f + i * 7} uid={'p7x' + i} x={300 + i * 440} y={1300} h={1000} back pose={{armL: 20 + i * 8, elbL: -40 - i * 10, armR: 10 + i * 6, elbR: -30}} />)}{[1].map((i) => <Capone key={i} f={f + i * 7} uid={'p7c' + i} era="prisonAlc" x={300 + i * 440} y={1300} h={1000} back hat={false} pose={{armL: 30, elbL: -60, armR: 30, elbR: -60}} />)}{R(-700, 940, 3320, 900, '#4a3a2a', 4)}{R(-700, 920, 3320, 30, '#6a5a44', 3)}</>}>
    <Arrow f={f} at={20} name="YOU" x={1100} y={320} tx={780} ty={470} size={48} />
  </Sc>
);
const P08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 520)} bg={<Alcatraz uid="p8a" f={f} near />}>
    <NameTitle f={f} at={4} text="ALCATRAZ" x={960} y={880} size={130} rot={-3} />
  </Sc>
);
const P09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<CellBlock uid="p9b" />} blur={8}
    mid={<Capone f={f} uid="p9c" era="prisonAlc" {...MCU(1180)} mouth="frown" eyes="half" />}>
    <Word f={f} at={4} t="No. 85" x={500} y={540} s={150} />
  </Sc>
);
const P10: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 6);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} bg={<CellBlock uid="p10b" />}
      mid={<Guard f={f} uid="p10g" x={960} y={lerp(1200, 940, pr(f, 0, d))} h={lerp(1000, 640, pr(f, 0, d))} back pose={walkPose(f)} />}>
      <Tint c="#203040" o={0.3} />
    </Sc>
  );
};
const P11: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 4, 12, (x) => x * x);
  return (
    <Sc cam={{...push(f, d, 1.06, 1.1, 960, 540), y: 540 + (f >= 12 ? 16 * Math.exp(-(f - 12) / 3) * Math.sin((f - 12) * 0.8) : 0)}} base="#3a3e44" bg={<Cell uid="p11c" />} blur={4}
      mid={<g transform={`translate(${lerp(-1500, 0, t)} 0)`} style={{filter: `blur(${Math.min(36, 1500 * (t - pr(f - 1, 4, 12, (x) => x * x)) / 7)}px)`}}><Bars x={-700} y={-200} w={3320} h={1600} n={26} /></g>} />
  );
};
const P12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 900, 560)} bg={<Cell uid="p12c" light={lerp(0.7, 0.3, pr(f, 0, d))} />}
    mid={<><Seat x={760} y={1000} h={760} w={540} c="#d8d2c4" /><Capone f={f} uid="p12x" era="prisonAlc" x={760} y={1000} h={760} eyes="half" brow="sad" mouth="frown" pose={{sit: true, ...sitHands('clasp')}} /></>}>
    <Tint c="#203048" o={0.25} />
  </Sc>
);
const P13: React.FC<SP> = ({f, d}) => {
  const n = 3 + Math.floor(f / 10);
  return (
    <Sc cam={push(f, d, 1.04, 1.12, 960, 540)} base="#5a5e64" bg={<>{BIG('#7a7e84')}{Array.from({length: 12}).map((_, i) => Ln(`M-700 ${-200 + i * 120} L2620 ${-200 + i * 120}`, 'rgba(0,0,0,0.12)', 3))}</>}
      mid={<>{Array.from({length: n}).map((_, i) => Ln(`M${500 + i * 44 + Math.floor(i / 5) * 40} 380 l${i % 5 === 4 ? -200 : 0} ${i % 5 === 4 ? 100 : 160}`, '#2a2a30', 10))}{ARM.prison({uid: 'p13a', x: 500 + n * 44 + 80, y: 620, ang: 160, s: 1.8, hand: 'hold', prop: <g transform="rotate(-160)">{Ln('M0 0 L0 -110', '#8a8a92', 12)}</g>})}</>} />
  );
};
const P14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.08, 1.2, 960, 460)} base="#0a0a0e" bg={<>{BIG('#14161a')}</>}
    mid={<Capone f={f} uid="p14c" era="prisonAlc" {...CU(960)} mouth="frown" eyes="half" brow="sad" />}>
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.92) ${lerp(30, 38, pr(f, 0, d))}%, rgba(0,0,0,0) ${lerp(34, 40, pr(f, 0, d))}%, rgba(0,0,0,0) ${lerp(48, 42, pr(f, 0, d))}%, rgba(0,0,0,0.92) ${lerp(52, 44, pr(f, 0, d))}%, rgba(0,0,0,0.92) 100%)`}} />
  </Sc>
);
const P15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#4a4e54" bg={<Table uid="p15t" c="#6a6e74" dark="#5a5e64" />}
    mid={<Envelope x={960} y={560} s={3} />}>
    <Cross f={f} at={10} x={960} y={560} s={460} />
  </Sc>
);
const P16: React.FC<SP> = ({f, d}) => (
  // telepon dinding penjara: tidak ada yang penting di ujung sana
  <Sc cam={push(f, d, 1.0, 1.08, 960, 500)} bg={<CellBlock uid="p16b" />} blur={3}
    mid={<>
      <g transform="translate(1260 330)">{R(-60, -90, 120, 190, '#2a2a30', 4, 12)}<circle cx={0} cy={-20} r={34} fill="#d8d0c0" stroke={OL} strokeWidth={4} />{Array.from({length: 8}).map((_, k) => <circle key={k} cx={Math.cos(k * 0.78) * 22} cy={-20 + Math.sin(k * 0.78) * 22} r={5} fill="#2a2a30" />)}{R(-30, 50, 60, 30, '#3a3a42', 3, 4)}</g>
      <path d="M1250 410 C1240 500 1180 470 1150 520 C1120 560 1080 520 1060 560" fill="none" stroke="#1d1820" strokeWidth={6} />
      <Capone f={f} uid="p16c" era="prisonAlc" {...MED(960, 0.95)} mouth="neutral" eyes="half" brow="sad" look={0.3} pose={phoneEar('R', {capone: true, stand: false})} />
    </>}
    fg={<Guard f={f} uid="p16g" {...MCU(200, 1.2)} back />} fgBlur={3}>
    <Bubble f={f} at={14} text="Hello...?" x={540} y={250} w={260} tail="r" />
  </Sc>
);
const P17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<CellBlock uid="p17b" />} blur={2}
    mid={<Capone f={f} uid="p17c" era="prisonAlc" {...MED(960, 0.95)} mouth="neutral" eyes="half" look={0.5} pose={{...broomPose(f / 5), head: 8}} />}>
    <Word f={f} at={10} t="A BROOM" x={460} y={170} s={80} />
  </Sc>
);
const P18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.12, 960, 540)} bg={<Cell uid="p18c" light={0.4} />}
    mid={<><Capone f={f} uid="p18x" era="prisonAlc" x={960} y={1060} h={820} back pose={{armL: 120, elbL: -20, armR: 120, elbR: -20, handL: 'fist', handR: 'fist'}} /><Bars x={500} y={100} w={920} h={1000} n={9} /></>}>
    <Word f={f} at={20} t="SILENCE." x={960} y={170} s={90} />
  </Sc>
);
const P19: React.FC<SP> = ({f, d}) => {
  // penyakit lama menyusul: sakit kepala, gemetar, cahaya ungu menutup
  const t = pr(f, 0, d);
  const tr = Math.sin(f * 1.7) * 3 * t;
  return (
    <Sc cam={push(f, d, 1.0, 1.12, 900, 560)} base="#3a3e44" bg={<Cell uid="p19c" light={0.25} />}
      mid={<><Seat x={760} y={1000} h={760} w={540} c="#d8d2c4" /><Capone f={f} uid="p19x" era="prisonAlc" x={760 + tr} y={1000} h={760} eyes="closed" brow="sad" mouth="frown" tilt={tr * 0.6} pose={{sit: true, ...reach('L', 370, 240, {hand: 'open'}), ...reach('R', 644, 240, {hand: 'open'}), head: 8}} /></>}>
      <Tint c="#5a2a7a" o={0.12 + 0.3 * t} />
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${160 + 200 * t}px ${40 + 60 * t}px rgba(60,20,80,0.8)`}} />
    </Sc>
  );
};
const P20: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Memory purple>
      <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} bg={<Bar uid="p20b" f={f} />} blur={4}
        mid={<Capone f={f} uid="p20c" era="teen" {...MED(960, 0.95)} mouth="grin" />} />
    </Memory>
    <Word f={f} at={T(2.0)} t="BROOKLYN, 1917" x={960} y={930} s={70} rot={0} />
    <Word f={f} at={T(3.4)} t="20 YEARS ASLEEP" x={960} y={150} s={80} c={CREAM} sh="#5a2a7a" />
  </AbsoluteFill>
);
const P21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.06, 1.16, 960, 460)} base="#0a0a0e" bg={<>{BIG('#14161a')}</>}
    mid={<Capone f={f} uid="p21c" era="prisonAlc" {...CU(960)} mouth="frown" eyes="wide" brow="sad" look={Math.sin(f / 4) * 0.5} />}>
    <AbsoluteFill style={{boxShadow: 'inset 0 0 260px 100px rgba(60,20,80,0.9)'}} />
  </Sc>
);
const P22: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 14, 50, (x) => x * x);
  return (
    <Sc cam={push(f, d, 1.0, 1.04)} base="#1a1820" bg={<Table uid="p22t" c="#3a3e44" dark="#2e3238" />}>
      {Array.from({length: 6}).map((_, i) => { const col = i % 3, row = Math.floor(i / 3); return (
        <div key={i} style={{position: 'absolute', inset: 0, clipPath: `polygon(${col * 33.3}% ${row * 50}%, ${(col + 1) * 33.3}% ${row * 50}%, ${(col + 1) * 33.3}% ${(row + 1) * 50}%, ${col * 33.3}% ${(row + 1) * 50}%)`, transform: `translate(${(col - 1) * t * 120}px, ${t * (200 + i * 60)}px) rotate(${(i - 2.5) * t * 12}deg)`, opacity: 1 - t * 0.6}}>
          <PhotoFrame sepia x={960} y={520} w={900} h={640} r={3} caption="Al, Mae & Sonny — 1919">
            <svg width={900} height={640} viewBox="0 0 1920 1366"><rect width={1920} height={1366} fill="#a89878" /><Capone f={0} uid={'p22c' + i} era="young" x={720} y={2500} h={2250} mouth="smile" /><Mae f={0} uid={'p22m' + i} x={1260} y={2400} h={2100} mouth="smile" /></svg>
          </PhotoFrame>
        </div>); })}
      <Word f={f} at={4} t="MEMORY" x={960} y={150} s={90} />
    </Sc>
  );
};
const P23: React.FC<SP> = ({f, d}) => (
  <Sc cam={{x: 960, y: 540, z: 1.0 + Math.sin(f / 6) * 0.02, r: Math.sin(f / 8) * 4}} bg={<CellBlock uid="p23b" />} blur={3}
    mid={<Capone f={f} uid="p23c" era="prisonAlc" {...MED(960, 0.95)} mouth="o" eyes="half" tilt={Math.sin(f / 7) * 8} pose={{armL: 50 + Math.sin(f / 5) * 20, elbL: -30, handL: 'open', armR: 50, elbR: -30, handR: 'open'}} />}>
    <Word f={f} at={10} t="BALANCE" x={460} y={170} s={80} />
  </Sc>
);
const P24: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 470)} base="#1a1820" bg={<CellBlock uid="p24b" />} blur={12}
    mid={<Capone f={f} uid="p24c" era="prisonAlc" {...CU(960)} mouth="neutral" eyes="half" brow="sad" look={Math.sin(f / 5) * 0.7} />}>
    <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.35}}><g transform={`translate(960 400) rotate(${f * 6})`}>{Array.from({length: 4}).map((_, i) => <path key={i} d={`M0 0 C${120} ${-40} ${200} ${120} ${80} ${240}`} stroke="#c8a0e8" strokeWidth={10} fill="none" transform={`rotate(${i * 90})`} />)}</g></svg>
    <Word f={f} at={8} t="MIND" x={1500} y={170} s={90} c={CREAM} sh="#5a2a7a" />
  </Sc>
);
const P25: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 1000, 540)} bg={<CellBlock uid="p25b" />} blur={3}
    mid={<Capone f={f} uid="p25c" era="prisonAlc" x={1150} y={1000} h={700} mouth="neutral" eyes="half" pose={broomPose(f / 5)} />}
    fg={<><Guard f={f} uid="p25g1" {...MCU(260, 1.3)} back /><Guard f={f} uid="p25g2" {...MCU(1760, 1.25)} back /></>} fgBlur={3}>
    <Word f={f} at={20} t="THE SAME CORRIDOR. TWICE." x={960} y={150} s={64} />
  </Sc>
);
const P26: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<CellBlock uid="p26b" />} blur={3}
    mid={<><Silhouette x={1360} y={980} s={1.2} c="#b8a0d8" o={0.25 + 0.1 * Math.sin(f / 6)} /><Capone f={f} uid="p26c" era="prisonAlc" {...MED(760, 0.95)} mouth="talk" brow="up" look={0.6} pose={{...reach('R', 880, 600 + Math.sin(f / 6) * 10, {hand: 'open'}), ...reach('L', 230, 980, {hand: 'relax'})}} /></>}>
    <Bubble f={f} at={10} text="Johnny? That you?" x={1150} y={260} w={340} tail="l" />
  </Sc>
);
const P27: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 520, z: 1.06}, {x: 960, y: 540, z: 1.0})} bg={<PrisonExt uid="p27p" name="RELEASE · NOV 16, 1939" f={f} />}>
    <LocTag f={f} text="NOVEMBER 1939" sub="RELEASED" at={6} />
  </Sc>
);
const P28: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 6), t = pr(f, 0, d);
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 520)} base="#fff6e0"
      bg={<>{BIG('#3a3e44')}{R(560, 100, 800, 860, '#fff6e0', 0)}<Pool id="p28p" x={960} y={960} rx={700} ry={200} c="#fff6e0" o={0.7} />{Array.from({length: 9}).map((_, i) => R(560 + i * 90, 100, 14, 860, '#2a2a30', 0, 0, {opacity: 1 - pr(f, 0, 20)}))}</>}
      mid={<Capone f={f} uid="p28c" era="brown" x={960} y={lerp(1150, 950, t)} h={lerp(900, 620, t)} back hat={false} pose={walkPose(f)} />}>
      <AbsoluteFill style={{background: '#fff6e0', opacity: pr(f, d - 20, d) * 0.6}} />
    </Sc>
  );
};

// ---------- BAB XI ----------
const C11: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="XI" title="Palm Island" />;
const L01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 500, z: 1.1}, {x: 960, y: 540, z: 1.0})} bg={<Mansion uid="l1m" f={f} />}>
    <LocTag f={f} text="93 PALM AVENUE" sub="MIAMI BEACH" at={6} />
  </Sc>
);
const L02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<QuietRoom uid="l2q" f={f} />} blur={6}
    mid={<MaeOld f={f} uid="l2m" {...MCU(1200)} mouth="smile" eyes="half" look={-0.3} />}>
    <Arrow f={f} at={6} name="MAE" x={560} y={240} tx={960} ty={380} size={56} />
    <Word f={f} at={T(1.4)} t="SHE STAYS" x={520} y={860} s={90} />
  </Sc>
);
const L03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<QuietRoom uid="l3q" f={f} />}
    mid={<><Armchair x={1300} y={1060} s={0.9} c="#6a3a2a" front={false} /><Capone f={f} uid="l3c" era="old" x={1300} y={1060} h={820} mouth="smile" eyes="half" pose={{sit: true, armL: 30, elbL: -40, armR: 30, elbR: -40}} /><Armchair x={1300} y={1060} s={0.9} c="#6a3a2a" front /><SonnyAdult f={f} uid="l3s" x={560} y={1060} h={860} back pose={{armR: 40, elbR: -40, handR: 'open'}} /></>}>
    <Arrow f={f} at={10} name="SONNY" x={360} y={200} tx={520} ty={330} size={50} />
  </Sc>
);
const L04: React.FC<SP> = ({f, d}) => {
  const fl = Math.floor(f / 7) % 3;
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 1080, 520)} bg={<QuietRoom uid="l4q" f={f} />} blur={6}
      mid={<Capone f={f} uid="l4c" era="old" {...MCU(1220)} mouth="neutral" brow={fl ? 'sad' : 'neutral'} eyes="open" look={-0.4} />}
      fg={<SonnyAdult f={f} uid="l4s" {...MCU(400, 1.3)} back />} fgBlur={3}>
      <Bubble f={f} at={8} text={['Sonny...', 'Al...bert?', '...who?'][fl]} x={1500} y={260} w={260} tail="l" />
    </Sc>
  );
};
const L05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<Dock uid="l5d" f={f} />}
    mid={<><Seat x={900} y={1000} h={760} w={460} c="#6a4a30" /><Capone f={f} uid="l5c" era="old" x={900} y={1000} h={760} back pose={{sit: true, armR: 60, elbR: -40, handR: 'hold', armL: 50, elbL: -40, handL: 'hold'}} />{Ln(`M1060 560 L1600 ${200 + Math.sin(f / 10) * 10}`, '#4a3a2a', 8)}{Ln(`M1600 ${200 + Math.sin(f / 10) * 10} L1640 ${700 + Math.sin(f / 8) * 8}`, '#f6f0e0', 2)}</>}>
    <Word f={f} at={10} t="FISHING" x={460} y={170} s={80} />
  </Sc>
);
const L06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<QuietRoom uid="l6q" f={f} />} blur={3}
    mid={<>
      <Gangster f={f} uid="l6a" x={420} y={1250} h={1000} mouth="smile" eyes="half" pose={{sit: true, armR: 40, elbR: -80, handR: 'hold'}} />
      <Gangster f={f} uid="l6b" x={1500} y={1250} h={1000} mouth="smile" look={-0.6} pose={{sit: true, armL: 40, elbL: -80, handL: 'hold'}} />
      <Capone f={f} uid="l6c" era="old" x={960} y={1250} h={1040} mouth="grin" pose={{sit: true, armL: 60, elbL: -60, handL: 'open', armR: 60, elbR: -60, handR: 'open'}} />
      {R(-200, 860, 2320, 40, '#2e5a3e', 4)}{R(-200, 900, 2320, 600, '#24482f', 4)}<Cards x={960} y={850} s={1.6} />
    </>}>
    <Word f={f} at={T(1.0)} t="YOU WIN!" x={960} y={150} s={80} />
  </Sc>
);
const L07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1100, 540)} base="#3a2a20" bg={<QuietRoom uid="l7q" f={f} />} blur={6}
    mid={<Mirror x={1250} y={540} w={640} h={820} id="l7m"><rect x={800} y={0} width={900} height={1100} fill="#c8b8a0" /><Capone f={f} uid="l7c" era="old" {...CU(1250, 0.8)} mouth="neutral" brow="sad" flip /></Mirror>}
    fg={<Capone f={f} uid="l7b" era="old" {...MCU(420, 1.3)} back />} fgBlur={3}>
    <Arrow f={f} at={T(1.6)} name="THE SCARS" x={1700} y={200} tx={1300} ty={420} />
  </Sc>
);
const L08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06)} base="#2a2018" bg={<Table uid="l8t" c="#4a3a2a" dark="#3a2c1e" />}>
    <div style={{opacity: 1 - pr(f, d - 30, d) * 0.7, filter: `blur(${pr(f, 20, d) * 6}px)`}}>
      <PhotoFrame sepia x={960} y={510} w={1100} h={660} r={-2} caption="France? ...or Brooklyn?">
        <svg width={1100} height={660} viewBox="0 0 1920 1152"><rect width={1920} height={1152} fill="#8a8070" /><path d="M0 700 C400 640 800 760 1200 680 C1500 620 1700 700 1920 660 L1920 1152 L0 1152 Z" fill="#5a4a3a" />{[200, 520, 1340, 1660].map((x, i) => <Silhouette key={i} x={x} y={900} s={1.4} c="#3a3028" hat={false} />)}<Capone f={0} uid="l8c" era="young" x={960} y={1180} h={1060} mouth="smile" /></svg>
      </PhotoFrame>
    </div>
  </Sc>
);
const L09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.16, 960, 470)} bg={<QuietRoom uid="l9q" f={f} dim={pr(f, 0, d) * 0.3} />} blur={12}
    mid={<Capone f={f} uid="l9c" era="old" {...CU(960)} mouth="o" eyes="open" brow="up" look={Math.sin(f / 7) * 0.8} />} />
);
const L10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#2a2420" bg={<Table uid="l10t" c="#6a5a48" dark="#56482e" />}
    mid={<Calendar x={960} y={560} s={2.6} month="JANUARY" day="25" year="1947" r={-3} />} />
);
const L11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2018" bg={<Table uid="l11t" c="#e8e0d0" dark="#d8ccb8" cloth="#e8e0d0" />}
    mid={<g transform="translate(960 700)">
      {R(-360, -160, 720, 240, '#f6e6c8', 5, 30)}{P('M-360 -160 C-300 -100 -240 -170 -180 -110 C-120 -170 -60 -100 0 -150 C60 -100 120 -170 180 -110 C240 -170 300 -100 360 -160 Z', '#f0a0b0', 4)}
      {Array.from({length: 8}).map((_, i) => <g key={i}>{R(-280 + i * 80, -260, 20, 100, ['#f0e0a0', '#a0c8f0', '#f0a0b0'][i % 3], 3)}{f < d - 30 ? <ellipse cx={-270 + i * 80} cy={-282} rx={10} ry={20} fill="#ffcf5a" /> : <path d={`M${-270 + i * 80} -270 q10 -30 -4 -60`} stroke="rgba(200,200,200,0.6)" strokeWidth={5} fill="none" />}</g>)}
      <text x={0} y={-20} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={90} fill="#b8283a">48</text>
    </g>}>
    <Word f={f} at={6} t="8 DAYS LATER" x={960} y={150} s={80} />
  </Sc>
);
const L12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04, 900, 560)} bg={<QuietRoom uid="l12q" f={f} dim={pr(f, 20, 40)} />}
    mid={<><Capone f={f} uid="l12c" era="old" x={760} y={1060} h={860} back pose={{sit: true}} /><Armchair x={760} y={1090} s={0.78} c="#6a3a2a" /></>}>
    <AbsoluteFill style={{background: '#000', opacity: pr(f, 36, d) * 0.8}} />
  </Sc>
);
const L13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Office uid="l13o" />}
    mid={<><g>{P('M560 860 C560 700 1360 700 1360 860 L1400 1200 L520 1200 Z', '#e8e4dc')}{Ln('M700 760 L760 1100 M1100 760 L1180 1100', 'rgba(0,0,0,0.15)', 6)}</g>{R(-700, 1000, 3320, 800, '#3a2a20', 0)}</>}>
    <Tint c="#706060" o={0.6} mode="saturation" />
    <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
    <Word f={f} at={10} t="EMPIRE: GONE" x={960} y={170} s={90} />
  </Sc>
);
const L14: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 520, z: 1.1}, {x: 960, y: 540, z: 1.0})} bg={<Theater uid="l14t" f={f} />} />
);
const L15: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 800, y: 540, z: 1.1}, {x: 1120, y: 540, z: 1.1})} base="#2a2420"
    bg={<>{BIG('#5a4a40')}{Array.from({length: 12}).map((_, i) => <g key={i} transform={`translate(${-400 + (i % 6) * 480} ${260 + Math.floor(i / 6) * 520}) rotate(${(i % 3) - 1 * 3})`}>{R(-200, -240, 400, 480, ['#f0e4c4', '#e8d0a8', '#f6e6c8'][i % 3], 5)}<text x={0} y={-160} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={66} fill={RED}>SCARFACE</text><Silhouette x={0} y={220} s={0.6} c="#2a1a20" /></g>)}</>}>
    <Word f={f} at={T(1.2)} t="THE NAME LIVES ON" x={960} y={540} s={100} />
  </Sc>
);
const L16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a2018" bg={<Table uid="l16t" c="#4a3a2a" dark="#3a2c1e" />}
    mid={<><Ticket x={960} y={560} s={3.2} r={-6} text="NAPLES" />{ARM.torrio({uid: 'l16a', x: 1500, y: 420, ang: 70, s: 1.6, hand: 'open'})}</>}>
    <Word f={f} at={T(1.6)} t="TORRIO'S ANSWER" x={960} y={150} s={80} />
  </Sc>
);
const L17: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 6, 28, eo);
  const drop = t > 0.5;
  return (
    <AbsoluteFill>
      <Memory>
        <Sc cam={push(f, d, 1.04, 1.12, 960, 560)} base="#2a2420" bg={<Table uid="l17t" c="#e8ecec" dark="#d8dcdc" cloth="#e8ecec" />}
          mid={<>
            {ARM.capone({uid: 'l17c', x: 960, y: 1060, ang: 180, s: 2.1, hand: 'open'})}
            {drop ? <g transform={`translate(960 ${lerp(470, 780, Math.min(1, (t - 0.5) * 3))})`}><KeyRing f={f} s={1.5} /></g> : null}
            {ARM.torrio({uid: 'l17t', x: 980, y: lerp(140, drop ? 140 : 260, t), ang: 0, s: 2.0, hand: drop ? 'open' : 'hold', prop: drop ? undefined : inHand(0, <g transform="translate(0 -20)"><KeyRing f={f} s={0.75} /></g>)})}
          </>} />
      </Memory>
    </AbsoluteFill>
  );
};
const L18: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 6), t = pr(f, 0, d);
  return (
    <AbsoluteFill>
      <Memory>
        <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Street uid="l18s" time="day" f={f} laundry={false} shops={['BROOKLYN', 'BAKERY', 'BARBER']} />} blur={3}
          mid={<Torrio f={f} uid="l18t" x={lerp(900, 1100, t)} y={lerp(1060, 940, t)} h={lerp(760, 560, t)} back face={{hairC: '#c8c4c0'}} pose={walkPose(f)} />} />
      </Memory>
      <Word f={f} at={T(1.0)} t="DIED OLD. RICH. FREE." x={960} y={150} s={74} />
    </AbsoluteFill>
  );
};
const L19: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 20, 44, (x) => x * x);
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 580)} base="#140c10" bg={<Table uid="l19t" c="#2a1a24" dark="#20141c" />} shake={f >= 44 && f < 50 ? 8 : 0}
      mid={<Crown x={lerp(960, 1080, t)} y={lerp(560, 720, t)} s={1.5} r={lerp(0, 80, t)} />}>
      {f > 44 ? <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M1000 640 L1060 720 L1020 800 L1100 880" stroke={OL} strokeWidth={8} fill="none" /></svg> : null}
      <Word f={f} at={T(2.0)} t="THE CROWN TOOK EVERYTHING" x={960} y={150} s={64} />
    </Sc>
  );
};
const L20: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.14, 1000, 480)} bg={<Office uid="l20o" />} blur={8}
    mid={<Capone f={f} uid="l20c" era="boss" {...CU(980)} mouth="smile" look={0} />}>
    <Word f={f} at={a(589.2)} t="WOULD YOU?" x={960} y={930} s={130} />
  </Sc>
);
const L21: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #3a2030, #0e0810)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {[560, 960, 1360].map((x, i) => <g key={i} opacity={pr(f, i * 6, i * 6 + 10)}><Silhouette x={x} y={900} s={1.25} c="#1a0e18" hat={i !== 1} /><text x={x} y={560} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={150} fill={GOLD} stroke={OL} strokeWidth={6} paintOrder="stroke">?</text></g>)}
    </svg>
    <Word f={f} at={4} t="WHO SHOULD BE BORN NEXT?" x={960} y={150} s={84} rot={0} />
  </AbsoluteFill>
);
const L22: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill style={{background: '#0a0608', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{textAlign: 'center', opacity: pr(f, 0, 10) * (1 - pr(f, d - 12, d))}}>
      <div style={{fontFamily: '"Pirata One", serif', fontSize: 150, color: '#f2ead8', lineHeight: 1}}>{BRAND.title}</div>
      <div style={{fontFamily: '"Playfair Display", serif', fontSize: 30, letterSpacing: 8, color: '#bfb4a4', marginTop: 10}}>TELL ME IN THE COMMENTS</div>
      <div style={{margin: '40px auto 0', width: 820, background: '#fbf6ea', border: `4px solid ${OL}`, borderRadius: 40, padding: '16px 30px', fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, color: OL, display: 'flex', gap: 16, alignItems: 'center', transform: `scale(${pr(f, 10, 20, eo)})`}}>
        <div style={{width: 46, height: 46, borderRadius: 23, background: RED}} />{typeOn('Next life: ...', f, 22, 1)}
      </div>
    </div>
  </AbsoluteFill>
);

export const ROWS6: [number, React.FC<SP>][] = [
  [465.6, C10], [467.5, P01], [469.7, P02], [471.6, P03], [473.5, P04], [474.4, P05], [476.3, P06], [479.4, P07], [482.6, P08], [484.6, P09],
  [486.5, P10], [488.6, P11], [490.0, P12], [492.4, P13], [494.3, P14], [496.7, P15], [498.6, P16], [500.8, P17], [502.6, P18],
  [505.0, P19], [508.0, P20], [513.6, P21], [515.1, P22], [517.9, P23], [519.4, P24], [521.2, P25], [524.2, P26], [527.9, P27], [530.4, P28],
  [533.0, C11], [534.9, L01], [537.2, L02], [540.0, L03], [542.2, L04], [543.9, L05], [545.3, L06], [547.8, L07], [550.6, L08], [553.4, L09],
  [556.9, L10], [559.4, L11], [562.0, L12], [564.9, L13], [567.7, L14], [569.8, L15], [574.0, L16], [577.4, L17], [580.0, L18], [583.6, L19],
  [586.9, L20], [590.5, L21], [593.0, L22],
];
