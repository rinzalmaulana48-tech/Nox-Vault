// BAB V (264 – 322): sang tutor, kota kedua di kegelapan, organisasi.
import React from 'react';
import {MCU, CU, MED, FULL, ChapterBlack, Bubble, Stamp, FlashW, Tint} from '../v2/core';
import {Chalkboard} from '../cap/world';
import {Pen, reach, toBody, inHand, sitHands} from '../v2/hands';
import {walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, Doc, Word, typeOn, Memory, pr, io, eo, lerp, clamp, R, P, Ln} from '../v2/tpl';
import {AMoriarty, AMoriartyHat, AConstable, AThief, AForger, ABlackmailer, AKiller} from '../anime/acast';
import {AExtra} from '../anime/aextra';
import {LonSky, LonStreet, Study, WDesk, WebMap, Docks, Fog, Spider} from '../lon/loc';
import {ARMS, Coins, StoneArc, Digits} from '../lon/props';
import {rnd} from '../cap/kit';

const Steady = {armL: 6, armR: 6, elbL: -8, elbR: -8};
const Bars: React.FC = () => <g>{Array.from({length: 9}).map((_, i) => <g key={i}>{R(-300 + i * 300, -700, 46, 2480, '#3a3a44', 4)}{R(-290 + i * 300, -700, 12, 2480, '#6a6a76', 0)}</g>)}{R(-700, 120, 3320, 40, '#3a3a44', 4)}</g>;

// ---------- BAB V ----------
const C5: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="V" title="The Tutor" />;
// 265.02 On paper, you become a coach,
const V01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a1810" bg={<Table uid="v1t" c="#4a2c1c" />}
    mid={<><g transform="translate(960 540) rotate(-4)">{R(-470, -260, 940, 520, 'rgba(0,0,0,0.35)', 0)}{R(-480, -270, 940, 520, '#f6f0e0', 4, 6)}{R(-450, -240, 880, 460, 'none', 2, 4, {stroke: '#b8a478'})}
      <text x={0} y={-90} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={70} fill="#2a2024">PROF. J. MORIARTY</text>
      <text x={0} y={10} textAnchor="middle" fontFamily="Playfair Display" fontSize={46} fill="#4a3a3a">Army Coach · Private Tutor</text>
      <text x={0} y={140} textAnchor="middle" fontFamily="Playfair Display" fontSize={36} fill="#6a5a4a">Mathematics · Examinations · Discreet</text></g>
      {ARMS.wil({uid: 'v1a', x: lerp(1500, 1380, pr(f, 0, 20, eo)), y: 760, ang: 120, s: 1.6, hand: 'point'})}</>} />
);
// 267.56 a tutor.
const V02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} bg={<Study uid="v2s" f={f} />} blur={9}
    mid={<AMoriarty f={f} uid="v2w" {...MCU(960)} mouth="smile" look={0} pose={Steady} />} />
);
// 268.4 You prepare young officers for their army examinations,
const V03: React.FC<SP> = ({f, d}) => {
  const fig = MED(1500, 0.72);
  return (
    <Sc cam={drift(f, d, {x: 900, y: 540, z: 1.06}, {x: 1020, y: 540, z: 1.02})} bg={<Study uid="v3s" f={f} window={false} />} blur={3}
      mid={<><Chalkboard x={980} y={330} w={760} h={380} f={999} lines={['BALLISTICS', 'R = v² sin 2θ / g']} />
        <AMoriarty f={f} uid="v3w" {...fig} mouth="talk" look={-0.6} pose={{...reach('R', ...toBody(fig, 1300, 440), {hand: 'point'}), armL: 8}} />
        {[0, 1, 2].map((i) => <AExtra key={i} i={210 + i} kind="officer" f={f} uid={'v3o' + i} x={260 + i * 380} y={1500} h={1150} back pose={Steady} />)}
        {R(-700, 1000, 3320, 200, '#4a2c1c', 4)}</>} />
  );
};
// 271.22 and you are very good at it.
const V04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} bg={<LonStreet uid="v4l" f={f} time="day" fog={0.2} seed="v4" />} blur={9}
    mid={<AExtra i={215} kind="officer" f={f} uid="v4o" {...MCU(1250)} face={{age: 0, hairC: '#5a3a22', hair: 'neat'}} mouth="smile" eyes="open" look={-0.2}
      pose={{...reach('R', ...toBody(MCU(1250), 860, 900), {hand: 'hold', prop: <g>{R(-140, -190, 280, 360, '#f6f0e0', 4)}{Array.from({length: 6}).map((_, j) => R(-110, -150 + j * 44, 200 - (j % 2) * 50, 8, '#b8ad98', 0))}</g>}), armL: 8}} />}>
    <Stamp f={f} at={14} x={640} y={760} text="PASSED" />
  </Sc>
);
// 274.24 Because you are very good at everything.
const V05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} bg={<Study uid="v5s" f={f} />} blur={10}
    mid={<AMoriarty f={f} uid="v5w" {...MCU(1250)} mouth="smile" eyes="half" look={-0.3} pose={sitHands('clasp', 0.76)} />}>
    <Word f={f} at={16} t="EVERYTHING." x={560} y={480} s={110} />
  </Sc>
);
// 277.42 It is the perfect cover.
const V06: React.FC<SP> = ({f, d}) => {
  const w = FULL(760, 1000, 720), c = FULL(1240, 1000, 740);
  const tip = pr(f, 10, 22) - pr(f, 34, 46);
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<LonStreet uid="v6l" f={f} time="dusk" fog={0.4} seed="v6" />} blur={3}
      mid={<><AMoriartyHat f={f} uid="v6w" {...w} mouth="smile" look={0.5} pose={{...reach('R', ...toBody(w, lerp(850, 806, tip), lerp(650, 340, tip)), {hand: tip > 0.5 ? 'hold' : 'relax'}), armL: 6}} />
        <AConstable f={f} uid="v6c" {...c} flip mouth="smile" look={-0.5} pose={reach('L', ...toBody({...c, flip: true}, 1222, 352), {hand: 'open'})} /></>} />
  );
};
// 279.46 Who suspects a tutor?
const V07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} bg={<LonStreet uid="v7l" f={f} time="dusk" fog={0.4} seed="v7" />} blur={9}
    mid={<AConstable f={f} uid="v7c" {...MCU(1200)} mouth={f < 30 ? 'talk' : 'smile'} look={-0.4} pose={Steady} />}>
    <Bubble f={f} at={4} text="Evening, Professor!" x={520} y={300} w={420} tail="r" />
  </Sc>
);
// 281.38 But a mind like yours does not stay small for long.
const V08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 1300, 380)} base="#0a0810" bg={<Study uid="v8s" f={f} dim={0.45} />}
    mid={<AMoriarty f={f} uid="v8w" back {...MED(1320, 0.9)} pose={{armL: 8, armR: 8, elbL: -10, elbR: -10}} />} />
);
// 285.1 London is the richest city on earth,
const V09: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 520, z: 1.12}, {x: 1060, y: 540, z: 1.02})} base="#3a2a30" bg={<LonSky uid="v9s" f={f} dusk fog={0.25} />}>
    <Word f={f} at={14} t="RICHEST CITY ON EARTH" x={960} y={220} s={80} />
  </Sc>
);
// 287.76 and underneath it, like a second city in the dark,
const V10: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 420, z: 1.0}, {x: 960, y: 1300, z: 1.0})} base="#050308"
    bg={<g><LonStreet uid="v10a" f={f} time="dusk" fog={0.2} seed="v10" />
      <clipPath id="v10clip"><rect x={-700} y={1000} width={3320} height={1800} /></clipPath>
      <g clipPath="url(#v10clip)"><g transform="translate(0 1960) scale(1 -1)"><LonStreet uid="v10b" f={f} time="night" fog={0.4} seed="v10b" /></g>
        <rect x={-700} y={1000} width={3320} height={1800} fill="#3a0612" opacity={0.55} />
        {Array.from({length: 26}).map((_, i) => <rect key={i} x={-500 + i * 130} y={1150 + (i * 97) % 500} width={34} height={46} fill="#ff3a3a" opacity={0.35 + 0.35 * Math.abs(Math.sin(f / 9 + i))} />)}</g>
      {R(-700, 960, 3320, 60, '#0a0608', 0)}<rect x={-700} y={1015} width={3320} height={6} fill="#c8283c" opacity={0.7} /></g>} />
);
// 290.36 runs its crime.
const V11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#0a0c14" bg={<Docks uid="v11d" f={f} />} blur={2}
    mid={<>{[0, 1, 2].map((i) => { const fg = FULL(380 + i * 520 + f * (i === 1 ? 4 : -2), 1000, 660); return <AExtra key={i} i={220 + i} kind="gang" f={f + i * 9} uid={'v11e' + i} {...fg} flip={i !== 1} walk={i === 1 ? 1 : 0} look={i === 1 ? 0.4 : -0.4} pose={i === 1 ? undefined : reach('R', ...toBody({...fg, flip: true}, fg.x + 100, 640), {hand: 'hold', prop: <g>{R(-60, -50, 120, 100, '#6a4a2a', 3)}</g>})} />; })}</>}>
    <Tint c="#3a0a24" o={0.25} />
  </Sc>
);
// 292.12 Thousands of criminals.
const V12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.0, 960, 560)} base="#0a0c14" bg={<LonStreet uid="v12l" f={f} time="night" fog={0.7} seed="v12" />} blur={4}
    mid={<>{Array.from({length: 4}).map((_, row) => Array.from({length: 7}).map((_, i) => { const k = 0.55 + row * 0.15; return <AExtra key={row + '-' + i} i={230 + row * 7 + i} kind={(i + row) % 3 === 0 ? 'worker' : 'gang'} f={f + i * 5} uid={'v12e' + row + i} {...FULL(150 + i * 270 + (row % 2) * 130, 880 + row * 70, 640 * k)} look={rnd('v12' + i + row) - 0.5} mouth="neutral" />; }))}</>}>
    <Word f={f} at={8} t="THOUSANDS" x={960} y={200} s={110} />
  </Sc>
);
// 293.62 Thieves, forgers, blackmailers, killers.
const V13: React.FC<SP> = ({f, d}) => {
  const C = [AThief, AForger, ABlackmailer, AKiller];
  const T = ['THIEF', 'FORGER', 'BLACKMAILER', 'KILLER'];
  return (
    <Sc cam={push(f, d, 1.0, 1.04, 960, 520)} base="#2a2a30" bg={<g>{R(-700, -700, 3320, 2480, '#4a4c52', 0)}{Array.from({length: 8}).map((_, i) => <g key={i}>{Ln(`M-700 ${180 + i * 100} L2620 ${180 + i * 100}`, '#2a2a30', 4)}<text x={40} y={170 + i * 100} fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#2a2a30">{`${7 - i}'`}</text></g>)}{R(-700, 960, 3320, 800, '#2e2e34', 4)}</g>}
      mid={<>{C.map((M, i) => f >= i * 22 ? <g key={i}><M f={f} uid={'v13c' + i} {...FULL(330 + i * 420, 980, 760)} mouth={i === 2 ? 'smile' : 'neutral'} brow={i === 3 ? 'angry' : 'neutral'} eyes={i === 3 ? 'half' : 'open'} look={0} pose={Steady} />
        <g transform={`translate(${330 + i * 420} 900)`}>{R(-130, -40, 260, 70, '#1a1a20', 3, 4)}<text x={0} y={12} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={i === 2 ? 30 : 38} fill="#f2f2f2">{T[i]}</text></g></g> : null)}</>}>
      <FlashW f={f} at={[0, 22, 44, 66]} d={5} o={0.35} />
    </Sc>
  );
};
// 296.96 All of them talented.
const V14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a1c14" bg={<g>{R(-700, -700, 3320, 2480, '#5a3420', 0)}{Array.from({length: 10}).map((_, i) => Ln(`M${-700 + i * 400} -700 L${-700 + i * 400} 1780`, '#42261a', 10))}<g transform="translate(900 540)">{R(-120, -160, 240, 320, '#c8a040', 5, 20)}<circle cx={0} cy={-30} r={34} fill="#1a1210" />{P('M-16 -10 L16 -10 L24 90 L-24 90 Z', '#1a1210', 0)}</g></g>}
    mid={ARMS.thief({uid: 'v14a', x: 960 + Math.sin(f / 2) * 6, y: 560, ang: 105, s: 1.8, hand: 'hold', prop: <g transform="rotate(-15)">{Ln('M0 0 L-150 6', '#c8ccd4', 7)}{Ln('M-150 6 L-162 -10', '#c8ccd4', 6)}</g>})}>
    <FlashW f={f} at={[30]} d={6} o={0.3} c="#ffcf5a" />
  </Sc>
);
// 298.58 All of them stupid.
const V15: React.FC<SP> = ({f, d}) => {
  const c = FULL(1180, 1000, 760), t = FULL(lerp(760, 880, pr(f, 0, 14)), 1000, 700);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} bg={<LonStreet uid="v15l" f={f} time="night" fog={0.4} seed="v15" />} blur={3} shake={f > 12 && f < 20 ? 6 : 0}
      mid={<><AThief f={f} uid="v15t" {...t} mouth="o" brow="up" eyes="wide" look={0.6} pose={{...reach('L', 250, 40 - 30 * pr(f, 0, 10), {hand: 'open'}), ...reach('R', 764, 40 - 30 * pr(f, 0, 10), {hand: 'open'})}} />
        <AConstable f={f} uid="v15c" {...c} flip mouth="frown" brow="angry" look={-0.5} pose={reach('L', ...toBody({...c, flip: true}, t.x + 70, 520), {hand: 'fist'})} /></>} />
  );
};
// 301.22 Working alone, getting caught,
const V16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 440)} base="#14161e" bg={<g>{R(-700, -700, 3320, 2480, '#3a3c44', 0)}</g>} blur={4}
    mid={<AForger f={f} uid="v16f" {...MCU(960)} mouth="frown" brow="sad" eyes="half" look={0.2} pose={Steady} />}
    fg={<g transform={`translate(0 ${lerp(-1400, 0, pr(f, 4, 16, eo))})`}><Bars /></g>}>
    <FlashW f={f} at={[16]} d={4} o={0.3} />
  </Sc>
);
// 303.4 wasting their gifts on pennies.
const V17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a2a30" bg={<g>{R(-700, -700, 3320, 2480, '#3a3830', 0)}</g>}
    mid={<>{ARMS.thief({uid: 'v17a', x: 960, y: 640, ang: 180, s: 2.2, hand: 'open'})}<Coins x={960} y={540} n={3} s={0.9} spread={60} seed="v17" /></>}>
    <Word f={f} at={12} t="1 PENNY" x={1460} y={260} s={90} />
  </Sc>
);
// 305.76 You look at that chaos ...
const Dots: React.FC<{f: number; k: number}> = ({f, k}) => (
  <g>{Array.from({length: 40}).map((_, i) => { const a = (i % 22) / 22 * Math.PI * 2 + 0.1, rr = 180 + (i * 37 % 600);
    const x0 = rnd('dx' + i) * 1900 + Math.sin(f / 7 + i) * 40, y0 = rnd('dy' + i) * 1000 + Math.cos(f / 9 + i) * 40;
    const x1 = 900 + Math.cos(a) * rr, y1 = 470 + Math.sin(a) * rr;
    return <circle key={i} cx={lerp(x0, x1, k)} cy={lerp(y0, y1, k)} r={14} fill="#b01e2e" stroke="#1d1820" strokeWidth={3} />; })}</g>
);
const V18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 900, 500)} base="#2a1a12" bg={<WebMap uid="v18m" f={f} t={0} spider={false} />}
    mid={<Dots f={f} k={0} />} />
);
// 307.6 ... the way you once looked at a falling stone.
const V19: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 420)} base="#0a0810" bg={<Study uid="v19s" f={f} dim={0.5} />} blur={12}
    mid={<AMoriarty f={f} uid="v19w" {...CU(1200)} mouth="neutral" eyes="half" look={-0.3} />}>
    <Memory o={0.75}><svg width={1920} height={1080} style={{position: 'absolute', left: -560, top: 0}}><StoneArc t={pr(f, 0, d)} path={pr(f, 0, d)} x0={600} y0={300} x1={1100} y1={900} /></svg></Memory>
  </Sc>
);
// 309.46 You see the pattern in it.
const V20: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 900, 470)} base="#2a1a12" bg={<WebMap uid="v20m" f={f} t={lerp(0, 0.6, pr(f, 10, d))} spider={false} />}
    mid={<Dots f={f} k={pr(f, 0, d - 10, io)} />} />
);
// 311.36 You see the problem.
const V21: React.FC<SP> = ({f, d}) => {
  const fig = MED(1500, 0.72);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 480)} base="#0a0810" bg={<Study uid="v21s" f={f} dim={0.35} window={false} />} blur={2}
      mid={<><Chalkboard x={820} y={420} w={1100} h={600} f={f} at={2} spf={1} lines={['CRIME:', 'alone · careless · small']} />
        <AMoriarty f={f} uid="v21w" {...fig} mouth="neutral" eyes="half" look={-0.6} pose={{...reach('R', ...toBody(fig, 1320, 500), {hand: 'point'}), armL: 8}} /></>} />
  );
};
// 313.16 And you solve it.
const V22: React.FC<SP> = ({f, d}) => {
  const fig = MED(1500, 0.72);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 480)} base="#0a0810" bg={<Study uid="v22s" f={f} dim={0.35} window={false} />} blur={2}
      mid={<><Chalkboard x={820} y={420} w={1100} h={600} f={999} lines={['CRIME:', 'alone · careless · small']} />
        <text x={820} y={640} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={100} fill="#ffcf5a">{typeOn('= ORGANIZE IT', f, 6, 1.1)}</text>
        <AMoriarty f={f} uid="v22w" {...fig} mouth="smile" eyes="half" look={-0.3} pose={Steady} /></>} />
  );
};
// 315.6 You give London's criminals the one thing they have never had.
const V23: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#0a0c14" bg={<Docks uid="v23d" f={f} />} blur={5}
    mid={<>{[0, 1, 3, 4].map((i) => { const x = [240, 560, 0, 1360, 1680][i]; return <AExtra key={i} i={260 + i} kind="gang" f={f} uid={'v23e' + i} {...FULL(x, 1060, 760)} flip={i > 2} look={i > 2 ? -0.7 : 0.7} mouth="neutral" brow="up" />; })}
      <AMoriartyHat f={f} uid="v23w" {...FULL(960, 1000, 720)} mouth="talk" look={0} pose={{...reach('R', ...toBody(FULL(960, 1000, 720), 1120, 640), {hand: 'open'}), armL: 8}} /></>} />
);
// 319.88 Organization.
const Org: React.FC<{t: number}> = ({t}) => {
  const L = [[960, 200]], M = [[520, 470], [960, 470], [1400, 470]], B = Array.from({length: 9}).map((_, i) => [240 + i * 180, 760]);
  const box = (x: number, y: number, k: number, top?: boolean) => <g key={x + '-' + y} opacity={clamp(k)} transform={`translate(${x} ${y}) scale(${lerp(0.6, 1, clamp(k))})`}>{R(-70, -60, 140, 120, top ? '#2a0c14' : '#3a3440', 4, 12)}<circle cx={0} cy={-12} r={26} fill={top ? '#b01e2e' : '#8a8090'} /><path d="M-40 50 C-40 10 40 10 40 50 Z" fill={top ? '#b01e2e' : '#8a8090'} /></g>;
  return (
    <g>
      {M.map(([x, y], i) => <path key={i} d={`M960 260 L${x} ${y - 60}`} stroke="#b01e2e" strokeWidth={5} opacity={clamp(t * 3 - 0.5)} />)}
      {B.map(([x, y], i) => <path key={i} d={`M${M[Math.min(2, Math.floor(i / 3))][0]} 530 L${x} ${y - 60}`} stroke="#b01e2e" strokeWidth={4} opacity={clamp(t * 3 - 1.5)} />)}
      {box(960, 200, t * 4, true)}{M.map(([x, y]) => box(x, y, t * 3 - 0.7))}{B.map(([x, y], i) => box(x, y, t * 3 - 1.6 - i * 0.05))}
    </g>
  );
};
const V24: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 500)} base="#120a10" bg={<g>{R(-700, -700, 3320, 2480, '#1a1218', 0)}</g>} mid={<Org t={pr(f, 0, d - 8)} />}>
    <Word f={f} at={4} t="ORGANIZATION" x={960} y={980} s={110} />
  </Sc>
);

export const ROWS4: [number, React.FC<SP>][] = [
  [263.68, C5], [265.02, V01], [267.56, V02], [268.4, V03], [271.22, V04], [274.24, V05], [277.42, V06], [279.46, V07], [281.38, V08],
  [285.1, V09], [287.76, V10], [290.36, V11], [292.12, V12], [293.62, V13], [296.96, V14], [298.58, V15], [301.22, V16], [303.4, V17],
  [305.76, V18], [307.6, V19], [309.46, V20], [311.36, V21], [313.16, V22], [315.6, V23], [319.88, V24],
];
export {Org, Bars};
