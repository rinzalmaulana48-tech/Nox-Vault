// BAB VIII (414 – 471): Holmes · BAB IX (471 – 529): kamu pergi sendiri · kartu penutup.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {MCU, CU, MED, FULL, ChapterBlack, Bubble, LocTag, NameTitle, FlashW, Tint, Split, Fade, FONT, CREAM, RED, OL} from '../v2/core';
import {Calendar} from '../cap/world';
import {Scissors, Pistol, reach, toBody, inHand, sitHands} from '../v2/hands';
import {walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, Doc, Word, pr, io, eo, lerp, clamp, R, P, Ln} from '../v2/tpl';
import {AMoriarty, AMoriartyHat, AHolmesRobe, AHolmesGown, AHolmesStreet, AMoran} from '../anime/acast';
import {LonStreet, Study, WebMap, BakerSt, Door221B, Manor, Fog, Armchair} from '../lon/loc';
import {ARMS, Threads, Chess, Coins, Snow, Digits, Magnifier, type Piece} from '../lon/props';
import {BRAND} from '../brand';
import {Grain} from '../cap/kit';

const Steady = {armL: 6, armR: 6, elbL: -8, elbR: -8};
const Cipher = () => <g>{['534  C2  13  127  36', '31  4  17  21  41', 'DOUGLAS  109  293'].map((t, i) => <text key={i} x={0} y={-100 + i * 90} textAnchor="middle" fontFamily="Courier New" fontWeight={700} fontSize={52} fill="#1a1a2a">{t}</text>)}</g>;
// rumah kartu: build 0..1 (kartu muncul), fall 0..1 (runtuh)
const Cards: React.FC<{build: number; fall: number}> = ({build, fall}) => {
  const cards: [number, number, number][] = [];
  [4, 3, 2, 1].forEach((n, row) => { for (let i = 0; i < n; i++) { const cx = 960 + (i - (n - 1) / 2) * 200, y = 960 - row * 230; cards.push([cx - 50, y, 18], [cx + 50, y, -18]); if (i < n - 1) cards.push([cx + 100, y - 225, 90]); } });
  return (
    <g>{cards.map(([x, y, r], i) => { const show = clamp(build * cards.length - i); const k = clamp(fall * 1.6 - (1 - y / 960) * 0.6); const fy = y + k * k * (1000 - y + 60), rr = r + k * (i % 2 ? 80 : -90), fx = x + k * (i % 3 - 1) * 160;
      return show > 0 ? <g key={i} transform={`translate(${fx} ${fy}) rotate(${rr})`} opacity={show}>{R(-70, -220, 140, 220, '#f6f0e2', 4, 8)}{R(-56, -206, 112, 192, 'none', 3, 6, {stroke: i % 2 ? '#c8283c' : '#1d1820'})}<text x={0} y={-90} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={56} fill={i % 2 ? '#c8283c' : '#1d1820'}>{i % 2 ? '♥' : '♠'}</text></g> : null; })}</g>
  );
};

// ---------- BAB VIII ----------
const C8: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="VIII" title="Holmes" />;
// 415.9 ... a thread gets pulled in a country house in Sussex,
const H01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.1}, {x: 1000, y: 540, z: 1.02})} base="#1a2030" bg={<Manor uid="h1m" f={f} />}
    mid={<Threads x={1000} y={560} t={1} f={f} n={1} len={1600} spread={[-0.35, -0.3]} hot={f > 20 ? 0 : -1} seed="h1" w={6} />}>
    <LocTag f={f} text="BIRLSTONE MANOR" sub="SUSSEX" at={6} />
  </Sc>
);
// 418.78 and a message in cipher arrives from your trembling Porlock,
const H02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#14161c" bg={<Door221B uid="h2d" f={f} />} blur={2}
    mid={<g transform={`translate(${lerp(1260, 960, pr(f, 0, 20, eo))} ${lerp(500, 640, pr(f, 0, 20, eo))}) rotate(${lerp(30, -6, pr(f, 0, 20))})`}>{R(-130, -80, 260, 160, '#efe4c8', 4)}{P('M-130 -80 L0 10 L130 -80', 'none', 3)}<circle cx={90} cy={-40} r={20} fill="#b01e2e" /></g>}>
    <LocTag f={f} text="221B BAKER STREET" at={4} />
  </Sc>
);
// 420.6 sandi di tangan Holmes
const H03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#2a1810" bg={<Table uid="h3t" c="#4a2c1c" />}
    mid={<><Doc x={900} y={540} w={900} h={520} r={-3} lines={0} c="#efe4c8"><Cipher /></Doc>
      {ARMS.holR({uid: 'h3a', x: 1400, y: 640, ang: 105, s: 1.7, hand: 'hold'})}</>} />
);
// 422.56 and a detective in a dressing gown sits up in Baker Street
const H04: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 18, 44, eo);
  const fig = {x: 960, y: lerp(1640, 1560, k), h: lerp(1480, 1520, k)};
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<BakerSt uid="h4b" f={f} />} blur={4}
      mid={<><Armchair x={960} y={1060} s={1.05} c="#6a2a24" /><AHolmesRobe f={f} uid="h4h" {...fig} tilt={lerp(-14, 0, k)} eyes={k > 0.3 ? 'open' : 'half'} brow={k > 0.3 ? 'up' : 'neutral'} mouth="neutral" look={0} pose={{sit: true, ...sitHands('lap', 0.8)}} /></>} />
  );
};
// 425.5 Holmes CU, mata melebar
const H05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.12, 960, 420)} bg={<BakerSt uid="h5b" f={f} />} blur={12}
    mid={<AHolmesRobe f={f} uid="h5h" {...CU(960)} eyes={f > 14 ? 'wide' : 'open'} brow="up" mouth={f > 30 ? 'smile' : 'neutral'} look={0} />}>
    <FlashW f={f} at={[14]} d={6} o={0.4} />
  </Sc>
);
// 427.8 ... begins at last to see the shape of the whole web.
const H06: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 470, z: 1.5}, {x: 940, y: 520, z: 1.0})} base="#2a1a12" bg={<WebMap uid="h6m" f={f} t={pr(f, 0, d - 20)} spider={f > d - 30} />}
    fg={ARMS.holR({uid: 'h6a', x: lerp(1500, 1300, pr(f, 0, d)), y: 600, ang: 140, s: 1.4, hand: 'hold', prop: inHand(140, <g transform="rotate(-20)"><Magnifier s={1.2} /></g>)})} />
);
// 431.24 His name has been in your ear for years.
const H07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 460)} base="#0a0810" bg={<Study uid="h7s" f={f} dim={0.4} />} blur={10}
    mid={<><AMoran f={f} uid="h7m" {...MCU(560, 0.95)} mouth={f % 16 < 10 ? 'talk' : 'neutral'} look={0.7} pose={Steady} /><AMoriarty f={f} uid="h7w" {...MCU(1260)} mouth="neutral" eyes="half" look={-0.3} pose={Steady} /></>}>
    <Bubble f={f} at={8} text="…Holmes…" x={820} y={280} w={300} tail="l" />
  </Sc>
);
// 434.42 Of course it has.
const H08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 420)} base="#0a0810" bg={<Study uid="h8s" f={f} dim={0.4} />} blur={12}
    mid={<AMoriarty f={f} uid="h8w" {...CU(960)} mouth="smile" eyes="half" look={0} />} />
);
// 435.78 You know every quiver,
const H09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#1a0e14" bg={<g>{R(-700, -700, 3320, 2480, '#1c1218', 0)}</g>}
    mid={<><Threads x={-200} y={540} t={1} f={f} n={7} len={2600} spread={[-0.3, 0.3]} hot={Math.floor(f / 10) % 7} seed="h9" w={5} />
      {ARMS.wil({uid: 'h9a', x: 1040, y: 560, ang: 165, s: 2.0, hand: 'point'})}</>} />
);
// 437.7 and this quiver is different.
const H10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.15, 960, 540)} base="#1a0e14" shake={f > 14 ? 5 : 0} bg={<g>{R(-700, -700, 3320, 2480, '#1c1218', 0)}</g>}
    mid={<Threads x={-200} y={540} t={1} f={f * 3} n={7} len={2600} spread={[-0.3, 0.3]} hot={3} seed="h10" w={7} />}>
    <FlashW f={f} at={[14, 40]} d={5} o={0.3} c="#ff3a4a" />
  </Sc>
);
// 440.18 This one is a mind,
const H11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 420)} base="#0e1220" bg={<BakerSt uid="h11b" f={f} dim={0.3} />} blur={12}
    mid={<AHolmesRobe f={f} uid="h11h" {...CU(960)} mouth="neutral" eyes="open" brow="angry" look={0} />}>
    <Digits f={f} x={960} y={300} r={520} o={0.5} />
    <Tint c="#203060" o={0.25} />
  </Sc>
);
// 442.62 the only other mind in London that works like yours.
const H12: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Split f={f}
      left={<Sc cam={push(f, d, 1.0, 1.06, 960, 440)} bg={<Study uid="h12s" f={f} dim={0.4} />} blur={10} mid={<AMoriarty f={f} uid="h12w" {...CU(560)} mouth="neutral" eyes="half" look={0.5} />} />}
      right={<Sc cam={push(f, d, 1.0, 1.06, 960, 440)} bg={<BakerSt uid="h12b" f={f} dim={0.3} />} blur={10} mid={<AHolmesRobe f={f} uid="h12h" {...CU(1360)} mouth="neutral" eyes="half" look={-0.5} />} />} />
  </AbsoluteFill>
);
const H13: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Split f={f + 10} slant={-80}
      left={<Sc cam={push(f, d, 1.08, 1.14, 960, 420)} bg={<Study uid="h13s" f={f} dim={0.4} />} blur={10} mid={<AMoriarty f={f} uid="h13w" {...CU(560)} mouth="smile" eyes="open" look={0.5} />} />}
      right={<Sc cam={push(f, d, 1.08, 1.14, 960, 420)} bg={<BakerSt uid="h13b" f={f} dim={0.3} />} blur={10} mid={<AHolmesRobe f={f} uid="h13h" {...CU(1360)} mouth="smile" eyes="open" look={-0.5} />} />} />
    <Digits f={f} x={960} y={460} r={360} o={0.7} />
  </AbsoluteFill>
);
// 447.96 Sherlock Holmes calls you the Napoleon of crime.
const H14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} bg={<BakerSt uid="h14b" f={f} />} blur={9}
    mid={<AHolmesRobe f={f} uid="h14h" {...MCU(1250)} mouth={f % 18 < 12 ? 'talk' : 'neutral'} look={-0.3} pose={Steady} />}>
    <NameTitle f={f} at={20} text="THE NAPOLEON OF CRIME" x={560} y={780} size={80} sub="— SHERLOCK HOLMES" />
  </Sc>
);
// 450.92 Nobody else in your life ever pays you a compliment that large.
const H15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} base="#0a0810" bg={<Study uid="h15s" f={f} />} blur={10}
    mid={<AMoriarty f={f} uid="h15w" {...MCU(960)} mouth="smile" eyes={f > 40 && f < 70 ? 'closed' : 'half'} look={0} pose={sitHands('clasp', 0.76)} />} />
);
// 454.82 And then, on the 4th of January,
const H16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#2a1810" bg={<Table uid="h16t" />}
    mid={<Calendar x={960} y={540} s={1.7} month="JAN" day="4" year="1891" />} />
);
// 457.3 he crosses your path.
const H17: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 0, d);
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} base="#121620" bg={<LonStreet uid="h17l" f={f} time="dusk" fog={0.6} seed="h17" />} blur={3}
      mid={<><AMoriartyHat f={f} uid="h17w" {...FULL(lerp(300, 1100, k), 1000, 720)} pose={walkPose(f, 1)} look={k > 0.5 ? 0.8 : 0.3} mouth="neutral" eyes="half" />
        <AHolmesStreet f={f} uid="h17h" {...FULL(lerp(1620, 820, k), 1020, 740)} flip pose={walkPose(f + 8, 1)} look={k > 0.5 ? -0.8 : -0.3} mouth="smile" /></>}
      fg={<Fog uid="h17f" f={f * 2} o={0.4} y={1000} />} />
  );
};
// 459.58 He interferes.
const H18: React.FC<SP> = ({f, d}) => {
  const snip = Math.abs(Math.sin(f / 4)) * 0.6;
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#1a0e14" bg={<g>{R(-700, -700, 3320, 2480, '#22161a', 0)}</g>}
      mid={<><Threads x={-200} y={560} t={1} f={f} n={1} len={f > 24 ? 1150 : 2600} spread={[0, 0.01]} seed="h18" w={7} hot={0} />
        {ARMS.holS({uid: 'h18a', x: 1000, y: 620, ang: 160, s: 2.0, hand: 'hold', prop: inHand(160, <g transform="rotate(90)"><Scissors o={f > 24 ? 0 : snip} s={1.6} /></g>)})}</>}>
      <FlashW f={f} at={[24]} d={5} o={0.35} />
    </Sc>
  );
};
// 461.18 A plan of yours, delicate months in the building,
const H19: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 600)} base="#2a1810" bg={<Table uid="h19t" c="#2a4a3a" dark="#1e382c" />}
    mid={<Cards build={pr(f, 0, d - 10)} fall={0} />} />
);
// 464.32 collapses because one consulting detective put his finger ...
const H20: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04, 960, 600)} base="#2a1810" bg={<Table uid="h20t" c="#2a4a3a" dark="#1e382c" />} shake={f < 20 ? 4 : 0}
    mid={<Cards build={1} fall={pr(f, 0, 36)} />} />
);
// 466.6 ... exactly where your thread was thinnest.
const H21: React.FC<SP> = ({f, d}) => {
  const a = (7 / 22) * Math.PI * 2 + 0.1, L = 380;
  return (
    <Sc cam={drift(f, d, {x: 900 + Math.cos(a) * L, y: 470 + Math.sin(a) * L, z: 1.5}, {x: 900 + Math.cos(a) * L, y: 470 + Math.sin(a) * L, z: 1.9})} base="#2a1a12" bg={<WebMap uid="h21m" f={f} t={1} hot={7} cut={f > 40 ? 7 : -1} />}
      mid={ARMS.holR({uid: 'h21a', x: 900 + Math.cos(a) * L, y: 470 + Math.sin(a) * L + (f > 30 ? 6 : 0), ang: 160, s: 1.2, hand: 'point'})} />
  );
};
// 469.0 kemarahan pertama
const H22: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.14, 960, 420)} base="#0a0608" bg={<Study uid="h22s" f={f} dim={0.6} />} blur={12} shake={f > 10 && f < 18 ? 4 : 0}
    mid={<AMoriarty f={f} uid="h22w" {...CU(960)} mouth="frown" brow="angry" eyes="open" look={0} />}>
    <Tint c="#6a0a18" o={0.35} />
  </Sc>
);

// ---------- BAB IX ----------
const C9: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="IX" title="You Go Yourself" />;
// 473.7 You go yourself, only to talk.
const G01: React.FC<SP> = ({f, d}) => {
  const fig = MED(960, 0.95);
  const k = pr(f, 4, 36, io);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} base="#0a0810" bg={<Study uid="g1s" f={f} dim={0.3} />} blur={8}
      mid={k < 1 ? <AMoriarty f={f} uid="g1w" {...fig} mouth="neutral" eyes="half" look={0} pose={{...reach('R', ...toBody(fig, 900, lerp(700, 260, k)), {hand: 'hold', prop: <g transform="translate(0 -20)">{R(-110, -160, 220, 170, '#232228', 4, 8)}{R(-170, 0, 340, 26, '#232228', 4, 13)}{R(-110, -30, 220, 30, '#3a2a2c', 3)}</g>}), armL: 8}} />
        : <AMoriartyHat f={f} uid="g1h" {...fig} mouth="smile" eyes="half" look={0} pose={Steady} />} />
  );
};
// 476.82 That is what you tell yourself.
const G02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 440)} base="#0a0810" bg={<Study uid="g2s" f={f} dim={0.5} />} blur={12}
    mid={<AMoriartyHat f={f} uid="g2w" {...CU(960)} mouth="smile" eyes="half" look={0.3} />} />
);
// 478.5 You walk to 221B Baker Street,
const G03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} base="#121620" bg={<Door221B uid="g3d" f={f} />} blur={2}
    mid={<AMoriartyHat f={f} uid="g3w" {...FULL(lerp(200, 640, pr(f, 0, d)), 1040, 760)} pose={walkPose(f, 0.9)} mouth="neutral" eyes="half" look={0.6} />}
    fg={<Fog uid="g3f" f={f * 2} o={0.5} y={1000} />}>
    <LocTag f={f} text="221B BAKER STREET" sub="4 JANUARY 1891" at={6} />
  </Sc>
);
// 480.94 alone, unannounced,
const G04: React.FC<SP> = ({f, d}) => {
  const knock = [10, 22, 34].some((a) => f >= a && f < a + 5);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#1a2a4a" bg={<g>{R(-700, -700, 3320, 2480, '#1a2a4a', 0)}{R(-200, -100, 900, 1300, '#20325a', 5, 6)}{R(1100, -100, 900, 1300, '#20325a', 5, 6)}<circle cx={960} cy={540} r={60} fill="#d8b860" stroke={OL} strokeWidth={5} /></g>} shake={knock ? 3 : 0}
      mid={ARMS.wil({uid: 'g4a', x: knock ? 860 : 900, y: 640, ang: 100, s: 2.0, hand: 'fist'})}>
      <Word f={f} at={10} t="KNOCK" x={1500} y={300} s={80} until={30} />
      <Word f={f} at={34} t="KNOCK." x={1500} y={300} s={80} />
    </Sc>
  );
};
// 483.3 and you sit down across from the only man alive who understands you.
const Seats: React.FC<{f: number; uid: string; mw?: React.ComponentProps<typeof AMoriarty>['mouth']; mh?: React.ComponentProps<typeof AMoriarty>['mouth']; ew?: 'open' | 'half'; eh?: 'open' | 'half'}> = ({f, uid, mw = 'neutral', mh = 'neutral', ew = 'half', eh = 'half'}) => (
  <>
    <Armchair x={480} y={1080} s={0.95} c="#5a1a24" /><Armchair x={1440} y={1080} s={0.95} c="#6a2a24" />
    <AMoriarty f={f} uid={uid + 'w'} x={480} y={1560} h={1500} mouth={mw} eyes={ew} look={0.6} pose={{sit: true, ...sitHands('knees', 0.76)}} />
    <AHolmesRobe f={f} uid={uid + 'h'} x={1440} y={1560} h={1500} mouth={mh} eyes={eh} look={-0.6} pose={{sit: true, ...sitHands('knees', 0.8)}} />
  </>
);
const G05: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 560, z: 1.12}, {x: 960, y: 540, z: 1.0})} bg={<BakerSt uid="g5b" f={f} />} blur={4}
    mid={<Seats f={f} uid="g5" />} />
);
// 487.46 And the two of you speak the way chess masters speak,
const P1: Piece[] = [[4, 7, 'w', 'K'], [3, 6, 'w', 'Q'], [2, 5, 'w', 'N'], [5, 6, 'w', 'P'], [6, 5, 'w', 'B'], [4, 0, 'b', 'K'], [3, 2, 'b', 'Q'], [5, 2, 'b', 'N'], [2, 1, 'b', 'P'], [6, 2, 'b', 'P']];
const G06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#1a1014" bg={<Table uid="g6t" c="#3a2a22" dark="#2a1c16" />}
    mid={<><Chess x={960} y={600} pieces={P1} move={{from: [2, 5], to: [3, 3], t: pr(f, 10, 34)}} grab={(gx, gy) => { const o = (1 - pr(f, 0, 10, eo)) + pr(f, 36, 50, io); return <g transform={`translate(${-o * 500} ${-o * 600})`}>{ARMS.wil({uid: 'g6a', x: gx - 30, y: gy - 120, ang: -30, s: 1.05, hand: 'hold'})}</g>; }} />
      {ARMS.holR({uid: 'g6b', x: 1500, y: 260, ang: 120, s: 1.5, hand: 'relax'})}</>} />
);
// 490.48 politely, over the board,
const G07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<BakerSt uid="g7b" f={f} />} blur={5}
    mid={<><Seats f={f} uid="g7" mw="smile" mh="smile" ew="open" eh="open" /><g transform="translate(960 900) scale(0.5)"><Chess x={0} y={0} pieces={P1} /></g></>} />
);
// 492.44 while the pieces sharpen their knives.
const G08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.3, 960, 520)} base="#1a1014" bg={<Table uid="g8t" c="#3a2a22" dark="#2a1c16" />}
    mid={<Chess x={960} y={600} pieces={P1} knives={pr(f, 6, 30, eo)} />}>
    <Tint c="#4a0a14" o={0.3} />
  </Sc>
);
// 495.28 Everything I have to say has already crossed your mind, he tells you.
const G09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} bg={<BakerSt uid="g9b" f={f} />} blur={10}
    mid={<AHolmesRobe f={f} uid="g9h" {...MCU(1250)} mouth={f < 80 && f % 14 < 9 ? 'talk' : 'smile'} eyes="half" look={-0.5} pose={Steady} />}>
    <Bubble f={f} at={4} text="Everything I have to say has already crossed your mind." x={560} y={320} w={620} tail="r" />
  </Sc>
);
// 499.08 And you answer, calm as snowfall,
const G10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 440)} base="#0e1220" bg={<BakerSt uid="g10b" f={f} dim={0.3} />} blur={12}
    mid={<AMoriarty f={f} uid="g10w" {...CU(960)} mouth="smile" eyes="half" look={0.3} />}>
    <Snow f={f} o={0.8} />
  </Sc>
);
// 501.86 then possibly my answer has crossed yours.
const G11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} bg={<BakerSt uid="g11b" f={f} />} blur={10}
    mid={<AMoriarty f={f} uid="g11w" {...MCU(700)} mouth={f < 70 && f % 14 < 9 ? 'talk' : 'smile'} eyes="half" look={0.5} pose={Steady} />}>
    <Bubble f={f} at={2} text="Then possibly my answer has crossed yours." x={1380} y={320} w={560} tail="l" />
    <Snow f={f} o={0.35} />
  </Sc>
);
// 504.58 He shows you the revolver in his pocket.
const G12: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 4, 26, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#3a2a22" bg={<g>{R(-700, -700, 3320, 2480, '#8a6a5a', 0)}{Array.from({length: 12}).map((_, i) => Ln(`M${-700 + i * 300} -700 L${-500 + i * 300} 1780`, '#6a4e42', 30, 0.5))}{P('M300 520 L1500 520 L1520 1200 L280 1200 Z', '#6a4e42', 5)}</g>}
      mid={<g transform={`translate(${lerp(980, 860, k)} ${lerp(720, 470, k)}) rotate(-8)`}><Pistol s={2.6} /></g>}
      fg={<g>{P('M260 600 L1540 600 L1560 1200 L240 1200 Z', '#7a5a4a', 5)}{ARMS.holR({uid: 'g12a', x: lerp(980, 860, k) - 10, y: lerp(720, 470, k) + 90, ang: 175, s: 1.6, hand: 'hold'})}</g>} />
  );
};
// 506.94 You show him that you already knew it was there.
const G13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 480)} bg={<BakerSt uid="g13b" f={f} />} blur={10}
    mid={<AMoriarty f={f} uid="g13w" {...MCU(960)} mouth="smile" eyes="half" look={0.4} pose={{...reach('R', 820, 900, {hand: 'point', bend: 'in'}), armL: 6}} />}>
    <Word f={f} at={20} t="I KNOW." x={1500} y={260} s={90} />
  </Sc>
);
// 509.54 You give him his choice,
const G14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<BakerSt uid="g14b" f={f} dim={0.2} />} blur={5}
    mid={<Seats f={f} uid="g14" mw="talk" mh="neutral" ew="open" eh="half" />} />
);
// 511.04 the only choice you ever give anyone.
const G15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="g15t" c="#3a2a22" dark="#2a1c16" />}
    mid={<>{[['STAND CLEAR', 640, -4], ['BE DESTROYED', 1280, 4]].map(([t, x, r]) => <Doc key={t as string} x={x as number} y={560} w={480} h={300} r={r as number} lines={0} c="#efe4c8"><text x={0} y={20} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={54} fill={t === 'BE DESTROYED' ? '#8a1a24' : '#2a2024'}>{t}</text></Doc>)}
      <text x={960} y={580} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={80} fill="#fff3dc" stroke={OL} strokeWidth={6} paintOrder="stroke">OR</text></>} />
);
// 513.76 Stand clear of my path or be destroyed.
const G16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.16, 960, 420)} base="#0a0608" bg={<BakerSt uid="g16b" f={f} dim={0.55} />} blur={12} shake={f > 60 && f < 70 ? 5 : 0}
    mid={<AMoriarty f={f} uid="g16w" {...CU(960)} mouth={f < 90 && f % 14 < 9 ? 'talk' : 'frown'} brow="angry" eyes="half" look={0} />}>
    <Tint c="#5a0a14" o={0.3} />
    <Bubble f={f} at={2} text="Stand clear of my path… or be destroyed." x={1480} y={300} w={520} tail="l" />
  </Sc>
);
// 517.2 He refuses.
const G17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 420)} bg={<BakerSt uid="g17b" f={f} />} blur={12}
    mid={<AHolmesRobe f={f} uid="g17h" {...CU(960)} mouth="smile" eyes="half" look={Math.sin(f / 4) * 0.5} />} />
);
// 518.5 Of course he refuses.
const G18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 420)} base="#0a0608" bg={<BakerSt uid="g18b" f={f} dim={0.4} />} blur={12}
    mid={<AMoriarty f={f} uid="g18w" {...CU(960)} mouth="smile" eyes="half" look={0.2} />} />
);
// 519.86 He is the one man in London who is not for sale,
const G19: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 10, 40, io);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="g19t" c="#3a2a22" dark="#2a1c16" />}
      mid={<><Coins x={lerp(1000, 400, k)} y={560} n={9} s={1.2} spread={110} seed="g19" />{ARMS.holR({uid: 'g19a', x: lerp(1260, 700, k), y: 600, ang: 95, s: 1.8, hand: 'open'})}</>}>
      <Word f={f} at={20} t="NOT FOR SALE" x={1460} y={240} s={86} />
    </Sc>
  );
};
// 522.74 not for frightening, not for solving.
const G20: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} bg={<BakerSt uid="g20b" f={f} />} blur={9}
    mid={<AHolmesRobe f={f} uid="g20h" {...MCU(1100)} mouth="smile" eyes="open" brow="angry" look={-0.3} pose={Steady} />}>
    <Word f={f} at={4} t="NOT FOR FRIGHTENING" x={560} y={300} s={60} />
    <Word f={f} at={40} t="NOT FOR SOLVING" x={560} y={420} s={60} c="#ffcf5a" />
  </Sc>
);
// 525.32 You walk out into the fog
const G21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} base="#141820" bg={<LonStreet uid="g21l" f={f} time="night" fog={0.8} seed="g21" />} blur={3}
    mid={<AMoriartyHat f={f} uid="g21w" {...FULL(960, lerp(1060, 900, pr(f, 0, d)), lerp(780, 480, pr(f, 0, d)))} back pose={walkPose(f, 0.8)} opacity={1 - pr(f, d - 20, d)} />}
    fg={<Fog uid="g21f" f={f * 3} o={0.75} y={850} />} />
);
// 527.6 and the war begins.
const G22: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.2, 900, 470)} base="#2a1a12" bg={<WebMap uid="g22m" f={f} t={1} hot={Math.floor(f / 6) % 22} />}
    fg={ARMS.holS({uid: 'g22a', x: 1400, y: 660, ang: 140, s: 1.5, hand: 'hold', prop: inHand(140, <g transform="rotate(-20)"><Magnifier s={1.2} /></g>)})}>
    <Tint c="#4a0a14" o={0.3} />
    <FlashW f={f} at={[d - 8]} d={8} o={0.8} />
  </Sc>
);
// 529.3 kartu penutup
const END1: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 4, 24, eo);
  return (
    <AbsoluteFill style={{background: '#070508'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: t}}>
        <div style={{fontFamily: FONT.title, fontSize: 120, color: CREAM, WebkitTextStroke: `4px ${OL}`, paintOrder: 'stroke fill', textShadow: `6px 6px 0 ${RED}`, transform: `scale(${lerp(1.2, 1, t)})`}}>TO BE CONTINUED…</div>
        <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: '#c8b8a8', marginTop: 24, opacity: pr(f, 30, 50)}}>NEXT: REICHENBACH FALLS</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 70, opacity: pr(f, 50, 70)}}><div style={{width: 18, height: 18, borderRadius: 9, background: RED}} /><div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: CREAM}}>{BRAND.name}</div></div>
        <div style={{fontFamily: FONT.ui, fontWeight: 500, fontSize: 22, color: 'rgba(220,210,200,0.6)', marginTop: 60, textAlign: 'center', lineHeight: 1.6, opacity: pr(f, 70, 90)}}>Fan-made animation · characters inspired by Moriarty the Patriot (Ryōsuke Takeuchi & Hikaru Miyoshi / Production I.G)<br />Music: Kevin MacLeod (incompetech.com) · Licensed under Creative Commons: By Attribution 4.0</div>
      </div>
      <Fade f={f} d={d} o={14} />
      <Grain />
    </AbsoluteFill>
  );
};

export const ROWS6: [number, React.FC<SP>][] = [
  [414.22, C8], [415.9, H01], [418.78, H02], [420.6, H03], [422.56, H04], [425.5, H05], [427.8, H06], [431.24, H07], [434.42, H08], [435.78, H09],
  [437.7, H10], [440.18, H11], [442.62, H12], [445.3, H13], [447.96, H14], [450.92, H15], [454.82, H16], [457.3, H17], [459.58, H18], [461.18, H19],
  [464.32, H20], [466.6, H21], [469.0, H22],
  [471.16, C9], [473.7, G01], [476.82, G02], [478.5, G03], [480.94, G04], [483.3, G05], [487.46, G06], [490.48, G07], [492.44, G08], [495.28, G09],
  [499.08, G10], [501.86, G11], [504.58, G12], [506.94, G13], [509.54, G14], [511.04, G15], [513.76, G16], [517.2, G17], [518.5, G18], [519.86, G19],
  [522.74, G20], [525.32, G21], [527.6, G22], [529.3, END1],
];
