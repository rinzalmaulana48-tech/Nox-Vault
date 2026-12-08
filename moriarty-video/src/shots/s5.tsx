// BAB VI (322 – 375): empat aturan · BAB VII (375 – 414): sang laba-laba.
import React from 'react';
import {MCU, CU, MED, FULL, ChapterBlack, Bubble, Stamp, FlashW, Tint, NameTitle} from '../v2/core';
import {Calendar, Silhouette} from '../cap/world';
import {Pen, EnvelopeH, Newspaper2, reach, toBody, inHand, sitHands} from '../v2/hands';
import {walkPose} from '../v2/extras';
import {SP, Sc, push, drift, Table, Doc, Word, typeOn, pr, io, eo, lerp, clamp, R, P, Ln} from '../v2/tpl';
import {AMoriarty, AMoriartyHat, APorlock, AMoran, AInspector, AConstable, AHolmesGown} from '../anime/acast';
import {AExtra} from '../anime/aextra';
import {LonSky, LonStreet, Study, WDesk, WebMap, Docks, Falls, YardRoom, BakerSt, Spider} from '../lon/loc';
import {ARMS, Coins, Threads, SwingDoor} from '../lon/props';
import {Knife} from '../cap/world';

const Steady = {armL: 6, armR: 6, elbL: -8, elbR: -8};
const RULES = ['YOU NEVER COMMIT A CRIME.', 'YOU NEVER GIVE AN ORDER THAT CAN BE TRACED.', 'YOU TAKE YOUR CUT OF EVERYTHING.', 'YOU NEVER, EVER GO YOURSELF.'];
// halaman aturan: n = aturan yang sedang ditulis (0..3), sebelumnya sudah tertulis
const RulePage: React.FC<{f: number; n: number; uid: string; hand?: boolean}> = ({f, n, uid, hand = true}) => {
  const cur = typeOn(RULES[n] || '', f, 8, 0.9);
  const words = (t: string) => { const w = t.split(' '); const a: string[] = ['']; w.forEach((x) => { if ((a[a.length - 1] + ' ' + x).length > 26) a.push(x); else a[a.length - 1] = (a[a.length - 1] + ' ' + x).trim(); }); return a; };
  let y = -250;
  const rows: React.ReactNode[] = [];
  RULES.forEach((r, i) => { if (i > n) return; const t = i === n ? cur : r; const ls = words(t); rows.push(<g key={i}><text x={-380} y={y} fontFamily="Playfair Display" fontWeight={700} fontSize={48} fill={i === 3 ? '#8a1a24' : '#2a2024'}>{['I.', 'II.', 'III.', 'IV.'][i]}</text>{ls.map((l, j) => <text key={j} x={-280} y={y + j * 60} fontFamily="Caveat" fontWeight={700} fontSize={58} fill={i === 3 ? '#8a1a24' : '#1a1a2a'} opacity={i === n ? 1 : 0.75}>{l}</text>)}</g>); y += ls.length * 60 + 50; });
  const last = words(cur); const lx = -280 + (last[last.length - 1] || '').length * 24, ly = y - 110;
  return (
    <Sc cam={push(f, 120, 1.0, 1.05, 960, 560)} base="#2a1810" bg={<Table uid={uid + 't'} />}
      mid={<><Doc x={960} y={540} w={900} h={980} r={-1} title="THE RULES" size={60} lines={0} seed={uid} c="#efe4c8"><g transform="translate(0 60)">{rows}</g></Doc>
        {hand && cur.length < (RULES[n] || '').length ? ARMS.wil({uid: uid + 'a', x: 960 + lx + 40, y: 540 + ly + 140, ang: 140, s: 1.4, hand: 'hold', prop: inHand(140, <g transform="rotate(-40)"><Pen s={1.1} /></g>)}) : null}</>} />
  );
};

// ---------- BAB VI ----------
const C6: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="VI" title="The Rules" />;
// 323.2 And remember the rules,
const R01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06)} base="#2a1810" bg={<Table uid="r1t" />}
    mid={<Doc x={960} y={540} w={900} h={980} r={-1} title="THE RULES" size={60} lines={0} c="#efe4c8">{['I.', 'II.', 'III.', 'IV.'].map((t, i) => <text key={t} x={-380} y={-190 + i * 160} fontFamily="Playfair Display" fontWeight={700} fontSize={48} fill="#2a2024">{t}</text>)}</Doc>}>
    <Stamp f={f} at={4} x={1460} y={260} />
  </Sc>
);
// 324.26 because you will live by them
const R02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 460)} base="#0a0810" bg={<Study uid="r2s" f={f} dim={0.45} />} blur={10}
    mid={<AMoriarty f={f} uid="r2w" {...MCU(960)} mouth="neutral" eyes="half" look={0} pose={sitHands('clasp', 0.76)} />} />
);
// 326.4 and you will die by breaking them.
const R03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.2, 960, 480)} base="#202a30" bg={<Falls uid="r3f" f={f} dusk />}>
    <Tint c="#3a0a14" o={0.4} />
    <FlashW f={f} at={[0]} d={8} o={0.6} />
  </Sc>
);
// 328.26 Rule one, you never commit a crime.
const R04: React.FC<SP> = ({f}) => <RulePage f={f} n={0} uid="r4" />;
// 331.22 Ever.
const R05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 460)} bg={<Study uid="r5s" f={f} />} blur={10}
    mid={<AMoriarty f={f} uid="r5w" {...MCU(960)} mouth="talk" brow="angry" eyes="half" look={0} pose={{...reach('R', 420, 360, {hand: 'point', bend: 'in'}), armL: 6}} />}>
    <Word f={f} at={2} t="EVER." x={1460} y={300} s={130} />
  </Sc>
);
// 332.16 Your agents commit crimes.
const R06: React.FC<SP> = ({f, d}) => {
  const a = FULL(780 + f * 3, 1000, 700);
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} base="#0a0c14" bg={<LonStreet uid="r6l" f={f} time="night" fog={0.4} seed="r6" />} blur={3}
      mid={<><AExtra i={300} kind="gang" f={f} uid="r6a" {...a} pose={{...walkPose(f, 1.6), ...reach('R', ...toBody(a, a.x + 120, 620), {hand: 'hold', prop: <g>{P('M-70 0 C-90 -130 90 -130 70 0 C70 70 -70 70 -70 0 Z', '#6a5a4a', 3)}</g>})}} look={0.5} mouth="smile" />
        <AExtra i={301} kind="gang" f={f + 7} uid="r6b" {...FULL(1300, 1000, 680)} flip look={-0.5} mouth="neutral" pose={reach('L', ...toBody({...FULL(1300, 1000, 680), flip: true}, 1360, 560), {hand: 'fist'})} /></>}>
      <Word f={f} at={4} t="AGENTS" x={420} y={220} s={90} />
    </Sc>
  );
};
// 333.78 Your agents' agents commit crimes.
const R07: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 800, y: 560, z: 1.08}, {x: 1100, y: 560, z: 1.0})} base="#0a0c14" bg={<Docks uid="r7d" f={f} />} blur={3}
    mid={<>{[0, 1, 2, 3].map((i) => { const fg = FULL(300 + i * 440, 1000 - i * 20, 720 - i * 70); const env = f > 8 + i * 12 && f < 20 + i * 12; return <AExtra key={i} i={310 + i} kind={i % 2 ? 'worker' : 'gang'} f={f} uid={'r7e' + i} {...fg} look={0.6} mouth="neutral" pose={reach('R', ...toBody(fg, fg.x + 160, fg.y - fg.h * 0.5), {hand: env ? 'hold' : 'relax', prop: env ? <EnvelopeH s={0.9} /> : undefined})} />; })}</>} />
);
// 336.1 Between you and the knife, 337.14 there are always five men,
const R08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04, 960, 560)} base="#0c080c" bg={<g>{R(-700, -700, 3320, 2480, '#140c12', 0)}{R(-700, 960, 3320, 800, '#0a060a', 0)}</g>}
    mid={<><AMoriarty f={f} uid="r8w" {...FULL(190, 980, 700)} mouth="smile" eyes="half" look={0.6} pose={Steady} />
      <Knife x={1700} y={640} s={2.4} r={-10} glint={pr(f, 10, 20)} />
      {[0, 1, 2, 3, 4].map((i) => <Silhouette key={i} x={520 + i * 240} y={980} s={1.25} c="#2a2030" o={pr(f, 30 + i * 6, 36 + i * 6)} hat={i % 2 === 0} />)}</>}>
    <Word f={f} at={70} t="5 MEN" x={960} y={180} s={110} />
  </Sc>
);
// 338.9 and none of them knows the name of the man above him.
const R09: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 600, y: 560, z: 1.25}, {x: 1300, y: 560, z: 1.25})} base="#0c080c" bg={<g>{R(-700, -700, 3320, 2480, '#140c12', 0)}{R(-700, 960, 3320, 800, '#0a060a', 0)}</g>}
    mid={<>{[0, 1, 2, 3, 4].map((i) => <g key={i}><Silhouette x={520 + i * 240} y={980} s={1.25} c="#2a2030" hat={i % 2 === 0} />{f > 6 + i * 8 ? <text x={520 + i * 240} y={300} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={90} fill="#ffcf5a" stroke="#1d1820" strokeWidth={6} paintOrder="stroke">?</text> : null}</g>)}
      <AMoriarty f={f} uid="r9w" {...FULL(190, 980, 700)} opacity={0.25} pose={Steady} /></>} />
);
// 341.98 Rule two, you never give an order that can be traced.
const R10: React.FC<SP> = ({f}) => <RulePage f={f} n={1} uid="r10" />;
// 344.2 surat dibakar di lilin
const R11: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 6, d) * 0.72, by = 150 - 300 * k;
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 480)} base="#0a0608" bg={<g>{R(-700, -700, 3320, 2480, '#140a0c', 0)}<circle cx={960} cy={420} r={460} fill="#ff9a3a" opacity={0.2 + 0.04 * Math.sin(f / 2)} /></g>}
      mid={<><g transform="translate(960 760)">{R(-40, -200, 80, 300, '#efe4c8', 3, 6)}<path d={`M0 -200 C-30 -250 -14 -300 0 ${-330 - Math.sin(f / 2) * 14} C14 -300 30 -250 0 -200 Z`} fill="#ffb84a" stroke="#1d1820" strokeWidth={3} /></g>
        <g transform={`translate(${lerp(1260, 1070, pr(f, 0, 10, eo))} ${270 + 300 * k}) rotate(-14)`}>
          <clipPath id="r11c"><rect x={-260} y={-200} width={520} height={200 + by} /></clipPath>
          <g clipPath="url(#r11c)">{R(-220, -150, 440, 300, '#efe4c8', 3)}{Array.from({length: 5}).map((_, i) => R(-180, -110 + i * 50, 300, 8, '#b8ad98', 0))}
            <rect x={-220} y={by - 40} width={440} height={40} fill="#6a3a1a" opacity={0.55} /></g>
          {k > 0 ? <><path d={`M-226 ${by} Q-110 ${by - 14} 0 ${by + 6} T226 ${by - 4}`} stroke="#ff7a2a" strokeWidth={12} fill="none" strokeLinecap="round" />
            {Array.from({length: 6}).map((_, i) => { const x = -190 + i * 76, h = 40 + 26 * Math.abs(Math.sin(f / 3 + i * 1.7)); return <path key={i} d={`M${x - 16} ${by} C${x - 14} ${by - h * 0.6} ${x - 4} ${by - h * 0.8} ${x} ${by - h} C${x + 4} ${by - h * 0.8} ${x + 14} ${by - h * 0.6} ${x + 16} ${by} Z`} fill="#ffb84a" opacity={0.9} />; })}
            {Array.from({length: 8}).map((_, i) => { const t = ((f * 0.04 + i * 0.13) % 1); return <circle key={'e' + i} cx={-200 + i * 55 + Math.sin(f / 5 + i) * 10} cy={by - t * 260} r={5 - t * 4} fill="#ffcf5a" opacity={1 - t} />; })}</> : null}
          {ARMS.wil({uid: 'r11a', x: 200, y: -120, ang: 40, s: 1.1, hand: 'hold'})}
        </g></>} />
  );
};
// 346.28 Messages come through cutouts,
const R12: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 4, d - 4, io);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#1a1014" bg={<Table uid="r12t" c="#3a2a22" dark="#2a1c16" />}
      mid={<>{ARMS.moran({uid: 'r12a', x: 560, y: 560, ang: 250, s: 1.8, hand: k < 0.5 ? 'hold' : 'open'})}
        {ARMS.thief({uid: 'r12b', x: 1360, y: 560, ang: 110, s: 1.8, hand: k >= 0.5 ? 'hold' : 'open'})}
        <g transform={`translate(${lerp(600, 1320, k)} ${540 - Math.sin(k * Math.PI) * 120}) rotate(${k * 20 - 10})`}><EnvelopeH s={1.8} /></g></>} />
  );
};
// 347.7 through ciphers,
const R13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a1810" bg={<Table uid="r13t" />}
    mid={<Doc x={960} y={540} w={1000} h={640} r={-2} lines={0} seed="r13" c="#efe4c8">
      {['534  C2  13  127  36', '31  4  17  21  41', 'DOUGLAS  109  293  5', '37  BIRLSTONE  26', 'BIRLSTONE  9  47  171'].map((t, i) => <text key={i} x={0} y={-180 + i * 100} textAnchor="middle" fontFamily="Courier New" fontWeight={700} fontSize={56} fill="#1a1a2a" opacity={pr(f, i * 6, i * 6 + 6)}>{t}</text>)}
    </Doc>}>
    <Word f={f} at={10} t="CIPHER" x={1600} y={180} s={80} />
  </Sc>
);
// 349.3 through harmless men like Porlock,
const R14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} base="#14161c" bg={<LonStreet uid="r14l" f={f} time="dusk" fog={0.6} seed="r14" />} blur={9}
    mid={<APorlock f={f} uid="r14p" {...MCU(1220)} mouth="o" brow="sad" look={-0.4 + Math.sin(f / 4) * 0.2} pose={{...reach('L', 545 + Math.sin(f / 3) * 14, 860, {hand: 'relax'}), ...reach('R', 470 + Math.sin(f / 3 + 1.5) * 14, 850, {hand: 'fist'})}} />}>
    <NameTitle f={f} at={6} text="FRED PORLOCK" x={560} y={780} size={92} sub="MESSENGER" />
  </Sc>
);
// 350.98 a wavering, nervous creature who writes to detectives in code
const R15: React.FC<SP> = ({f, d}) => {
  const fig = MED(900, 0.95);
  const sh = Math.sin(f * 2.3) * 4;
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} base="#0a0810" bg={<Study uid="r15s" f={f} dim={0.6} window={false} />} blur={8}
      mid={<><APorlock f={f} uid="r15p" x={fig.x + sh} y={fig.y} h={fig.h} eyes="wide" brow="sad" mouth="o" look={0.3 + Math.sin(f / 5) * 0.3} pose={{sit: true, ...reach('R', ...toBody(fig, 1110 + sh, 930, true), {hand: 'hold', prop: <Pen s={1.3} />, r: -30}), ...reach('L', 400, 1000, {hand: 'relax'})}} />
        <WDesk uid="r15d" x={960} y={960} w={1400} papers={false} /></>} />
  );
};
// 353.5 surat sandi untuk Holmes
const R16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a1810" bg={<Table uid="r16t" />} shake={2}
    mid={<g transform="translate(960 540) rotate(-5)">{R(-460, -280, 920, 560, '#efe4c8', 4)}{P('M-460 -280 L0 40 L460 -280', 'none', 4)}
      <text x={0} y={110} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={72} fill="#1a1a2a">Mr. Sherlock Holmes</text>
      <text x={0} y={190} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={60} fill="#1a1a2a">221B Baker Street</text>
      <circle cx={340} cy={-180} r={50} fill="#b01e2e" stroke="#1d1820" strokeWidth={3} /></g>} />
);
// 355.4 and trembles at the sound of your name.
const R17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 440)} base="#0a0810" bg={<Study uid="r17s" f={f} dim={0.7} window={false} />} blur={12} shake={4}
    mid={<APorlock f={f} uid="r17p" {...CU(960)} eyes="wide" brow="sad" mouth="o" look={Math.sin(f / 3) * 0.5} />}>
    <Bubble f={f} at={6} text="…Moriarty…" x={1500} y={260} w={340} tail="l" />
  </Sc>
);
// 357.46 Rule three, you take your cut of everything.
const R18: React.FC<SP> = ({f}) => <RulePage f={f} n={2} uid="r18" />;
// 359.3 koin bagian dibagi dua
const R19: React.FC<SP> = ({f, d}) => {
  const k = pr(f, 8, d - 6, io);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#2a1810" bg={<Table uid="r19t" c="#3a2a22" dark="#2a1c16" />}
      mid={<><Coins x={800} y={560} n={8} s={1.2} spread={110} seed="r19a" /><Coins x={lerp(900, 1320, k)} y={lerp(560, 600, k)} n={8} s={1.2} spread={110} seed="r19b" />
        {ARMS.wil({uid: 'r19a', x: lerp(980, 1400, k), y: 640, ang: 95, s: 1.8, hand: 'open'})}</>}>
      <Word f={f} at={20} t="½" x={1500} y={240} s={150} />
    </Sc>
  );
};
// 361.2 Half the evil in this city pays rent to your desk,
const R20: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 600)} base="#0a0810" bg={<Study uid="r20s" f={f} dim={0.3} />} blur={5}
    mid={<><WDesk uid="r20d" x={960} y={820} w={1400} papers={false} />{Array.from({length: 6}).map((_, i) => f > i * 10 ? <g key={i} transform={`translate(${560 + i * 150} ${lerp(500, 800, pr(f, i * 10, i * 10 + 8, eo))}) rotate(${i * 7 - 18})`}>{i % 2 ? <EnvelopeH s={1.1} /> : <Coins x={0} y={0} n={4} s={0.7} spread={40} seed={'r20' + i} />}</g> : null)}</>} />
);
// 363.88 and the men who pay it have never seen your face.
const R21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} base="#06050a" bg={<g>{R(-700, -700, 3320, 2480, '#0c0a10', 0)}<SwingDoor x={1300} y={980} w={420} h={760} open={0.6} light="#ffcf7a" /></g>}
    mid={<><g transform="translate(1300 980) scale(1.3)"><Silhouette x={0} y={0} c="#050408" hat /></g>
      {[0, 1].map((i) => <AExtra key={i} i={320 + i} kind="gang" f={f} uid={'r21e' + i} {...FULL(460 + i * 300, 1000, 700)} look={0.7} mouth="o" brow="up" pose={reach('R', ...toBody(FULL(460 + i * 300, 1000, 700), 600 + i * 300, 560), {hand: 'hold', prop: <Coins x={0} y={0} n={2} s={0.5} spread={20} seed={'r21' + i} />})} />)}</>}>
    <Word f={f} at={30} t="NO FACE" x={1300} y={180} s={90} />
  </Sc>
);
// 367.92 And rule four, the rule above all rules.
const R22: React.FC<SP> = ({f, d}) => (
  <><RulePage f={f} n={3} uid="r22" /><Stamp f={f} at={70} x={1500} y={880} text="REMEMBER" /></>
);
// 371.22 You never, ever go yourself.
const R23: React.FC<SP> = ({f, d}) => {
  const fig = MED(760, 0.9);
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 520)} bg={<Study uid="r23s" f={f} dim={0.35} window={false} />} blur={3}
      mid={<><SwingDoor x={1560} y={940} w={380} h={700} open={0.8} light="#c8ccd4" />
        <AMoran f={f} uid="r23m" {...FULL(lerp(1300, 1560, pr(f, 10, d)), 940, 760)} back pose={walkPose(f, 0.8)} opacity={1 - pr(f, d - 20, d)} />
        <AMoriarty f={f} uid="r23w" {...fig} mouth="smile" eyes="half" look={0.6} pose={{sit: true, ...reach('L', 400, 1000, {hand: 'relax'}), ...reach('R', 640, 1000, {hand: 'relax'})}} />
        <WDesk uid="r23d" x={760} y={940} w={1000} /></>}>
      <NameTitle f={f} at={10} text="SEBASTIAN MORAN" x={1500} y={170} size={60} sub="YOUR CHIEF OF STAFF" />
    </Sc>
  );
};

// ---------- BAB VII ----------
const C7: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="VII" title="The Spider" />;
// 376.5 You sit motionless, like a spider in the center of its web.
const S01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.0, 960, 560)} base="#0a0810" bg={<Study uid="s1s" f={f} dim={0.55} />} blur={5}
    mid={<><AMoriarty f={f} uid="s1w" {...MED(960, 0.85)} mouth="neutral" eyes="half" look={0} pose={{sit: true, ...reach('L', 360, 1000, {hand: 'relax'}), ...reach('R', 660, 1000, {hand: 'relax'})}} />
      <WDesk uid="s1d" x={960} y={880} w={1200} />
      <Threads x={960} y={640} t={1} f={f} n={24} len={1600} seed="s1" w={3} />
      {[120, 240, 380, 540].map((r, j) => <polygon key={j} points={Array.from({length: 24}).map((_, i) => { const a = (i / 24) * Math.PI * 2; return `${960 + Math.cos(a) * r * 1.6},${640 + Math.sin(a) * r}`; }).join(' ')} fill="none" stroke="#c8283c" strokeWidth={2} opacity={0.5} />)}</>} />
);
// 379.14 The web has a thousand radiations,
const S02: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 470, z: 1.6}, {x: 940, y: 500, z: 1.05})} base="#2a1a12" bg={<WebMap uid="s2m" f={f} t={1} />} />
);
// 381.02 and you know every quiver of each of them.
const S03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 420)} base="#0a0810" bg={<Study uid="s3s" f={f} dim={0.5} />} blur={12}
    mid={<AMoriarty f={f} uid="s3w" {...CU(960)} mouth="neutral" eyes={f % 30 < 15 ? 'half' : 'open'} look={Math.sin(f / 6) * 0.4} />}
    fg={<Threads x={-300} y={1000} t={1} f={f} n={5} len={2900} spread={[-0.55, -0.15]} hot={Math.floor(f / 15) % 5} seed="s3" />} />
);
// 384.06 That is not my description of you.
const S04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a1810" bg={<Table uid="s4t" />}
    mid={<Doc x={960} y={540} w={1200} h={640} r={-2} lines={0} seed="s4" c="#efe4c8">
      {['“He sits motionless, like a spider in', 'the centre of its web, but that web has', 'a thousand radiations, and he knows', 'well every quiver of each of them.”'].map((t, i) => <text key={i} x={-520} y={-170 + i * 80} fontFamily="Playfair Display" fontStyle="italic" fontSize={46} fill="#2a2024">{t}</text>)}
      <text x={520} y={230} textAnchor="end" fontFamily="Caveat" fontWeight={700} fontSize={50} fill="#8a1a24" opacity={pr(f, 30, 40)}>— Sherlock Holmes</text></Doc>} />
);
// 386.08 That is his.
const S05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 480)} bg={<BakerSt uid="s5b" f={f} />} blur={9}
    mid={<AHolmesGown f={f} uid="s5h" {...MCU(1100)} mouth={f % 20 < 12 ? 'talk' : 'neutral'} eyes="half" look={-0.3} pose={Steady} />} />
);
// 387.74 Holmes himself could not have praised you better if you had paid him.
const S06: React.FC<SP> = ({f, d}) => {
  const fig = MED(960, 0.95);
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 480)} base="#0a0810" bg={<Study uid="s6s" f={f} />} blur={8}
      mid={<AMoriarty f={f} uid="s6w" {...fig} mouth={f > 40 ? 'smile' : 'neutral'} eyes="half" look={0} pose={{sit: true, ...reach('L', ...toBody(fig, 820, 820, true), {hand: 'hold', prop: <g transform="scale(0.7)"><Newspaper2 head="THE TIMES" /></g>}), ...reach('R', ...toBody(fig, 1100, 820, true), {hand: 'fist'})}} />}>
      <Word f={f} at={60} t="FLATTERED." x={1500} y={240} s={80} />
    </Sc>
  );
};
// 392.02 Empires rise on this.
const S07: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 700, z: 1.2}, {x: 960, y: 480, z: 1.05})} base="#3a2a30" bg={<LonSky uid="s7s" f={f} dusk fog={0.2} />}>
    <Tint c="#c89a3a" o={0.2} mode="overlay" />
  </Sc>
);
// 394.26 Yours rises in silence.
const S08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 1300, 380)} base="#0a0810" bg={<Study uid="s8s" f={f} dim={0.5} />}
    mid={<AMoriarty f={f} uid="s8w" back {...MED(1320, 0.9)} pose={{armL: 8, armR: 8, elbL: -10, elbR: -10}} />} />
);
// 397.16 Years pass.
const S09: React.FC<SP> = ({f, d}) => {
  const y = 1885 + Math.min(5, Math.floor(f / 7));
  return (
    <Sc cam={push(f, d, 1.0, 1.08)} base="#2a1810" bg={<Table uid="s9t" />}
      mid={<Calendar x={960} y={540} s={1.6} month={['JAN', 'APR', 'JUL', 'OCT', 'DEC', 'MAR'][Math.floor(f / 7) % 6]} day={String(1 + (f * 7) % 28)} year={String(y)} />} />
  );
};
// 398.48 You grow rich on crimes ...
const S10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a1810" bg={<Table uid="s10t" c="#3a2a22" dark="#2a1c16" />}
    mid={<>{Array.from({length: 5}).map((_, i) => f > i * 6 ? <Coins key={i} x={560 + i * 200} y={560 - i * 10} n={6 + i} s={1} spread={80} seed={'s10' + i} /> : null)}
      {ARMS.wil({uid: 's10a', x: 1460, y: 420, ang: 120, s: 1.6, hand: 'relax'})}</>} />
);
// 399.74 ... the police do not even know are connected.
const S11: React.FC<SP> = ({f, d}) => {
  const fig = MED(1460, 0.8);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 900, 480)} bg={<YardRoom uid="s11y" f={f} />} blur={2}
      mid={<AInspector f={f} uid="s11i" {...fig} mouth="frown" brow="up" look={-0.7} pose={{...reach('R', ...toBody(fig, fig.x - 60, 360), {hand: 'open', bend: 'in'}), armL: 8}} />}>
      <NameTitle f={f} at={16} text="SCOTLAND YARD" x={600} y={860} size={80} sub="INSPECTOR LESTRADE" />
    </Sc>
  );
};
// 403.06 Scotland Yard arrests your threads one by one,
const S12: React.FC<SP> = ({f, d}) => {
  const c = FULL(1200, 1000, 760), g = FULL(860, 1000, 700);
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} base="#0a0c14" bg={<LonStreet uid="s12l" f={f} time="night" fog={0.5} seed="s12" />} blur={3}
      mid={<><AExtra i={330} kind="gang" f={f} uid="s12g" {...g} mouth="frown" brow="angry" look={0.5} pose={{...reach('L', 535, 930, {hand: 'fist', prop: <circle r={20} fill="none" stroke="#9aa0a8" strokeWidth={8} />}), ...reach('R', 480, 930, {hand: 'fist', prop: <circle r={20} fill="none" stroke="#9aa0a8" strokeWidth={8} />})}} />
        <AConstable f={f} uid="s12c" {...c} flip mouth="neutral" look={-0.5} pose={reach('L', ...toBody({...c, flip: true}, 930, 560), {hand: 'fist'})} />
        <Threads x={-200} y={240} t={1} f={f} n={3} len={1300} spread={[0.15, 0.4]} seed="s12" /></>}>
      <FlashW f={f} at={[12]} d={4} o={0.3} />
    </Sc>
  );
};
// 406.34 and the spider simply spins new ones.
const S13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.12, 900, 470)} base="#2a1a12" bg={<WebMap uid="s13m" f={f} t={lerp(0.55, 1, pr(f, 0, d - 10))} />} />
);
// 409.54 They are fighting a web,
const S14: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 520, z: 1.06}, {x: 1020, y: 520, z: 1.02})} bg={<YardRoom uid="s14y" f={f} />} blur={3}
    mid={<><AInspector f={f} uid="s14i" {...FULL(1280, 1000, 760)} mouth="talk" brow="angry" look={-0.5} pose={{...reach('R', ...toBody(FULL(1280, 1000, 760), 980, 400), {hand: 'point'}), armL: 8}} />
      {[0, 1].map((i) => <AConstable key={i} f={f} uid={'s14c' + i} {...FULL(1580 + i * 220, 1000, 740)} flip look={-0.6} mouth="neutral" brow="up" pose={Steady} />)}</>} />
);
// 411.36 and they do not believe in the spider.
const S15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 480)} bg={<YardRoom uid="s15y" f={f} />} blur={9}
    mid={<AInspector f={f} uid="s15i" {...MCU(1200)} mouth={f < 40 ? 'talk' : 'smile'} brow="up" look={-0.3} pose={Steady} />}>
    <Bubble f={f} at={6} text="A spider? Nonsense!" x={540} y={300} w={420} tail="r" />
  </Sc>
);

export const ROWS5: [number, React.FC<SP>][] = [
  [321.68, C6], [323.2, R01], [324.26, R02], [326.4, R03], [328.26, R04], [331.22, R05], [332.16, R06], [333.78, R07], [336.1, R08], [338.9, R09],
  [341.98, R10], [344.2, R11], [346.28, R12], [347.7, R13], [349.3, R14], [350.98, R15], [353.5, R16], [355.4, R17], [357.46, R18], [359.3, R19],
  [361.2, R20], [363.88, R21], [367.92, R22], [371.22, R23],
  [374.84, C7], [376.5, S01], [379.14, S02], [381.02, S03], [384.06, S04], [386.08, S05], [387.74, S06], [392.02, S07], [394.26, S08], [397.16, S09],
  [398.48, S10], [399.74, S11], [403.06, S12], [406.34, S13], [409.54, S14], [411.36, S15],
];
