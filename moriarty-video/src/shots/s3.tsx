// BAB III (139 – 206): dua puluh satu · BAB IV (206 – 264): desas-desus gelap, pintu tertutup.
import React from 'react';
import {MCU, CU, MED, FULL, ChapterBlack, Bubble, Stamp, FlashW, PhotoFrame, Tint, Fade} from '../v2/core';
import {Chalkboard, Sky} from '../cap/world';
import {Cross} from '../cap/kit';
import {Pen, Book, reach, toBody, inHand, sitHands} from '../v2/hands';
import {walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, Doc, Word, typeOn, pr, io, eo, lerp, clamp, R, P, Ln} from '../v2/tpl';
import {AMoriarty, AMoriartyHat, AMoriartyYoung, AOldProfessor, AConanDoyle, AStudent} from '../anime/acast';
import {AExtra} from '../anime/aextra';
import {LonSky, LonStreet, Study, WDesk, Lecture, Benches, Corridor, Fog, Armchair} from '../lon/loc';
import {ARMS, Digits, BookCover, EuropeMap, SwingDoor, Comet} from '../lon/props';

const Smoke: React.FC<{f: number; x?: number; y?: number; o?: number; n?: number; c?: string; spread?: number}> = ({f, x = 960, y = 700, o = 0.5, n = 14, c = '#6a6470', spread = 700}) => (
  <g opacity={o}>{Array.from({length: n}).map((_, i) => { const a = i * 2.39 + f * 0.012 * (i % 2 ? 1 : -1); const r = spread * (0.35 + (i % 5) * 0.14); return <ellipse key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 0.45 - (f * 0.6 + i * 40) % 200} rx={180 + (i % 3) * 70} ry={80 + (i % 4) * 20} fill={c} opacity={0.45} />; })}</g>
);
const Lantern: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>{Ln('M0 0 L0 40', '#2a2024', 4)}{R(-34, 40, 68, 90, '#ffd27a', 4, 6)}{R(-40, 30, 80, 14, '#3a3034', 3)}{R(-40, 128, 80, 14, '#3a3034', 3)}<circle cx={0} cy={86} r={110} fill="#ffd27a" opacity={0.25} /></g>
);
const Steady = {armL: 6, armR: 6, elbL: -8, elbR: -8};

// ---------- BAB III ----------
const C3: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="III" title="Twenty-One" />;
// 142.12 21.
const T01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} bg={<Study uid="t1s" f={f} />} blur={10}
    mid={<AMoriartyYoung f={f} uid="t1w" {...MCU(1250)} mouth="smile" look={-0.3} pose={Steady} />}>
    <Word f={f} at={2} t="21" x={560} y={500} s={300} />
  </Sc>
);
// 143.74 You publish a treatise on the binomial theorem.
const T02: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 0, 26, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#2a1810" bg={<Table uid="t2t" />}
      mid={<><BookCover x={lerp(1100, 900, k)} y={lerp(420, 560, k)} r={lerp(-14, -4, k)} s={0.95} t1="A TREATISE ON THE" t2="BINOMIAL THEOREM" />
        {ARMS.wilY({uid: 't2a', x: lerp(1400, 1240, k), y: lerp(300, 420, k) - pr(f, 30, 44) * 200, ang: 125, s: 1.6, hand: 'open'})}</>} />
  );
};
// 146.22 It is not a schoolboy's essay.
const T03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#2a1810" bg={<Table uid="t3t" />}
    mid={<><Doc x={560} y={560} w={420} h={560} r={6} title="My Essay" size={44} lines={5} seed="t3" c="#f6f0e0" />
      <BookCover x={1260} y={560} s={0.9} r={-3} t1="A TREATISE ON THE" t2="BINOMIAL THEOREM" /></>}>
    <Cross f={f} at={12} x={560} y={540} s={1.4} />
  </Sc>
);
// 148.66 It sweeps across Europe.
const T04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.0, 900, 520)} base="#2a1a12" bg={<EuropeMap uid="t4m" t={pr(f, 0, d - 4)} />} />
);
// 150.26 Grown professors, men three times your age,
const T05: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.06}, {x: 1020, y: 520, z: 1.02})} bg={<Study uid="t5s" f={f} window={false} />} blur={5}
    mid={<>{[0, 1, 2].map((i) => { const fg = MED(480 + i * 480, 0.85); return i === 1
      ? <AOldProfessor key={i} f={f} uid="t5p" {...fg} eyes="half" look={0} mouth="neutral" pose={{...reach('L', ...toBody(fg, fg.x - 90, 820), {hand: 'hold', prop: <Book w={300} h={210} c="#2a3a5a" />}), ...reach('R', ...toBody(fg, fg.x + 90, 830), {hand: 'fist'})}} />
      : <AExtra key={i} i={120 + i} kind="prof" f={f} uid={'t5e' + i} {...fg} h={fg.h} look={0} eyes="half" mouth="neutral" pose={{...reach('L', ...toBody(fg, fg.x - 90, 820), {hand: 'hold', prop: <Book w={300} h={210} c="#2a3a5a" />}), ...reach('R', ...toBody(fg, fg.x + 90, 830), {hand: 'fist'})}} />; })}</>}>
    <Word f={f} at={20} t="× 3 AGE" x={1500} y={200} s={80} />
  </Sc>
);
// 152.78 read your work,
const T06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 440)} bg={<Study uid="t6s" f={f} window={false} />} blur={10}
    mid={<AOldProfessor f={f} uid="t6p" {...CU(960)} eyes={f > 24 ? 'wide' : 'half'} brow={f > 24 ? 'up' : 'neutral'} mouth={f > 24 ? 'o' : 'neutral'} look={0} />} />
);
// 155.0 ... and understand that a new mind has arrived.
const T07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<Corridor uid="t7c" />} blur={2}
    mid={<><AMoriartyYoung f={f} uid="t7w" {...FULL(960, 860, 420)} mouth="smile" pose={walkPose(f, 0.8)} />
      {[0, 1].map((i) => <AOldProfessor key={i} f={f} uid={'t7p' + i} {...FULL(i ? 1560 : 360, 1060, 760)} flip={i === 1} look={i ? -0.7 : 0.7} mouth="o" brow="up" pose={Steady} />)}</>} />
);
// 157.12 Doors open,
const T08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#1a1210" bg={<g>{R(-700, -700, 3320, 2480, '#3a2a22', 0)}{R(-700, 880, 3320, 900, '#2a1c16', 4)}</g>}
    mid={<SwingDoor x={960} y={900} w={440} h={760} open={pr(f, 2, 24, io)} light="#fff0c0" />} />
);
// 158.0 chairs are offered.
const T09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 600)} bg={<Study uid="t9s" f={f} window={false} />} blur={3}
    mid={<><Armchair x={lerp(860, 960, pr(f, 0, 14, eo))} y={980} s={1.2} c="#5a1a24" />
      {ARMS.dean({uid: 't9a', x: 1300, y: 640, ang: 100, s: 1.6, hand: 'open'})}</>} />
);
// 158.86 A small university gives you its mathematics professorship
const T10: React.FC<SP> = ({f, d}) => {
  const fig = MED(1480, 0.7);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 500)} bg={<Lecture uid="t10l" f={f + 200} lines={['(a + b)ⁿ = Σ C(n,k) aⁿ⁻ᵏ bᵏ', 'PROF. J. MORIARTY']} flag />} blur={2}
      mid={<AMoriartyYoung f={f} uid="t10w" {...fig} mouth="talk" look={-0.5} pose={{...reach('R', ...toBody(fig, 1250, 520), {hand: 'point'}), armL: 8}} />}>
      <Word f={f} at={30} t="PROFESSOR" x={1500} y={180} s={80} />
    </Sc>
  );
};
// 162.5 and the students whisper about the pale young professor
const T11: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 560, z: 1.06}, {x: 1040, y: 560, z: 1.02})} bg={<Lecture uid="t11l" f={f + 200} />} blur={6}
    mid={<>{[0, 1, 2, 3].map((i) => <AStudent key={i} f={f} uid={'t11s' + i} x={300 + i * 440} y={1300} h={1000} seed={i + 2} face={{hairC: ['#3a2a20', '#6a4a2a', '#2a2024', '#8a6a3a'][i]}} look={i % 2 ? -0.6 : 0.6} mouth={(Math.floor(f / 8) + i) % 3 === 0 ? 'talk' : 'smile'} pose={{...reach(i % 2 ? 'L' : 'R', i % 2 ? 337 : 677, 300, {hand: 'open'})}} />)}
      <Benches y={980} /></>}>
    <Bubble f={f} at={10} text="…so pale…" x={540} y={260} w={300} tail="b" />
    <Bubble f={f} at={30} text="…that forehead!" x={1360} y={240} w={340} tail="b" />
  </Sc>
);
// 164.9 whose forehead is so high and domed,
const T12: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 560, z: 1.0}, {x: 960, y: 260, z: 1.35})} bg={<Lecture uid="t12l" f={f + 200} />} blur={12}
    mid={<AMoriartyYoung f={f} uid="t12w" {...CU(960)} mouth="neutral" eyes="half" look={0} />} />
);
// 166.98 it seems to hold more brain than one skull should carry.
const T13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 380)} bg={<Lecture uid="t13l" f={f + 200} />} blur={12}
    mid={<AMoriartyYoung f={f} uid="t13w" {...CU(960)} mouth="smile" eyes="open" look={0} />}>
    <Digits f={f} x={960} y={260} r={460} o={pr(f, 4, 20)} />
  </Sc>
);
// 170.64 Then you write the book.
const T14: React.FC<SP> = ({f, d}) => {
  const fig = MED(900, 0.95);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} base="#0a0810" bg={<Study uid="t14s" f={f} dim={0.45} />} blur={8}
      mid={<><AMoriartyYoung f={f} uid="t14w" {...fig} eyes="half" look={0.3} mouth="neutral" pose={{sit: true, ...reach('R', ...toBody(fig, 1110 + Math.sin(f / 3) * 24, 930, true), {hand: 'hold', prop: <Pen s={1.3} />, r: -30}), ...reach('L', 400, 1000, {hand: 'relax'})}} />
        <WDesk uid="t14d" x={960} y={960} w={1400} papers /></>} />
  );
};
// 172.96 The Dynamics of an Asteroid.
const T15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#2a1810" bg={<Table uid="t15t" c="#3a2a22" dark="#2a1c16" />}
    mid={<BookCover x={960} y={540} r={-3} c="#3a1a24" t1="THE DYNAMICS" t2="OF AN ASTEROID" art="asteroid" />} />
);
// 175.16 Even the title sounds like a threat.
const T16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} base="#0e1020" bg={<LonSky uid="t16s" f={f} fog={0.3} />}
    mid={<Comet x={lerp(-200, 2100, pr(f, 0, d))} y={lerp(80, 520, pr(f, 0, d))} s={1.3} />}>
    <Tint c="#5a0a14" o={0.3} />
  </Sc>
);
// 177.86 It climbs into mathematics so rarefied,
const T17: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 900, z: 1.1}, {x: 960, y: -300, z: 1.1})} base="#1e2a24"
    bg={<g>{R(-700, -1800, 3320, 3600, '#2a3a32', 0)}{[0, 1, 2].map((j) => <Chalkboard key={j} x={960} y={760 - j * 620} w={1500} h={560} f={999} lines={[['∫∫ ρ(r)·Φ dV = −GMm/r', 'ä = −μ r / |r|³'], ['∂²Ω/∂e² · sin i', 'λ = n t + ε − ϖ'], ['Σ Pₙ(cos ψ) (a/r)ⁿ', '∞']][j]} />)}</g>} />
);
// 180.04 so far above the ordinary,
const T18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#7a9ac0" bg={<g><Sky id="t18s" top="#2a3a6a" bot="#a8c0d8" />{Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={((i * 400 + f * 2) % 2600) - 300} cy={860 + (i % 2) * 60} rx={300} ry={70} fill="#fff" opacity={0.8} />)}{Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={((i * 330 + f) % 2600) - 300} cy={1000} rx={260} ry={60} fill="#e8eef4" />)}</g>}>
    <Digits f={f} x={960} y={420} r={600} />
  </Sc>
);
// 181.8 that when it is published,
const T19: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#2a1810" bg={<Table uid="t19t" />} shake={[4, 12, 20, 28].some((a) => f >= a && f < a + 3) ? 6 : 0}
    mid={<>{[0, 1, 2, 3].map((i) => f >= i * 8 ? <BookCover key={i} x={960 + (i - 1.5) * 40} y={620 - i * 50} s={0.75} r={-4 + i * 3} c="#3a1a24" t1="THE DYNAMICS" t2="OF AN ASTEROID" art="asteroid" /> : null)}</>} />
);
// 182.94 there is not a scientist in Europe capable of criticizing it.
const T20: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 880, y: 520, z: 1.05}, {x: 1040, y: 520, z: 1.0})} bg={<Study uid="t20s" f={f} window={false} />} blur={5}
    mid={<>{[0, 1, 2].map((i) => { const fg = MED(480 + i * 480, 0.85); const M = i === 1 ? AOldProfessor : null; const pose = i === 1 ? {...reach('R', ...toBody(fg, fg.x + 60, 300 + Math.sin(f / 4) * 20), {hand: 'open', bend: 'in'}), ...reach('L', ...toBody(fg, fg.x - 80, 820), {hand: 'hold', prop: <Book w={300} h={210} c="#3a1a24" />})} : {...reach('L', ...toBody(fg, fg.x - 80, 820), {hand: 'hold', prop: <Book w={300} h={210} c="#3a1a24" />}), ...reach('R', ...toBody(fg, fg.x + 90, 830), {hand: 'fist'})};
      return M ? <M key={i} f={f} uid="t20p" {...fg} mouth="o" brow="up" eyes="wide" look={0} pose={pose} /> : <AExtra key={i} i={130 + i} kind="prof" f={f} uid={'t20e' + i} {...fg} mouth="frown" brow="sad" look={0} pose={pose} />; })}</>}>
    <Word f={f} at={16} t="???" x={1500} y={200} s={110} />
  </Sc>
);
// 186.56 Not one.
const T21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04, 900, 520)} base="#2a1a12" bg={<EuropeMap uid="t21m" t={0} />}>
    {[[600, 420], [700, 600], [1120, 400], [1200, 620], [1080, 880], [380, 860], [1500, 180], [980, 420]].map(([x, y], i) => <Cross key={i} f={f} at={2 + i * 3} x={x} y={y} s={0.6} />)}
    <Word f={f} at={10} t="NOT ONE." x={1460} y={900} s={100} />
  </Sc>
);
// 187.9 You have written a book that only you can fully read.
const T22: React.FC<SP> = ({f, d}) => {
  const fig = MED(960, 0.95);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} base="#0a0810" bg={<Study uid="t22s" f={f} dim={0.55} />} blur={9}
      mid={<><AMoriartyYoung f={f} uid="t22w" {...fig} eyes="half" look={0} mouth="smile" pose={{sit: true, ...reach('L', ...toBody(fig, 860, 880, true), {hand: 'hold', prop: <Book w={360} h={240} c="#3a1a24" />}), ...reach('R', ...toBody(fig, 1060, 880, true), {hand: 'fist'})}} />
        <WDesk uid="t22d" x={960} y={980} w={1400} papers={false} /></>} />
  );
};
// 191.96 You are, by every measure the world respects,
const T23: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 560, z: 1.08}, {x: 1000, y: 540, z: 1.0})} bg={<Lecture uid="t23l" f={f + 200} lines={['THE DYNAMICS OF AN ASTEROID']} flag />} blur={8}
    mid={<>{[0, 1, 2, 3, 4].map((i) => { const fg = FULL(200 + i * 330, 1180 + (i % 2) * 40, 880); const g = 12 + 40 * Math.abs(Math.sin(f * 0.6 + i * 1.3)); return <AExtra key={i} i={140 + i} kind="student" f={f} uid={'t23e' + i} {...fg} mouth={i % 2 ? 'smile' : 'o'} look={0.5} pose={{...reach('L', 507 - g, 640, {hand: 'open'}), ...reach('R', 507 + g, 640, {hand: 'open'})}} />; })}
      <Benches y={1000} />
      <AMoriartyYoung f={f} uid="t23w" {...FULL(1700, 1300, 1150)} back look={0} pose={Steady} /></>} />
);
// 194.56 a success.  195.52 A professor, an author, a genius.
const T24: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 480)} bg={<Lecture uid="t24l" f={f + 200} />} blur={10}
    mid={<AMoriartyYoung f={f} uid="t24w" {...MCU(960)} mouth="smile" look={0} pose={Steady} />}>
    <FlashW f={f} at={[2]} d={8} o={0.5} />
  </Sc>
);
const T25: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 460)} bg={<Lecture uid="t25l" f={f + 200} />} blur={10}
    mid={<AMoriartyYoung f={f} uid="t25w" {...MCU(1300)} mouth="smile" eyes="half" look={-0.3} pose={Steady} />}>
    <Word f={f} at={2} t="PROFESSOR" x={540} y={260} s={96} />
    <Word f={f} at={36} t="AUTHOR" x={520} y={480} s={96} rot={3} />
    <Word f={f} at={62} t="GENIUS" x={540} y={720} s={130} c="#ffcf5a" />
  </Sc>
);
// 198.58 So why is your name being whispered in the corridors?
const T26: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 580)} bg={<Corridor uid="t26c" dim={0.2} />} blur={2}
    mid={<>{[[520, 150], [1420, 160]].map(([x, i], j) => <g key={j}>
      <AExtra i={i} kind="prof" f={f} uid={'t26a' + j} {...FULL(x - 110, 1020, 700)} look={0.7} mouth="talk" pose={reach('R', ...toBody(FULL(x - 110, 1020, 700), x - 40, 380), {hand: 'open', bend: 'in'})} />
      <AExtra i={i + 1} kind="prof" f={f} uid={'t26b' + j} {...FULL(x + 110, 1020, 680)} flip look={-0.7} mouth="neutral" brow="up" /></g>)}</>}>
    <Bubble f={f} at={20} text="…Moriarty…" x={480} y={300} w={300} tail="b" />
    <Bubble f={f} at={50} text="…Moriarty…" x={1420} y={300} w={300} tail="b" />
  </Sc>
);
// 202.2 Why do the other professors lower their voices when you pass?
const T27: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 580, z: 1.06}, {x: 1060, y: 580, z: 1.06})} bg={<Corridor uid="t27c" dim={0.2} />} blur={3}
    mid={<><AExtra i={160} kind="prof" f={f} uid="t27a" {...FULL(400, 1040, 720)} look={lerp(-0.2, 0.8, pr(f, 0, d))} mouth="neutral" />
      <AExtra i={161} kind="prof" f={f} uid="t27b" {...FULL(1550, 1040, 700)} flip look={lerp(0.8, -0.2, pr(f, 0, d))} mouth="neutral" />
      <AMoriartyYoung f={f} uid="t27w" {...FULL(500 + f * 9, 1040, 760)} pose={walkPose(f, 1)} look={0.2} mouth="neutral" eyes="half" /></>} />
);
const T28: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 420)} bg={<Corridor uid="t28c" dim={0.3} />} blur={12}
    mid={<AMoriartyYoung f={f} uid="t28w" {...CU(960)} mouth="neutral" eyes="half" look={f > 20 ? 0.8 : 0} />} />
);

// ---------- BAB IV ----------
const C4: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="IV" title="Dark Rumours" />;
// 207.68 That is all Doyle ever calls them.
const D01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a1810" bg={<Table uid="d1t" />}
    mid={<><Doc x={960} y={560} w={1100} h={620} r={-2} lines={0} seed="d1">
      <text x={-480} y={-160} fontFamily="Playfair Display" fontSize={42} fill="#4a3a3a">“…he is a man of good birth and</text>
      <text x={-480} y={-90} fontFamily="Playfair Display" fontSize={42} fill="#4a3a3a">excellent education… but</text>
      <text x={-480} y={0} fontFamily="Playfair Display" fontWeight={700} fontSize={64} fill="#8a1a24">dark rumours</text>
      <text x={-480} y={80} fontFamily="Playfair Display" fontSize={42} fill="#4a3a3a">gathered round him in the university town…”</text>
      <path d={`M-480 20 L${-480 + 420 * pr(f, 10, 24)} 20`} stroke="#8a1a24" strokeWidth={6} />
      <text x={460} y={220} textAnchor="end" fontFamily="Caveat" fontWeight={700} fontSize={44} fill="#4a3a3a">— A. Conan Doyle, 1893</text></Doc></>} />
);
// 209.38 Dark rumors.
const D02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#0c0a10" bg={<Corridor uid="d2c" dim={0.55} />} blur={3}
    mid={<Smoke f={f} y={720} o={0.8} />} />
);
// 210.92 Gathering around the brilliant young professor like smoke ...
const D03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} base="#0c0a10" bg={<Corridor uid="d3c" dim={0.5} />} blur={5}
    mid={<><AMoriartyYoung f={f} uid="d3w" {...MED(960, 0.95)} mouth="neutral" eyes="half" look={0} pose={Steady} /><Smoke f={f} y={780} spread={800} o={0.65} /></>} />
);
// 213.5 ... around a fire nobody can see.
const D04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#08060a" bg={<g>{R(-700, -700, 3320, 2480, '#0c0a0e', 0)}<ellipse cx={960} cy={900} rx={420} ry={80} fill="#2a1a14" /></g>}
    mid={<><Smoke f={f} x={960} y={600} spread={500} o={0.8} c="#5a5460" /><g transform="translate(960 900)">{[-1, 0, 1].map((k) => <g key={k} transform={`translate(${k * 90} 0) rotate(${k * 20})`}>{R(-140, -20, 280, 40, '#3a2418', 3, 10)}</g>)}</g></>}>
    <Word f={f} at={24} t="?" x={960} y={760} s={140} />
  </Sc>
);
// 216.0 Nobody proves anything.
const D05: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 4, d - 4);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#2a1810" bg={<Table uid="d5t" c="#4a3a2c" dark="#3a2c20" />}
      mid={<><Doc x={960} y={580} w={780} h={820} r={-1} title="EVIDENCE" size={64} lines={0} seed="d5" c="#e6dcc0" />
        {[0, 1, 2].map((i) => { const t = clamp(k * 3 - i); return <g key={i} transform={`translate(${lerp(960, 1500, t)} ${lerp(600, 400, t)}) rotate(${lerp(0, 30, t)})`} opacity={1 - t * 0.6}><Doc x={0} y={0} w={680} h={720} r={0} lines={0} c="#f2ead6" /></g>; })}</>} />
  );
};
// 217.76 Nobody ever proves anything about you.
const D06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="d6t" c="#4a3a2c" dark="#3a2c20" />}
    mid={<Doc x={960} y={560} w={820} h={880} r={-2} title="CASE FILE: MORIARTY" size={50} lines={0} seed="d6">
      <text x={-320} y={-160} fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#2a2024">CHARGES:</text><text x={-320} y={-80} fontFamily="Caveat" fontWeight={700} fontSize={60} fill="#8a1a24">none</text>
      <text x={-320} y={40} fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#2a2024">WITNESSES:</text><text x={-320} y={120} fontFamily="Caveat" fontWeight={700} fontSize={60} fill="#8a1a24">none</text>
    </Doc>}>
    <Stamp f={f} at={30} x={1380} y={760} text="NO PROOF" />
  </Sc>
);
// 220.62 That becomes your signature, your whole life.
const D07: React.FC<SP> = ({f, d}) => {
  const sig = typeOn('J. Moriarty', f, 4, 1.4);
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a1810" bg={<Table uid="d7t" />}
      mid={<><Doc x={960} y={560} w={1100} h={560} r={-2} lines={3} seed="d7">
        <text x={-160} y={140} fontFamily="Caveat" fontWeight={700} fontSize={120} fill="#1a1a2a" opacity={1 - pr(f, 40, d - 4)}>{sig}</text></Doc>
        {ARMS.wilY({uid: 'd7a', x: 800 + sig.length * 46, y: 700, ang: 140, s: 1.5, hand: 'hold', prop: inHand(140, <g transform="rotate(-40)"><Pen s={1.2} /></g>)})}</>} />
  );
};
// 223.18 Everyone senses the fire.
const D08: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 560, z: 1.05}, {x: 1020, y: 560, z: 1.02})} base="#0c0a10" bg={<Corridor uid="d8c" dim={0.45} />} blur={3}
    mid={<><Smoke f={f} y={600} o={0.5} />{[0, 1, 2].map((i) => <AExtra key={i} i={170 + i} kind="prof" f={f} uid={'d8e' + i} {...FULL(420 + i * 540, 1040, 700)} flip={i === 2} look={[-0.6, 0.2, 0.6][i]} mouth="o" brow="up" eyes="wide" />)}</>} />
);
// 225.06 No one ever finds the flame.
const D09: React.FC<SP> = ({f, d}) => {
  const fg = FULL(700 + f * 4, 1040, 720);
  return (
    <Sc cam={drift(f, d, {x: 860, y: 560, z: 1.06}, {x: 1060, y: 560, z: 1.06})} base="#06050a" bg={<Corridor uid="d9c" dim={0.8} />} blur={2}
      mid={<AExtra i={175} kind="prof" f={f} uid="d9e" {...fg} look={Math.sin(f / 10) * 0.7} mouth="frown" brow="sad" pose={{...walkPose(f, 0.6), ...reach('R', ...toBody(fg, fg.x + 160, 540), {hand: 'hold', prop: <Lantern s={1.2} />})}} />} />
  );
};
// 227.0 But the university does not need proof.
const D10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 500)} bg={<Study uid="d10s" f={f} window={false} dim={0.2} />} blur={6}
    mid={<>{[0, 1, 2].map((i) => i === 1 ? <AOldProfessor key={i} f={f} uid="d10p" {...MED(960, 0.85)} mouth="frown" brow="angry" eyes="half" look={0} pose={sitHands('clasp', 0.9)} />
      : <AExtra key={i} i={180 + i} kind="prof" f={f} uid={'d10e' + i} {...MED(460 + i * 500, 0.8)} mouth="frown" brow="angry" look={i ? -0.5 : 0.5} pose={{armL: 6, armR: 6}} />)}
      <WDesk uid="d10d" x={960} y={950} w={2000} lamp={false} /></>} />
);
// 230.2 Institutions run on reputation,
const D11: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 500, z: 1.15}, {x: 960, y: 540, z: 1.0})} bg={<Lecture uid="d11l" f={f + 200} lines={['REPUTATION']} flag />} />
);
// 232.24 and yours is rotting.
const D12: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 0, d);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} base="#2a2420" bg={<g>{R(-700, -700, 3320, 2480, '#3a3028', 0)}{Array.from({length: 30}).map((_, i) => Ln(`M${-700 + i * 120} -700 L${-700 + i * 120} 1780`, '#2e2620', 20, 0.6))}</g>}>
      <PhotoFrame x={960} y={500} w={560} h={640} r={-1} gray caption="Prof. J. Moriarty">
        <svg width={560} height={640} viewBox="560 0 800 914"><rect x={0} y={0} width={1920} height={1080} fill="#8a8a80" /><AMoriartyYoung f={0} uid="d12w" {...MCU(960)} mouth="neutral" pose={Steady} /></svg>
        <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 70%, rgba(40,30,10,${k}) 0, transparent ${30 + k * 40}%), radial-gradient(circle at 80% 20%, rgba(30,40,10,${k * 0.9}) 0, transparent ${20 + k * 40}%)`}} />
      </PhotoFrame>
    </Sc>
  );
};
// 234.38 The whispers get louder.
const D13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#0c0a10" bg={<Corridor uid="d13c" dim={0.35} />} blur={3} shake={f > 30 ? 3 : 0}
    mid={<>{[0, 1, 2, 3].map((i) => <AExtra key={i} i={190 + i} kind={i === 2 ? 'student' : 'prof'} f={f} uid={'d13e' + i} {...FULL(300 + i * 440, 1040, 700)} flip={i % 2 === 1} look={i % 2 ? -0.7 : 0.7} mouth="talk" />)}</>}>
    {['…Moriarty…', '…rumours…', '…dangerous…', '…he must go…'].map((t, i) => <Bubble key={i} f={f} at={i * 12} text={t} x={340 + i * 420} y={220 + (i % 2) * 120} w={300} tail="b" />)}
  </Sc>
);
// 236.22 The doors that open so fast begin to close.
const D14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#1a1210" bg={<g>{R(-700, -700, 3320, 2480, '#3a2a22', 0)}{R(-700, 880, 3320, 900, '#2a1c16', 4)}</g>}
    mid={<SwingDoor x={960} y={900} w={440} h={760} open={1 - pr(f, 6, 40, io)} light="#fff0c0" />} />
);
const D15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.0, 960, 540)} base="#1a1210" shake={f > 14 && f < 24 ? 10 : 0} bg={<Corridor uid="d15c" dim={0.4} />}
    mid={<><SwingDoor x={520} y={960} w={380} h={680} open={1 - pr(f, 0, 14, io)} light="#fff0c0" /><SwingDoor x={1400} y={960} w={380} h={680} open={1 - pr(f, 20, 36, io)} light="#fff0c0" hinge="R" /></>}>
    <FlashW f={f} at={[14, 36]} d={4} o={0.2} c="#000" />
  </Sc>
);
// 239.64 And so the professor resigns.
const D16: React.FC<SP> = ({f, d}) => {
  const sig = typeOn('J. Moriarty', f, 20, 1.4);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="d16t" />}
      mid={<><Doc x={960} y={540} w={900} h={860} r={-2} title="LETTER OF RESIGNATION" size={46} lines={7} seed="d16">
        <text x={-60} y={340} fontFamily="Caveat" fontWeight={700} fontSize={84} fill="#1a1a2a">{sig}</text></Doc>
        {ARMS.wilY({uid: 'd16a', x: 900 + sig.length * 34, y: 880, ang: 140, s: 1.5, hand: 'hold', prop: inHand(140, <g transform="rotate(-40)"><Pen s={1.2} /></g>)})}</>} />
  );
};
// 241.9 Say it plainly, because it is the hinge of your entire life.
const D17: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 760, y: 400, z: 1.0}, {x: 740, y: 340, z: 2.2})} base="#1a1210" bg={<g>{R(-700, -700, 3320, 2480, '#3a2a22', 0)}</g>}
    mid={<SwingDoor x={960} y={900} w={440} h={760} open={0.3 + Math.sin(f / 12) * 0.1} light="#fff0c0" />}>
    <Word f={f} at={40} t="THE HINGE" x={1400} y={820} s={90} />
  </Sc>
);
// 245.58 At the height of your powers,
const D18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 500)} bg={<Lecture uid="d18l" f={f + 200} lines={['ä = −μ r / |r|³', 'Σ Pₙ(cos ψ)(a/r)ⁿ']} flag />} blur={3}
    mid={<AMoriartyYoung f={f} uid="d18w" {...MED(1460, 0.72)} mouth="talk" look={-0.4} pose={{...reach('R', ...toBody(MED(1460, 0.72), 1200, 400), {hand: 'point'}), armL: 8}} />} />
);
// 247.1 with the finest mathematical mind of your generation,
const D19: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 420)} bg={<Lecture uid="d19l" f={f + 200} />} blur={12}
    mid={<AMoriartyYoung f={f} uid="d19w" {...CU(960)} mouth="smile" eyes="open" look={0} />}>
    <Digits f={f} x={960} y={300} r={520} o={0.85} />
  </Sc>
);
// 249.9 the respectable world looks at you
const D20: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 520, z: 1.06}, {x: 1060, y: 520, z: 1.02})} bg={<Study uid="d20s" f={f} window={false} dim={0.3} />} blur={6}
    mid={<>{[0, 1, 2, 3].map((i) => i === 1 ? <AOldProfessor key={i} f={f} uid="d20p" {...MED(760, 0.85)} mouth="frown" brow="angry" eyes="half" look={0} pose={Steady} />
      : <AExtra key={i} i={200 + i} kind="prof" f={f} uid={'d20e' + i} {...MED(320 + i * 440, 0.8)} mouth="frown" brow="angry" eyes="half" look={0} pose={Steady} />)}</>} />
);
// 252.3 and quietly shows you the door.
const D21: React.FC<SP> = ({f, d}) => {
  const fg = FULL(1500, 1000, 760);
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Corridor uid="d21c" dim={0.2} />} blur={2}
      mid={<><SwingDoor x={760} y={1000} w={420} h={760} open={1} light="#d8dce4" />
        <AOldProfessor f={f} uid="d21p" {...fg} flip look={-0.6} mouth="neutral" brow="angry" pose={reach('R', ...toBody({...fg, flip: true}, 1100, 640), {hand: 'open'})} />
        <AMoriartyYoung f={f} uid="d21w" {...FULL(lerp(1150, 820, pr(f, 10, d)), 1000, 740)} back pose={walkPose(f, 0.7)} opacity={1 - pr(f, d - 20, d)} /></>} />
  );
};
// 254.68 Fine.
const D22: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 420)} base="#0a080c" bg={<LonStreet uid="d22l" f={f} time="dusk" fog={0.5} seed="d22" />} blur={12}
    mid={<AMoriartyYoung f={f} uid="d22w" {...CU(960)} mouth={f > 8 && f < 22 ? 'talk' : 'smile'} eyes="half" look={0} />}>
    <Bubble f={f} at={8} text="Fine." x={1460} y={300} w={240} tail="l" />
  </Sc>
);
// 256.16 If the respectable world does not want Professor Moriarty,
const D23: React.FC<SP> = ({f, d}) => {
  const fg = FULL(960, lerp(1060, 860, pr(f, 0, d)), lerp(760, 440, pr(f, 0, d)));
  return (
    <Sc cam={push(f, d, 1.0, 1.04, 960, 560)} base="#141820" bg={<LonStreet uid="d23l" f={f} time="dusk" fog={0.6} seed="d23" />} blur={3}
      mid={<AMoriartyYoung f={f} uid="d23w" {...fg} back pose={{...walkPose(f, 0.8), ...reach('R', ...toBody(fg, 1060, fg.y - fg.h * 0.45), {hand: 'hold', prop: <g>{R(-90, 0, 180, 130, '#5a3420', 4, 10)}{R(-30, -20, 60, 24, 'none', 4, 8)}</g>})}} />}
      fg={<Fog uid="d23f" f={f * 2} o={0.5} y={900} />} />
  );
};
// 259.84 then Professor Moriarty will stop being respectable.
const D24: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 440)} base="#0a080c" bg={<LonStreet uid="d24l" f={f} time="night" fog={0.6} seed="d24" />} blur={12}
    mid={<AMoriartyYoung f={f} uid="d24w" {...CU(960)} mouth="neutral" eyes="half" brow="angry" look={0} />}>
    <Tint c="#4a0a18" o={0.3} />
  </Sc>
);
const D25: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} base="#0a080c" bg={<LonStreet uid="d25l" f={f} time="night" fog={0.7} seed="d25" />} blur={8}
    mid={<AMoriartyHat f={f} uid="d25w" {...MCU(960)} mouth="smile" eyes="half" look={0} pose={Steady} />}
    fg={<Fog uid="d25f" f={f * 2} o={0.4} y={1000} />}>
    <FlashW f={f} at={[0]} d={8} o={0.5} />
  </Sc>
);

export const ROWS3: [number, React.FC<SP>][] = [
  [139.3, C3], [142.12, T01], [143.74, T02], [146.22, T03], [148.66, T04], [150.26, T05], [152.78, T06], [155.0, T07], [157.12, T08], [158.0, T09],
  [158.86, T10], [162.5, T11], [164.9, T12], [166.98, T13], [170.64, T14], [172.96, T15], [175.16, T16], [177.86, T17], [180.04, T18], [181.8, T19],
  [182.94, T20], [186.56, T21], [187.9, T22], [191.96, T23], [194.56, T24], [195.52, T25], [198.58, T26], [202.2, T27], [204.3, T28],
  [206.22, C4], [207.68, D01], [209.38, D02], [210.92, D03], [213.5, D04], [216.0, D05], [217.76, D06], [220.62, D07], [223.18, D08], [225.06, D09],
  [227.0, D10], [230.2, D11], [232.24, D12], [234.38, D13], [236.22, D14], [238.0, D15], [239.64, D16], [241.9, D17], [245.58, D18], [247.1, D19],
  [249.9, D20], [252.3, D21], [254.68, D22], [256.16, D23], [259.84, D24], [261.8, D25],
];
