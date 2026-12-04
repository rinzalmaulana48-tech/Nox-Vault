// v2 — COLD OPEN + BAB I (BROOKLYN). Tiap shot 1.5–3.5 dtk, bahasa kamera ala referensi.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Capone, Mayor, Cop, Reporter, Wilson, Gangster, Father, Mother, Teacher, Worker, SonnyKid, Sister} from '../cap/chars';
import {Envelope, Money, Receipt, PaperStack, Calendar, Crib, BarberChair, SewingMachine, PressCamera, Photo, Palm, Phone, DeskLamp, Ledger, Knife} from '../cap/world';
import {Cross} from '../cap/kit';
import {up} from '../cap/shots1';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Tint, Vig, CREAM, RED, OL, FONT} from './core';
import {CityNight, Street, Office, BigDesk, Garage, Cell, Treasury, Mansion, QuietRoom, Armchair, HangLamp, Seat, Pool} from './loc';
import {Flat, Barbershop, Classroom, SchoolDesk, GarageExt} from './loc2';
import {phoneEar, Scissors, Comb, Fabric, Singer, Pen, Receiver, EnvelopeH, PressCam, FlashGun, sitHands, ChairBack, wallPose} from './hands';
import {Extra} from './extras';
import {EnvPass} from './tpl';
import {reporterPose, toBody, reach, inHand, held, Book, Board, BroomH, Axe, GavelH, Tape, Bowl, Ladle, KeyRing, broomPose} from './hands';
import {SP, Sc, push, drift, Table, ARM, Doc, Txt, Word, Memory, SpeedLines, WallShadow, R, P, Ln, pr, eo, io, lerp, clamp} from './tpl';

const T = (s: number) => Math.round(s * 30);

// ---------- COLD OPEN ----------
const O01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 470, z: 1.18}, {x: 1000, y: 520, z: 1.06})} base="#120a1c"
    bg={<><CityNight uid="o1c" /></>} pbg={0.3}
    mid={<Street uid="o1s" time="night" f={f} shops={['DRUGS', 'CIGARS', 'DINER']} />}>
    <LocTag f={f} text="CHICAGO" sub="1929" at={6} />
  </Sc>
);
const O02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Office uid="o2o" />} blur={7}
    mid={<Capone f={f} uid="o2c" era="boss" {...MCU(1220)} mouth={f > 14 ? 'smile' : 'neutral'} look={-0.3} pose={{armL: 6, armR: 6}} />}>
    <NameTitle f={f} at={8} text="AL CAPONE" x={420} y={800} />
  </Sc>
);
const O03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 520)} bg={<Office uid="o3o" wall="#3a4a44" night={false} />} blur={5}
    mid={<><Mayor f={f} uid="o3m" {...MED(820, 1.05)} mouth="talk" seed={3} pose={phoneEar('R', {bw: 1.08})} /><BigDesk uid="o3d" x={900} y={880} w={1500} /></>}>
    <Bubble f={f} at={10} text="Yes, Mr. Capone." x={1250} y={300} w={420} tail="l" />
  </Sc>
);
const O04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#3a2418" bg={<Table uid="o4t" />}
    mid={<EnvPass t={pr(f, 2, d - 8, io)} giver="capone" taker="cop" uid="o4" />} />
);
const O05: React.FC<SP> = ({f, d}) => {
  const fl = [8, 30, 52];
  const v = Math.max(0, ...fl.map((a) => (f >= a && f < a + 6 ? 1 - (f - a) / 6 : 0)));
  return (
    <Sc cam={push(f, d, 1.0, 1.05)} bg={<Street uid="o5s" time="night" f={f} shops={['CITY HALL', 'COURT', 'BANK']} laundry={false} />} blur={6}
      mid={<Capone f={f} uid="o5c" era="boss" {...MED(1100, 1.0)} mouth="grin" pose={{armL: 40, elbL: -30, handL: 'open', armR: 6}} />}
      fg={<><Reporter f={f} uid="o5r1" {...MCU(300, 1.3)} back pose={reporterPose(v, f)} /><g><Reporter f={f} uid="o5r2" {...MCU(1780, 1.2)} back pose={reporterPose(v, f)} /></g></>} fgBlur={3}>
      <FlashW f={f} at={fl} d={6} o={0.55} />
    </Sc>
  );
};
const O06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 470)} bg={<Street uid="o6s" time="night" f={f} laundry={false} />} blur={12}
    mid={<Capone f={f} uid="o6c" era="boss" {...CU(980)} mouth="grin" look={0.5} />}>
    <FlashW f={f} at={[10, 40]} d={6} o={0.5} />
  </Sc>
);
const O07: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 500, z: 1.0}, {x: 960, y: 540, z: 1.12})} bg={<GarageExt uid="o7g" f={f} />}>
    <LocTag f={f} text="2122 N. CLARK ST." sub="CHICAGO" at={6} />
  </Sc>
);
const O08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} bg={<Garage uid="o8g" dark />}
    mid={<>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Extra i={i + 55} kind="gang" key={i} f={f + i * 7} uid={'o8m' + i} x={330 + i * 210} y={980} h={640 + (i % 3) * 20} back pose={wallPose(i)} />)}</>}>
    <Tint c="#3a2a44" o={0.25} />
  </Sc>
);
const O09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 470)} bg={<Office uid="o9o" />} blur={12}
    mid={<Capone f={f} uid="o9c" era="boss" {...CU(960)} mouth="neutral" brow="angry" eyes="half" />}>
    <AbsoluteFill style={{background: '#000', opacity: pr(f, 0, 60) * 0.45}} />
  </Sc>
);
const O10: React.FC<SP> = ({f, d}) => {
  const k = 760 / 1736;
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 900, 560)} bg={<Cell uid="o10x" alc={false} light={0.6} />}
      mid={<><Seat x={820} y={1000} h={760} w={520} c="#4a4a52" /><Capone f={f} uid="o10c" era="prisonAtl" x={820} y={1000} h={760} eyes="half" brow="sad" mouth="frown" pose={{sit: true, ...sitHands('clasp')}} /></>}>
      <Tint c="#203048" o={0.25} />
    </Sc>
  );
};
const O11: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.05)} bg={<Street uid="o11s" time="night" f={f} laundry={false} />} blur={5}
    mid={<>{[0, 1, 2].map((i) => <Extra i={i + 202} kind="gang" key={i} f={f + i * 9} uid={'o11g' + i} x={600 + i * 360} y={1060} h={900} mouth={i === 1 ? 'grin' : 'neutral'} brow="angry" pose={{armL: 6, armR: i === 1 ? 50 : 6, elbR: -60}} />)}</>}>
    <Cross f={f} at={a(24.3)} x={960} y={520} s={420} />
  </Sc>
);
const O12: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.05)} bg={<Street uid="o12s" time="night" f={f} laundry={false} shops={['POLICE', 'PRECINCT', 'POLICE']} />} blur={5}
    mid={<>{[0, 1, 2].map((i) => <Extra i={i + 244} kind="cop" key={i} f={f + i * 5} uid={'o12c' + i} x={600 + i * 360} y={1060} h={900} seed={i + 2} pose={{armL: 6, armR: 6}} />)}</>}>
    <Cross f={f} at={a(25.9)} x={960} y={520} s={420} />
  </Sc>
);
const O13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 1020, 520)} bg={<Treasury uid="o13t" night />} blur={6}
    mid={<>
      <HangLamp x={1080} y={-40} id="o13l" />
      <ChairBack x={1080} y={600} w={640} h={700} c="#3a2a20" />
      <Wilson f={f} uid="o13w" {...MCU(1080)} mouth="neutral" eyes={f % 70 < 4 ? 'closed' : 'open'} look={0.3} pose={{armL: 8, elbL: -40, armR: 8, elbR: -40}} />
      {R(-200, 980, 2400, 200, '#5a3a24', 5)}<PaperStack x={760} y={990} n={7} /><DeskLamp x={1500} y={990} id="o13dl" s={1.2} />
    </>}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 54% 30%, rgba(255,255,255,0.5), transparent 6%)', opacity: pr(f, 20, 26) * (1 - pr(f, 28, 36))}} />
  </Sc>
);
const O14: React.FC<SP> = ({f, d}) => {
  const n = Math.min(6, Math.floor(f / 14) + 1);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#2a2018" bg={<Table uid="o14t" c="#5a4a36" dark="#46382a" />}
      mid={<>
        <Ledger x={560} y={600} s={1.6} r={-6} open />
        {Array.from({length: n}).map((_, i) => <Receipt key={i} x={1180 + (i % 2) * 30} y={560 - i * 14} s={1.6} r={-8 + i * 4} amt={['$1,200', '$8,500', '$350', '$12,000', '$640', '$3,100'][i]} />)}
        {ARM.wilson({uid: 'o14a', x: 1220, y: lerp(300, 460, pr(f, 0, 12, eo)), ang: 0, s: 1.6, hand: 'open'})}
      </>} />
  );
};
const O15: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 520, z: 1.0}, {x: 980, y: 540, z: 1.1})} bg={<Mansion uid="o15m" f={f} />}>
    <LocTag f={f} text="PALM ISLAND" sub="MIAMI BEACH · 1947" at={6} />
  </Sc>
);
const O16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 900, 560)} bg={<QuietRoom uid="o16q" f={f} />}
    mid={<><Capone f={f} uid="o16c" era="old" x={760} y={1060} h={860} back pose={{sit: true, head: Math.sin(f / 30) * 3}} /><Armchair x={760} y={1090} s={0.78} c="#6a3a2a" /></>} />
);
const O17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#3a2a1a" bg={<Table uid="o17t" c="#8a6a4a" dark="#6a4e36" />}
    mid={<>
      {ARM.robe({uid: 'o17a', x: 1060, y: 700, ang: 170, s: 1.7, hand: 'hold', prop: <g transform="rotate(-170)"><Photo x={0} y={-260} w={360} h={260} id="o17p" sepia caption="Sonny"><SonnyKid f={0} uid="o17k" x={0} y={330} h={420} mouth="smile" /></Photo></g>})}
    </>} />
);
const O18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 480)} bg={<QuietRoom uid="o18q" f={f} />} blur={12}
    mid={<Capone f={f} uid="o18c" era="old" {...CU(960)} mouth="neutral" brow="sad" eyes={f > 30 ? 'half' : 'open'} look={0.6} />}>
    <Bubble f={f} at={18} text="...Al-bert?" x={1450} y={240} w={300} tail="l" size={32} />
  </Sc>
);
const O19: React.FC<SP> = ({f, d}) => {
  const o = pr(f, 0, 10) * (1 - pr(f, d - 6, d));
  return (
    <AbsoluteFill style={{background: '#0a0608', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: o, textAlign: 'center', transform: `scale(${1 + f * 0.002})`}}>
        <div style={{fontFamily: '"Playfair Display", serif', fontSize: 34, letterSpacing: 10, color: '#bfb4a4'}}>IF YOU HAD BEEN BORN AS</div>
        <div style={{fontFamily: '"Pirata One", serif', fontSize: 170, color: '#f2ead8', lineHeight: 1.05}}>Al Capone</div>
        <div style={{fontFamily: '"Playfair Display", serif', fontSize: 26, letterSpacing: 6, color: RED, marginTop: 6}}>1899 — 1947</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- BAB I: BROOKLYN ----------
const C1: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="I" title="Brooklyn" />;
const B01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.12}, {x: 1020, y: 540, z: 1.04})} bg={<Street uid="b1s" time="day" f={f} shops={['BAKERY', 'BARBER', 'SALUMERIA']} />}
    mid={<>{[1, 4, 0, 3, 2, 5].map((i) => {
      const dir = i % 2 ? -1 : 1, x0 = [80, 1820, 520, 1420, -120, 2060][i], sp = 2.4 + (i % 3) * 0.6;
      return <Extra key={i} i={i + 11} kind={(['worker', 'woman', 'man', 'kid', 'worker', 'woman'] as const)[i]} f={f} uid={'b1e' + i} x={x0 + dir * f * sp} y={960 + (i % 3) * 45} h={(i === 3 ? 470 : 560) + (i % 3) * 45} walk={0.9 + (i % 3) * 0.15} />;
    })}</>}>
    <LocTag f={f} text="BROOKLYN" sub="NEW YORK · 1899" at={6} />
  </Sc>
);
const B02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 600)} bg={<Flat uid="b2f" f={f} />}
    mid={<>
      {[0, 1, 2, 3, 4].map((i) => <Extra i={i + 341} kind="kid" key={i} f={f + i * 11} uid={'b2k' + i} x={360 + i * 300} y={1180} h={760 - (i % 2) * 60} back  face={{hat: 'none'}} />)}
      {R(140, 820, 1640, 50, '#8a5a3a', 4)}{R(160, 870, 1600, 400, '#6a4026', 4)}
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={360 + i * 300} cy={820} rx={70} ry={18} fill="#e8e0d0" stroke={OL} strokeWidth={3} />)}
      <Mother f={f} uid="b2m" x={1640} y={1080} h={900} mouth="talk" pose={{armL: 40, elbL: -70, handL: 'hold'}} />
    </>} />
);
const B03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.05, 1.15, 960, 520)} bg={<Barbershop uid="b3b" f={f} />} blur={4}
    mid={<BarberChair x={960} y={1060} s={2.3} />}>
    <Vig o={0.4} />
  </Sc>
);
const pin = (x: number, y: number, node: React.ReactNode, id: string, r = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {R(-150, -130, 300, 260, '#f6f0e0', 4)}{R(-130, -110, 260, 200, '#c8bca0', 3)}
    <g clipPath={`url(#${id})`}><defs><clipPath id={id}><rect x={-130} y={-110} width={260} height={200} /></clipPath></defs>{node}</g>
    <circle cx={0} cy={-120} r={14} fill={RED} stroke={OL} strokeWidth={3} />
  </g>
);
const B04: React.FC<SP> = ({f, d, a}) => (
  <>
    <Sc cam={push(f, d, 1.0, 1.04)} base="#9a8466" bg={<Flat uid="b4f" />} blur={3}
      mid={<>
        {R(260, 160, 1400, 560, '#a8784a', 6, 8)}{R(290, 190, 1340, 500, '#c8a070', 3)}
        {pin(560, 440, <>{P('M-110 30 L110 30 L90 10 L-90 10 Z', '#c8c0b0', 3)}{P('M-60 12 C-60 -70 60 -70 60 12 Z', '#c8c0b0', 3)}{R(-60, -6, 120, 18, '#2a2024', 0)}</>, 'b4a', -4)}
        {pin(960, 440, <>{R(-100, -40, 200, 110, '#f4ead8', 3)}{P('M-115 -36 L0 -100 L115 -36 Z', '#c86a4a', 3)}{R(-20, 20, 40, 50, '#6a3a2a', 3)}</>, 'b4b', 3)}
        {pin(1360, 440, <><circle cx={0} cy={10} r={70} fill="#e8b996" stroke={OL} strokeWidth={4} />{Ln('M20 -20 L44 30 M34 -24 L56 24 M8 -10 L28 40', '#a8483a', 6)}</>, 'b4c', -3)}
      </>}>
      <Cross f={f} at={a(52.6)} x={560} y={440} s={260} />
      <Cross f={f} at={a(53.6)} x={960} y={440} s={260} />
      <Cross f={f} at={a(54.6)} x={1360} y={440} s={260} />
    </Sc>
  </>
);
const B05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 500)} bg={<Flat uid="b5f" />} blur={8}
    mid={<Crib x={900} y={1020} s={3.2} f={f} />}>
    <Bubble f={f} at={6} text="Not yet." x={1300} y={260} w={300} tail="l" />
  </Sc>
);
const B06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#4a3a2a" bg={<Table uid="b6t" c="#7a5a3a" dark="#5e4428" />}
    mid={<Calendar x={960} y={560} s={2.6} month="JANUARY" day="17" year="1899" r={-3} />} />
);
const family = (f: number) => (
  <svg width={1100} height={700} viewBox="0 0 1920 1222">
    <rect width={1920} height={1222} fill="#b8a888" />
    <Father f={0} uid="fpF" x={760} y={1500} h={1400} mouth="neutral" />
    <Mother f={0} uid="fpM" x={1160} y={1500} h={1320} mouth="neutral" />
    {Array.from({length: 9}).map((_, i) => <Extra i={i + 284} kind="kid" key={i} f={i * 13} uid={'fpk' + i} x={160 + i * 200} y={1222 + 40} h={560 + (i % 3) * 50 - (i === 8 ? 140 : 0)} mouth={i === 3 ? 'grin' : 'neutral'} face={{hairC: i === 3 ? '#2a2024' : '#3a2a24'}} />)}
  </svg>
);
const B07: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.04)} base="#2a1c14" bg={<Table uid="b7t" c="#5a3a26" dark="#46301e" />}>
    <PhotoFrame sepia x={960} y={520} w={1100} h={700} r={-2} caption="the Capones, 1905">{family(f)}</PhotoFrame>
    <Arrow f={f} at={a(58.2)} name="YOU" x={560} y={140} tx={720} ty={600} size={56} />
    <Word f={f} at={a(60.6)} t="4 OF 9" x={1560} y={160} s={90} />
  </Sc>
);
const B08: React.FC<SP> = ({f, d, a}) => {
  const snip = 0.5 + 0.5 * Math.sin(f * 1.3);
  const fall = (n: number, x0: number, y0: number, sp: number) => Array.from({length: n}).map((_, i) => {
    const t = ((f * sp + i * 37) % 120) / 120;
    return <path key={i} d={`M${x0 + ((i * 53) % 90) - 45 + Math.sin(t * 9 + i) * 14} ${y0 + t * 420} l${6 + (i % 3) * 3} ${4 + (i % 2) * 5}`} stroke="#2e2224" strokeWidth={3} opacity={1 - t} />;
  });
  if (f < 42) {
    // ayah berdiri di belakang kursi, gunting & sisir benar-benar di rambut pelanggan
    const fa = {x: 1150, y: 1480, h: 1400};
    const head = (X: number, Y: number) => toBody(fa, X, Y);
    const [sx, sy] = head(740 + Math.sin(f / 4) * 14, 470);
    const [cx, cy] = head(930, 540 + Math.sin(f / 3) * 16);
    const pose = {...reach('L', sx, sy, {bw: 0.92, prop: <Scissors o={snip} s={0.9} />, r: -150}), ...reach('R', cx, cy, {bw: 0.92, prop: <Comb s={0.9} />, r: 90})};
    return (
      <Sc cam={push(f, d, 1.0, 1.06, 900, 560)} bg={<Barbershop uid="b8b" f={f} />} blur={4}
        mid={<>
          <Father f={f} uid="b8f" {...fa} mouth="smile" look={-0.6} pose={pose} only="body" />
          <BarberChair x={810} y={1430} s={2.0} />
          <Worker f={f} uid="b8w" x={810} y={1520} h={1300} mouth="neutral" eyes="closed" face={{hat: 'none'}} pose={{sit: true, armL: 2, armR: 2}} />
          <path d="M690 700 C620 780 580 1000 590 1190 L1030 1190 C1040 1000 1000 780 930 700 C880 670 740 670 690 700 Z" fill="#f4f2ee" stroke={OL} strokeWidth={5} />
          {Ln('M690 680 C680 820 680 960 690 1080 M930 680 C940 820 940 960 930 1080', '#d8d4cc', 4)}
          {fall(10, 800, 560, 2.2)}
          <Father f={f} uid="b8f" {...fa} pose={pose} only="arms" />
        </>}>
        <Arrow f={f} at={a(63.3)} name="GABRIELE" x={1640} y={170} tx={1220} ty={330} />
      </Sc>
    );
  }
  // insert: gunting memotong rambut, potongan rambut berjatuhan
  const g = f - 42;
  return (
    <Sc cam={push(g, d - 42, 1.04, 1.1, 960, 540)} base="#3a2a22" bg={<Barbershop uid="b8i" f={f} />} blur={9}
      mid={<>
        <Worker f={f} uid="b8wc" {...CU(900, 1.0)} mouth="neutral" eyes="closed" face={{hat: 'none'}} />
        {fall(16, 760, 330, 3)}
        {ARM.father({uid: 'b8ia', x: 430 + Math.sin(g / 5) * 24, y: 300, ang: -110, s: 1.6, hand: 'hold', prop: <g transform="translate(0 48) rotate(110) rotate(160)"><Scissors o={snip} s={1.5} /></g>})}
        {ARM.father({uid: 'b8ib', x: 1290, y: 210 + Math.sin(g / 4) * 14, ang: 120, s: 1.6, hand: 'hold', prop: <g transform="translate(0 48) rotate(-120) scale(-1 1)"><Comb s={1.5} /></g>})}
      </>} />
  );
};
const B09: React.FC<SP> = ({f, d, a}) => {
  // ibu duduk di balik mesin jahit; kedua tangan mendorong kain ke bawah jarum
  if (f < 62) {
    const mo = {x: 960, y: 1200, h: 1150};
    const pu = Math.sin(f / 6) * 8;
    const [lx, ly] = toBody(mo, 880 + pu, 800, true);
    const [rx, ry] = toBody(mo, 1046 + pu, 796, true);
    const pose = {sit: true, ...reach('L', lx, ly, {bw: 0.86, hand: 'relax'}), ...reach('R', rx, ry, {bw: 0.86, hand: 'relax'})};
    const M = 'translate(960 830) scale(0.82)';
    return (
      <Sc cam={push2(f, d)} bg={<Flat uid="b9f" night f={f} />} blur={3}
        mid={<>
          <Seat x={960} y={1200} h={1150} w={420} />
          <Mother f={f} uid="b9m" {...mo} mouth="neutral" eyes="half" look={0.1} pose={pose} only="body" />
          {R(300, 850, 1320, 44, '#7a4a2c', 4)}{R(320, 894, 1280, 420, '#5a3420', 4)}
          <g transform={M}><Singer f={f} part="bed"><g transform="translate(0 -18) scale(1 0.32)"><Fabric f={f} w={520} c="#b85a5a" /></g></Singer></g>
          <Mother f={f} uid="b9m" {...mo} pose={pose} only="arms" />
          <g transform={M}><Singer f={f} part="top" /></g>
        </>}>
        <Arrow f={f} at={a(65.8)} name="TERESA" x={420} y={190} tx={880} ty={300} />
      </Sc>
    );
  }
  // insert: jarum naik-turun, kain bergerak, kedua tangan menuntun kain
  const g = f - 62;
  return (
    <Sc cam={push(g, d - 62, 1.02, 1.08, 960, 560)} base="#2a1a14"
      bg={<Flat uid="b9fi" night f={f} />} blur={8}
      mid={<>
        <g transform="translate(760 930) scale(1.8)"><Singer f={f * 1.4} part="bed"><g transform="translate(0 -18) scale(1 0.4)"><Fabric f={f * 1.4} w={760} c="#b85a5a" /></g></Singer></g>
        {ARM.mother({uid: 'b9ia', x: 560 + Math.sin(g / 6) * 12, y: 930, ang: 170, s: 1.25, hand: 'open'})}
        {ARM.mother({uid: 'b9ib', x: 960 + Math.sin(g / 6) * 12, y: 934, ang: -170, s: 1.25, hand: 'open', flip: true})}
        <g transform="translate(760 930) scale(1.8)"><Singer f={f * 1.4} part="top" /></g>
      </>} />
  );
};
const push2 = (f: number, d: number) => push(f, d, 1.0, 1.06, 960, 560);
const B10: React.FC<SP> = ({f, d}) => {
  const n = Math.min(5, Math.floor(f / 8));
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#3a2a1a" bg={<Table uid="b10t" c="#6a4a30" dark="#54381f" />}
      mid={<>
        {ARM.mother({uid: 'b10a', x: 980, y: 700, ang: 180, s: 1.9, hand: 'open'})}
        {Array.from({length: n}).map((_, i) => <g key={i}><circle cx={940 + (i % 3) * 44} cy={622 + Math.floor(i / 3) * 34} r={30} fill="#c8a050" stroke={OL} strokeWidth={4} /><text x={940 + (i % 3) * 44} y={632 + Math.floor(i / 3) * 34} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={26} fill="#6a4a20">¢</text></g>)}
      </>}>
      <Word f={f} at={34} t="EVERYBODY WORKS" x={960} y={170} s={84} />
    </Sc>
  );
};
const B11: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 5);
  return (
    <Sc cam={drift(f, d, {x: 820, y: 560, z: 1.12}, {x: 1060, y: 560, z: 1.12})} bg={<Street uid="b11s" time="day" f={f} />}
      mid={<>
        <Capone f={f} uid="b11c" era="kid" x={700 + f * 3} y={1000} h={640} mouth="grin" pose={{armL: 30, elbL: -100, handL: 'hold', armR: 12 + w * 14, legL: w * 14, legR: -w * 14, propL: up('L', 30, -100, <g>{R(-60, -40, 120, 150, '#f0e8d4', 3)}{Ln('M-40 -10 L40 -10 M-40 20 L40 20', '#8a7a60', 6)}</g>)}} />
        <SonnyKid f={f} uid="b11k" x={1500} y={1000} h={500} pose={{armL: 60, elbL: -80, armR: 60, elbR: -80, handL: 'hold', handR: 'hold', sit: true}} />
      </>}>
      <Bubble f={f} at={10} text="EXTRA! EXTRA!" x={760} y={330} w={340} tail="b" size={30} />
    </Sc>
  );
};
const B12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Street uid="b12s" time="day" f={f} laundry={false} />} blur={4}
    mid={<>
      <SonnyKid f={f} uid="b12a" x={560} y={1020} h={560} mouth="open" brow="up" />
      <Capone f={f} uid="b12c" era="kid" x={960} y={1060} h={820} mouth={f % 30 < 15 ? 'grin' : 'open'} pose={{armL: 50, elbL: -110, handL: 'fist', armR: 8, bob: Math.abs(Math.sin(f / 4)) * 14}} />
      <SonnyKid f={f + 9} uid="b12b" x={1380} y={1020} h={540} mouth="smile" />
    </>} />
);
const B13: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 4, 12, eo);
  return (
    <Sc cam={{x: 960, y: 540, z: lerp(1, 1.18, k)}} base="#6a5a4a" bg={<Street uid="b13s" time="day" f={f} laundry={false} />} blur={14} shake={f > 10 && f < 18 ? 14 : 0}
      mid={ARM.kid({uid: 'b13a', x: 960, y: lerp(1200, 620, k), ang: 180, s: lerp(1.6, 2.4, k), hand: 'fist'})}>
      {f > 10 && f < 22 ? <SpeedLines f={f} o={0.4} /> : null}
    </Sc>
  );
};
const B14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<Classroom uid="b14c" />}
    mid={<>
      <Teacher f={f} uid="b14t" x={1380} y={1000} h={720} mouth="talk" pose={{armR: 120, elbR: -10, handR: 'point'}} />
      {[0, 1, 2].map((i) => <g key={i}><SonnyKid f={f + i * 5} uid={'b14k' + i} x={340 + i * 400} y={1420} h={820} back /><SchoolDesk x={340 + i * 400} y={1100} s={1.2} /></g>)}
    </>}>
    <AbsoluteFill />
  </Sc>
);
const B15: React.FC<SP> = ({f, d}) => {
  // duduk di bangku sekolah, kepala bertopang tangan, tertidur
  const cp = {x: 760, y: 1240, h: 1150};
  const pose = {sit: true, head: 12, ...reach('R', 640, 300, {bend: 'in', hand: 'fist'}), ...reach('L', 300, 1000, {hand: 'relax'})};
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 900, 560)} bg={<Classroom uid="b15c" />} blur={5}
      mid={<><ChairBack x={760} y={560} w={330} h={380} c="#7a5030" /><Capone f={f} uid="b15c" era="teen" {...cp} mouth="neutral" eyes="closed" brow="neutral" pose={pose} only="body" /><SchoolDesk x={760} y={1060} s={2.0} /><Capone f={f} uid="b15c" era="teen" {...cp} pose={pose} only="arms" /></>}>
      <Bubble f={f} at={12} text="Zzz..." x={1100} y={300} w={200} tail="l" size={30} />
    </Sc>
  );
};
const B16: React.FC<SP> = ({f, d, a}) => {
  const hit = a(80.9);
  // Capone remaja menarik tinju lalu memukul; guru terhuyung kaget
  const te = {x: 640 - (f > hit ? 60 * pr(f, hit, hit + 8, eo) : 0), y: 180 + 1500, h: 1500};
  const cp = {x: 1330, y: 180 + 1500, h: 1500, flip: true};
  const k = f < hit - 3 ? pr(f, 0, hit - 3, eo) : 1;
  const [fx, fy] = f < hit - 3 ? toBody(cp, lerp(1200, 1150, k), lerp(560, 430, k)) : toBody(cp, lerp(1150, 620, pr(f, hit - 3, hit, eo)), lerp(430, 370, pr(f, hit - 3, hit, eo)));
  const pose = {...reach('R', fx, fy, {bend: 'in', hand: 'fist'}), armL: 14, elbL: -30};
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 980, 540)} bg={<Classroom uid="b16c" />} blur={5} shake={f >= hit && f < hit + 8 ? 18 : 0}
      mid={<>
        <Teacher f={f} uid="b16t" {...te} mouth={f > hit ? 'o' : 'talk'} brow={f > hit ? 'up' : 'angry'} eyes={f > hit ? 'wide' : 'auto'} tilt={f > hit ? -10 * pr(f, hit, hit + 6, eo) : 0} pose={f > hit ? {armL: 40, elbL: -40, handL: 'open', armR: 30, elbR: -30, handR: 'open'} : {armR: 30, elbR: -90, handR: 'point'}} />
        <Capone f={f} uid="b16k" era="teen" {...cp} mouth={f > hit ? 'frown' : 'neutral'} brow="angry" pose={pose} />
      </>}>
      <FlashW f={f} at={[hit]} d={5} o={0.7} />
      {f > hit && f < hit + 14 ? <SpeedLines f={f} o={0.3} /> : null}
    </Sc>
  );
};
const B17: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 5);
  return (
    <Sc cam={push(f, d, 1.0, 1.12, 960, 520)} base="#1a1410"
      bg={<>{R(-700, -700, 3320, 2480, '#3a2a20', 0)}{R(-700, 860, 3320, 900, '#2a1e16', 0)}{R(700, 140, 520, 740, '#fff2d0', 8)}<Pool id="b17p" x={960} y={900} rx={600} ry={200} c="#fff2d0" o={0.5} /></>}
      mid={<Capone f={f} uid="b17c" era="teen" x={960} y={lerp(1060, 900, pr(f, 0, d))} h={lerp(820, 640, pr(f, 0, d))} back pose={{armL: 10 + w * 12, armR: 10 - w * 12, legL: w * 12, legR: -w * 12}} />}>
      <Word f={f} at={T(2.2)} t="AGE 14" x={330} y={180} s={90} rot={-6} />
    </Sc>
  );
};

export const ROWS1: [number, React.FC<SP>][] = [
  [0, O01], [3.0, O02], [4.8, O03], [6.5, O04], [8.8, O05], [11.0, O06], [13.1, O07], [16.4, O08], [19.2, O09],
  [21.1, O10], [24.0, O11], [25.6, O12], [27.6, O13], [30.6, O14], [34.1, O15], [36.6, O16], [38.9, O17], [40.0, O18], [41.6, O19],
  [43.6, C1], [45.9, B01], [48.2, B02], [50.6, B03], [52.4, B04], [55.6, B05], [56.7, B06], [58.0, B07], [62.7, B08], [65.2, B09],
  [68.8, B10], [70.9, B11], [73.4, B12], [75.6, B13], [78.0, B14], [79.6, B15], [80.4, B16], [82.6, B17],
];
