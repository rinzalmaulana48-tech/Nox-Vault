// v2 — BAB VIII (Valentine's Day) + BAB IX (The Accountant)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Capone, Torrio, Cop, Gangster, Worker, Reporter, Wilson, Ness, Judge, ArmIn} from '../cap/chars';
import {Envelope, Money, Car, Train, Calendar, Clock, TommyGun, Ledger, Receipt, Barrel, PressCamera, Gavel, Photo, PaperStack, Skyline, StreetLamp} from '../cap/world';
import {Newspaper, Cross} from '../cap/kit';
import {up} from '../v2/tpl';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Tint, Vig, Split, CREAM, RED, GOLD, OL, FONT} from '../v2/core';
import {Street, Office, BigDesk, Pool, Seat, Garage, Treasury, Mansion, HangLamp, CityNight} from '../v2/loc';
import {GarageExt} from '../v2/loc2';
import {Brewery} from '../v2/loc3';
import {Courtroom} from '../v2/loc4';
import {reporterPose, toBody, reach, inHand, held, Book, Board, BroomH, Axe, GavelH, Tape, Bowl, Ladle, KeyRing, broomPose, sitHands, ChairBack, wallPose} from '../v2/hands';
import {Extra} from '../v2/extras';
import {SP, Sc, push, drift, Table, ARM, Doc, Txt, Word, Memory, SpeedLines, WallShadow, typeOn, R, P, Ln, pr, eo, io, lerp, clamp} from '../v2/tpl';

const Columns: React.FC<{uid: string; sign: string; f?: number; snow?: boolean}> = ({uid, sign, f = 0}) => {
  const court = sign.includes('COURT');
  const stone = court ? '#c8bca8' : '#e8e0d0', stone2 = court ? '#b0a48e' : '#cfc6b4';
  return (
    <g>
      <defs><linearGradient id={uid + 's'} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={court ? '#7a8ea4' : '#9ab4c8'} /><stop offset="1" stopColor="#e8e4d8" /></linearGradient></defs>
      {R(-700, -700, 3320, 2480, `url(#${uid}s)`, 0)}
      <Skyline far y={520} c={court ? '#8a94a0' : '#a8b4c0'} seed={uid + 'k'} lit={0} />
      <g transform={court ? 'translate(960 920) scale(0.68) translate(-960 -920)' : undefined}>
      {/* sayap kiri/kanan berjendela */}
      {[[-700, 900], [1760, 900]].map(([x, w], i) => <g key={i}>{R(x, 180, w, 700, stone2, 5)}{R(x, 170, w, 30, stone, 4)}{Array.from({length: 3}).map((_, r) => Array.from({length: 6}).map((__, c) => <g key={r + '-' + c}>{R(x + 50 + c * 150, 240 + r * 190, 70, 120, '#3a4a5a', 3, court ? 0 : 4)}{R(x + 40 + c * 150, 360 + r * 190, 90, 12, stone, 2)}{court ? null : R(x + 40 + c * 150, 224 + r * 190, 90, 14, stone, 2)}</g>))}</g>)}
      {court ? <g>
        {R(560, -120, 800, 160, stone2, 5)}
        <path d="M640 -120 C640 -380 1280 -380 1280 -120 Z" fill="#6a8a7a" stroke={OL} strokeWidth={6} />
        {Array.from({length: 7}).map((_, k) => Ln(`M${700 + k * 86} -130 C${740 + k * 70} -260 ${880 + k * 30} -330 960 -335`, 'rgba(0,0,0,0.18)', 4))}
        {R(940, -420, 40, 90, '#6a8a7a', 4)}<circle cx={960} cy={-430} r={18} fill="#c8a050" stroke={OL} strokeWidth={4} />
        <g transform="translate(960 -40)"><circle r={56} fill="#f4f0e4" stroke={OL} strokeWidth={6} />{Ln('M0 0 L0 -40 M0 0 L28 10', OL, 5)}</g>
      </g> : null}
      {P('M160 260 L960 40 L1760 260 Z', stone, 6)}
      {P('M300 236 L960 74 L1620 236 Z', stone2, 3)}
      <text x={960} y={220} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={54} fill="#5a5040">{sign}</text>
      {R(160, 260, 1600, 60, stone2, 5)}
      {Array.from({length: 26}).map((_, k) => R(170 + k * 61, 300, 30, 14, stone, 2))}
      {R(160, 320, 1600, 480, court ? '#8a7e6a' : '#a89e88', 0)}
      {[0, 1, 2].map((k) => <g key={k}>{R(700 + k * 200, 560, 120, 240, '#3a2a20', 4, 6)}{R(712 + k * 200, 572, 96, 228, '#5a3a24', 2, 4)}</g>)}
      {Array.from({length: 8}).map((_, i) => <g key={i}>{R(230 + i * 200, 320, 90, 480, stone, 5)}{Ln(`M${255 + i * 200} 330 L${255 + i * 200} 790 M${295 + i * 200} 330 L${295 + i * 200} 790`, stone2, 4)}{R(218 + i * 200, 316, 114, 22, stone2, 3)}{R(218 + i * 200, 780, 114, 22, stone2, 3)}</g>)}
      {R(120, 800, 1680, 40, stone2, 5)}{R(60, 840, 1800, 40, '#c8bea8', 5)}{R(0, 880, 1920, 40, '#bfb59e', 5)}
      </g>
      {R(-700, 920, 3320, 900, '#8a8478', 0)}
      {R(-700, 920, 3320, 14, '#a8a294', 2)}
      {/* tiang bendera + lampu + pohon */}
      {R(-120, 200, 14, 720, '#c8c0b0', 3)}<circle cx={-113} cy={196} r={12} fill="#c8a050" stroke={OL} strokeWidth={3} />
      <g transform={`translate(-106 220) skewY(${Math.sin(f / 8) * 4})`}>{Array.from({length: 7}).map((_, k) => R(0, k * 18, 220, 18, k % 2 ? '#f4f0e8' : '#b8283a', 0))}{R(0, 0, 96, 72, '#2a3a6a', 0)}{R(0, 0, 220, 126, 'none', 3)}</g>
      {[100, 1820].map((x, i) => <StreetLamp key={i} x={x} y={920} id={uid + 'sl' + i} on={false} />)}
      {[-420, 2240].map((x, i) => <g key={'t' + i}>{R(x - 14, 640, 28, 280, '#5a3a24', 3)}<circle cx={x} cy={600} r={140} fill="#4a6a3a" stroke={OL} strokeWidth={5} /><circle cx={x - 60} cy={560} r={70} fill="#5a7a46" /></g>)}
    </g>
  );
};
const Typewriter = () => null;

// ---------- BAB VIII ----------
const C8: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="VIII" title="Valentine's Day" />;
const Q01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 470)} bg={<Office uid="q1o" />} blur={12}
    mid={<Capone f={f} uid="q1c" era="boss" {...CU(960)} mouth="frown" brow="angry" eyes="half" />}>
    <AbsoluteFill style={{background: '#000', opacity: 0.3}} />
  </Sc>
);
const Q02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#3a2a2a" bg={<Table uid="q2t" c="#5a3a3a" dark="#4a2e2e" />}
    mid={<Calendar x={960} y={560} s={2.6} month="FEBRUARY" day="14" year="1929" heart r={-3} />} />
);
const Q03: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 500, z: 1.0}, {x: 960, y: 540, z: 1.1})} bg={<GarageExt uid="q3g" f={f} />}>
    <LocTag f={f} text="2122 N. CLARK ST." sub="10:30 AM" at={4} />
  </Sc>
);
const Q04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<GarageExt uid="q4g" f={f} />} blur={2}
    mid={<><Car x={lerp(-300, 760, pr(f, 0, 30, eo))} y={1000} s={1.2} police c="#1d1d26" />{[0, 1].map((i) => <Extra i={i + 336} kind="cop" key={i} f={f + i * 6} uid={'q4c' + i} x={1300 + i * 260} y={1060} h={700} brow="angry" seed={i + 7} pose={{armL: 30, elbL: -80, armR: 30, elbR: -80, handL: 'hold', handR: 'hold'}} />)}</>}>
    <Arrow f={f} at={30} name="NOT REAL COPS" x={1500} y={160} tx={1360} ty={330} />
  </Sc>
);
const Q05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Garage uid="q5g" dark />}
    mid={<>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Extra i={i + 378} kind="gang" key={i} f={f + i * 7} uid={'q5m' + i} x={330 + i * 210} y={930} h={560} back pose={wallPose(i)} />)}</>}
    fg={<><Cop f={f} uid="q5a" {...MCU(120, 1.15)} back /><Cop f={f} uid="q5b" {...MCU(1820, 1.15)} back /></>} fgBlur={3}>
    <Tint c="#3a2a44" o={0.25} />
  </Sc>
);
const Q06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.05, 1.12, 1160, 520)} bg={<GarageExt uid="q6g" f={f} />} shake={[12, 34, 56].some((x) => f >= x && f < x + 4) ? 6 : 0}>
    <FlashW f={f} at={[12, 34, 56]} d={6} o={0.55} c="#fff2c8" />
  </Sc>
);
const Q07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#2a2420" bg={<Table uid="q7t" c="#4a4a4a" dark="#3a3a3a" />}
    mid={<Doc x={960} y={560} w={900} h={700} r={-3} title="CASE No. 1929-214" lines={8} size={50} seed="cs" c="#e8d8b0" />}>
    <Stamp f={f} at={10} x={960} y={600} text="UNSOLVED" size={120} rot={-12} />
  </Sc>
);
const Q08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Mansion uid="q8m" f={f} sunset={false} />} blur={4}
    mid={<><Seat x={960} y={1100} h={1000} w={640} c="#e8d8b0" /><Capone f={f} uid="q8c" era="silk" x={960} y={1100} h={1000} mouth="smile" eyes="half" pose={{sit: true, armL: 20, elbL: -50, armR: 30, elbR: -100, handR: 'cigar'}} /></>}>
    <Word f={f} at={4} t="MIAMI" x={1520} y={180} s={100} rot={5} />
  </Sc>
);
const Q09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#1a1414" bg={<Table uid="q9t" c="#2a2424" dark="#201a1a" />}>
    <Newspaper f={f} at={0} head="MASSACRE!" sub="Seven slain in Clark Street garage" x={960} y={540} rot={-3} w={1100} date="FEB 15, 1929" />
  </Sc>
);
const Q10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Street uid="q10s" time="day" f={f} laundry={false} snow />} blur={4}
    mid={<>{[0, 1, 2].map((i) => <Extra i={i + 181} kind={(['man', 'woman', 'worker'] as const)[i]} key={i} f={f + i * 9} uid={'q10w' + i} x={480 + i * 480} y={1200} h={1000} mouth="o" brow="up" eyes="wide" pose={{armL: 40, elbL: -110, armR: 40, elbR: -110, handL: 'hold', handR: 'hold'}} />)}
      {[0, 1, 2].map((i) => <g key={'p' + i} transform={`translate(${480 + i * 480} 780)`}>{R(-150, -100, 300, 200, '#efe6cf', 4)}<text x={0} y={-30} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={44} fill={OL}>MASSACRE</text></g>)}</>} />
);
const holes = (n: number) => Array.from({length: n}).map((_, k) => {
  const hx = Math.sin(k * 12.9898) * 43758.5453, hy = Math.sin(k * 78.233) * 12543.123;
  const x = 160 + (hx - Math.floor(hx)) * 1600, y = 340 + (hy - Math.floor(hy)) * 340;
  return <g key={'h' + k}><circle cx={x} cy={y} r={13} fill="#120a0a" stroke="#8a6a5a" strokeWidth={5} />{Ln(`M${x - 14} ${y - 10} l-14 -10 M${x + 12} ${y + 8} l16 8 M${x + 4} ${y - 14} l6 -16`, '#2a1814', 3)}</g>;
});
const Q11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Garage uid="q11g" dark />}
    mid={<>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Extra i={i + 378} kind="gang" key={i} f={f + i * 7} uid={'q11m' + i} x={330 + i * 210} y={930} h={560} back pose={wallPose(i)} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const t = pr(f, i * 3, i * 3 + 5, eo); return t > 0 ? <g key={'n' + i} transform={`translate(${330 + i * 210} 260) scale(${t})`}><circle r={44} fill={RED} stroke={OL} strokeWidth={5} /><text y={18} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={54} fill="#f6f0e0">{i + 1}</text></g> : null; })}</>}>
    <Tint c="#3a2a44" o={0.25} />
  </Sc>
);
const Q12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 520)} bg={<Garage uid="q12g" dark />} shake={f < 24 && f % 3 === 0 ? 5 : 0}
    mid={<>{holes(Math.min(22, Math.floor(f * 1.2)))}{Array.from({length: 6}).map((_, k) => { const t = ((f + k * 5) % 30) / 30; return <circle key={k} cx={300 + k * 260} cy={520 - t * 60} r={20 + t * 50} fill="#c8b8a8" opacity={0.35 * (1 - t)} />; })}</>}>
    <Word f={f} at={0} t="1 WALL" x={960} y={160} s={120} />
  </Sc>
);
const Q13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<GarageExt uid="q13g" f={f} />}
    mid={<g transform="translate(1600 300)"><Clock x={0} y={0} s={0.9} t={10.5} /></g>}>
    <Tint c="#ffd8a0" o={0.2} mode="soft-light" />
    <Word f={f} at={0} t="1 MORNING" x={760} y={160} s={110} />
    <LocTag f={f} text="FEBRUARY 14, 1929" sub="10:30 AM" at={2} />
  </Sc>
);
const Q14: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 600, z: 1.1}, {x: 1020, y: 620, z: 1.06})} base="#0e0a0a" bg={<Garage uid="q14g" dark />}
    mid={<>{holes(22)}{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${300 + i * 220 + (i % 2) * 40} ${960 + (i % 3) * 40}) rotate(${(i % 2 ? 1 : -1) * (10 + i * 3)})`}>{P('M-80 0 C-80 -16 80 -16 80 0 C60 14 -60 14 -80 0 Z', '#2e2c34')}{P('M-46 -6 C-46 -64 46 -64 46 -6 Z', '#3a3a40')}{R(-46, -22, 92, 12, '#1d1820', 2)}</g>)}</>}>
    <Tint c="#3a2a44" o={0.3} />
    <Word f={f} at={0} t="7 · 1 · 1" x={960} y={170} s={150} />
    <Stamp f={f} at={8} x={1500} y={330} />
  </Sc>
);
const Q15: React.FC<SP> = ({f, d}) => {
  const days = ['14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25'];
  const i = Math.min(days.length - 1, Math.floor(f / 8));
  return (
    <Sc cam={push(f, d, 1.0, 1.12)} base="#2a2020" bg={<Table uid="q15t" c="#3a2a2a" dark="#2e2020" />}
      mid={<Calendar x={960} y={560} s={2.4} month={i < 10 ? 'FEBRUARY' : 'MARCH'} day={days[i]} year="" r={-3 + (f % 8 < 2 ? 2 : 0)} />}>
      <Word f={f} at={10} t="COUNTDOWN" x={960} y={990} s={90} c={RED} sh={OL} />
    </Sc>
  );
};
const Q16: React.FC<SP> = ({f, d}) => {
  const c = pr(f, 20, 34, eo);
  return (
    <Sc cam={push(f, d, 1.04, 1.14, 960, 470)} bg={<Office uid="q16o" />} blur={12}
      mid={<Capone f={f} uid="q16c" era="boss" {...CU(960)} mouth="frown" brow="sad" eyes="open" look={-0.4} />}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M960 0 L900 220 L1010 380 L930 560 L1050 760 L980 1080" stroke="#f6eee0" strokeWidth={8} fill="none" pathLength={1} strokeDasharray={`${c} 1`} />
        <path d="M960 0 L900 220 L1010 380 L930 560 L1050 760 L980 1080" stroke={OL} strokeWidth={3} fill="none" pathLength={1} strokeDasharray={`${c} 1`} />
      </svg>
    </Sc>
  );
};
const Q17: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Memory>
      <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Office uid="q17o" wall="#3a3a4a" />} blur={8}
        mid={<Torrio f={f} uid="q17t" {...MCU(960)} mouth="talk" brow="up" pose={reach('R', 760 + Math.sin(f / 4) * 14, 330, {hand: 'point'})} />} />
    </Memory>
    <Bubble f={f} at={8} text="Violence is bad for business." x={1400} y={280} w={420} tail="l" />
  </AbsoluteFill>
);
const Q18: React.FC<SP> = ({f, d}) => {
  const fl = [10, 40];
  const v = Math.max(0, ...fl.map((x) => (f >= x && f < x + 6 ? 1 - (f - x) / 6 : 0)));
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 520)} bg={<GarageExt uid="q18g" f={f} />} blur={4}
      mid={<>{[0, 1, 2, 3].map((i) => <Extra i={i + 222} kind="man" key={i} f={f + i * 5} uid={'q18r' + i} x={360 + i * 400} y={1140} h={1000} back pose={i % 2 ? reporterPose(i === 1 ? v : 0, f + i * 9) : {armL: 8, armR: 30, elbR: -110, handR: 'hold'}} />)}</>}>
      <FlashW f={f} at={fl} d={6} o={0.45} />
    </Sc>
  );
};
const Q19: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 520)} base="#140c0c"
    bg={<>{R(-700, -700, 3320, 2480, '#1e1414', 0)}{Array.from({length: 18}).map((_, i) => <g key={i} transform={`translate(${-200 + (i % 6) * 420} ${80 + Math.floor(i / 6) * 300}) rotate(${(i % 3) * 3 - 3})`}>{R(-190, -130, 380, 260, '#d8ccb0', 4)}<text x={0} y={-40} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={44} fill={OL}>{['MASSACRE', 'CAPONE?', 'BLOODBATH', 'OUTRAGE'][i % 4]}</text>{Array.from({length: 4}).map((__, k) => R(-150, 0 + k * 26, 300 * (0.5 + 0.5 * ((i + k) % 3) / 2), 10, '#a89e88', 0))}</g>)}</>}
    mid={<Capone f={f} uid="q19c" era="boss" x={960} y={1080} h={720} back />}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, transparent 30%, rgba(0,0,0,0.7) 80%)'}} />
  </Sc>
);

// ---------- BAB IX ----------
const C9: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="IX" title="The Accountant" />;
const A01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 520)} bg={<Street uid="a1s" time="day" f={f} laundry={false} shops={['POLICE', 'PRECINCT', 'POLICE']} />} blur={6}
    mid={<Cop f={f} uid="a1c" {...MED(960, 1.0)} mouth="frown" brow="up" seed={9} tilt={2} pose={{...reach('L', 190, 840, {hand: 'open'}), ...reach('R', 824, 840, {hand: 'open'}), head: 6}} />}>
    <Bubble f={f} at={6} text="No proof." x={1350} y={250} w={260} tail="l" />
  </Sc>
);
const A02: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 480, z: 1.08}, {x: 960, y: 540, z: 1.0})} bg={<Columns uid="a2c" sign="TREASURY DEPARTMENT" f={f} />}
    mid={<>{[0, 1].map((i) => <Extra i={i + 383} kind="worker" key={i} f={f + i * 9} uid={'a2w' + i} x={500 + i * 900} y={1000} h={420} outfit={undefined} />)}</>}>
    <LocTag f={f} text="U.S. TREASURY" sub="WASHINGTON, D.C." at={6} />
  </Sc>
);
const A03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Treasury uid="a3t" />} blur={8}
    mid={<Wilson f={f} uid="a3w" {...MCU(1220)} mouth="neutral" />}>
    <NameTitle f={f} at={4} text="FRANK J. WILSON" x={460} y={800} size={92} />
  </Sc>
);
const A04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.06, 1.2, 960, 420)} bg={<Treasury uid="a4t" />} blur={12}
    mid={<Wilson f={f} uid="a4w" {...CU(960)} mouth="neutral" />}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 44% 40%, rgba(255,255,255,0.8), transparent 5%)', opacity: pr(f, 14, 20) * (1 - pr(f, 22, 30))}} />
  </Sc>
);
const A05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<Treasury uid="a5t" />}
    mid={<><HangLamp x={960} y={120} id="a5l" /><ChairBack x={960} y={400} w={360} h={420} c="#3a2a20" /><Wilson f={f} uid="a5w" x={960} y={1080} h={860} look={0.3} eyes="half" pose={{sit: true, head: 6, ...reach('L', 360, 1000, {bw: 0.85, hand: 'relax'}), ...reach('R', 700, 960, {bw: 0.85, hand: 'hold', prop: <g transform="rotate(30)"><rect x={-5} y={-80} width={10} height={120} fill="#1d1820" /></g>})}} /><BigDesk uid="a5d" x={960} y={820} w={1200} /><PaperStack x={1240} y={810} n={6} /></>}>
    <Word f={f} at={T(1.6)} t="AN ACCOUNTANT" x={960} y={150} s={84} />
  </Sc>
);
function T(s: number) { return Math.round(s * 30); }
const Adder: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-260 120 L260 120 L220 -100 L-220 -100 Z', '#3a3a42')}
    {Array.from({length: 4}).map((_, r) => Array.from({length: 6}).map((__, c) => <circle key={r + '-' + c} cx={-170 + c * 68} cy={-60 + r * 44} r={18} fill={(r * 6 + c) === (Math.floor(f / 4) % 24) ? '#c8a050' : '#e8e0d0'} stroke={OL} strokeWidth={3} />))}
    {R(-180, -200, 360, 100, '#f6f0e0', 4)}
    <text x={0} y={-130} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={50} fill={OL}>{(Math.floor(f * 137.3) % 99999).toString().padStart(5, '0')}</text>
    {P(`M260 0 L${330} ${-90 + (f % 10 < 5 ? 20 : 0)} L350 ${-80 + (f % 10 < 5 ? 20 : 0)} L280 20 Z`, '#8a8a92')}
  </g>
);
const A06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2420" bg={<Table uid="a6t" c="#5a4a36" dark="#46382a" />}
    mid={<><Adder x={900} y={620} s={1.6} f={f} />{ARM.wilson({uid: 'a6a', x: 1160, y: lerp(360, 400, Math.abs(Math.sin(f / 3))), ang: 30, s: 1.5, hand: 'point'})}</>} />
);
const A07: React.FC<SP> = ({f, d}) => {
  // Ness mengayunkan kapak ke tong; bir menyembur saat kena
  const cyc = (f % 34) / 34;
  const raise = cyc < 0.55 ? eo(cyc / 0.55) : 1 - Math.min(1, (cyc - 0.55) / 0.1);
  const r = lerp(118, -10, raise);
  const gx = lerp(780, 560, raise), gy = lerp(700, 130, raise);
  const rr = (r * Math.PI) / 180, ux = -Math.sin(rr), uy = Math.cos(rr);
  const hitF = f % 34 >= 22 && f % 34 < 30;
  const pose = {...reach('R', gx, gy, {prop: <Axe len={560} />, r, behind: true}), ...reach('L', gx + ux * 150, gy + uy * 150, {hand: 'fist'})};
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Brewery uid="a7b" f={f} />} blur={2} shake={hitF && f % 34 < 25 ? 8 : 0}
      mid={<>
        <Ness f={f} uid="a7n" {...MED(760, 1.0)} mouth={hitF ? 'grin' : 'frown'} brow="angry" pose={pose} />
        <Barrel x={1340} y={1060} s={2.0} label="XXX" />
        {hitF ? Array.from({length: 14}).map((_, i) => { const t = (f % 34 - 22) / 8; const a = -160 + i * 11; return <circle key={i} cx={1300 + Math.cos(a * Math.PI / 180) * 260 * t} cy={780 + Math.sin(a * Math.PI / 180) * 220 * t + 200 * t * t} r={16 - i % 3 * 3} fill="#e0b040" stroke={OL} strokeWidth={3} opacity={1 - t * 0.6} />; }) : null}
        {hitF ? <path d="M1260 800 L1300 760 L1330 810 L1370 770" fill="none" stroke={OL} strokeWidth={6} /> : null}
      </>}>
      <Arrow f={f} at={T(1.0)} name="ELIOT NESS" x={1560} y={170} tx={980} ty={330} />
    </Sc>
  );
};
const A08: React.FC<SP> = ({f, d}) => {
  const fl = [8, 36];
  const v = Math.max(0, ...fl.map((x) => (f >= x && f < x + 6 ? 1 - (f - x) / 6 : 0)));
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Brewery uid="a8b" f={f} />} blur={4}
      mid={<><Ness f={f} uid="a8n" {...MED(960, 1.0)} mouth="grin" pose={{armL: 120, elbL: -20, handL: 'fist'}} />{[0, 1, 2].map((i) => <ellipse key={i} cx={500 + i * 500} cy={1000} rx={200} ry={30} fill="#d8a040" opacity={0.6} />)}</>}
      fg={<><Reporter f={f} uid="a8r1" {...MCU(260, 1.3)} back pose={reporterPose(v, f)} /><Reporter f={f} uid="a8r2" {...MCU(1700, 1.3)} back pose={reporterPose(v, f)} /></>} fgBlur={3}>
      <FlashW f={f} at={fl} d={6} o={0.45} />
      <Word f={f} at={20} t="THE UNTOUCHABLES" x={960} y={150} s={80} />
    </Sc>
  );
};
const A09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.12, 960, 560)} base="#0e1210" bg={<Treasury uid="a9t" night />}
    mid={<><HangLamp x={960} y={120} id="a9l" /><ChairBack x={960} y={400} w={360} h={420} c="#3a2a20" /><Wilson f={f} uid="a9w" x={960} y={1080} h={860} look={Math.sin(f / 5) * 0.5} pose={{sit: true, head: 6, ...reach('L', 360, 1000, {bw: 0.85, hand: 'relax'}), ...reach('R', 680, 990, {bw: 0.85, hand: 'relax'})}} eyes="half" /><BigDesk uid="a9d" x={960} y={820} w={1200} /><PaperStack x={700} y={810} n={8} /><PaperStack x={1240} y={810} n={10} /></>}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(0,0,0,0.6) 80%)'}} />
  </Sc>
);
const A10: React.FC<SP> = ({f, d}) => {
  // Wilson duduk di meja, membaca buku besar; mata menyapu baris demi baris
  const scan = ((f % 20) / 20) * 1.2 - 0.6;
  const wl = {x: 960, y: 1240, h: 1300};
  const [lx, ly] = toBody(wl, 760, 830, true);
  const [rx, ry] = toBody(wl, 1160, 836, true);
  const pose = {sit: true, head: 7, ...reach('L', lx, ly, {bw: 0.85, hand: 'relax'}), ...reach('R', rx, ry, {bw: 0.85, hand: 'relax'})};
  return (
    <Sc cam={push(f, d, 1.04, 1.12, 960, 520)} bg={<Treasury uid="a10t" night />} blur={10}
      mid={<>
        <Wilson f={f} uid="a10w" {...wl} mouth="neutral" look={scan} eyes="half" pose={pose} only="body" />
        {R(200, 820, 1520, 44, '#5a3a24', 4)}{R(220, 864, 1480, 400, '#40281a', 4)}
        <g transform="translate(960 812) scale(1 0.42)"><Book w={300} h={300} c="#3a4a2a" /></g>
        <Wilson f={f} uid="a10w" {...wl} pose={pose} only="arms" />
      </>}>
      <Word f={f} at={6} t="READING." x={960} y={150} s={100} />
    </Sc>
  );
};
const A11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2420" bg={<Table uid="a11t" c="#4a3a28" dark="#3a2c1e" />}
    mid={<><Ledger x={940} y={580} s={3.0} open />{ARM.wilson({uid: 'a11a', x: lerp(1500, 1300, Math.abs(Math.sin(f / 10))), y: 420, ang: 60, s: 1.6, hand: 'point'})}</>}>
    <Word f={f} at={4} t="LEDGERS" x={420} y={160} s={80} />
  </Sc>
);
const A12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2420" bg={<Table uid="a12t" c="#4a3a28" dark="#3a2c1e" />}
    mid={<>{Array.from({length: Math.min(14, Math.floor(f / 3) + 1)}).map((_, i) => <Receipt key={i} x={400 + (i % 7) * 190} y={420 + Math.floor(i / 7) * 330} s={1.4} r={((i * 37) % 20) - 10} amt={['$40,000', '$1,200', '$8,500', '$350', '$12,000', '$640', '$3,100'][i % 7]} />)}</>}>
    <Word f={f} at={4} t="RECEIPTS" x={420} y={160} s={80} />
  </Sc>
);
const A13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2420" bg={<Table uid="a13t" c="#4a3a28" dark="#3a2c1e" />}
    mid={<Doc x={960} y={560} w={1000} h={820} r={2} title="FIRST NATIONAL BANK" lines={0} size={54} seed="bk">
      {['DEPOSIT · A. BROWN · $40,000', 'DEPOSIT · A. BROWN · $25,000', 'WITHDRAWAL · CASH · $30,000', 'DEPOSIT · A. BROWN · $51,000'].map((l, i) => <Txt key={i} x={-420} y={-150 + i * 100} t={typeOn(l, f, i * 12, 0.6)} s={42} font="Fredoka" w={700} anchor="start" c="#2a2024" />)}
      {f > 50 ? <ellipse cx={-180} cy={-160} rx={200} ry={50} fill="none" stroke={RED} strokeWidth={8} /> : null}
    </Doc>}>
    <Word f={f} at={4} t="BANK RECORDS" x={460} y={140} s={70} />
  </Sc>
);
const A14: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 4, 50);
  const pts: [number, number][] = [[400, 300], [1500, 280], [380, 800], [1540, 820], [960, 180]];
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#5a4030" bg={<>{R(-700, -700, 3320, 2480, '#8a6a48', 0)}{Array.from({length: 300}).map((_, i) => <circle key={i} cx={-600 + (i % 30) * 110} cy={-600 + Math.floor(i / 30) * 250} r={5} fill="#6a4e34" />)}</>}
      mid={<>
        {pts.map(([x, y], i) => <path key={'l' + i} d={`M${x} ${y} L960 560`} stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray={`${clamp(t * 5 - i)} 1`} />)}
        {pts.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 4 : -4)})`}>{i < 4 ? <Receipt x={0} y={0} s={1.3} amt={['$40,000', '$25,000', '$51,000', '$12,000'][i]} /> : R(-120, -60, 240, 120, '#f6f0e0', 3)}<circle cx={0} cy={-70} r={12} fill={RED} stroke={OL} strokeWidth={3} /></g>)}
        <g transform="translate(960 560)"><Photo x={0} y={0} w={300} h={360} id="a14p" r={-2}><Capone f={0} uid="a14c" era="boss" x={0} y={1020} h={1200} /></Photo></g>
      </>} />
  );
};
const A15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2018" bg={<Table uid="a15t" c="#2e4a36" dark="#26402e" />}
    mid={<>{Array.from({length: 9}).map((_, i) => <Money key={i} x={500 + (i % 3) * 360} y={500 + Math.floor(i / 3) * 170} s={1.3} n={5} />)}{ARM.silk({uid: 'a15a', x: 1300, y: 380, ang: 60, s: 1.7, hand: 'hold'})}</>}>
    <Word f={f} at={6} t="CASH ONLY" x={960} y={150} s={90} c={GOLD} />
  </Sc>
);
const A16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2018" bg={<Table uid="a16t" c="#4a3a28" dark="#3a2c1e" />}
    mid={<>{[['SILK SUITS', '$5,670'], ['DIAMOND RING', '$50,000'], ['CADILLAC', '$20,000'], ['PALM ISLAND', '$40,000']].map(([k, v], i) => <g key={i} opacity={pr(f, i * 8, i * 8 + 6)}><Doc x={420 + i * 360} y={560 + (i % 2) * 60} w={320} h={420} r={(i % 2 ? 4 : -4)} lines={4} seed={'sp' + i}><Txt x={0} y={-80} t={k} s={34} font="Fredoka" w={700} c="#2a2024" /><Txt x={0} y={150} t={v} s={60} font="Caveat" w={700} c={RED} /></Doc></g>)}</>}>
    <Word f={f} at={30} t="SPENT LIKE A KING" x={960} y={150} s={80} />
  </Sc>
);
const A17: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 0, d - 10);
  return (
    <Sc cam={drift(f, d, {x: 500, y: 560, z: 1.1}, {x: 1400, y: 540, z: 1.1})} base="#2a2018" bg={<Table uid="a17t" c="#4a3a28" dark="#3a2c1e" />}
      mid={<>
        <path d="M-200 700 C200 500 500 800 900 600 C1300 400 1500 700 1900 560" stroke={RED} strokeWidth={10} fill="none" strokeDasharray="30 20" pathLength={1} opacity={1} />
        {Array.from({length: 7}).map((_, i) => <Receipt key={i} x={-100 + i * 300} y={620 + Math.sin(i) * 80} s={1.2} r={i * 7 - 20} amt={'$' + (1000 + i * 3700).toLocaleString('en-US')} />)}
        <g transform="translate(2000 520)"><Photo x={0} y={0} w={300} h={360} id="a17p" r={3}><Capone f={0} uid="a17c" era="boss" x={0} y={1020} h={1200} /></Photo></g>
      </>}>
      <Word f={f} at={20} t="THE TRAIL" x={960} y={150} s={90} />
    </Sc>
  );
};
const A18: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 480, z: 1.08}, {x: 960, y: 540, z: 1.0})} bg={<Columns uid="a18c" sign="FEDERAL COURTHOUSE" f={f} />}>
    <LocTag f={f} text="FEDERAL COURT, CHICAGO" sub="OCTOBER 1931" at={6} />
  </Sc>
);
const A19: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 760, y: 520, z: 1.1}, {x: 1160, y: 520, z: 1.1})} bg={<Courtroom uid="a19c" />} blur={2}
    mid={<>{[0, 1].map((r) => Array.from({length: 6}).map((_, i) => <Extra i={i + 296 + r * 6} kind="man" key={r + '-' + i} f={f + i * 7 + r * 3} uid={'a19j' + r + i} x={180 + i * 300 + r * 150} y={1100 + r * 180} h={800 + r * 100} mouth="neutral" brow={i % 2 ? 'neutral' : 'angry'} pose={{sit: true}} outfit={undefined} />))}{R(-700, 960, 3320, 40, '#7a5038', 4)}{R(-700, 1000, 3320, 600, '#5a3422', 4)}</>}>
    <Word f={f} at={6} t="THE JURY" x={960} y={150} s={80} />
  </Sc>
);
const A20: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.04)} base="#1a1414" bg={<Courtroom uid="a20c" />} blur={12}>
    <AbsoluteFill style={{background: 'rgba(0,0,0,0.45)'}} />
    <Word f={f} at={0} t="MURDER" x={960} y={380} s={140} />
    <Word f={f} at={a(447.4) - 10} t="BOOTLEGGING" x={960} y={640} s={140} />
    <Cross f={f} at={a(446.4)} x={960} y={380} s={300} />
    <Cross f={f} at={a(448.6)} x={960} y={640} s={300} />
  </Sc>
);
const A21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#2a2420" bg={<Table uid="a21t" c="#4a3a28" dark="#3a2c1e" />}
    mid={<Doc x={960} y={560} w={900} h={700} r={-2} title="VERDICT" lines={6} size={60} seed="vd" />}>
    <Stamp f={f} at={2} x={960} y={580} text="GUILTY: TAX EVASION" size={84} rot={-8} />
  </Sc>
);
const A22: React.FC<SP> = ({f, d}) => {
  const hit = 8;
  const raise = f < hit ? 1 - eo(pr(f, 0, hit)) : Math.max(0, Math.sin((f - hit) / 6) * 0.15);
  const ang = 40, sc = 1.8, ax = 1260, ay = 330;
  const r = lerp(-128, -30, raise);
  const gx = ax - 48 * sc * Math.sin(ang * Math.PI / 180), gy = ay + 48 * sc * Math.cos(ang * Math.PI / 180);
  const bx = gx + sc * 265 * Math.sin(-128 * Math.PI / 180), by = gy - sc * 265 * Math.cos(-128 * Math.PI / 180);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1a14" bg={<Table uid="a22t" c="#5a3422" dark="#4a2a1a" />} shake={f >= hit && f < hit + 5 ? 10 : 0}
      mid={<>
        <ellipse cx={bx} cy={by + 62} rx={150} ry={40} fill="#3a1e10" stroke={OL} strokeWidth={5} />
        <path d={`M${bx - 150} ${by + 62} L${bx - 150} ${by + 90} C${bx - 100} ${by + 130} ${bx + 100} ${by + 130} ${bx + 150} ${by + 90} L${bx + 150} ${by + 62}`} fill="#4a2a1a" stroke={OL} strokeWidth={5} />
        <ArmIn uid="a22a" x={ax} y={ay} ang={ang} s={sc} hand="hold" sleeve="#1e1a22" sleeveS="#120e14" cuff="#f0ece0" prop={inHand(ang, <g transform={`rotate(${r})`}><GavelH /></g>)} />
        {f >= hit && f < hit + 6 ? <circle cx={bx} cy={by + 50} r={60 + (f - hit) * 30} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - (f - hit) / 6} /> : null}
      </>}>
      <Word f={f} at={hit} t="11 YEARS" x={960} y={180} s={140} c={CREAM} sh={RED} />
    </Sc>
  );
};
const A23: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 470)} bg={<Courtroom uid="a23c" />} blur={12}
    mid={<Capone f={f} uid="a23c" era="boss" {...CU(960)} hat={false} cigar={false} mouth={f > 40 ? 'smile' : 'o'} brow={f > 40 ? 'neutral' : 'up'} eyes={f > 40 ? 'auto' : 'wide'} />} />
);
const A24: React.FC<SP> = ({f, d}) => {
  const fl = [12, 50, 88];
  const v = Math.max(0, ...fl.map((x) => (f >= x && f < x + 6 ? 1 - (f - x) / 6 : 0)));
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Columns uid="a24c" sign="FEDERAL COURTHOUSE" f={f} />} blur={5}
      mid={<Capone f={f} uid="a24c" era="boss" {...MED(960, 1.0)} mouth="grin" pose={{armR: 150 + Math.sin(f / 5) * 12, elbR: -20, handR: 'open', armL: 6}} />}
      fg={<><Reporter f={f} uid="a24r1" {...MCU(260, 1.3)} back pose={reporterPose(v, f)} /><Reporter f={f} uid="a24r2" {...MCU(1700, 1.3)} back pose={reporterPose(v, f)} /></>} fgBlur={3}>
      <FlashW f={f} at={fl} d={6} o={0.4} />
      <Word f={f} at={60} t="ONE LAST SHOW" x={960} y={150} s={80} />
    </Sc>
  );
};
const A25: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 470)} bg={<Courtroom uid="a25c" />} blur={12}
    mid={<Judge f={f} uid="a25j" {...CU(960)} mouth="talk" brow="angry" />}>
    <Stamp f={f} at={10} x={960} y={900} text="BAIL DENIED" size={90} rot={-6} />
  </Sc>
);
const A26: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 560)} base="#1a1820" bg={<Table uid="a26t" c="#3a3a44" dark="#2e2e36" />}
    mid={<>
      {ARM.capone({uid: 'a26a', x: 820, y: 700, ang: -150, s: 2.0, hand: 'fist'})}
      {ARM.capone({uid: 'a26b', x: 1100, y: 700, ang: 150, s: 2.0, hand: 'fist', flip: true})}
      <g>{[860, 1060].map((x, i) => <ellipse key={i} cx={x} cy={640} rx={70} ry={40} fill="none" stroke="#c8ccd4" strokeWidth={16} />)}{Ln('M930 640 L990 640', '#c8ccd4', 12)}</g>
    </>} />
);
const A27: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 540, z: 1.05}, {x: 1040, y: 540, z: 1.05})} bg={<><CityNight uid="a27c" dusk /><rect x={-700} y={860} width={3320} height={900} fill="#1a1420" /></>} pbg={0.4}
    mid={<><Train x={lerp(900, 2300, pr(f, 0, d))} y={900} s={1.1} f={f} cars={4} />{R(-700, 920, 3320, 30, '#2a2430', 3)}</>}>
    <Word f={f} at={10} t="SOUTH" x={1500} y={170} s={100} />
  </Sc>
);

export const ROWS5: [number, React.FC<SP>][] = [
  [361.8, C8], [363.7, Q01], [365.3, Q02], [367.9, Q03], [369.4, Q04], [371.8, Q05], [373.9, Q06], [376.5, Q07], [378.4, Q08], [379.9, Q09], [382.3, Q10],
  [385.0, Q11], [386.0, Q12], [387.0, Q13], [388.2, Q14], [390.6, Q15], [394.4, Q16], [396.5, Q17], [398.6, Q18], [401.2, Q19],
  [404.1, C9], [406.0, A01], [407.4, A02], [410.8, A03], [412.6, A04], [414.2, A05], [416.6, A06], [417.4, A07], [420.6, A08], [422.8, A09], [425.4, A10],
  [426.8, A11], [429.0, A12], [431.0, A13], [433.6, A14], [436.0, A15], [438.6, A16], [440.4, A17], [442.7, A18], [445.0, A19], [446.0, A20], [449.8, A21],
  [451.3, A22], [452.8, A23], [455.0, A24], [459.8, A25], [462.0, A26], [463.7, A27],
];
