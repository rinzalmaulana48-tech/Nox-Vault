// v2 — BAB II (Torrio), BAB III (Scarface), BAB IV (Sonny)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Capone, Torrio, Galluccio, Sister, Mae, Gangster, Worker, SonnyKid, OUT, ArmIn} from '../cap/chars';
import {Knife, Clock, Ledger, Crib, Photo, Silhouette, Mirror, Bottle, Envelope} from '../cap/world';
import {Newspaper} from '../cap/kit';
import {up} from '../v2/tpl';
import {toBody, reach, inHand, Watch, Pen, Baby, Receiver, sitHands, ChairBack} from '../v2/hands';
import {Extra} from '../v2/extras';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Tint, Vig, CREAM, RED, OL, FONT} from '../v2/core';
import {Street, Office, BigDesk, Pool, HangLamp, Seat, CityNight} from '../v2/loc';
import {Bar, CafeTable, Church, Flat} from '../v2/loc2';
import {SP, Sc, push, drift, Table, ARM, Doc, Txt, Word, Memory, SpeedLines, WallShadow, typeOn, R, P, Ln, pr, eo, io, lerp, clamp} from '../v2/tpl';

const Pistol: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M-120 -30 L110 -30 L110 10 L-60 10 L-70 0 L-120 0 Z', '#2a2a30')}
    {P('M-120 -10 L-60 -10 L-40 90 L-100 100 Z', '#5a3a2a')}
    {R(-40, -42, 140, 14, '#3a3a42', 3)}
    {Ln('M-60 10 C-50 40 -20 40 -20 10', OL, 4)}
  </g>
);

// ---------- BAB II ----------
const C2: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="II" title="The Gentleman Gangster" />;
const T01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 900, 540)} bg={<Street uid="t1s" time="night" f={f} laundry={false} />} blur={2}
    mid={<>
      <WallShadow x={lerp(1900, 1350, pr(f, 0, d, eo))} y={880} s={1.3} o={0.6} skew={-18} />
      <Capone f={f} uid="t1c" era="teen" x={760} y={1000} h={700} mouth="neutral" look={0.7} pose={{armL: 6, armR: 6, legR: -6}} />
    </>} />
);
const T02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Street uid="t2s" time="night" f={f} laundry={false} />} blur={8}
    mid={<Torrio f={f} uid="t2t" {...MCU(1200)} mouth="smile" look={-0.4} pose={{armL: 6, armR: 6}} />}>
    <NameTitle f={f} at={6} text="JOHNNY TORRIO" x={460} y={800} size={96} />
  </Sc>
);
const T03: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 0, d * 0.6, eo);
  // jam saku di genggaman Torrio; rantai masuk ke saku rompi
  const hx = lerp(1180, 1060, t), hy = lerp(760, 600, t);
  return (
    <Sc cam={push(f, d, 1.04, 1.1, 960, 560)} base="#26222a"
      bg={<Torrio f={f} uid="t3b" x={900} y={4200} h={4300} mouth="neutral" pose={{armL: 4, armR: 4}} />} blur={2}
      mid={<>
        {R(600, 820, 180, 26, '#1e1c20', 4, 4)}
        <path d={`M690 830 C700 760 ${hx - 200} ${hy + 180} ${hx - 40} ${hy + 40}`} fill="none" stroke="#d8b860" strokeWidth={9} strokeDasharray="14 7" />
        {ARM.torrio({uid: 't3a', x: hx + 150, y: hy + 210, ang: 140, s: 1.6, hand: 'hold', prop: inHand(140, <g transform="translate(-60 -40)"><Watch f={f * 4} s={1.0} /></g>)})}
      </>} />
  );
};
const T04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Office uid="t4o" wall="#3a3a4a" />} blur={3}
    mid={<><Torrio f={f} uid="t4t" {...MED(960, 0.95)} mouth="neutral" eyes="half" pose={{armL: 30, elbL: -80, handL: 'hold', armR: 30, elbR: -80, handR: 'hold'}} /><BigDesk uid="t4d" x={960} y={860} w={1300} /><Ledger x={960} y={850} s={1.0} open /></>}>
    <Word f={f} at={10} t="BANKER?" x={1560} y={200} s={80} rot={6} />
  </Sc>
);
const T05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.02, 1.12, 960, 480)} bg={<Office uid="t5o" wall="#3a3a4a" />} blur={12}
    mid={<Torrio f={f} uid="t5t" {...CU(960)} mouth="neutral" eyes={f % 60 < 40 ? 'half' : 'auto'} look={-0.2} />} />
);
const T06: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 1100, 540)} bg={<Office uid="t6o" wall="#3a3a4a" />} blur={4}
    mid={<><Torrio f={f} uid="t6t" {...MED(1260, 1.0)} mouth="talk" pose={{armR: 40, elbR: -80, handR: 'point', armL: 20, elbL: -60}} /><BigDesk uid="t6d" x={1200} y={900} w={1400} items={false} /></>}
    fg={<Capone f={f} uid="t6c" era="teen" {...MCU(400, 1.25)} back />} fgBlur={3}>
    <Bubble f={f} at={20} text="Rule number one, kid." x={1300} y={200} w={420} tail="b" />
  </Sc>
);
const T07: React.FC<SP> = ({f, d, a}) => {
  const p1 = pr(f, 0, a(102.6), eo), p2 = pr(f, a(102.6), a(103.6), io);
  const gx = lerp(900, 1460, p2);
  // tangan Torrio menutup pistol lalu mendorongnya menjauh dari tangan Capone muda
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 560)} base="#3a2418" bg={<Table uid="t7t" />}
      mid={<>
        {ARM.teen({uid: 't7a', x: lerp(740, 600, p2), y: 640, ang: -100, s: 1.8, hand: 'open'})}
        <Pistol x={gx} y={600} s={2.2} r={lerp(0, 14, p2)} />
        {ARM.torrio({uid: 't7b', x: lerp(1500, gx - 30, p1), y: lerp(240, 470, p1), ang: 20, s: 1.8, hand: 'open'})}
      </>} />
  );
};
const T08: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 900, 520)} bg={<Office uid="t8o" wall="#3a3a4a" />} blur={8}
    mid={<Torrio f={f} uid="t8t" {...MCU(760)} mouth="talk" pose={{armR: 70, elbR: -90, handR: 'point'}} />}>
    <Bubble f={f} at={4} text="Violence is bad for business." x={1360} y={300} w={460} tail="l" />
  </Sc>
);
const T09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08)} base="#4a3a34"
    bg={<>{R(-700, -700, 3320, 2480, '#7a6a5a', 0)}<Pool id="t9p" x={700} y={500} rx={900} ry={700} c="#ffe8b0" o={0.5} />{R(-700, 900, 3320, 900, '#4a3a30', 0)}</>}
    mid={<><WallShadow x={1300} y={900} s={1.6} o={0.8} skew={-20} gun /><WallShadow x={600} y={900} s={lerp(1.1, 0.9, pr(f, 0, d))} o={0.7} skew={-10} hat={false} /></>}>
    <Word f={f} at={4} t="FEAR?" x={960} y={180} s={110} />
  </Sc>
);
const T10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.16, 960, 470)} bg={<Office uid="t10o" wall="#3a3a4a" />} blur={12}
    mid={<Capone f={f} uid="t10c" era="teen" {...CU(960)} mouth={f > 16 ? 'grin' : 'neutral'} eyes={f > 8 ? 'wide' : 'open'} brow="up" />}>
    <Word f={f} at={10} t="PRICELESS" x={960} y={930} s={100} rot={-3} />
  </Sc>
);
const T11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04)} bg={<Office uid="t11o" wall="#3a3a4a" />} blur={4}
    mid={<><Torrio f={f} uid="t11t" {...MED(1280, 0.95)} mouth="smile" pose={{armL: 30, elbL: -40}} /><Capone f={f} uid="t11c" era="teen" {...MED(640, 0.95)} mouth="smile" look={0.6} /></>}>
    <Stamp f={f} at={6} x={960} y={250} />
  </Sc>
);
const T12: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#2a2018" bg={<Table uid="t12t" c="#4a3a2a" dark="#3a2c1e" />}
    mid={<Doc x={960} y={540} w={700} h={860} r={-3} title="REPORT CARD" lines={0} size={56} seed="rc">
      {['Reading', 'Arithmetic', 'Conduct', 'FEAR'].map((k, i) => <g key={i}><Txt x={-260} y={-200 + i * 140} t={k} s={56} font="Caveat" w={700} anchor="start" c={i === 3 ? RED : '#2a2024'} />{Ln(`M-280 ${-180 + i * 140} L280 ${-180 + i * 140}`, '#b8ad98', 3)}<Txt x={220} y={-200 + i * 140} t={i === 3 ? (f > a(111.4) ? 'A+' : '') : ['F', 'F', 'F'][i]} s={70} font="Caveat" w={700} c={RED} /></g>)}
    </Doc>} />
);

// ---------- BAB III ----------
const C3: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="III" title="Scarface" />;
const H01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} bg={<Bar uid="h1b" f={f} />} blur={2}
    mid={<>
      {/* pintu depan Harvard Inn: Capone menjaga pintu */}
      {R(300, 150, 520, 900, '#3a2014', 6)}{R(340, 190, 440, 860, '#7a4a2a', 4)}
      {R(380, 230, 360, 300, '#e8d8a8', 4)}<text x={560} y={400} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill="#6a3a1a">HARVARD</text><text x={560} y={450} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill="#6a3a1a">INN</text>
      {R(380, 600, 360, 380, '#6a3e22', 3)}<circle cx={720} cy={640} r={16} fill="#d8b860" stroke={OL} strokeWidth={4} />
      <Capone f={f} uid="h1c" era="young" {...MED(1000, 0.95)} mouth="smile" scars={false} look={0.4} pose={{...reach('L', ...toBody(MED(1000, 0.95), 724, 650), {hand: 'fist'}), ...reach('R', 760, 940, {hand: 'relax'})}} />
    </>}>
    <LocTag f={f} text="THE HARVARD INN" sub="CONEY ISLAND · 1917" at={6} />
  </Sc>
);
const H02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<Bar uid="h2b" f={f} />} blur={4}
    mid={<>
      <ChairBack x={640} y={500} w={360} h={420} />
      <ChairBack x={1280} y={510} w={340} h={410} />
      <Galluccio f={f} uid="h2g" x={640} y={1300} h={1100} mouth="talk" look={0.5} pose={{sit: true, ...reach('L', 330, 960, {hand: 'relax'}), ...reach('R', 760, 900, {hand: 'relax'})}} />
      <Sister f={f} uid="h2s" x={1280} y={1300} h={1060} mouth="smile" look={-0.6} pose={{sit: true, ...reach('L', 260, 900, {bw: 0.78, hand: 'relax'}), ...reach('R', 700, 960, {bw: 0.78, hand: 'relax'})}} />
      <CafeTable x={960} y={900} w={1000} />
      <Bottle x={900} y={900} s={0.8} c="#3a7a5a" />
    </>}>
    <Arrow f={f} at={a2(f, 10)} name="FRANK GALLUCCIO" x={420} y={150} tx={600} ty={300} />
  </Sc>
);
function a2(_f: number, v: number) { return v; }
const H03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 500)} bg={<Bar uid="h3b" f={f} />} blur={10}
    mid={<Sister f={f} uid="h3s" {...MCU(1000)} mouth="smile" look={-0.5} />}>
    <Arrow f={f} at={10} name="HIS SISTER" x={1520} y={180} tx={1220} ty={330} />
  </Sc>
);
const H04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Bar uid="h4b" f={f} />} blur={5}
    mid={<Capone f={f} uid="h4c" era="young" {...MED(1180, 1.05)} tilt={-6} mouth="talk" scars={false} brow="up" pose={{armL: 50, elbL: -70, handL: 'open', armR: 10}} />}
    fg={<Sister f={f} uid="h4s" {...MCU(420, 1.3)} back />} fgBlur={3}>
    <Bubble f={f} at={20} text="Hey, doll..." x={1460} y={250} w={300} tail="l" />
  </Sc>
);
const H05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.14, 960, 470)} bg={<Bar uid="h5b" f={f} />} blur={12}
    mid={<Galluccio f={f} uid="h5g" {...CU(960)} mouth="frown" brow="angry" eyes="open" />}>
    <Tint c="#5a1010" o={pr(f, 0, d) * 0.3} />
  </Sc>
);
const H06: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 0, 14, eo);
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 540)} base="#1a0c0e" bg={<Table uid="h6t" c="#3a1e18" dark="#2a1410" />}
      mid={ARM.teen({uid: 'h6a', x: 900, y: lerp(1300, 700, t), ang: 170, s: 2.2, hand: 'hold', prop: <g transform="rotate(-80)"><Knife x={0} y={30} s={1.6} r={-10} glint={pr(f, 18, 28)} /></g>})} />
  );
};
const H07: React.FC<SP> = ({f, d}) => {
  const cuts = [6, 16, 26];
  return (
    <AbsoluteFill style={{background: '#0a0608'}}>
      <svg width={1920} height={1080}>
        {cuts.map((c, i) => f >= c ? <path key={i} d={`M${700 + i * 160} ${260 + i * 40} L${980 + i * 160} ${760 + i * 40}`} stroke="#f6eee0" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(f, c, c + 4)} 1`} opacity={1 - pr(f, c + 8, c + 20) * 0.6} /> : null)}
      </svg>
      <FlashW f={f} at={cuts} d={4} o={0.35} c="#ffffff" />
    </AbsoluteFill>
  );
};
const H08: React.FC<SP> = ({f, d, a}) => {
  const times = [a(131.3), a(132.1), a(132.9)];
  return (
    <Sc cam={push(f, d, 1.04, 1.14, 1000, 470)} bg={<Bar uid="h8b" f={f} dark />} blur={12}
      mid={<Capone f={f} uid="h8c" era="young" {...CU(960)} mouth="frown" brow="sad" eyes="half" scars={f >= times[0]} />}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {times.map((t, i) => f >= t ? <path key={i} d={`M${1040 + i * 26} ${400 + i * 18} L${1080 + i * 26} ${520 + i * 18}`} stroke="#c8283c" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(f, t, t + 5)} 1`} opacity={1 - pr(f, t + 6, t + 24)} /> : null)}
      </svg>
      <Word f={f} at={times[0]} t="1" x={1500} y={300} s={90} until={times[1] - 1} />
      <Word f={f} at={times[1]} t="2" x={1500} y={300} s={90} until={times[2] - 1} />
      <Word f={f} at={times[2]} t="3" x={1500} y={300} s={90} />
    </Sc>
  );
};
const H09: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 960, 540)} base="#d8e0e0"
    bg={<>{R(-700, -700, 3320, 2480, '#c8d4d0', 0)}{R(-700, 860, 3320, 900, '#9aa8a4', 0)}{R(1300, 180, 380, 420, '#e8f0f4', 6)}{Ln('M1490 180 L1490 600 M1300 390 L1680 390', '#7a8a8a', 8)}</>}
    mid={<><Seat x={900} y={1100} h={1000} w={760} c="#e8ecec" /><Capone f={f} uid="h9c" era="young" x={900} y={1100} h={1000} bandage mouth="frown" eyes="half" brow="sad" pose={{sit: true, ...sitHands('knees')}} /></>}>
    <Word f={f} at={12} t="SURVIVED" x={1500} y={180} s={80} rot={5} />
  </Sc>
);
const H10: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06)} base="#3a2a20" bg={<Flat uid="h10f" night />} blur={6}
    mid={<Mirror x={960} y={540} w={700} h={860} id="h10m"><rect x={500} y={0} width={900} height={1100} fill="#5a4a3e" /><Capone f={f} uid="h10c" era="young" {...CU(960, 0.82)} mouth="frown" brow="sad" flip /></Mirror>}
    fg={ARM.teen({uid: 'h10a', x: 1060, y: lerp(1300, 900, pr(f, 0, 14, eo)), ang: 165, s: 1.6, hand: 'point'})} />
);
const H11: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 560)} bg={<Bar uid="h11b" f={f} />} blur={3}
    mid={<>
      <Worker f={f} uid="h11w" x={520} y={1180} h={1000} mouth="o" eyes="wide" pose={{armL: 30, elbL: -80}} />
      <Gangster f={f} uid="h11g" x={1460} y={1180} h={1000} mouth="o" brow="up" look={-0.5} />
      <Capone f={f} uid="h11c" era="young" x={960} y={1200} h={1080} mouth="talk" brow="up" pose={{...reach('R', 900, 740 + Math.sin(f / 5) * 24, {hand: 'open'}), ...reach('L', 290, 960, {hand: 'relax'})}} />
    </>}>
    <Bubble f={f} at={10} text="France. The war." x={1200} y={200} w={360} tail="l" />
  </Sc>
);
const trench = (f: number, cap: boolean) => (
  <svg width={1100} height={660} viewBox="0 0 1920 1152">
    <rect width={1920} height={1152} fill="#8a8070" />
    <path d="M0 700 C400 640 800 760 1200 680 C1500 620 1700 700 1920 660 L1920 1152 L0 1152 Z" fill="#5a4a3a" />
    {[200, 520, 1340, 1660].map((x, i) => <Silhouette key={i} x={x} y={900} s={1.4} c="#3a3028" hat={false} />)}
    {[200, 520, 1340, 1660].map((x, i) => <path key={'h' + i} d={`M${x - 90} ${900 - 690} C${x - 80} ${900 - 760} ${x + 80} ${900 - 760} ${x + 90} ${900 - 690} Z`} fill="#4a4030" />)}
    {cap ? <Capone f={f} uid="trc" era="young" x={960} y={1180} h={1060} mouth="smile" scars pose={{armL: 6, armR: 6}} /> : null}
    <path d="M0 1000 L1920 980" stroke="#3a3028" strokeWidth={14} strokeDasharray="30 20" />
  </svg>
);
const H12: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06)} base="#2a2018" bg={<Table uid="h12t" c="#4a3a2a" dark="#3a2c1e" />}>
    <PhotoFrame sepia x={960} y={510} w={1100} h={660} r={-2} caption="The Lost Battalion, France 1918">{trench(f, true)}</PhotoFrame>
  </Sc>
);
const H13: React.FC<SP> = ({f, d, a}) => {
  const t = pr(f, a(145.0), a(145.6), eo);
  return (
    <Sc cam={push(f, d, 1.04, 1.08)} base="#2a2018" bg={<Table uid="h13t" c="#4a3a2a" dark="#3a2c1e" />}>
      <div style={{position: 'absolute', inset: 0, clipPath: 'polygon(0 0, 52% 0, 47% 100%, 0 100%)', transform: `translate(${-t * 120}px, ${t * 30}px) rotate(${-t * 6}deg)`}}>
        <PhotoFrame sepia x={960} y={510} w={1100} h={660} r={-2} caption="The Lost Battalion, France 1918">{trench(f, true)}</PhotoFrame>
      </div>
      <div style={{position: 'absolute', inset: 0, clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 47% 100%)', transform: `translate(${t * 120}px, ${t * 50}px) rotate(${t * 5}deg)`}}>
        <PhotoFrame sepia x={960} y={510} w={1100} h={660} r={-2} caption="The Lost Battalion, France 1918">{trench(f, true)}</PhotoFrame>
      </div>
      <Stamp f={f} at={a(145.5)} x={960} y={540} text="NEVER WENT" size={84} rot={-10} />
    </Sc>
  );
};
const H14: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.04, 1.12, 960, 470)} bg={<Bar uid="h14b" f={f} />} blur={12}
    mid={<Capone f={f} uid="h14c" era="young" {...CU(960)} mouth="grin" look={0.6} />}>
    <Stamp f={f} at={6} x={1500} y={210} text="REMEMBER" />
  </Sc>
);
const H15: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06)} base="#2a2018" bg={<Table uid="h15t" c="#3a3028" dark="#2e2620" />}>
    <Newspaper f={f} at={0} head="WHO IS 'SCARFACE'?" sub="Brooklyn tough's tale of war wounds" x={720} y={500} rot={-8} w={820} />
    <Newspaper f={f} at={22} head="SCARFACE AL" sub="Gang figure rises in Chicago" x={1240} y={580} rot={6} w={820} />
    <Newspaper f={f} at={50} head="SCARFACE!" x={960} y={540} rot={-2} w={900} />
  </Sc>
);
const H16: React.FC<SP> = ({f, d, a}) => (
  <Sc cam={push(f, d, 1.04, 1.18, 960, 470)} bg={<Bar uid="h16b" f={f} dark />} blur={12} shake={f >= a(154.1) && f < a(154.1) + 6 ? 10 : 0}
    mid={<Capone f={f} uid="h16c" era="young" {...CU(960)} mouth="frown" brow="angry" />}>
    <Tint c="#5a0a10" o={pr(f, a(154.0), a(154.6)) * 0.35} />
    <Word f={f} at={a(154.1)} t="SCARFACE" x={960} y={900} s={150} c={RED} sh={OL} rot={-4} />
  </Sc>
);

// ---------- BAB IV ----------
const C4: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="IV" title="Sonny" />;
const M01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 520)} bg={<Church uid="m1c" />}
    mid={<>
      <Extra i={500} kind="man" f={f} uid="m1p" x={960} y={880} h={560} mouth="talk" face={{hat: 'none', glasses: true}} outfit={{c1: '#1d1820', c1s: '#100c12', tie: null, shirt: '#1d1820', shirtS: '#100c12', collar: 'none', square: false, flower: false}} pose={{armL: 30, elbL: -90, armR: 30, elbR: -90, handL: 'open', handR: 'open'}} />
      {R(930, 700, 60, 12, '#f6f2ea', 2)}
      <Capone f={f} uid="m1a" era="groom" x={860} y={1060} h={760} back pose={{armR: 14, elbR: -20}} /><Mae f={f} uid="m1m" x={1060} y={1060} h={700} back outfit={OUT.bride} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Extra key={i} i={i + 510} kind={i % 2 ? 'woman' : 'man'} f={f} uid={'m1g' + i} x={[-40, 200, 440, 1480, 1720, 1960][i]} y={1200} h={720} back face={{hat: 'none'}} pose={{sit: true}} />)}
      {R(-700, 1120, 1460, 70, '#6a3e26', 4)}{R(1160, 1120, 1460, 70, '#6a3e26', 4)}
    </>}>
    <LocTag f={f} text="ST. MARY STAR OF THE SEA" sub="BROOKLYN · 1918" at={6} />
  </Sc>
);
const M02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Church uid="m2c" />} blur={9}
    mid={<Mae f={f} uid="m2m" {...MCU(1200)} mouth="smile" look={-0.3} outfit={OUT.bride} />}>
    <NameTitle f={f} at={6} text="MAE COUGHLIN" x={440} y={800} size={96} />
  </Sc>
);
const M03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.12, 960, 520)} bg={<Flat uid="m3f" />} blur={8}
    mid={<Crib x={900} y={1020} s={3.2} f={f} />}>
    <Word f={f} at={10} t="DECEMBER 4, 1918" x={960} y={170} s={70} rot={0} />
  </Sc>
);
const M04: React.FC<SP> = ({f, d}) => {
  const name = 'Albert Francis Capone';
  const typed = typeOn(name, f, 4, 1.4);
  const tip = 540 - 400 + typed.length * 38;
  const wig = Math.sin(f * 1.1) * 6;
  return (
    <Sc cam={push(f, d, 1.0, 1.08, 960, 540)} base="#2a2018" bg={<Table uid="m4t" c="#5a4430" dark="#46341f" />}
      mid={<>
        <Doc x={940} y={560} w={1000} h={680} r={-2} title="CERTIFICATE OF BIRTH" lines={0} size={50} seed="bc">
          <Txt x={0} y={-60} t="NAME OF CHILD" s={30} font="Playfair Display" w={700} c="#6a5a48" />
          <Txt x={-400} y={40} t={typed} s={84} font="Caveat" w={700} c="#1a2a5a" anchor="start" />
          {Ln('M-400 60 L400 60', '#8a7a60', 3)}
        </Doc>
        {ARM.capone({uid: 'm4a', x: Math.min(1400, tip + 300) + 122, y: 600 + wig - 60 + 40, ang: 120, s: 1.6, hand: 'hold', prop: inHand(120, <g transform="translate(-30 -40)"><Pen s={1.3} /></g>)})}
      </>} />
  );
};
const M05: React.FC<SP> = ({f, d}) => {
  const cp = {...MED(760, 1.0)};
  const rock = Math.sin(f / 9) * 6;
  const over = <g transform={`translate(520 ${760 + rock}) rotate(${rock * 0.5})`}><Baby f={f} s={1.05} /></g>;
  const pose = {over, ...reach('L', 300, 820 + rock, {hand: 'relax'}), ...reach('R', 740, 840 + rock, {hand: 'relax'})};
  return (
    <Sc cam={push(f, d, 1.0, 1.06, 960, 520)} bg={<Flat uid="m5f" />} blur={5}
      mid={<>
        <Mae f={f} uid="m5m" {...MED(1340, 0.95)} mouth="smile" look={-0.6} pose={{armL: 10, elbL: -40, armR: 10, elbR: -40}} />
        <Capone f={f} uid="m5c" era="young" {...cp} mouth="grin" look={0.3} pose={pose} />
      </>}>
      <Arrow f={f} at={6} name="SONNY" x={1000} y={980} tx={720} ty={760} size={56} />
    </Sc>
  );
};
const M06: React.FC<SP> = ({f, d}) => {
  const sq = Math.sin(f / 7) * 4;
  // tangan kecil bayi menggenggam jari telunjuk Capone
  return (
    <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a2018" bg={<Table uid="m6t" c="#e8e0d0" dark="#d8ccb8" cloth="#e8e0d0" />}
      mid={<>
        {ARM.capone({uid: 'm6a', x: 1420, y: 560, ang: 90, s: 2.2, hand: 'point'})}
        <ArmIn uid="m6b" x={960 + sq} y={560} ang={-90} s={0.9} hand="none" sleeve="#f4f0e8" sleeveS="#d8d0c4" cuff={null} skin="#f6cdb0" skinS="#dcae92" />
        <g transform={`translate(${1062 + sq} 560)`}>
          <ellipse cx={0} cy={0} rx={62} ry={54} fill="#f6cdb0" stroke={OL} strokeWidth={5} />
          {[-30, -6, 18].map((y, i) => <path key={i} d={`M20 ${y} C48 ${y - 4} 60 ${y + 10} 46 ${y + 22}`} fill="#f6cdb0" stroke={OL} strokeWidth={4} />)}
          <path d="M-20 34 C0 50 30 48 44 30" fill="none" stroke="#dcae92" strokeWidth={4} />
        </g>
      </>}>
      <Stamp f={f} at={10} x={960} y={200} text="HOLD ON TO IT" size={70} rot={-4} />
    </Sc>
  );
};
const M07: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1)} base="#2a2018" bg={<Table uid="m7t" c="#4a3a2a" dark="#3a2c1e" />}>
    <PhotoFrame sepia x={960} y={520} w={900} h={640} r={3} caption="Al, Mae & Sonny — 1919">
      <svg width={900} height={640} viewBox="0 0 1920 1366">
        <rect width={1920} height={1366} fill="#a89878" />
        <Capone f={0} uid="m7c" era="young" x={720} y={2500} h={2250} mouth="smile" />
        <Mae f={0} uid="m7m" x={1260} y={2400} h={2100} mouth="smile" />
        <g transform="translate(1000 1180) scale(2.2)">{P('M-170 -40 C-170 -120 170 -120 170 -40 C170 60 -170 60 -170 -40 Z', '#f0ece4')}<circle cx={100} cy={-70} r={56} fill="#f0c4a4" stroke={OL} strokeWidth={4} /></g>
      </svg>
    </PhotoFrame>
    <AbsoluteFill style={{background: '#000', opacity: pr(f, d - 40, d) * 0.6}} />
  </Sc>
);

export const ROWS2: [number, React.FC<SP>][] = [
  [86.4, C2], [88.4, T01], [90.7, T02], [92.2, T03], [94.3, T04], [96.4, T05], [99.1, T06], [101.6, T07], [104.0, T08], [105.9, T09], [107.2, T10], [108.8, T11], [110.4, T12],
  [113.2, C3], [115.2, H01], [118.2, H02], [120.4, H03], [122.7, H04], [126.1, H05], [127.8, H06], [129.6, H07], [130.8, H08], [134.5, H09], [135.9, H10], [137.5, H11], [140.4, H12], [144.6, H13], [147.0, H14], [148.7, H15], [152.4, H16],
  [155.5, C4], [157.4, M01], [159.3, M02], [161.0, M03], [162.4, M04], [164.5, M05], [166.4, M06], [168.2, M07],
];
