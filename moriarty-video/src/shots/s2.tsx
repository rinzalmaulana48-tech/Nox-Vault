// BAB I (72 – 103): tanpa masa kecil · BAB II (103 – 139): angka patuh padamu.
import React from 'react';
import {MCU, CU, MED, FULL, NameTitle, ChapterBlack, Bubble, Stamp, FlashW, PhotoFrame, Tint} from '../v2/core';
import {Magazine, Crib, Chalkboard, Silhouette, Spot} from '../cap/world';
import {Cross, Newspaper} from '../cap/kit';
import {Pen, Watch, Book, Newspaper2, Baby, reach, toBody, inHand, sitHands} from '../v2/hands';
import {SP, Sc, push, drift, Table, Doc, Word, typeOn, pr, io, eo, lerp, R, P, Ln} from '../v2/tpl';
import {AMoriarty, AMoriartyYoung, AMoriartyBoy, AConanDoyle, AAlbert} from '../anime/acast';
import {AExtra} from '../anime/aextra';
import {LonStreet, Study, WDesk, Nursery, ToySoldier, Garden} from '../lon/loc';
import {ARMS, Digits, StoneArc, Chess, type Piece} from '../lon/props';

// ---------- BAB I ----------
const C1: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="I" title="The Man Without a Childhood" />;
// 74.34 And nobody, not even your creator,
const A01: React.FC<SP> = ({f, d}) => {
  const fig = MED(900, 0.95);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Study uid="a1s" f={f} dim={0.2} />} blur={8}
      mid={<><AConanDoyle f={f} uid="a1d" {...fig} eyes="half" look={0.3} mouth="neutral" pose={{sit: true, ...reach('R', ...toBody(fig, 1110 + Math.sin(f / 3) * 20, 930, true), {hand: 'hold', prop: <Pen s={1.3} />, r: -30}), ...reach('L', 400, 1000, {hand: 'relax'})}} />
        <WDesk uid="a1d" x={960} y={960} w={1400} papers={false} /><Doc x={1120} y={940} w={420} h={130} r={-4} lines={2} seed="a1" /></>} />
  );
};
// 76.22 wrote down where you were born.
const A02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a1810" bg={<Table uid="a2t" />}
    mid={<><Doc x={900} y={560} w={760} h={800} r={-3} title="MORIARTY, James" size={52} lines={0} seed="a2">
      {['BORN:', 'PLACE:', 'MOTHER:', 'FATHER:'].map((t, i) => <g key={t}><text x={-300} y={-120 + i * 110} fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#2a2024">{t}</text>{Ln(`M-60 ${-110 + i * 110} L300 ${-110 + i * 110}`, '#8a7a6a', 3)}<text x={60} y={-120 + i * 110} fontFamily="Caveat" fontWeight={700} fontSize={56} fill="#8a1a24" opacity={pr(f, 20 + i * 6, 26 + i * 6)}>?</text></g>)}
    </Doc>
      {ARMS.doyle({uid: 'a2a', x: 1360, y: 470, ang: 120, s: 1.7, hand: 'hold', prop: inHand(120, <g transform="rotate(-40)"><Pen s={1.3} /></g>)})}</>} />
);
// 78.1 That part is true, by the way.
const A03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#2a1810" bg={<Table uid="a3t" c="#4a2c1c" />}
    mid={<Magazine id="a3m" x={960} y={560} s={1.05} r={-4} title="THE STRAND" foot="SIXPENCE · 1893">
      <rect x={-300} y={-260} width={600} height={560} fill="#cfd8e0" /><text x={0} y={-160} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={46} fill="#2a2024">THE FINAL</text><text x={0} y={-100} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={46} fill="#2a2024">PROBLEM</text>
      <text x={0} y={-40} textAnchor="middle" fontFamily="Playfair Display" fontSize={30} fill="#4a3a3a">by A. Conan Doyle · 1893</text>
      <g transform="translate(0 160) scale(0.5)"><Silhouette x={-140} y={260} s={1.1} c="#2a3040" /><Silhouette x={140} y={260} s={1.1} c="#3a2a24" /></g>
    </Magazine>}>
    <Word f={f} at={10} t="TRUE!" x={1520} y={300} s={90} />
  </Sc>
);
// 79.74 The man who invented you, Arthur Conan Doyle, never gave you a childhood.
const A04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} bg={<Study uid="a4s" f={f} />} blur={9}
    mid={<AConanDoyle f={f} uid="a4d" {...MCU(1200)} mouth={f > 40 ? 'talk' : 'smile'} look={-0.3} pose={sitHands('clasp', 0.9)} />}>
    <NameTitle f={f} at={30} text="ARTHUR CONAN DOYLE" x={560} y={780} size={88} sub="CREATOR OF SHERLOCK HOLMES" />
  </Sc>
);
// 83.56 No village, no mother,
const A05: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 540, z: 1.04}, {x: 1020, y: 540, z: 1.0})} base="#3a2a22" bg={<g>{R(-700, -700, 3320, 2480, '#4a3428', 0)}{Array.from({length: 30}).map((_, i) => Ln(`M${-700 + i * 120} -700 L${-700 + i * 120} 1780`, '#3a2820', 20, 0.6))}</g>}>
    <PhotoFrame x={620} y={500} w={520} h={380} r={-4} sepia caption="village?"><div style={{width: 520, height: 380, background: '#e6dcc4'}} /></PhotoFrame>
    <PhotoFrame x={1320} y={540} w={420} h={480} r={3} sepia caption="mother?"><div style={{width: 420, height: 480, background: '#e6dcc4'}} /></PhotoFrame>
    <Cross f={f} at={6} x={620} y={500} s={1.6} />
    <Cross f={f} at={24} x={1320} y={540} s={1.6} />
  </Sc>
);
// 84.9 no first word.
const A06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 620)} bg={<Nursery uid="a6n" f={f} />} blur={5}
    mid={<><Crib x={960} y={900} s={1.6} f={f} /><g transform="translate(960 760)"><Baby f={f} s={1.4} awake /></g></>}>
    <Bubble f={f} at={10} text="…" x={1180} y={360} w={200} tail="l" />
  </Sc>
);
// 86.4 When the world finally meets you,
const A07: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 880, y: 560, z: 1.06}, {x: 1040, y: 540, z: 1.02})} bg={<LonStreet uid="a7l" f={f} time="day" fog={0.2} seed="a7" />} blur={4}
    mid={<>{[0, 1, 2, 3].map((i) => { const fg = FULL(380 + i * 400, 1000, 640 + (i % 2) * 30); return <AExtra key={i} i={70 + i} kind={i === 2 ? 'woman' : 'man'} f={f} uid={'a7e' + i} {...fg} look={0} mouth={i % 2 ? 'o' : 'neutral'} pose={{...reach('L', ...toBody(fg, fg.x - 50, 600 + Math.sin(f / 11 + i) * 6), {hand: 'hold', prop: <g transform="scale(0.6)"><Newspaper2 head="THE STRAND" /></g>}), ...reach('R', ...toBody(fg, fg.x + 50, 600 + Math.sin(f / 11 + i) * 6), {hand: 'hold'})}} />; })}</>} />
);
// 88.26 you are already finished,
const A08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#08060a" bg={<g>{R(-700, -700, 3320, 2480, '#0c0a10', 0)}<Spot x={960} w={720} o={0.5} id="a8sp" /></g>}
    mid={<AMoriarty f={f} uid="a8w" {...FULL(960, 990, 760)} mouth="neutral" eyes="half" look={0} pose={{armL: 6, armR: 6, elbL: -8, elbR: -8}} />}>
    <FlashW f={f} at={[0]} d={10} o={0.6} />
  </Sc>
);
// 89.98 already perfect,
const A09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} base="#08060a" bg={<g>{R(-700, -700, 3320, 2480, '#120c14', 0)}<Spot x={960} w={900} o={0.4} id="a9sp" /></g>}
    mid={<AMoriarty f={f} uid="a9w" {...MCU(960)} mouth="smile" look={-0.2} pose={{armL: 6, armR: 6}} />} />
);
// 91.6 already terrifying.
const A10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.15, 960, 400)} base="#08060a" bg={<g>{R(-700, -700, 3320, 2480, '#14080c', 0)}</g>}
    mid={<AMoriarty f={f} uid="a10w" {...CU(960)} mouth="smile" brow="angry" eyes="half" look={0} />}>
    <Tint c="#6a0a18" o={0.35} />
  </Sc>
);
// 93.28 What he did write down is this.
const A11: React.FC<SP> = ({f, d}) => {
  const txt = typeOn('a man of good birth and excellent education', f, 6, 0.9);
  const lx = 520 + Math.min(txt.length, 24) * 30, ly = txt.length > 24 ? 640 : 560;
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="a11t" />}
      mid={<><Doc x={940} y={580} w={1100} h={600} r={-2} lines={0} seed="a11">
        <text x={-480} y={-30} fontFamily="Caveat" fontWeight={700} fontSize={66} fill="#2a2024">{txt.slice(0, 24)}</text>
        <text x={-480} y={60} fontFamily="Caveat" fontWeight={700} fontSize={66} fill="#2a2024">{txt.slice(24)}</text></Doc>
        {ARMS.doyle({uid: 'a11a', x: lx, y: ly, ang: 140, s: 1.5, hand: 'hold', prop: inHand(140, <g transform="rotate(-40)"><Pen s={1.2} /></g>)})}</>} />
  );
};
// 95.34 You are a man of good birth and excellent education.
const A12: React.FC<SP> = ({f, d}) => {
  const b = MED(760, 0.62), al = MED(1260, 0.95);
  return (
    <Sc cam={drift(f, d, {x: 900, y: 560, z: 1.08}, {x: 1020, y: 540, z: 1.02})} bg={<Garden uid="a12g" f={f} />} blur={5}
      mid={<><AAlbert f={f} uid="a12a" {...FULL(1260, 1000, 720)} mouth="smile" look={-0.6} pose={{armL: 8, armR: 8}} />
        <AMoriartyBoy f={f} uid="a12b" {...FULL(800, 1000, 470)} mouth="smile" look={0.4} pose={{...reach('L', ...toBody(FULL(800, 1000, 470), 760, 780), {hand: 'hold', prop: <Book w={180} h={130} c="#2a4a6a" />}), ...reach('R', ...toBody(FULL(800, 1000, 470), 850, 790), {hand: 'fist'})}} /></>}>
      <Word f={f} at={10} t="GOOD BIRTH" x={420} y={220} s={74} />
      <Word f={f} at={40} t="EXCELLENT EDUCATION" x={1300} y={200} s={64} rot={3} />
    </Sc>
  );
};
// 98.62 And you have been given a gift ...
const A13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} bg={<Nursery uid="a13n" f={f} />} blur={10}
    mid={<AMoriartyBoy f={f} uid="a13b" {...MCU(960, 0.7)} mouth="smile" eyes="open" look={0} pose={{armL: 6, armR: 6}} />}>
    <Digits f={f} x={960} y={440} r={420} o={pr(f, 4, 20)} />
  </Sc>
);
// 100.9 ... that most men would kill for.
const A14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#0c080c" bg={<g>{R(-700, -700, 3320, 2480, '#140c12', 0)}<circle cx={960} cy={460} r={150} fill="#ffcf5a" opacity={0.85} /><circle cx={960} cy={460} r={260} fill="#ffcf5a" opacity={0.2} /><text x={960} y={490} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={110} fill="#3a2410">π</text></g>}
    mid={<>{[300, 640, 1280, 1620].map((x, i) => <Silhouette key={i} x={x} y={1040} s={1.5 + (i % 2) * 0.2} c="#05040a" arms={i % 2 ? 'up' : 'down'} />)}</>} />
);

// ---------- BAB II ----------
const C2: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="II" title="Numbers Obey You" />;
// 104.44 Other boys play with wooden soldiers.
const N01: React.FC<SP> = ({f, d}) => {
  const ty = 770;
  return (
    <Sc cam={drift(f, d, {x: 880, y: 600, z: 1.06}, {x: 1040, y: 580, z: 1.02})} bg={<Nursery uid="n1n" f={f} />} blur={3}
      mid={<>{[0, 1, 2].map((i) => { const fg = FULL(560 + i * 400, 1000, 520); const mv = i === 1 ? Math.sin(f / 9) : 0; return <AExtra key={i} i={80 + i} kind="kid" f={f} uid={'n1k' + i} {...fg} mouth={i === 1 ? 'smile' : 'talk'} look={i === 0 ? 0.5 : -0.4}
          pose={{...reach('R', ...toBody(fg, fg.x + 60 + mv * 30, ty - 24 - Math.max(0, mv) * 50), {hand: 'hold', prop: i === 1 ? <g transform="translate(0 70)"><ToySoldier x={0} y={0} s={0.42} c="#c8283c" /></g> : undefined}), ...reach('L', ...toBody(fg, fg.x - 60, ty - 8), {hand: 'relax'})}} />; })}
        <g>{R(300, ty, 1340, 34, '#8a5a38', 4, 6)}{R(300, ty + 34, 1340, 200, '#6a4228', 4)}{R(330, ty + 234, 40, 60, '#5a3420', 3)}{R(1570, ty + 234, 40, 60, '#5a3420', 3)}</g>
        {Array.from({length: 9}).map((_, i) => (i === 4 ? null : <ToySoldier key={i} x={380 + i * 150} y={ty + 8 + (i % 2) * 10} s={0.42} c={i % 2 ? '#c8283c' : '#2a4a8a'} r={i === 6 ? 70 : 0} />))}</>} />
  );
};
// 106.74 You play with equations.
const N02: React.FC<SP> = ({f, d}) => {
  const fig = MED(1360, 0.62);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Nursery uid="n2n" f={f} />} blur={3}
      mid={<><Chalkboard x={720} y={460} w={900} h={520} f={f} at={4} spf={1} lines={['x² + 2x + 1 = 0', '(x + 1)² = 0', 'x = −1']} />
        <AMoriartyBoy f={f} uid="n2b" {...fig} mouth="smile" look={-0.6} pose={{...reach('R', ...toBody(fig, 1180, 520 + Math.sin(f / 4) * 30), {hand: 'point'}), armL: 8}} /></>} />
  );
};
// 108.84 Other boys see a falling stone.
const N03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Garden uid="n3g" f={f} />} blur={2}
    mid={<><StoneArc t={pr(f, 0, d)} x0={1700} y0={300} x1={900} y1={980} />
      {[0, 1].map((i) => <AExtra key={i} i={90 + i} kind="kid" f={f} uid={'n3k' + i} {...FULL(420 + i * 260, 1000, 430)} mouth="o" brow="up" look={0.6} />)}</>} />
);
// 110.82 You see the mathematics of its fall,
const N04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 520)} bg={<Garden uid="n4g" f={f} />} blur={2}
    mid={<><StoneArc t={pr(f, 0, d)} path={1} math x0={1700} y0={300} x1={900} y1={980} />
      <AMoriartyBoy f={f} uid="n4b" {...FULL(420, 1000, 450)} mouth="smile" eyes="half" look={0.6} pose={{armL: 6, armR: 6}} /></>}>
    <Tint c="#203048" o={0.25} />
  </Sc>
);
// 112.6 the curve of it,
const N05: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 1500, y: 380, z: 1.5}, {x: 1200, y: 600, z: 1.35})} bg={<Garden uid="n5g" f={f} />} blur={4}
    mid={<StoneArc t={pr(f, 0, d)} path={pr(f, 0, d - 6, io)} x0={1700} y0={300} x1={900} y1={980} />} />
);
// 114.0 the exact second it will strike the ground.
const N06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#3a5a2a" bg={<g>{R(-700, -700, 3320, 2480, '#5a8a3a', 0)}</g>}
    mid={ARMS.boy({uid: 'n6a', x: 900, y: 640, ang: 175, s: 2.1, hand: 'hold', prop: inHand(175, <g transform="translate(-30 -120)"><Watch f={f * 3} s={2.2} /></g>)})}>
    <Word f={f} at={8} t="1.43 s" x={1460} y={260} s={100} />
  </Sc>
);
// 115.5 benturan
const N07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.0, 900, 900)} bg={<Garden uid="n7g" f={f} />} shake={f > 18 && f < 30 ? 8 : 0}
    mid={<StoneArc t={pr(f, 0, 18)} x0={1300} y0={600} x1={900} y1={980} />}>
    <FlashW f={f} at={[18]} d={6} o={0.4} />
  </Sc>
);
// 116.76 The world to you is not a mystery.
const N08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} bg={<Garden uid="n8g" f={f} />} blur={10}
    mid={<AMoriartyBoy f={f} uid="n8b" {...CU(960, 0.62)} mouth="neutral" eyes="half" look={0.3} />}>
    <Digits f={f} x={960} y={440} r={520} o={0.55} />
  </Sc>
);
// 119.06 It is a problem.
const N09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} bg={<Nursery uid="n9n" />} blur={6}
    mid={<Chalkboard x={960} y={460} w={1300} h={640} f={f} at={2} spf={0.9} lines={['THE WORLD =', 'PROBLEM']} />} />
);
// 120.3 And every problem has a solution.
const N10: React.FC<SP> = ({f, d}) => {
  const fig = MED(1450, 0.6);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} bg={<Nursery uid="n10n" />} blur={4}
      mid={<><Chalkboard x={820} y={460} w={1200} h={640} f={f + 99} at={0} lines={['PROBLEM', '', '']} />
        <text x={820} y={600} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={110} fill="#ffcf5a">{typeOn('→ SOLUTION', f, 10, 1.2)}</text>
        <AMoriartyBoy f={f} uid="n10b" {...fig} mouth="smile" look={-0.6} pose={{...reach('R', ...toBody(fig, 1260, 560), {hand: 'point'}), armL: 8}} /></>} />
  );
};
// 122.98 Remember the numbers.
const N11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06)} bg={<Nursery uid="n11n" />} blur={4}
    mid={<Chalkboard x={960} y={460} w={1400} h={680} f={f + 999} lines={['3.14159  2.71828', '1.41421  1.61803', '(a + b)ⁿ']} />}>
    <Stamp f={f} at={8} x={1500} y={230} />
  </Sc>
);
// 124.22 They will make you famous before you are old enough to grow a beard.
const N12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 500)} bg={<LonStreet uid="n12l" f={f} time="day" fog={0.2} seed="n12" />} blur={8}
    mid={<AMoriartyYoung f={f} uid="n12w" {...MCU(1300)} mouth="smile" look={-0.4} pose={{armL: 6, armR: 6}} />}>
    <Newspaper f={f} at={6} head="BOY WONDER OF MATHEMATICS" sub="Young scholar astonishes the professors" date="LONDON" x={620} y={520} w={760} />
  </Sc>
);
// 127.32 And they will teach you the most dangerous lesson a man can learn.
const N13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.12, 960, 420)} base="#0a080c" bg={<Study uid="n13s" f={f} dim={0.7} />} blur={12}
    mid={<AMoriartyYoung f={f} uid="n13w" {...CU(960)} mouth="neutral" eyes="half" brow="angry" look={0} />}>
    <Tint c="#1a0a20" o={0.4} />
  </Sc>
);
// 130.78 That people, too, are just problems.
const N14: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 560, z: 1.05}, {x: 1040, y: 540, z: 1.0})} bg={<LonStreet uid="n14l" f={f} time="day" fog={0.2} seed="n14" />} blur={3}
    mid={<>{[0, 1, 2, 3, 4].map((i) => { const x = 260 + i * 350 + f * (i % 2 ? 1.2 : -1.0); return <g key={i}><AExtra i={100 + i} kind={i === 1 || i === 4 ? 'woman' : i === 3 ? 'bobby' : 'man'} f={f + i * 7} uid={'n14e' + i} {...FULL(x, 1000, 620)} walk={1} flip={i % 2 === 0} />
      {f > 10 + i * 6 ? <text x={x} y={300} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={64} fill="#ffcf5a" stroke="#1d1820" strokeWidth={5} paintOrder="stroke">{['x', 'y', 'n', 'k', 'z'][i]} = ?</text> : null}</g>; })}</>} />
);
// 134.22 And problems can be solved.
const P0: Piece[] = [[4, 7, 'w', 'K'], [3, 7, 'w', 'Q'], [2, 6, 'w', 'P'], [5, 6, 'w', 'P'], [6, 7, 'w', 'N'], [4, 0, 'b', 'K'], [3, 1, 'b', 'P'], [5, 2, 'b', 'N'], [2, 2, 'b', 'P'], [6, 1, 'b', 'P']];
const N15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#1a1014" bg={<Table uid="n15t" c="#3a2a22" dark="#2a1c16" />}
    mid={<><Chess x={960} y={620} s={1} pieces={P0} />
      {ARMS.wilY({uid: 'n15a', x: lerp(1500, 1260, pr(f, 0, d, io)), y: lerp(200, 330, pr(f, 0, d, io)), ang: 140, s: 1.5, hand: 'relax'})}</>} />
);
// 136.32 Moved,
const N16: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 4, 24);
  return (
    <Sc cam={push(f, d, 1.04, 1.12, 960, 560)} base="#1a1014" bg={<Table uid="n16t" c="#3a2a22" dark="#2a1c16" />}
      mid={<Chess x={960} y={620} pieces={P0} move={{from: [6, 7], to: [5, 5], t}} grab={(gx, gy) => { const o = (1 - pr(f, 0, 5, eo)) + pr(f, 27, 38, io); return <g transform={`translate(${o * 520} ${-o * 620})`}>{ARMS.wil({uid: 'n16h', x: gx + 34, y: gy - 150, ang: 32, s: 1.05, hand: 'hold'})}</g>; }} />}>
      <Word f={f} at={10} t="MOVED" x={1500} y={220} s={100} />
    </Sc>
  );
};
// 137.6 removed.
const N17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 560)} base="#1a1014" bg={<Table uid="n17t" c="#3a2a22" dark="#2a1c16" />}
    mid={<Chess x={960} y={620} pieces={P0.map((p) => (p[0] === 6 && p[1] === 7 ? [5, 5, 'w', 'N'] as Piece : p))} move={{from: [5, 2], to: null, t: pr(f, 4, 26)}} grab={(gx, gy) => { const o = (1 - pr(f, 0, 5, eo)) + pr(f, 40, 60, io); return <g transform={`translate(${o * 520} ${-o * 620})`}>{ARMS.wil({uid: 'n17h', x: gx + 34, y: gy - 150, ang: 32, s: 1.05, hand: 'hold'})}</g>; }} />}>
    <Word f={f} at={6} t="REMOVED" x={1460} y={220} s={100} c="#ff8a8a" />
  </Sc>
);

export const ROWS2: [number, React.FC<SP>][] = [
  [71.98, C1], [74.34, A01], [76.22, A02], [78.1, A03], [79.74, A04], [83.56, A05], [84.9, A06], [86.4, A07], [88.26, A08], [89.98, A09], [91.6, A10],
  [93.28, A11], [95.34, A12], [98.62, A13], [100.9, A14],
  [103.08, C2], [104.44, N01], [106.74, N02], [108.84, N03], [110.82, N04], [112.6, N05], [114.0, N06], [115.5, N07], [116.76, N08], [119.06, N09], [120.3, N10],
  [122.98, N11], [124.22, N12], [127.32, N13], [130.78, N14], [134.22, N15], [136.32, N16], [137.6, N17],
];
