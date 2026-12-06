// COLD OPEN (0 – 72 dtk): London 1891, tangan bersih, jaring, Holmes, Reichenbach.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {MCU, CU, MED, FULL, LocTag, NameTitle, Stamp, FlashW, Fade, Tint} from '../v2/core';
import {Knife, Silhouette} from '../cap/world';
import {Cross} from '../cap/kit';
import {Pen, Pistol, reach, toBody, inHand, sitHands} from '../v2/hands';
import {walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, Doc, Word, Blk, pr, io, eo, lerp, clamp, P, R, Ln} from '../v2/tpl';
import {AMoriarty, AMoriartyHat, AHolmesStreet, AHolmesGown, AKiller, AForger, AThief} from '../anime/acast';
import {AExtra} from '../anime/aextra';
import {LonSky, LonStreet, Study, WDesk, WebMap, Fog, Falls, BakerSt} from '../lon/loc';
import {ARMS, Magnifier, Threads, SwingDoor} from '../lon/props';

// ---------- 0 London, 1891 ----------
const O01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 500, z: 1.16}, {x: 1020, y: 540, z: 1.04})} base="#0e1020"
    bg={<LonSky uid="o1s" f={f} dusk fog={0.5} />}>
    <LocTag f={f} text="LONDON" sub="1891" at={8} />
  </Sc>
);
// 2.68 You run this city's crime.
const O02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 520)} bg={<Study uid="o2s" f={f} />} blur={7}
    mid={<><AMoriarty f={f} uid="o2w" {...MED(960, 0.95)} mouth={f > 30 ? 'smile' : 'neutral'} look={-0.1} pose={{sit: true, ...reach('L', 360, 1020, {hand: 'relax'}), ...reach('R', 660, 1010, {hand: 'relax'})}} />
      <WDesk uid="o2d" x={960} y={900} w={1500} /></>}>
    <NameTitle f={f} at={14} text="PROFESSOR MORIARTY" x={1400} y={260} size={92} sub="LONDON · 1891" />
  </Sc>
);
// 5.06 Not the murders, never the murders.
const O03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#0a0a14" bg={<LonStreet uid="o3l" f={f} time="night" fog={0.6} seed="o3" />} blur={6}
    mid={<AKiller f={f} uid="o3k" {...MED(1100, 0.9)} mouth="frown" brow="angry" eyes="half" look={-0.4}
      pose={{...reach('R', ...toBody(MED(1100, 0.9), 820, 780), {hand: 'hold', prop: <Knife x={0} y={0} s={1.4} r={-30} glint={pr(f, 20, 34)} />}), armL: 10, elbL: -20}} />}>
    <Tint c="#5a0a14" o={0.35} />
    <Cross f={f} at={36} x={960} y={540} s={2.2} />
  </Sc>
);
// 7.64 You have never held a knife,
const O04: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 8, d - 6, io);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="o4t" />}
      mid={<><Knife x={760} y={640} s={2.2} r={-8} glint={pr(f, 12, 22)} />
        {ARMS.wil({uid: 'o4a', x: lerp(1200, 1340, k), y: lerp(520, 380, k), ang: 120, s: 2.0, hand: 'open'})}</>} />
  );
};
// 9.34 never fired a gun,
const O05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a1810" bg={<Table uid="o5t" c="#4a2c1c" dark="#341c10" />}
    mid={<g transform="translate(900 600) rotate(-12)"><Pistol s={2.6} /></g>}>
    <Cross f={f} at={12} x={960} y={540} s={2} />
  </Sc>
);
// 10.82 never stood in a room where blood was spilled.
const O06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.0, 960, 540)} base="#0a0608"
    bg={<g>{R(-700, -700, 3320, 2480, '#1e1418', 0)}{R(-700, 860, 3320, 900, '#2a1c1a', 4)}<ellipse cx={1300} cy={960} rx={260} ry={46} fill="#6a0a14" opacity={0.8} /></g>}
    mid={<SwingDoor x={960} y={880} w={420} h={720} open={1 - pr(f, 6, d - 10, io)} light="#c8a878" />}>
    <Fade f={f} d={d} o={8} />
  </Sc>
);
// 13.38 Your hands are clean.
const O07: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 0, 18, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#1a1014" bg={<Table uid="o7t" c="#3a2a22" dark="#2a1c16" />}
      mid={<>{ARMS.wil({uid: 'o7l', x: 720, y: lerp(1300, 640, k), ang: 175, s: 2.1, hand: 'open'})}{ARMS.wil({uid: 'o7r', x: 1200, y: lerp(1300, 640, k), ang: 185, s: 2.1, hand: 'open', flip: true})}</>}>
      <FlashW f={f} at={[20]} d={10} o={0.25} />
    </Sc>
  );
};
// 14.9 Your hands have never been cleaner.
const O08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} bg={<Study uid="o8s" f={f} />} blur={9}
    mid={<AMoriarty f={f} uid="o8w" {...MCU(960)} mouth="smile" eyes={f % 90 > 84 ? 'closed' : 'open'} look={0} pose={sitHands('clasp', 0.76)} />} />
);
// 17.48 And yet, half of everything evil in London ...
const O09: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 540, z: 1.06}, {x: 1060, y: 540, z: 1.02})} base="#0c0c16" bg={<LonStreet uid="o9l" f={f} time="night" fog={0.5} seed="o9" />} blur={4}
    mid={<>
      <AExtra i={41} kind="gang" f={f} uid="o9a" {...FULL(620, 1000, 640)} look={0.6} mouth="talk" pose={reach('R', ...toBody(FULL(620, 1000, 640), 830, 720), {hand: 'hold', prop: <g transform="scale(0.8)">{R(-60, -40, 120, 80, '#e8dcc0', 3)}</g>})} />
      <AExtra i={47} kind="man" f={f} uid="o9b" {...FULL(1060, 1000, 660)} flip look={-0.6} pose={reach('L', ...toBody({...FULL(1060, 1000, 660), flip: true}, 880, 730), {hand: 'open'})} />
      <AExtra i={52} kind="gang" f={f + 10} uid="o9c" {...FULL(1500 - f * 1.2, 1000, 620)} walk={1} flip />
    </>}>
    <Tint c="#3a0a24" o={0.25} />
  </Sc>
);
// 20.0 ... begins at your desk.
const O10: React.FC<SP> = ({f, d}) => {
  const wx = 940 + Math.sin(f / 3) * 30;
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 620)} base="#2a1810" bg={<Table uid="o10t" c="#5a3420" dark="#42261a" />}
      mid={<><Doc x={900} y={600} w={600} h={760} r={-4} title="INSTRUCTIONS" lines={9} seed="o10" />
        {ARMS.wil({uid: 'o10a', x: wx, y: 620 + Math.cos(f / 3) * 10, ang: 140, s: 1.7, hand: 'hold', prop: inHand(140, <g transform="rotate(-40)"><Pen s={1.3} /></g>)})}</>} />
  );
};
// 22.7 The forgeries,
const O11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} base="#140e10" bg={<Study uid="o11s" f={f} dim={0.5} window={false} />} blur={8}
    mid={<><AForger f={f} uid="o11f" {...MED(900, 0.95)} eyes="half" look={0.2} mouth="neutral" pose={{sit: true, ...reach('R', ...toBody(MED(900, 0.95), 1120, 930, true), {hand: 'hold', prop: <Pen s={1.4} />, r: -30}), ...reach('L', 400, 1000, {hand: 'relax'})}} />
      <WDesk uid="o11d" x={960} y={960} w={1400} papers={false} /><Doc x={1180} y={940} w={360} h={140} r={-6} lines={2} title="£ 1000" size={30} c="#e8dcb8" /></>}>
    <Word f={f} at={6} t="FORGERY" x={420} y={220} s={86} />
  </Sc>
);
// 24.0 the robberies,
const O12: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 560, z: 1.08}, {x: 1080, y: 540, z: 1.04})} base="#0c0c16" bg={<LonStreet uid="o12l" f={f} time="night" fog={0.4} seed="o12" />} blur={3}
    mid={<AThief f={f} uid="o12t" {...FULL(500 + f * 18, 1000, 700)} mouth="smile" look={0.6} pose={{...walkPose(f, 2.2), ...reach('L', ...toBody(FULL(500 + f * 18, 1000, 700), 400 + f * 18, 760), {hand: 'hold', prop: <g>{P('M-60 0 C-80 -120 80 -120 60 0 C60 60 -60 60 -60 0 Z', '#8a7a5a', 3)}<text x={0} y={20} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={40} fill="#3a2a1a">£</text></g>})}} />}>
    <Word f={f} at={4} t="ROBBERY" x={1500} y={220} s={86} />
  </Sc>
);
// 25.02 the men who vanish.
const O13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} base="#141820" bg={<LonStreet uid="o13l" f={f} time="night" fog={0.9} seed="o13" />} blur={5}
    mid={<AExtra i={63} kind="man" f={f} uid="o13m" {...FULL(1000, 1000, 680)} opacity={1 - pr(f, 10, d - 6)} pose={walkPose(f, 0.8)} look={0.3} />}
    fg={<Fog uid="o13f" f={f * 3} o={0.8} y={700} />} />
);
// 26.74 A thousand threads run out of your quiet little office ...
const O14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.08, 0.98, 960, 560)} bg={<Study uid="o14s" f={f} dim={0.25} />} blur={5}
    mid={<><AMoriarty f={f} uid="o14w" {...MED(960, 0.8)} eyes="half" mouth="neutral" pose={{sit: true, ...reach('L', 360, 1000, {hand: 'relax'}), ...reach('R', 660, 1000, {hand: 'relax'})}} />
      <WDesk uid="o14d" x={960} y={860} w={1200} />
      <Threads x={960} y={760} t={pr(f, 4, d - 10, eo)} f={f} n={20} len={1500} seed="o14" /></>} />
);
// 29.0 ... in every direction,
const O15: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 540, z: 1.25}, {x: 960, y: 540, z: 1.0})} base="#0e1020" bg={<LonSky uid="o15s" f={f} fog={0.4} />}
    mid={<Threads x={960} y={720} t={1} f={f} n={26} len={1800} spread={[Math.PI, Math.PI * 2]} seed="o15" w={3} />} />
);
// 30.96 and you feel every single quiver of every single thread.
const O16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#1a0e14" bg={<g>{R(-700, -700, 3320, 2480, '#1c1218', 0)}</g>}
    mid={<><Threads x={-200} y={540} t={1} f={f} n={6} len={2600} spread={[-0.25, 0.25]} hot={3} seed="o16" w={6} />
      {ARMS.wil({uid: 'o16a', x: 1000, y: 560 + Math.sin(f * 1.6) * 6, ang: 165, s: 2.0, hand: 'point'})}</>} />
);
// 33.0 (lanjutan) mata setengah terpejam
const O17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 440)} bg={<Study uid="o17s" f={f} dim={0.35} />} blur={10}
    mid={<AMoriarty f={f} uid="o17w" {...CU(960)} eyes={f < 20 ? 'closed' : 'half'} mouth="smile" look={0} />}
    fg={<Threads x={-300} y={900} t={1} f={f} n={4} len={2800} spread={[-0.45, -0.2]} hot={1} seed="o17" />} />
);
// 35.02 Because you are the spider.
const O18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.35, 900, 470)} base="#2a1a12" bg={<WebMap uid="o18m" f={f} t={lerp(0.6, 1, pr(f, 0, 30))} />}>
    <FlashW f={f} at={[30]} d={8} o={0.35} />
  </Sc>
);
// 37.12 And London is your web.
const O19: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 470, z: 1.5}, {x: 960, y: 540, z: 1.0})} base="#2a1a12" bg={<WebMap uid="o19m" f={f} t={1} />} />
);
// 39.56 There is only one problem.
const O20: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} bg={<Study uid="o20s" f={f} dim={0.3} />} blur={10}
    mid={<AMoriarty f={f} uid="o20w" {...MCU(960)} eyes={f > 16 ? 'open' : 'half'} brow={f > 16 ? 'up' : 'neutral'} mouth="neutral" look={f > 16 ? 0.4 : 0} pose={sitHands('clasp', 0.76)} />}
    fg={<Threads x={-300} y={1000} t={1} f={f} n={3} len={2800} spread={[-0.5, -0.3]} hot={f > 12 ? 1 : -1} seed="o20" />} />
);
// 41.68 One man in this entire city has worked out that you exist.
const O21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#121620" bg={<LonStreet uid="o21l" f={f} time="night" fog={0.7} seed="o21" cab={1500 - f * 6} />} blur={4}
    mid={<AHolmesStreet f={f} uid="o21h" {...FULL(960, 1010, lerp(560, 720, pr(f, 0, d)))} mouth="neutral" eyes="half" look={0} pose={walkPose(f, 0.9)} opacity={lerp(0.5, 1, pr(f, 0, 30))} />}
    fg={<Fog uid="o21f" f={f * 2} o={0.6} y={820} />} />
);
// 43.7 tatapan tajam Holmes
const O22: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 440)} base="#121620" bg={<LonStreet uid="o22l" f={f} time="night" fog={0.7} seed="o22" />} blur={10}
    mid={<AHolmesStreet f={f} uid="o22h" {...CU(960)} mouth="neutral" eyes={f > 10 ? 'open' : 'half'} brow="angry" look={-0.2} />} />
);
// 45.66 One man has seen the web,
const O23: React.FC<SP> = ({f, d}) => {
  const mx = lerp(1500, 1100, pr(f, 0, d, io)), my = lerp(300, 420, pr(f, 0, d, io));
  return (
    <Sc cam={push(f, d, 1.1, 1.18, 1000, 470)} base="#2a1a12" bg={<WebMap uid="o23m" f={f} t={1} spider={false} />}
      mid={ARMS.holS({uid: 'o23a', x: mx + 60, y: my + 120, ang: 150, s: 1.6, hand: 'hold', prop: inHand(150, <g transform="rotate(-20)"><Magnifier s={1.4} /></g>)})} />
  );
};
// 47.52 traced the threads and followed them all the way back to the center.
const O24: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 4, d - 8, io);
  const a = (3 / 22) * Math.PI * 2 + 0.1;
  const L = lerp(1000, 40, k);
  return (
    <Sc cam={drift(f, d, {x: 900 + Math.cos(a) * 700, y: 470 + Math.sin(a) * 700, z: 1.4}, {x: 900, y: 470, z: 1.25})} base="#2a1a12" bg={<WebMap uid="o24m" f={f} t={1} hot={3} spider={false} />}
      mid={ARMS.holS({uid: 'o24a', x: 900 + Math.cos(a) * L, y: 470 + Math.sin(a) * L, ang: 150, s: 1.3, hand: 'point'})} />
  );
};
// 51.26 To you.
const O25: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 420)} bg={<Study uid="o25s" f={f} dim={0.4} />} blur={12}
    mid={<AMoriarty f={f} uid="o25w" {...CU(960)} eyes="wide" mouth="neutral" brow="up" look={0} />}>
    <FlashW f={f} at={[0]} d={8} o={0.5} />
  </Sc>
);
// 52.72 His name is Sherlock Holmes.
const O26: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 500)} bg={<BakerSt uid="o26b" f={f} />} blur={8}
    mid={<AHolmesGown f={f} uid="o26h" {...MCU(1180)} mouth={f > 30 ? 'smile' : 'neutral'} look={-0.3} pose={{armL: 8, elbL: -14, armR: 6, elbR: -12}} />}>
    <NameTitle f={f} at={8} text="SHERLOCK HOLMES" x={520} y={780} size={100} sub="221B BAKER STREET" />
  </Sc>
);
// 54.84 And right now, he is coming to pull your whole web down.
const O27: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 14, d - 6, io);
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#1a1014" bg={<g>{R(-700, -700, 3320, 2480, '#22161a', 0)}</g>}
      mid={<><Threads x={-200} y={lerp(540, 600, k)} t={1} f={f} n={5} len={2600} spread={[-0.2, 0.2]} hot={2} seed="o27" w={6} />
        {ARMS.holS({uid: 'o27a', x: lerp(1100, 1500, k), y: lerp(540, 620, k), ang: 100, s: 2.0, hand: 'fist'})}</>} />
  );
};
// 57.0 jaring robek
const O28: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 900, 470)} base="#2a1a12" shake={f > 6 && f < 30 ? 6 : 0} bg={<WebMap uid="o28m" f={f} t={1} cut={f > 6 ? 3 : -1} hot={f > 14 ? 9 : -1} />}>
    <FlashW f={f} at={[6, 20]} d={6} o={0.4} />
  </Sc>
);
// 59.08 Remember that, remember the web.
const O29: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 900, 470)} base="#2a1a12" bg={<WebMap uid="o29m" f={f} t={1} />}>
    <Stamp f={f} at={14} x={1500} y={220} />
  </Sc>
);
// 61.44 Because by the end of this story,
const O30: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 420, z: 1.15}, {x: 960, y: 560, z: 1.05})} base="#202a30" bg={<Falls uid="o30f" f={f} dusk />} />
);
// 63.24 you will break the one rule that kept you alive.
const O31: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 30, d - 8, io);
  const half = (side: number) => (
    <g transform={`translate(${960 + side * k * 160} ${540 + k * 40}) rotate(${side * k * 9})`}>
      <clipPath id={'o31c' + side}><path d={side < 0 ? 'M-500 -400 L20 -400 L-20 -200 L30 0 L-30 200 L10 400 L-500 400 Z' : 'M20 -400 L500 -400 L500 400 L10 400 L-30 200 L30 0 L-20 -200 Z'} /></clipPath>
      <g clipPath={`url(#o31c${side})`}><Doc x={0} y={0} w={680} h={760} r={0} title="RULE IV" size={70} lines={0} c="#efe4c8">
        <text x={0} y={30} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={54} fill="#2a2024">YOU NEVER,</text>
        <text x={0} y={110} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={54} fill="#2a2024">EVER, GO</text>
        <text x={0} y={190} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={54} fill="#8a1a24">YOURSELF.</text>
      </Doc></g>
    </g>
  );
  return <Sc cam={push(f, d, 1.0, 1.06)} base="#2a1810" bg={<Table uid="o31t" c="#3a2a22" dark="#2a1c16" />} mid={<>{half(-1)}{half(1)}</>} />;
};
// 66.02 Climb to the edge of a waterfall in Switzerland
const O32: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 600, z: 1.2}, {x: 960, y: 480, z: 1.05})} base="#202a30" bg={<Falls uid="o32f" f={f} />}>
    <LocTag f={f} text="REICHENBACH FALLS" sub="SWITZERLAND" at={8} />
  </Sc>
);
// 68.6 and reach for that man with your own two hands.
const O33: React.FC<SP> = ({f, d}) => {
  const fig = MED(1240, 0.95);
  const k = pr(f, 4, 30, eo);
  const tx = lerp(980, 760, k);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 1000, 520)} base="#202a30" bg={<Falls uid="o33f" f={f} />} blur={8}
      mid={<AMoriarty f={f} uid="o33w" {...fig} mouth="frown" brow="angry" eyes="wide" look={-0.5}
        pose={{...reach('L', ...toBody(fig, tx, 600), {hand: 'open'}), ...reach('R', ...toBody(fig, tx + 160, 700), {hand: 'open', bend: 'in'})}} />}
      fg={<AHolmesStreet f={f} uid="o33h" back {...MED(460, 1.05)} pose={{armL: 14, armR: 14, elbL: -20, elbR: -20}} />}>
      <Fade f={f} d={d} o={10} />
    </Sc>
  );
};

export const ROWS1: [number, React.FC<SP>][] = [
  [0, O01], [2.68, O02], [5.06, O03], [7.64, O04], [9.34, O05], [10.82, O06], [13.38, O07], [14.9, O08],
  [17.48, O09], [20.0, O10], [22.7, O11], [24.0, O12], [25.02, O13], [26.74, O14], [29.0, O15], [30.96, O16], [33.0, O17],
  [35.02, O18], [37.12, O19], [39.56, O20], [41.68, O21], [43.7, O22], [45.66, O23], [47.52, O24], [51.26, O25], [52.72, O26],
  [54.84, O27], [57.0, O28], [59.08, O29], [61.44, O30], [63.24, O31], [66.02, O32], [68.6, O33],
];
