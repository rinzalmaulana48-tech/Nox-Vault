// v2 — BAB VII (The Boss) + jeda ajakan komentar
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Capone, Gangster, Worker, Reporter, Waiter, Cop, ArmIn} from '../cap/chars';
import {Envelope, Money, Bill, Car, BallotBox, SoupPot, Magazine, PressCamera, Silhouette, Bottle} from '../cap/world';
import {Newspaper} from '../cap/kit';
import {up} from '../v2/tpl';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Tint, Vig, Split, CREAM, RED, GOLD, OL, FONT} from '../v2/core';
import {Street, Office, BigDesk, Pool, Seat, Garage} from '../v2/loc';
import {Ballpark, SoupKitchen, Lexington, Hallway, Nightclub} from '../v2/loc4';
import {reporterPose, toBody, reach, inHand, held, Book, Board, BroomH, Axe, GavelH, Tape, Bowl, Ladle, KeyRing, broomPose, sitHands, ChairBack} from '../v2/hands';
import {Extra, walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, ARM, Doc, Txt, Word, SpeedLines, WallShadow, typeOn, R, P, Ln, pr, eo, io, lerp, clamp} from '../v2/tpl';

const C7: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="VII" title="The Boss" />;
const K01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Office uid="k1o" />} blur={2}
    mid={<><Capone f={f} uid="k1c" era="boss" x={960} y={1120} h={1000} mouth="smile" pose={{sit: true, armL: 40, elbL: -70, armR: 40, elbR: -70, handL: 'relax', handR: 'cigar'}} /><BigDesk uid="k1d" x={960} y={830} w={1300} /></>}
    fg={<><Gangster f={f} uid="k1a" {...MCU(220, 1.25)} back face={{hat: 'fedora'}} /><Gangster f={f} uid="k1b" {...MCU(1720, 1.25)} back face={{hat: 'fedora'}} /></>} fgBlur={3}>
    <Word f={f} at={10} t="THE BOSS" x={960} y={150} s={90} rot={-2} />
  </Sc>
);
const K02: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.1}, {x: 1040, y: 540, z: 1.02})} bg={<Street uid="k2s" time="day" f={f} laundry={false} shops={['CICERO', 'HOTEL', 'SALOON']} />}
    mid={<>{[0, 1].map((i) => <Extra i={i + 161} kind="gang" key={i} f={f + i * 9} uid={'k2g' + i} x={500 + i * 900} y={1000} h={640} pose={{armL: 30, elbL: -100, armR: 30, elbR: -100}} />)}
      {[0, 1, 2].map((i) => <Extra key={'w' + i} i={i + 40} kind={(['man', 'woman', 'worker'] as const)[i]} f={f} uid={'k2w' + i} x={[200, 1900, 900][i] + (i % 2 ? -1 : 1) * f * 2.6} y={940} h={500} walk={1} />)}</>}>
    <LocTag f={f} text="CICERO" sub="ILLINOIS · 1924" at={6} />
  </Sc>
);
const K03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Office uid="k3o" wall="#6a6a5a" night={false} city={false} />} blur={2}
    mid={<>
      {[0, 1, 2].map((i) => <Extra i={i + 210} kind={(['worker', 'woman', 'man'] as const)[i]} key={i} f={f + i * 8} uid={'k3w' + i} x={300 + i * 240} y={1000} h={640} mouth="frown" eyes="half" />)}
      <BallotBox x={1060} y={860} s={1.2} />{R(900, 860, 320, 200, '#6a4026', 4)}
      {[0, 1].map((i) => <Extra i={i + 224} kind="gang" key={i} f={f + i * 5} uid={'k3g' + i} x={1400 + i * 260} y={1000} h={700} mouth="grin" pose={{armL: 50, elbL: -120, armR: 50, elbR: -120}} />)}
    </>}>
    <Word f={f} at={6} t="ELECTION DAY" x={960} y={160} s={80} />
  </Sc>
);
const K04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1100, 520)} bg={<Office uid="k4o" wall="#6a6a5a" night={false} city={false} />} blur={6}
    mid={<Worker f={f} uid="k4w" {...MED(1250, 1.0)} mouth="o" brow="up" eyes="wide" pose={{armR: 30, elbR: -100, handR: 'hold', foreFrontR: true, propR: up('R', 30, -100, R(-50, -10, 100, 130, '#f6f0e0', 3))}} />}
    fg={<Gangster f={f} uid="k4g" {...MCU(420, 1.3)} back face={{hat: 'fedora'}} />} fgBlur={3}>
    <Bubble f={f} at={18} text="Having trouble choosing?" x={700} y={260} w={380} tail="r" />
    {f > 30 ? <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M1420 300 q10 30 0 50" stroke="#8ac8f0" strokeWidth={10} fill="none" /></svg> : null}
  </Sc>
);
const K05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#4a3a34" shake={f > 40 && f < 48 ? 8 : 0}
    bg={<>{R(-700, -700, 3320, 2480, '#6a5a4a', 0)}<Pool id="k5p" x={600} y={400} rx={900} ry={700} c="#ffe8b0" o={0.4} />{R(-700, 900, 3320, 900, '#3a2e26', 0)}</>}
    mid={<><WallShadow x={lerp(1500, 1150, pr(f, 0, 40, eo))} y={900} s={1.8} o={0.8} skew={-20} /><WallShadow x={700} y={900} s={lerp(1.0, 0.8, pr(f, 20, 50))} o={0.7} skew={-6} hat={false} /></>}>
    <Word f={f} at={30} t="WORSE." x={960} y={170} s={100} c={RED} sh={OL} />
  </Sc>
);
const K06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#2a2018" bg={<Table uid="k6t" c="#3a3028" dark="#2e2620" />}
    mid={<>
      <Magazine x={620} y={540} s={1.05} r={-8} id="k6a" title="THE WEEKLY"><Capone f={f} uid="k6c1" era="boss" x={0} y={1500} h={1800} mouth="smile" /></Magazine>
      <Magazine x={1300} y={560} s={1.05} r={6} id="k6b" title="CHICAGO LIFE"><Capone f={f} uid="k6c2" era="silk" x={0} y={1500} h={1800} mouth="grin" /></Magazine>
    </>} />
);
const K07: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 20, 34, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Ballpark uid="k7b" f={f} />} blur={3}
      mid={<Capone f={f} uid="k7c" era="boss" {...MED(960, 1.0)} mouth="grin" pose={{armR: lerp(160, 40, t), elbR: lerp(-60, -10, t), handR: t < 0.5 ? 'fist' : 'open', armL: 30, elbL: -20}} />}>
      {t > 0.5 ? <svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={lerp(700, 200, pr(f, 26, 40))} cy={lerp(500, 420, pr(f, 26, 40))} r={22} fill="#fff" stroke={OL} strokeWidth={4} /></svg> : null}
      <LocTag f={f} text="WRIGLEY FIELD" sub="OPENING DAY" at={6} />
    </Sc>
  );
};
const K08: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 4, 24, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2018" bg={<Table uid="k8t" c="#e8e0d0" dark="#d8ccb8" cloth="#e8e0d0" />}
      mid={<>
        <Bottle x={400} y={700} s={1.6} c="#a8483a" />
        {ARM.capone({uid: 'k8a', x: lerp(1600, 1150, t), y: 480, ang: 95, s: 1.9, hand: 'hold', prop: <Bill x={-60} y={60} s={2.2} r={-90} />})}
        {ARM.dark({uid: 'k8b', x: lerp(300, 700, t), y: 560, ang: -95, s: 1.9, hand: 'open', cuff: '#f4f2ee'})}
      </>}>
      <Word f={f} at={12} t="$100 TIP" x={960} y={170} s={90} c={GOLD} />
    </Sc>
  );
};
const K09: React.FC<SP> = ({f, d, a}) => {
  const fl = [a(288.5), a(291.0), a(293.2)];
  const v = Math.max(0, ...fl.map((x) => (f >= x && f < x + 6 ? 1 - (f - x) / 6 : 0)));
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 520)} bg={<Street uid="k9s" time="night" f={f} laundry={false} />} blur={6}
      mid={<Capone f={f} uid="k9c" era="silk" {...MED(960, 1.0)} mouth="talk" pose={{armL: 40, elbL: -40, handL: 'open', armR: 30, elbR: -60, handR: 'cigar'}} />}
      fg={<><Reporter f={f} uid="k9r1" {...MCU(260, 1.3)} back pose={reporterPose(v, f)} /><Reporter f={f} uid="k9r2" {...MCU(1700, 1.25)} back pose={reporterPose(v, f)} /></>} fgBlur={3}>
      <FlashW f={f} at={fl} d={6} o={0.45} />
      <Bubble f={f} at={a(291.3)} text="I'm just a businessman." x={1300} y={200} w={420} tail="l" />
    </Sc>
  );
};
const K10: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 760, y: 540, z: 1.08}, {x: 1160, y: 540, z: 1.08})} bg={<Street uid="k10s" time="day" f={f} laundry={false} shops={['CLOSED', 'BANK', 'FOR RENT']} />}
    mid={<>{Array.from({length: 9}).map((_, i) => <Extra i={i + 272} kind={(['worker', 'man', 'woman', 'worker', 'man', 'worker', 'woman', 'man', 'worker'] as const)[i]} key={i} f={f + i * 11} uid={'k10w' + i} x={-100 + i * 280} y={1040} h={660} mouth="frown" brow="sad" eyes="half" pose={{armL: 4, armR: 4, head: 6}} />)}</>}>
    <Tint c="#5a6a7a" o={0.35} mode="saturation" />
    <LocTag f={f} text="THE GREAT DEPRESSION" sub="1930" at={6} />
  </Sc>
);
const K11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<SoupKitchen uid="k11k" f={f} />}
    mid={<>{Array.from({length: 6}).map((_, i) => <Extra i={i + 321} kind={i % 3 === 2 ? 'man' : 'worker'} key={i} f={f + i * 9} uid={'k11w' + i} x={-200 + i * 220} y={1060} h={600} back />)}</>} />
);
const K12: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 4, 30, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a2018" bg={<Table uid="k12t" c="#6a5a48" dark="#56482e" />}
      mid={<>
        <SoupPot x={560} y={820} s={2.0} f={f} />
        <g transform="translate(1100 800)">{P('M-170 -40 L170 -40 C160 60 -160 60 -170 -40 Z', '#e8e0d0')}<ellipse cx={0} cy={-40} rx={170} ry={36} fill={t > 0.7 ? '#c88a4a' : '#d8d0c0'} stroke={OL} strokeWidth={4} /></g>
        {t > 0.6 ? <path d="M1000 640 C1040 690 1080 720 1090 760" stroke="#c88a4a" strokeWidth={20} fill="none" strokeLinecap="round" /> : null}
        {ARM.capone({uid: 'k12a', x: lerp(800, 1100, t), y: 380, ang: 40, s: 1.6, hand: 'hold', prop: <g transform={`rotate(${lerp(0, -70, t)})`}>{Ln('M0 0 L0 180', '#8a8a92', 14)}<ellipse cx={0} cy={200} rx={50} ry={30} fill="#9a9aa2" stroke={OL} strokeWidth={4} /></g>})}
      </>}>
      <Word f={f} at={14} t="FREE" x={1500} y={180} s={110} c={GOLD} />
    </Sc>
  );
};
const K13: React.FC<SP> = ({f, d}) => {
  // Capone menyerahkan mangkuk sup; dua tangan pria menerimanya
  const t = pr(f, 4, d - 14, io);
  const bx = lerp(990, 920, t), by = 720;
  const cp = {...MED(1230, 1.0)}, wk = {...MED(640, 1.0)};
  const [c1x, c1y] = toBody(cp, bx + 92, by + 10);
  const [w1x, w1y] = toBody(wk, bx - 92, by + 10);
  const [w2x, w2y] = toBody(wk, bx - 10, by + 44);
  const cpose = reach('L', c1x, c1y, {hand: 'relax', bend: 'in'});
  const wpose = {...reach('R', w1x, w1y, {bw: 0.92, hand: 'relax', bend: 'in'}), armL: 6, elbL: -10};
  void w2x; void w2y;
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<SoupKitchen uid="k13k" f={f} />} blur={5}
      mid={<>
        <Capone f={f} uid="k13c" era="boss" {...cp} mouth="smile" look={-0.5} pose={cpose} only="body" />
        <Worker f={f} uid="k13w" {...wk} mouth="smile" brow="up" face={{hat: 'newsboy'}} pose={wpose} only="body" />
        <g transform={`translate(${bx} ${by}) scale(1.1)`}><Bowl steam={1} /></g>
        <Capone f={f} uid="k13c" era="boss" {...cp} pose={cpose} only="arms" />
        <Worker f={f} uid="k13w" {...wk} pose={wpose} only="arms" />
      </>}>
      <Word f={f} at={10} t="NO CHARGE" x={960} y={160} s={80} />
    </Sc>
  );
};
const K14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#2a2018" bg={<Table uid="k14t" c="#3a3028" dark="#2e2620" />}>
    <Newspaper f={f} at={0} head="CAPONE FEEDS THOUSANDS" sub="'A public benefactor,' say grateful Chicagoans" x={960} y={540} rot={3} w={1100} date="CHICAGO, 1930" />
  </Sc>
);
const K15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 520)} base="#2a2018" bg={<Table uid="k15t" c="#3a3a3a" dark="#2e2e2e" />}
    mid={<Doc x={960} y={560} w={900} h={900} r={-1} title="PUBLIC ENEMIES" lines={0} size={64} seed="pe">
      {['1. ' + 'Al Capone', '2. Tony Volpe', '3. Ralph Capone', '4. Frank Rio'].map((l, i) => <Txt key={i} x={-340} y={-180 + i * 110} t={typeOn(l, f, 6 + i * 14, 1)} s={58} font="Playfair Display" w={700} anchor="start" c={i === 0 ? RED : '#2a2024'} />)}
    </Doc>} />
);
const K16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 470)} base="#d8d0c0"
    bg={<>{R(-700, -700, 3320, 2480, '#cfc6b4', 0)}{Array.from({length: 8}).map((_, i) => Ln(`M-700 ${100 + i * 100} L2620 ${100 + i * 100}`, '#a89e8a', 4))}</>}
    mid={<Capone f={f} uid="k16c" era="boss" {...CU(960)} mouth="neutral" hat={false} cigar={false} />}>
    <Tint c="#808080" o={1} mode="saturation" />
    <Stamp f={f} at={6} x={960} y={880} text="PUBLIC ENEMY No. 1" size={84} rot={-6} />
  </Sc>
);
const K17: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Split f={f}
      left={<Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<SoupKitchen uid="k17k" f={f} />} blur={4} mid={<Capone f={f} uid="k17a" era="boss" {...MED(560, 1.0)} mouth="smile" pose={reach('L', 150, 700, {hand: 'open'})} />} />}
      right={<Sc cam={push(f, d, 1.0, 1.05, 960, 540)} base="#cfc6b4" bg={<>{R(-700, -700, 3320, 2480, '#d8ccb0', 0)}<g transform="translate(1440 520)">{R(-300, -380, 600, 760, '#f0e4c4', 5)}<text x={0} y={-270} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill={RED}>WANTED</text></g></>}
        mid={<Capone f={f} uid="k17b" era="boss" x={1440} y={1060} h={1100} mouth="frown" brow="angry" pose={{...reach('L', 250, 930, {hand: 'fist'}), ...reach('R', 764, 930, {hand: 'fist'})}} />} />} />
    <Word f={f} at={20} t="BOTH TRUE" x={960} y={950} s={90} rot={0} />
  </AbsoluteFill>
);
const K18: React.FC<SP> = ({f, d}) => {
  const fl = [10, 36, 62];
  return (
    <Sc cam={push(f, d, 1.04, 1.16, 960, 470)} base="#0e0810"
      bg={<>{R(-700, -700, 3320, 2480, '#140c18', 0)}<Pool id="k18p" x={960} y={400} rx={700} ry={700} c="#fff4d0" o={0.5} /></>}
      mid={<Capone f={f} uid="k18c" era="silk" {...CU(960)} mouth="smile" />}>
      <FlashW f={f} at={fl} d={6} o={0.45} />
    </Sc>
  );
};
const K19: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 420, z: 1.1}, {x: 960, y: 520, z: 1.0})} bg={<Lexington uid="k19l" f={f} />}>
    <LocTag f={f} text="THE LEXINGTON HOTEL" sub="SUITE 430 · CHICAGO" at={6} />
  </Sc>
);
const K20: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 5), t = pr(f, 0, d);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} bg={<Hallway uid="k20h" />}
      mid={<>
        <Gangster f={f} uid="k20g1" x={700} y={900} h={560} face={{hat: 'fedora'}} pose={{armL: 40, elbL: -110, armR: 40, elbR: -110}} />
        <Gangster f={f} uid="k20g2" x={1220} y={900} h={560} face={{hat: 'fedora'}} pose={{armL: 40, elbL: -110, armR: 40, elbR: -110}} />
        <Capone f={f} uid="k20c" era="boss" x={960} y={lerp(1300, 1060, t)} h={lerp(1100, 820, t)} back pose={walkPose(f)} />
      </>}>
      <Arrow f={f} at={20} name="NO NAME" x={1540} y={260} tx={1100} ty={420} />
    </Sc>
  );
};
const K21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<Garage uid="k21g" />}
    mid={<><Car x={960} y={940} s={1.5} armor c="#1d1d26" />{[0, 1, 2].map((i) => f % (12 + i * 3) < 3 ? <circle key={i} cx={560 + i * 380} cy={760 + (i % 2) * 40} r={26} fill="#fff6a0" opacity={0.9} /> : null)}<Worker f={f} uid="k21w" x={1600} y={1000} h={640} pose={{armL: 60, elbL: -40, armR: 60, elbR: -40, handL: 'hold', handR: 'hold'}} /></>}>
    <Word f={f} at={8} t="STEEL PLATE" x={460} y={170} s={80} />
  </Sc>
);
const K22: React.FC<SP> = ({f, d}) => {
  const k = [10, 22, 34].some((x) => f >= x && f < x + 4);
  return (
    <Sc cam={push(f, d, 1.04, 1.1, 960, 540)} base="#1a1820"
      bg={<>{R(-700, -700, 3320, 2480, '#3a4454', 0)}{R(300, -100, 1320, 1300, '#8aa4b4', 0)}{R(260, -100, 80, 1300, '#2a2a30', 0)}{R(1580, -100, 80, 1300, '#2a2a30', 0)}<path d="M300 -100 L1620 1200" stroke="rgba(255,255,255,0.25)" strokeWidth={80} /><g>{R(240, 300, 100, 500, '#6a7a8a', 4)}<text x={290} y={560} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill="#f6f0e0" transform="rotate(-90 290 560)">1 INCH</text></g></>}
      mid={ARM.capone({uid: 'k22a', x: k ? 1000 : 1060, y: 520, ang: 100, s: 2.2, hand: 'fist'})} shake={k ? 6 : 0}>
      {k ? <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M840 470 l-40 -30 M840 540 l-60 0 M840 610 l-40 30" stroke={CREAM} strokeWidth={8} strokeLinecap="round" /></svg> : null}
    </Sc>
  );
};
const K23: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#2a1a1a"
    bg={<>{R(-700, -700, 3320, 2480, '#5a3a32', 0)}<Pool id="k23p" x={960} y={400} rx={1200} ry={700} c="#ffd8a0" o={0.35} />{R(-700, 900, 3320, 900, '#2a1a16', 0)}</>}
    mid={<>{[0, 1, 2, 3, 4].map((i) => <WallShadow key={i} x={200 + i * 380} y={900} s={1.3 + (i % 2) * 0.2} o={0.7} skew={-16 + i * 6} gun={i % 2 === 0} />)}</>}>
    <Word f={f} at={6} t="EVERYONE WANTS YOUR JOB" x={960} y={170} s={70} />
  </Sc>
);
const K24: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 540, z: 1.06}, {x: 1000, y: 540, z: 1.0})} bg={<Street uid="k24s" time="night" f={f} laundry={false} shops={['RISTORANTE', 'CAFE', 'CIGARS']} />}
    mid={<Car x={lerp(-200, 900, pr(f, 0, d * 0.7, eo))} y={960} s={1.3} armor f={f} spin={f < d * 0.7} c="#1d1d26" />}>
    <Word f={f} at={T(1.0)} t="7 TONS" x={1500} y={190} s={120} />
  </Sc>
);
function T(s: number) { return Math.round(s * 30); }
const K25: React.FC<SP> = ({f, d}) => {
  // penjahit melingkarkan pita ukur di dada Capone
  const cp = {...MED(900, 1.0)}, tl = {x: 1530, y: 180 + 1400, h: 1400, flip: true};
  const ty = 600 + Math.sin(f / 6) * 6;
  const [hx, hy] = toBody(tl, 1110, ty);
  const tpose = {...reach('R', hx, hy, {bw: 0.86, hand: 'fist', bend: 'in'}), armL: 10, elbL: -40};
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Office uid="k25o" wall="#4a3a5a" />} blur={4}
      mid={<>
        <Capone f={f} uid="k25c" era="silk" {...cp} mouth="smile" hat={false} pose={{armL: 70, elbL: -10, armR: 70, elbR: -10, handL: 'open', handR: 'open'}} />
        <path d={`M690 ${ty - 10} C800 ${ty + 26} 1000 ${ty + 26} 1110 ${ty}`} fill="none" stroke="#f0d860" strokeWidth={22} />
        <path d={`M690 ${ty - 10} C800 ${ty + 26} 1000 ${ty + 26} 1110 ${ty}`} fill="none" stroke={OL} strokeWidth={2} strokeDasharray="2 18" />
        <Waiter f={f} uid="k25w" {...tl} mouth="neutral" brow="up" face={{glasses: true}} pose={tpose} />
      </>}>
      <Word f={f} at={6} t="SILK SUITS" x={420} y={180} s={80} />
    </Sc>
  );
};
const K26: React.FC<SP> = ({f, d}) => {
  // cincin berlian di jari manis
  const tw = 0.6 + 0.4 * Math.sin(f / 3);
  return (
    <Sc cam={push(f, d, 1.06, 1.2, 960, 540)} base="#1a1010" bg={<Table uid="k26t" c="#2a1a24" dark="#20141c" />}
      mid={<>
        {ARM.silk({uid: 'k26a', x: 960, y: 260, ang: 0, s: 3.2, hand: 'relax', ring: true})}
        <g transform="translate(861 462)" opacity={tw}>
          <path d="M0 -90 L12 -12 L90 0 L12 12 L0 90 L-12 12 L-90 0 L-12 -12 Z" fill="#fff" />
          <circle r={40} fill="#fff" opacity={0.35} />
        </g>
      </>}>
      <Word f={f} at={10} t="11.5 CARATS" x={1480} y={180} s={80} c={GOLD} />
    </Sc>
  );
};
const K27: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 0, 30, eo);
  return (
    <Sc cam={push(f, d, 1.04, 1.12, 960, 470)} bg={<Nightclub uid="k27n" f={f} />} blur={12}
      mid={<g transform={`translate(0 ${lerp(-300, 0, t)})`} opacity={1}><Capone f={f} uid="k27c" era="silk" {...CU(960)} mouth="smile" hat={t > 0.95} /></g>}>
      <Word f={f} at={34} t="PEARL GREY" x={460} y={900} s={80} />
    </Sc>
  );
};
const K28: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Nightclub uid="k28n" f={f} />} blur={2}
    mid={<>
      <Capone f={f} uid="k28c" era="silk" {...MED(960, 0.9)} mouth="grin" pose={{armL: 120, elbL: -20, handL: 'open', armR: 20, elbR: -40, handR: 'cigar'}} />
      {[0, 1, 2, 3].map((i) => <Extra i={i + 332} kind="gang" key={i} f={f + i * 7} uid={'k28g' + i} x={[200, 500, 1420, 1720][i]} y={1180} h={900} back pose={{armL: 60 + Math.sin(f / 3 + i) * 20, elbL: -120, armR: 60 - Math.sin(f / 3 + i) * 20, elbR: -120}} />)}
    </>}>
    <Word f={f} at={T(1.4)} t="KINGS ARE SEEN" x={960} y={150} s={84} />
  </Sc>
);
const K29: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 470)} bg={<Nightclub uid="k29n" f={f} />} blur={12}
    mid={<Capone f={f} uid="k29c" era="silk" {...CU(960)} mouth="smile" look={0.4} />}>
    <Stamp f={f} at={2} x={1500} y={210} text="REMEMBER" />
  </Sc>
);
const K30: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#2a2018" bg={<Table uid="k30t" c="#3a3028" dark="#2e2620" />}>
    <Newspaper f={f} at={0} head="CAPONE AT THE OPERA" x={560} y={420} rot={-8} w={700} spin={false} />
    <Newspaper f={f} at={0} head="SCARFACE'S $50,000 PARTY" x={1360} y={420} rot={6} w={700} spin={false} />
    <Newspaper f={f} at={8} head="AL CAPONE: KING OF CHICAGO" x={960} y={640} rot={-2} w={900} />
  </Sc>
);
const K31: React.FC<SP> = ({f, d}) => {
  // terlihat = terkubur: lampu kilat wartawan menyerbu Capone, lalu gelap
  const fl = [4, 12, 18, 26, 32, 40, 46];
  const v = (k: number) => Math.max(0, ...fl.filter((_, j) => j % 4 === k).map((a) => (f >= a && f < a + 6 ? 1 - (f - a) / 6 : 0)));
  return (
    <Sc cam={push(f, d, 1.0, 1.18, 960, 470)} bg={<Lexington uid="k31l" f={f} />} blur={6}
      mid={<Capone f={f} uid="k31c" era="silk" {...MED(960, 1.0)} mouth="frown" eyes="half" brow="angry" look={0.2} pose={{...reach('R', 650, 300, {hand: 'open'}), ...reach('L', 330, 920, {hand: 'relax'})}} />}
      fg={<>{[0, 1, 2, 3].map((i) => <Extra key={i} i={i + 700} kind="man" f={f} uid={'k31r' + i} x={[200, 680, 1260, 1720][i]} y={1320} h={1100} back face={{hat: 'fedora'}} pose={reporterPose(v(i), f + i * 9)} />)}</>} fgBlur={2}>
      <FlashW f={f} at={fl} d={5} o={0.45} />
      <AbsoluteFill style={{background: '#000', opacity: pr(f, d - 20, d)}} />
    </Sc>
  );
};

// ---------- JEDA: ajakan komentar ----------
const X01: React.FC<SP> = ({f, d}) => (
  <Sc cam={{x: 960, y: 470, z: 1.04}} bg={<Nightclub uid="x1n" f={0} />} blur={12}
    mid={<Capone f={0} uid="x1c" era="silk" {...CU(960)} mouth="smile" eyes="open" />}>
    <Tint c="#808080" o={1} mode="saturation" />
    <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
    <div style={{position: 'absolute', left: 960, top: 520, transform: `translate(-50%,-50%) scale(${pr(f, 0, 8, eo)})`, display: 'flex', gap: 30}}>
      <div style={{width: 60, height: 200, background: CREAM, border: `6px solid ${OL}`, borderRadius: 10}} /><div style={{width: 60, height: 200, background: CREAM, border: `6px solid ${OL}`, borderRadius: 10}} />
    </div>
    <Word f={f} at={4} t="QUICK PAUSE" x={960} y={820} s={100} rot={-2} />
  </Sc>
);
const X02: React.FC<SP> = ({f, d, a}) => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #3a2030, #0e0810)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {[560, 960, 1360].map((x, i) => <g key={i} opacity={pr(f, i * 6, i * 6 + 10)}><Silhouette x={x} y={900} s={1.25} c="#1a0e18" hat={i !== 1} /><text x={x} y={560} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={150} fill={GOLD} stroke={OL} strokeWidth={6} paintOrder="stroke">?</text></g>)}
    </svg>
    <Word f={f} at={4} t="WHO SHOULD BE BORN NEXT?" x={960} y={150} s={84} rot={0} />
    {f > a(357.3) ? <div style={{position: 'absolute', left: 960, top: 980, transform: `translate(-50%,-50%) scale(${pr(f, a(357.3), a(357.3) + 8, eo)})`, background: '#fbf6ea', border: `4px solid ${OL}`, borderRadius: 40, padding: '14px 34px', fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, color: OL, display: 'flex', gap: 16, alignItems: 'center'}}>
      <div style={{width: 46, height: 46, borderRadius: 23, background: RED}} />{typeOn('Drop a name in the comments...', f, a(357.4), 0.8)}
    </div> : null}
  </AbsoluteFill>
);

export const ROWS4: [number, React.FC<SP>][] = [
  [267.7, C7], [269.6, K01], [271.6, K02], [274.0, K03], [277.0, K04], [280.0, K05], [282.8, K06], [285.0, K07], [287.6, K08], [289.9, K09],
  [294.6, K10], [297.6, K11], [300.0, K12], [302.3, K13], [304.6, K14], [306.6, K15], [309.5, K16], [311.5, K17], [314.0, K18],
  [317.6, K19], [320.4, K20], [323.9, K21], [327.2, K22], [330.0, K23], [333.6, K24], [336.7, K25], [339.4, K26], [341.6, K27], [344.7, K28], [348.7, K29], [350.1, K30], [352.0, K31],
  [354.6, X01], [357.1, X02],
];
