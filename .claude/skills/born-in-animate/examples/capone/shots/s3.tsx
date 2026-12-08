// v2 — BAB V (The Greatest Favor) + BAB VI (Flowers)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Capone, Torrio, OBanion, Cop, Judge, Mayor, Gangster, Worker, Waiter, ArmIn} from '../cap/chars';
import {Envelope, Money, Barrel, Bottle, Car, Train, Phone, Keys, Wreath, Flowers, Ledger, Skyline} from '../cap/world';
import {Newspaper, Counter as NumCounter} from '../cap/kit';
import {up} from '../v2/tpl';
import {Pistol, phoneEar, toBody, reach, inHand, held, Stem, Newspaper2, Handshake, KeyRing, EnvelopeH, sitHands, ChairBack} from '../v2/hands';
import {Extra, walkPose} from '../v2/extras';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Tint, Vig, Split, CREAM, RED, GOLD, OL, FONT} from '../v2/core';
import {CityNight, Street, Office, BigDesk, Pool, HangLamp, Seat, Shaft} from '../v2/loc';
import {Bar, CafeTable, Flat} from '../v2/loc2';
import {Brewery, Alley, FlowerShop, Counter, Hospital, BedFront, Harbor, ChiMap} from '../v2/loc3';
import {SP, Sc, push, drift, Table, ARM, Doc, Txt, Word, Memory, SpeedLines, WallShadow, EnvPass, R, P, Ln, pr, eo, io, lerp, clamp} from '../v2/tpl';

const phoneUp = (side: 'L' | 'R', capone = false) => phoneEar(side, {capone, bw: capone ? 1 : 0.86});
const envHand = (side: 'L' | 'R') => side === 'R'
  ? {armR: 30, elbR: -90, handR: 'hold' as const, foreFrontR: true, propR: up('R', 30, -90, <Envelope x={0} y={40} s={0.9} />)}
  : {armL: 30, elbL: -90, handL: 'hold' as const, foreFrontL: true, propL: up('L', 30, -90, <Envelope x={0} y={40} s={0.9} />)};

// ---------- BAB V ----------
const C5: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="V" title="The Greatest Favor" />;
const V01: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Split f={f}
      left={<Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Office uid="v1o" wall="#3a3a4a" />} blur={4} mid={<Torrio f={f} uid="v1t" {...MED(470, 1.0)} mouth="talk" pose={phoneUp('R')} />} />}
      right={<Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Flat uid="v1f" night />} blur={4} mid={<Capone f={f} uid="v1c" era="young" {...MED(1450, 1.0)} mouth="neutral" brow="up" pose={phoneUp('L', true)} />} />} />
    <Bubble f={f} at={12} text="Come to Chicago." x={760} y={230} w={360} tail="r" />
  </AbsoluteFill>
);
const V02: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.05}, {x: 1040, y: 540, z: 1.0})} base="#c8b8a0"
    bg={<><rect x={-700} y={-700} width={3320} height={2480} fill="#d8c8b0" /><Skyline far y={720} c="#8a7a80" seed="v2a" lit={0} /><Skyline y={800} c="#6a5a64" seed="v2b" lit={0} />{R(-700, 800, 3320, 1000, '#6a5a50', 0)}</>} pbg={0.4}
    mid={<><Train x={lerp(1700, 700, pr(f, 0, d, eo))} y={880} s={1.1} f={f} cars={3} flip />{R(-700, 900, 3320, 30, '#4a4040', 3)}</>}>
    <LocTag f={f} text="CHICAGO" sub="1919" at={6} />
  </Sc>
);
const V03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#2a2018" bg={<Table uid="v3t" c="#3a3028" dark="#2e2620" />}>
    <Newspaper f={f} at={0} head="NATION GOES DRY!" sub="Prohibition begins at midnight — January 17, 1920" x={960} y={540} rot={-3} w={1100} date="JAN 17, 1920" />
  </Sc>
);
const V04: React.FC<SP> = ({f, d}) => {
  const tilt = pr(f, 0, 12, eo);
  const ang = 80, sc = 1.8, ax = 1330, ay = 380;
  const R0 = lerp(-10, -125, tilt);
  // titik genggam & mulut botol (dunia)
  const gx = ax - 48 * sc * Math.sin(ang * Math.PI / 180), gy = ay + 48 * sc * Math.cos(ang * Math.PI / 180);
  const rr = R0 * Math.PI / 180, mx = gx + sc * 130 * Math.sin(rr), my = gy - sc * 130 * Math.cos(rr);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#2a2a30"
      bg={<>{R(-700, -700, 3320, 2480, '#4a4a52', 0)}{R(-700, 820, 3320, 900, '#3a3a40', 0)}<ellipse cx={980} cy={900} rx={160} ry={30} fill="#1a1a20" stroke={OL} strokeWidth={4} />{Array.from({length: 6}).map((_, i) => Ln(`M${900 + i * 30} 890 l0 20`, OL, 4))}</>}
      mid={<>
        {tilt > 0.55 ? <path d={`M${mx} ${my} C ${mx - 60} ${my + 40} ${980} ${(my + 890) / 2} 980 892`} stroke="#d8a040" strokeWidth={26} fill="none" opacity={0.9} strokeLinecap="round" /> : null}
        {tilt > 0.55 ? <ellipse cx={980} cy={892} rx={70 + Math.sin(f) * 6} ry={14} fill="#f0d8a0" opacity={0.7} /> : null}
        {ARM.cop({uid: 'v4a', x: ax, y: ay, ang, s: sc, hand: 'hold', prop: inHand(ang, <g transform={`rotate(${R0})`}><Bottle x={0} y={110} s={1.2} c="#3a7a5a" /></g>)})}
      </>}>
      <Word f={f} at={10} t="ILLEGAL" x={420} y={200} s={100} c={RED} sh={OL} />
    </Sc>
  );
};
const V05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 480)} bg={<Alley uid="v5a" f={f} peek={pr(f, 14, 20)} />} />
);
const V06: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<Bar uid="v6b" f={f} sign="SPEAK EASY" dark />} blur={3}
    mid={<>
      {[0, 1, 2, 3].map((i) => <Extra i={i + 62} kind={(['worker', 'man', 'woman', 'man'] as const)[i]} key={i} f={f + i * 13} uid={'v6w' + i} x={300 + i * 440} y={1220} h={1000} mouth={i % 2 ? 'grin' : 'talk'} pose={{armR: 60 + Math.sin(f / 8 + i) * 10, elbR: -120, handR: 'hold', foreFrontR: true, propR: up('R', 60, -120, <g>{R(-30, -10, 60, 90, '#e8c860', 3, 6)}{R(-30, -20, 60, 22, '#f6f2e8', 3, 8)}</g>)}} />)}
    </>}>
    <Arrow f={f} at={a(186.8)} name="CUSTOMER" x={1560} y={150} tx={1400} ty={330} />
  </Sc>
);
const V07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 520)} bg={<Alley uid="v7a" f={f} door={pr(f, 0, 16, eo)} />}
    mid={<Capone f={f} uid="v7c" era="young" x={960} y={lerp(1150, 950, pr(f, 10, d))} h={lerp(900, 700, pr(f, 10, d))} back hat pose={walkPose(f)} />} />
);
const V08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.02, 1.1, 960, 480)} bg={<Bar uid="v8b" f={f} sign="SPEAK EASY" />} blur={10}
    mid={<Capone f={f} uid="v8c" era="young" {...CU(960)} mouth="grin" look={0.3} />}>
    <Arrow f={f} at={6} name="YOU" x={1560} y={200} tx={1260} ty={380} size={60} />
  </Sc>
);
const V09: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.1}, {x: 1020, y: 540, z: 1.0})} bg={<Brewery uid="v9b" f={f} />}
    mid={<>{[0, 1].map((i) => {
      const w = Math.sin((f + i * 9) / 4);
      // tong dipeluk di depan dada, kedua tangan di sisi tong
      const under = <Barrel x={507} y={1010 + w * 4} s={2.5} label="XXX" />;
      return <Extra key={i} i={i + 120} kind="worker" bw={0.92} f={f + i * 9} uid={'v9w' + i} x={560 + i * 800 + (i ? -1 : 1) * f * 1.2} y={1000} h={640} mouth={i ? 'frown' : 'neutral'}
        pose={{under, ...reach('L', 300, 780 + w * 4, {bw: 0.92, hand: 'relax'}), ...reach('R', 714, 780 + w * 4, {bw: 0.92, hand: 'relax'}), legL: w * 10, legR: -w * 10, bob: Math.abs(w) * 8}} />;
    })}</>}>
    <Word f={f} at={4} t="BREWERIES" x={420} y={170} s={70} />
  </Sc>
);
const V10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04)} bg={<Street uid="v10s" time="night" f={f} laundry={false} />} blur={2}
    mid={<Car x={lerp(400, 1500, pr(f, 0, d))} y={960} s={1.1} truck f={f} spin c="#3a3a2a" />}>
    <Word f={f} at={2} t="TRUCKS" x={420} y={170} s={70} />
  </Sc>
);
const V11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04, 960, 560)} bg={<Bar uid="v11b" f={f} sign="SPEAK EASY" />} blur={3}
    mid={<><Waiter f={f} uid="v11w" {...MED(960, 0.95)} mouth="smile" pose={{armL: 40, elbL: -70, armR: 40, elbR: -70}} /><Counter x={960} y={800} w={2000} c="#4a2416" />{[700, 900, 1100, 1300].map((x, i) => <Bottle key={i} x={x} y={790} s={0.9} c={['#3a7a5a', '#a8483a', '#c8a050', '#4a6a9a'][i]} />)}</>}>
    <Word f={f} at={2} t="SPEAKEASIES" x={460} y={170} s={70} />
  </Sc>
);
const V12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#3a2418" bg={<Table uid="v12t" c="#3a3028" dark="#2e2620" />}
    mid={<>
      {Array.from({length: 4}).map((_, i) => <Envelope key={i} x={420 + i * 40} y={860 - i * 18} s={1.6} r={-10 + i * 6} />)}
      <EnvPass t={pr(f, 2, d - 6, io)} giver="capone" taker="dark" uid="v12" />
    </>}>
    <Word f={f} at={2} t="PAYOFFS" x={420} y={170} s={70} />
  </Sc>
);
const V13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Street uid="v13s" time="night" f={f} laundry={false} />} blur={8}
    mid={<Cop f={f} uid="v13c" {...MCU(980)} mouth="grin" seed={4} pose={envHand('R')} />}>
    <Arrow f={f} at={6} name="COPS" x={1580} y={200} tx={1220} ty={330} />
  </Sc>
);
const Court = (uid: string) => (
  <g>{R(-700, -700, 3320, 2480, '#5a3a2a', 0)}{Array.from({length: 22}).map((_, i) => R(-680 + i * 160, -200, 140, 1100, '#6a4430', 3, 4))}<rect x={760} y={100} width={400} height={300} fill="#c8a050" stroke={OL} strokeWidth={5} /><circle cx={960} cy={250} r={100} fill="#e8c870" stroke={OL} strokeWidth={4} /><Pool id={uid} x={960} y={300} rx={900} ry={500} o={0.2} /></g>
);
const V14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={Court('v14p')} blur={8}
    mid={<Judge f={f} uid="v14j" {...MCU(960)} mouth="smile" eyes="half" pose={envHand('L')} />}>
    <Arrow f={f} at={6} name="JUDGES" x={360} y={200} tx={700} ty={330} />
  </Sc>
);
const V15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Office uid="v15o" wall="#3a4a44" night={false} />} blur={8}
    mid={<Mayor f={f} uid="v15m" {...MCU(980)} mouth="grin" seed={6} face={{must: 'none'}} pose={envHand('R')} />}>
    <Arrow f={f} at={6} name="ALDERMEN" x={1560} y={200} tx={1220} ty={330} />
  </Sc>
);
const V16: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 1100, 540)} bg={<Office uid="v16o" wall="#3a3a4a" />} blur={4}
    mid={<><Torrio f={f} uid="v16t" {...MED(1260, 1.0)} mouth="talk" pose={{armR: 40, elbR: -80, handR: 'point'}} /><BigDesk uid="v16d" x={1200} y={900} w={1400} /></>}
    fg={<Capone f={f} uid="v16c" era="young" {...MCU(400, 1.25)} back hat />} fgBlur={3}>
    <Bubble f={f} at={6} text="You don't sell beer." x={1300} y={190} w={420} tail="b" />
  </Sc>
);
const V17: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 480)} bg={<Office uid="v17o" wall="#3a3a4a" />} blur={12}
    mid={<Torrio f={f} uid="v17t" {...CU(960)} mouth="talk" />}>
    <Word f={f} at={a(208.3)} t="SERVICE" x={960} y={930} s={140} c={GOLD} />
  </Sc>
);

// ---------- BAB VI ----------
const C6: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="VI" title="Flowers" />;
const F01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<FlowerShop uid="f1s" f={f} />} blur={8}
    mid={<OBanion f={f} uid="f1o" {...MCU(1220)} mouth="grin" look={-0.3} />}>
    <NameTitle f={f} at={8} text="DEAN O'BANION" x={440} y={800} size={96} />
  </Sc>
);
const F02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 900, 540)} bg={<ChiMap uid="f2m" />} />
);
const F03: React.FC<SP> = ({f, d}) => {
  const ob = {...MED(960, 0.95)};
  const t = pr(f, 4, d - 10, io);
  // satu tangan menancapkan tangkai bunga ke vas, tangan lain menahan bibir vas
  const [sx, sy] = toBody(ob, lerp(1090, 1010, t), lerp(500, 640, t));
  const [vx, vy] = toBody(ob, 870, 690);
  const pose = {...reach('R', sx, sy, {bw: 0.95, prop: <Stem c="#f0f0e6" r={-10} />}), ...reach('L', vx, vy, {bw: 0.95, hand: 'relax'})};
  return (
    <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<FlowerShop uid="f3s" f={f} />} blur={2}
      mid={<><OBanion f={f} uid="f3o" {...ob} mouth="smile" eyes="half" look={0.4} pose={pose} only="body" /><Counter x={960} y={830} w={1600} /><Flowers x={960} y={830} s={1.4} f={f} /><OBanion f={f} uid="f3o" {...ob} pose={pose} only="arms" /></>}>
      <LocTag f={f} text="SCHOFIELD'S FLOWERS" sub="NORTH SIDE · CHICAGO" at={6} />
    </Sc>
  );
};
const F04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#4a3a2a" bg={<Table uid="f4t" c="#6a5a40" dark="#54462e" />}
    mid={<>
      <Wreath x={900} y={560} s={2.4} card="R.I.P." />
      {ARM.green({uid: 'f4a', x: 1360, y: 420 + Math.sin(f / 6) * 20, ang: 70, s: 1.6, hand: 'hold', prop: <Flowers x={0} y={20} s={0.6} f={f} />})}
    </>} />
);
const F05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Street uid="f5s" time="night" f={f} laundry={false} />} blur={3}
    mid={<>
      <Car x={1100} y={960} s={1.1} truck c="#3a3a2a" />
      {[0, 1, 2].map((i) => <Extra i={i + 95} kind="gang" key={i} f={f + i * 7} uid={'f5g' + i} x={400 + i * 260} y={1000} h={640} pose={{armL: 60, elbL: -60, armR: 60, elbR: -60, handL: 'hold', handR: 'hold'}} />)}
      <Barrel x={lerp(1000, 700, pr(f, 0, d))} y={840} s={0.9} label="XXX" />
    </>}>
    <Tint c="#203060" o={0.3} />
    <Word f={f} at={8} t="HIJACKED!" x={1460} y={180} s={90} c={RED} sh={OL} />
  </Sc>
);
const F06: React.FC<SP> = ({f, d}) => {
  const bob = Math.abs(Math.sin(f / 3)) * 10;
  const under = <g transform={`translate(507 ${880 + bob * 0.5}) rotate(-3)`}><Newspaper2 w={520} h={400} head="CHICAGO DAILY" h1="BEER TRUCK" h2="HIJACKED!" /></g>;
  // tertawa lepas sambil memegang koran
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<FlowerShop uid="f6s" f={f} />} blur={6}
      mid={<OBanion f={f} uid="f6o" {...MED(900, 1.0)} mouth="open" eyes="closed" brow="up" tilt={-2} pose={{under, ...reach('L', 262, 880 + bob * 0.5, {bw: 0.95, hand: 'fist'}), ...reach('R', 752, 870 + bob * 0.5, {bw: 0.95, hand: 'fist'}), head: -6, bob}} />}>
      <Word f={f} at={4} t="HA HA HA" x={1450} y={240} s={70} rot={8} />
    </Sc>
  );
};
const F07: React.FC<SP> = ({f, d}) => {
  const w = Math.sin(f / 5);
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<FlowerShop uid="f7s" f={f} />}
      mid={<>{[0, 1, 2].map((i) => <Extra i={i + 249} kind="gang" key={i} f={f + i * 5} uid={'f7g' + i} x={620 + i * 340} y={lerp(1180, 1080, pr(f, 0, d))} h={980} back pose={walkPose(f, 1, i * 2)} />)}</>}>
      <LocTag f={f} text="NOVEMBER 10, 1924" sub="11:30 AM" at={6} />
    </Sc>
  );
};
const F08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<FlowerShop uid="f8s" f={f} />} blur={4}
    mid={<><OBanion f={f} uid="f8o" {...MED(1000, 0.95)} mouth="smile" pose={{armR: 50, elbR: -40, handR: 'open'}} /><Counter x={960} y={830} w={1700} /></>}
    fg={<><Gangster f={f} uid="f8a" {...MCU(320, 1.3)} back face={{hat: 'fedora'}} /><Gangster f={f} uid="f8b" {...MCU(1700, 1.3)} back face={{hat: 'fedora'}} /></>} fgBlur={3} />
);
const F09: React.FC<SP> = ({f, d}) => {
  const sq = pr(f, 20, 34);
  return (
    <Sc cam={push(f, d, 1.04, 1.16, 960, 540)} base="#4a3a2a" bg={<FlowerShop uid="f9s" f={f} />} blur={14} shake={sq > 0 && sq < 1 ? 4 : 0}
      mid={<g transform={`translate(960 ${560 + Math.sin(f / 2) * (f < 20 ? 10 : 2)}) scale(1.5)`}><Handshake sq={sq} sR="#5a4a3a" sRs="#40342a" sL="#3a3a44" sLs="#28282f" /></g>} />
  );
};
const F10: React.FC<SP> = ({f, d}) => {
  const shots = [6, 14, 22, 30, 38];
  const fl = (k: number) => Math.max(0, ...shots.filter((_, j) => j % 2 === k).map((a) => (f >= a && f < a + 5 ? 1 - (f - a) / 5 : 0)));
  const gL = {x: 190, y: 1240, h: 1060}, gR = {x: 1730, y: 1240, h: 1060};
  // dua orang lainnya menembak O'Banion yang tangannya masih dijabat
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} bg={<FlowerShop uid="f10s" f={f} />} blur={4} shake={fl(0) + fl(1) > 0 ? 8 : 0}
      mid={<>
        <OBanion f={f} uid="f10o" {...MED(960, 0.9)} mouth="o" eyes="wide" brow="up" tilt={(fl(0) - fl(1)) * 5} pose={{...reach('L', 250, 600, {hand: 'open'}), ...reach('R', 780, 780, {hand: 'fist'}), bob: f > 30 ? (f - 30) * 3 : 0}} />
        <Extra i={260} kind="gang" fixH bw={1} f={f} uid="f10a" {...gL} brow="angry" mouth="frown" look={0.7} pose={reach('R', ...toBody(gL, 640, 450), {prop: <Pistol flash={fl(0)} s={1.1} />})} />
        <Extra i={261} kind="gang" fixH bw={1} f={f} uid="f10b" {...gR} brow="angry" mouth="frown" look={-0.7} pose={reach('L', ...toBody(gR, 1280, 450), {prop: <g transform="scale(-1 1)"><Pistol flash={fl(1)} s={1.1} /></g>})} />
      </>}>
      <FlashW f={f} at={shots} d={4} o={0.3} c="#fff2c8" />
    </Sc>
  );
};
const F11: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 960, y: 640, z: 1.2}, {x: 960, y: 600, z: 1.1})} bg={<FlowerShop uid="f11s" f={0} mess={1} />}
    mid={<><g transform="translate(1100 1000) rotate(-20)">{P('M-110 30 L110 30 L90 10 L-90 10 Z', '#5a4a3a')}{P('M-60 12 C-60 -70 60 -70 60 12 Z', '#5a4a3a')}</g><Flowers x={700} y={1050} s={1.3} f={0} /></>}>
    <Tint c="#3a2a3a" o={0.25} />
  </Sc>
);
const F12: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 860, y: 520, z: 1.06}, {x: 1060, y: 520, z: 1.06})} bg={<Street uid="f12s" time="day" f={f} laundry={false} shops={['FLOWERS', 'CHAPEL', 'BAKERY']} />}
    mid={<>
      <Car x={lerp(1400, 900, pr(f, 0, d))} y={960} s={1.0} c="#1d1d26" />
      {Array.from({length: 9}).map((_, i) => <Extra i={i + 80} kind={i % 3 === 1 ? 'woman' : 'mourner'} key={i} f={f + i * 7} uid={'f12g' + i} x={-100 + i * 260} y={1060 + (i % 2) * 40} h={560} back={i % 2 === 0} mouth="frown" brow="sad" />)}
      {[200, 1700].map((x, i) => <Wreath key={i} x={x} y={760} s={0.9} />)}
    </>}>
    <Word f={f} at={10} t="10,000 MOURNERS" x={960} y={170} s={80} rot={-2} />
  </Sc>
);
const F13: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#2a2420" bg={<Table uid="f13t" c="#3a3028" dark="#2e2620" />}
    mid={<><Wreath x={960} y={560} s={3.2} /><g transform="translate(980 760) rotate(-6)">{R(-170, -90, 340, 180, '#f6f0e0', 4, 6)}<text x={0} y={20} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={84} fill="#2a2024">From Al</text></g></>} />
);
const F14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Street uid="f14s" time="dusk" f={f} laundry={false} snow shops={['HOME', 'HOME', 'HOME']} />}
    mid={<><Torrio f={f} uid="f14t" x={260 + f * 2.6} y={1000} h={640} mouth="smile" pose={walkPose(f)} /><Car x={lerp(2400, 1550, pr(f, 10, d, eo))} y={960} s={1.0} c="#2a3a2a" /></>}>
    <LocTag f={f} text="JANUARY 24, 1925" sub="TORRIO'S HOME" at={6} />
  </Sc>
);
const F15: React.FC<SP> = ({f, d}) => {
  const shots = [8, 22, 36];
  const v = Math.max(0, ...shots.map((a) => (f >= a && f < a + 5 ? 1 - (f - a) / 5 : 0)));
  // tersentak tiap tembakan, lutut lemas, lalu roboh ke trotoar
  const jerk = shots.reduce((acc, a) => acc + (f >= a ? 1 : 0) * Math.exp(-(f - a) / 4) * (f >= a ? 1 : 0), 0);
  const fall = pr(f, 38, 52, (t) => t * t);
  const pose = {...reach('L', 520, 620, {hand: 'relax'}), ...reach('R', 560, 680, {hand: 'relax'}), bob: -fall * 40};
  return (
    <Sc cam={push(f, d, 1.04, 1.1, 1000, 520)} bg={<Street uid="f15s" time="dusk" f={f} laundry={false} snow shops={['HOME', 'HOME', 'HOME']} />} blur={3} shake={v > 0 ? 10 : 0}
      mid={<>
        {fall > 0.9 ? <ellipse cx={760} cy={1004} rx={260} ry={30} fill="#5a0a10" opacity={0.6 * (fall - 0.9) * 10} /> : null}
        <Torrio f={f} uid="f15t" x={700 + fall * 330} y={1000 - fall * 60} h={700} mouth="open" eyes={fall > 0.8 ? 'closed' : 'wide'} brow="up" tilt={-jerk * 6 + lerp(0, -82, fall)} pose={pose} />
        <Car x={1450} y={960} s={1.1} c="#2a3a2a" />{v > 0 ? <circle cx={1250} cy={780} r={60 + v * 80} fill="#fff2a0" opacity={v} /> : null}
      </>}>
      <FlashW f={f} at={shots} d={5} o={0.45} c="#fff2c8" />
    </Sc>
  );
};
const F16: React.FC<SP> = ({f, d}) => {
  // insert: tangan dengan pistol menembak lima kali, selongsong berjatuhan, hitungan 1-5
  const shots = [2, 8, 14, 20, 26];
  const n = shots.filter((a) => f >= a).length;
  const last = n ? shots[n - 1] : -99;
  const fl = f - last < 4 ? 1 - (f - last) / 4 : 0;
  const kick = fl * 9;
  return (
    <Sc cam={push(f, d, 1.04, 1.1, 1000, 520)} base="#2a1a1a" bg={<Street uid="f16s" time="dusk" f={0} laundry={false} snow />} blur={12} shake={fl > 0 ? 9 : 0}
      mid={<>
        <ArmIn uid="f16a" x={980} y={560} ang={-90 - kick} s={1.7} hand="hold" sleeve="#2e2c30" sleeveS="#1e1c20" prop={inHand(-90 - kick, <Pistol flash={fl} />)} />
        {shots.map((a, k) => { if (f < a) return null; const t = (f - a) / 30; return <g key={k} transform={`translate(${1020 - t * 260 - k * 10} ${470 - 260 * t + 900 * t * t}) rotate(${(f - a) * 40})`}>{R(-8, -16, 16, 32, '#d8a840', 3, 3)}</g>; })}
      </>}>
      <Tint c="#3a0a10" o={0.25} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>{Array.from({length: n}).map((_, k) => <path key={k} d={`M${1500 + k * 56} 120 l0 90`} stroke="#f6f0e0" strokeWidth={14} strokeLinecap="round" />)}</svg>
    </Sc>
  );
};
const lying = (C: React.FC<any>, f: number, uid: string, x: number, y: number, h: number, extra: Record<string, unknown> = {}) => (
  <C f={f} uid={uid} x={x} y={y} h={h} tilt={-90} shadow={false} {...extra} />
);
const F17: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.1, 1.24, 700, 620)} bg={<Hospital uid="f17h" />}
    mid={<><BedFront x={1000} y={760} part="back" />{lying(Torrio, f, 'f17t', 1260, 700, 840, {eyes: f > 30 ? 'open' : 'closed', mouth: 'neutral', face: {hat: 'none'}})}<BedFront x={1000} y={760} /></>} />
);
const F18: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 900, 560)} bg={<Hospital uid="f18h" />} blur={2}
    mid={<><BedFront x={1000} y={760} part="back" />{lying(Torrio, f, 'f18t', 1260, 700, 840, {mouth: 'talk', face: {hat: 'none'}})}<BedFront x={1000} y={760} /></>}
    fg={<Capone f={f} uid="f18c" era="brown" {...MCU(1650, 1.3)} back />} fgBlur={3}>
    <Bubble f={f} at={30} text="It's yours, Al." x={560} y={330} w={320} tail="r" />
  </Sc>
);
const F19: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 6, 26, eo);
  const drop = t > 0.5;
  // Torrio menjatuhkan gantungan kunci ke telapak Capone
  return (
    <Sc cam={push(f, d, 1.04, 1.12, 960, 560)} base="#2a2420" bg={<Table uid="f19t" c="#e8ecec" dark="#d8dcdc" cloth="#e8ecec" />}
      mid={<>
        {ARM.capone({uid: 'f19c', x: 960, y: 1060, ang: 180, s: 2.1, hand: 'open'})}
        {drop ? <g transform={`translate(${960} ${lerp(470, 780, Math.min(1, (t - 0.5) * 3))})`}><KeyRing f={f} s={1.5} /></g> : null}
        {ARM.torrio({uid: 'f19t', x: 980, y: lerp(140, drop ? 140 : 260, t), ang: 0, s: 2.0, hand: drop ? 'open' : 'hold', prop: drop ? undefined : inHand(0, <g transform="translate(0 -20)"><KeyRing f={f} s={0.75} /></g>)})}
      </>}>
      <Word f={f} at={26} t="THE KEYS" x={1500} y={180} s={84} />
    </Sc>
  );
};
const F20: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 520, z: 1.05}, {x: 1000, y: 500, z: 1.0})} bg={<Harbor uid="f20h" f={f} shipX={lerp(900, 1400, pr(f, 0, d))} />}>
    <LocTag f={f} text="BOUND FOR ITALY" sub="1925" at={6} />
  </Sc>
);
const F21: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#8ab4d8"
    bg={<><rect x={-700} y={-700} width={3320} height={1300} fill="#8ac0e0" />{R(-700, 560, 3320, 300, '#3a6a8a', 0)}{R(-700, 820, 3320, 1000, '#c8a878', 0)}{Array.from({length: 22}).map((_, i) => Ln(`M${-700 + i * 160} 820 L${-760 + i * 170} 1780`, 'rgba(0,0,0,0.12)', 3))}{R(-700, 700, 3320, 20, '#f6f6f2', 3)}{Array.from({length: 30}).map((_, i) => R(-700 + i * 120, 560, 12, 150, '#f6f6f2', 2))}</>}
    mid={<><ChairBack x={960} y={430} w={420} h={520} c="#c89a5a" /><Seat x={960} y={1080} h={900} w={600} c="#c89a5a" /><Torrio f={f} uid="f21t" x={960} y={1080} h={900} mouth="smile" eyes="closed" face={{hat: 'fedora'}} pose={{sit: true, ...sitHands('lap', 0.86), head: -6}} /></>}>
    <Word f={f} at={8} t="RETIRED" x={1500} y={190} s={90} rot={5} />
  </Sc>
);
const F22: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Office uid="f22o" />} blur={8}
    mid={<Capone f={f} uid="f22c" era="boss" {...MCU(1220)} mouth="smile" />}>
    <Word f={f} at={4} t="AGE 26" x={480} y={540} s={140} />
  </Sc>
);
const F23: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 900, 540)} bg={<ChiMap uid="f23m" fill={pr(f, 0, 18, eo)} label={false} />}>
    <Word f={f} at={6} t="ONE CITY" x={760} y={540} s={140} />
  </Sc>
);
const F24: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 600)} base="#2a2018" bg={<Table uid="f24t" c="#2e4a36" dark="#26402e" />}
    mid={<>{Array.from({length: Math.min(12, Math.floor(f / 4) + 1)}).map((_, i) => <Money key={i} x={500 + (i % 4) * 300} y={820 - Math.floor(i / 4) * 120} s={1.3} n={4} />)}</>}>
    <NumCounter f={f} at={0} from={0} to={100000000} d={40} x={960} y={220} size={110} prefix="$" />
    <Word f={f} at={42} t="A YEAR" x={960} y={360} s={70} rot={0} />
  </Sc>
);
const F25: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.16, 960, 470)} bg={<Office uid="f25o" />} blur={12}
    mid={<Capone f={f} uid="f25c" era="boss" {...CU(960)} mouth="grin" />} />
);
const F26: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04)} base="#1a1014" bg={<Office uid="f26o" />} blur={16}>
    <Tint c="#000" o={0.45} mode="normal" />
    <Word f={f} at={0} t="26" x={560} y={480} s={220} />
    <Word f={f} at={6} t="$100,000,000" x={1280} y={480} s={130} c={GOLD} />
    <Stamp f={f} at={14} x={960} y={780} />
  </Sc>
);

export const ROWS3: [number, React.FC<SP>][] = [
  [172.0, C5], [173.9, V01], [175.7, V02], [178.4, V03], [181.2, V04], [183.1, V05], [185.6, V06], [188.8, V07], [190.6, V08],
  [192.2, V09], [194.4, V10], [195.6, V11], [196.8, V12], [198.8, V13], [200.6, V14], [202.4, V15], [204.9, V16], [207.6, V17],
  [209.9, C6], [212.0, F01], [215.4, F02], [217.6, F03], [219.6, F04], [221.6, F05], [224.1, F06], [225.4, F07], [227.9, F08], [229.8, F09], [232.3, F10], [234.2, F11], [236.3, F12], [239.4, F13],
  [242.2, F14], [244.4, F15], [246.3, F16], [247.5, F17], [248.6, F18], [253.1, F19], [255.2, F20], [257.5, F21], [258.7, F22], [260.8, F23], [262.2, F24], [264.3, F25], [266.0, F26],
];
