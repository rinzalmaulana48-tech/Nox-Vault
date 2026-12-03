// BAB II (GURU) · BAB III (SCARFACE) · BAB IV (SONNY)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Layer, W, camKeys, Tag, Big, Flash, Cross, NameLabel, Remember, Dim, Quote, Newspaper, pr, eo, io, lerp, wob, clamp, OL, CREAM, RED, GOLD, FONT, pop} from './kit';
import {Capone, Torrio, Galluccio, Sister, Mae, Gangster, Waiter, Worker, CaponeHead, OUT, shade} from './chars';
import {B} from './geo';
import {Sky, Skyline, Building, Bricks, Window, StreetLamp, Glow, Backdrop, Photo, Silhouette, Bulb, Chalkboard, TommyGun, Knife, Bottle, Crib, R, P, Ln, CelBox} from './world';
import {SP, Room, Frame, ShadowMan, scr} from './shot';
import {up} from './shots1';

// transformasi kepala Capone (koordinat bust) untuk figur di (x,y) tinggi h
export const headTf = (x: number, y: number, h: number) => `translate(${x} ${y}) scale(${h / 1736}) translate(-507 -1736) translate(318 3.8) scale(0.56)`;

const BrooklynStreet: React.FC<{uid: string; f: number; dusk?: boolean}> = ({uid, f, dusk}) => (
  <>
    <Layer p={0.2}><W><Sky id={uid + 's'} top={dusk ? '#6a4a6a' : '#9ab0c0'} bot={dusk ? '#e8a878' : '#e0d4bc'} /></W></Layer>
    <Layer p={0.55}><W>
      {[[-560, '#8a5a44'], [-80, '#7a4a3a'], [420, '#9a6a50'], [920, '#8a5a44'], [1420, '#7a5040'], [1920, '#8a5a44']].map(([x, c], i) => <Building key={i} x={x as number} y={100 + (i % 2) * 80} w={480} h={1000} c={c as string} seed={uid + i} lit={dusk ? 0.3 : 0.1} win={dusk ? '#f0b25a' : '#d8d0c0'} cols={3} />)}
    </W></Layer>
    <Layer p={1}><W>
      {R(-700, 960, 3320, 700, '#8a8078')}
      {Ln('M-700 975 L2620 975', '#6a6058', 4)}
      <StreetLamp x={160} y={970} id={uid + 'l'} on={!!dusk} />
    </W></Layer>
  </>
);

// ================= BAB II =================
// S19 jalanan punya sekolah sendiri — bayangan mendekat
export const S19: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 900, y: 560, z: 1.1}], [d, {x: 1000, y: 540, z: 1.2}]]);
  const sh = pr(f, a(88.4), d, io);
  return (
    <>
      <Camera cam={cam} bg="#6a4a6a">
        <BrooklynStreet uid="s19" f={f} dusk />
        <Layer p={1}><W>
          <g transform={`translate(${lerp(2300, 1380, sh)} 985) scale(1.9 -0.45)`}><ShadowMan x={0} y={0} s={1} o={0.55} /></g>
          <Capone f={f} uid="s19c" era="teen" x={lerp(600, 860, pr(f, 0, a(88.4)))} y={1040} h={860} look={sh > 0.2 ? 1 : 0} brow={sh > 0.3 ? 'up' : 'neutral'}
            pose={{legL: f < a(88.4) ? Math.sin(f * 0.45) * 14 : 0, legR: f < a(88.4) ? -Math.sin(f * 0.45) * 14 : 0, armL: f < a(88.4) ? 4 + Math.sin(f * 0.45) * 8 : 4, armR: f < a(88.4) ? 4 - Math.sin(f * 0.45) * 8 : 4}} />
        </W></Layer>
      </Camera>
      <Tag f={f} at={6} text="THE STREETS" sub="have their own school" />
    </>
  );
};

// S20 Johnny Torrio
export const S20: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.0}], [a(92.0), {x: 1000, y: 520, z: 1.2}], [d, {x: 1020, y: 480, z: 1.32}]]);
  const tags: [number, string][] = [[a(92.2), 'SHORT'], [a(92.8), 'QUIET'], [a(93.5), 'ALWAYS CALM'], [a(94.7), 'GENTLEMAN GANGSTER'], [a(96.0), 'DRESSES LIKE A BANKER'], [a(97.4), 'THINKS LIKE ONE']];
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <BrooklynStreet uid="s20" f={f} dusk />
        <Layer p={1}><W>
          <Capone f={f} uid="s20c" era="teen" x={760} y={1040} h={880} look={1} mouth="neutral" />
          <Torrio f={f} uid="s20t" x={1180} y={1040} h={740} flip mouth={f > a(99.2) ? 'talk' : 'smile'} seed={4} pose={{armR: 10, elbR: -110, handR: 'relax', foreFrontR: true, armL: 6, elbL: -10}} />
        </W></Layer>
      </Camera>
      {(() => { const [x, y] = scr(cam, 1180, 420); return <NameLabel f={f} at={a(90.8)} x={x} y={y - 160} name="JOHNNY TORRIO" sub="your new teacher" />; })()}
      <div style={{position: 'absolute', right: 70, top: 200, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
        {tags.map(([t, s], i) => f >= t ? (
          <div key={i} style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, color: CREAM, background: i === tags.length - 1 || f < (tags[i + 1]?.[0] ?? 1e9) ? 'rgba(200,40,60,0.9)' : 'rgba(29,24,32,0.8)', padding: '6px 18px', borderRadius: 10, marginBottom: 12,
            transform: `translateX(${lerp(-60, 0, pr(f, t, t + 8, eo))}px)`, opacity: pr(f, t, t + 6), width: 'fit-content'}}>✓ {s}</div>
        ) : null)}
      </div>
    </>
  );
};

// S21 aturan pertama — bukan soal senjata
export const S21: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.05}], [d, {x: 900, y: 500, z: 1.2}]]);
  const tg = a(102.6);
  return (
    <>
      <Camera cam={cam} bg="#2a1c18">
        <Layer p={0.8}><W>
          <Room uid="s21" wall="#5a4a3a" floor="#3a2a20" wains="#4a3424" y={880} />
          <Chalkboard x={700} y={380} w={820} h={440} lines={['RULE #1', '']} f={f} at={a(100.2)} />
          <Bulb x={1300} y={-200} id="s21b" len={200} />
        </W></Layer>
        <Layer p={1}><W>
          <Torrio f={f} uid="s21t" x={1220} y={1080} h={820} flip mouth="talk" seed={2} pose={{armL: 70, elbL: -30, handL: 'point'}} />
          <Capone f={f} uid="s21c" era="teen" x={1640} y={1100} h={900} flip look={1} />
          {R(300, 740, 900, 40, '#6a4026')}{R(330, 780, 30, 320, '#4a2a18', 3)}{R(1140, 780, 30, 320, '#4a2a18', 3)}
          <TommyGun x={760} y={700} s={1.1} r={-4} />
        </W></Layer>
      </Camera>
      <Cross f={f} at={tg} x={scr(cam, 760, 710)[0]} y={scr(cam, 760, 710)[1]} s={170} />
      {f > tg + 6 ? <Big f={f} at={tg + 6} text="NOT GUNS" x={scr(cam, 760, 560)[0]} y={scr(cam, 760, 560)[1] - 60} size={86} color={CREAM} rot={-4} /> : null}
    </>
  );
};

// S22 & S23 papan tulis
const BoardShot: React.FC<SP & {lines: string[]; gold?: boolean; tWrite: number; uid: string}> = ({f, d, lines, gold, tWrite, uid}) => {
  const gap = 12, spf = 0.8;
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.25}], [d, {x: 960, y: 520, z: 1.4}]]);
  return (
    <Camera cam={cam} bg="#1d1418">
      <Layer p={1}><W>
        {R(-700, -700, 3320, 2480, '#4a3a2e', 0)}
        <Chalkboard x={960} y={520} w={1400} h={700} lines={lines} f={f} at={tWrite} gap={gap} spf={spf} />
        {gold ? <Glow id={uid + 'g'} x={960} y={640} r={520} c="#ffcf5a" o={0.35 * pr(f, tWrite + 30, tWrite + 50)} /> : null}
      </W></Layer>
    </Camera>
  );
};
export const S22: React.FC<SP> = (p) => <BoardShot {...p} uid="s22" lines={['VIOLENCE', '= BAD FOR', 'BUSINESS']} tWrite={2} />;
export const S23: React.FC<SP> = (p) => (
  <>
    <BoardShot {...p} uid="s23" lines={['FEAR', '= PRICELESS']} gold tWrite={p.a(106.2)} />
    {p.f > p.a(107.9) ? <Big f={p.f} at={p.a(107.9)} text="$ PRICELESS $" x={960} y={880} size={90} color={GOLD} /> : null}
  </>
);

// S24 ingat aturan itu — rapor
export const S24: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 760, y: 420, z: 1.6}], [d, {x: 820, y: 460, z: 1.35}]]);
  const card = pr(f, a(110.6), a(111.4), eo);
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <Layer p={0.4}><W><Backdrop id="s24b" c1="#4a2a3a" c2="#1a0c18" dots /></W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s24c" era="teen" x={760} y={1060} h={900} mouth="neutral" brow="neutral" pose={{head: wob(f, 1, 3, 40)}} />
        </W></Layer>
      </Camera>
      <Remember f={f} at={a(108.9)} x={1480} y={220} />
      {f > a(110.6) ? (
        <div style={{position: 'absolute', left: 1450, top: 640, transform: `translate(-50%,-50%) rotate(${lerp(20, 4, card)}deg) scale(${card})`, width: 560, background: '#f6f0e0', border: `6px solid ${OL}`, borderRadius: 12, padding: '18px 26px', fontFamily: FONT.ui, fontWeight: 700, color: OL, boxShadow: '10px 10px 0 rgba(0,0,0,0.35)'}}>
          <div style={{fontFamily: FONT.title, fontSize: 52, textAlign: 'center', borderBottom: `4px solid ${OL}`, marginBottom: 10}}>REPORT CARD</div>
          <div style={{fontSize: 34, display: 'flex', justifyContent: 'space-between'}}><span>Rule #1: Fear</span><span style={{color: RED, fontFamily: FONT.hand, fontSize: 64, lineHeight: 0.8}}>?</span></div>
          <div style={{fontSize: 34, display: 'flex', justifyContent: 'space-between', opacity: 0.5}}><span>Whole life</span><span>pending</span></div>
        </div>
      ) : null}
    </>
  );
};

// ================= BAB III =================
// S25 Harvard Inn, jaga pintu
export const S25: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 480, z: 1.0}], [d, {x: 1060, y: 540, z: 1.2}]]);
  const flick = (Math.floor(f / 7) % 11 === 0) ? 0.4 : 1;
  return (
    <>
      <Camera cam={cam} bg="#140c1e">
        <Layer p={0.2}><W><Sky id="s25s" top="#120a24" bot="#3a2048" stars /></W></Layer>
        <Layer p={1}><W>
          <Bricks x={-700} y={-200} w={3320} h={1200} c="#6a3a34" id="s25b" />
          {R(-700, 980, 3320, 600, '#3a3440')}
          {R(840, 380, 420, 600, '#2a1a14')}{R(870, 410, 360, 570, '#5a3a24', 3)}
          <Glow id="s25g" x={1050} y={150} r={520} c="#ff5a7a" o={0.35 * flick} />
          {R(640, 60, 820, 170, '#1d1820', 6, 20)}
          <text x={1050} y={180} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill="none" stroke="#ff9ab0" strokeWidth={14} opacity={0.35 * flick}>HARVARD INN</text>
          <text x={1050} y={180} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill="#ffe0ea" stroke="#ff4a7a" strokeWidth={4} opacity={flick}>HARVARD INN</text>
          <Window id="s25w1" x={200} y={420} w={380} h={300} sky="#ffcf7a" />
          <Window id="s25w2" x={1440} y={420} w={380} h={300} sky="#ffcf7a" />
          <StreetLamp x={1880} y={985} id="s25l" />
          <Capone f={f} uid="s25c" era="young" scars={false} x={700} y={1060} h={780} mouth="neutral" brow="angry" pose={{armL: 22, elbL: -100, armR: 22, elbR: -100, foreFrontL: true, foreFrontR: true, handL: 'fist', handR: 'fist'}} />
        </W></Layer>
      </Camera>
      <Tag f={f} at={6} text="BROOKLYN · 1917" sub="age 18 · the door of the Harvard Inn" />
    </>
  );
};

// interior bar
const BarRoom: React.FC<{uid: string}> = ({uid}) => (
  <g>
    <Room uid={uid} wall="#6a2a2a" floor="#3a2418" wains="#4a2a1a" y={860} />
    {R(-700, 360, 3320, 20, '#3a1a14')}
    {Array.from({length: 18}).map((_, i) => <Bottle key={i} x={-400 + i * 160} y={360} s={0.6} c={['#3a7a4a', '#7a4a24', '#5a3a6a'][i % 3]} />)}
    {Array.from({length: 4}).map((_, i) => <Glow key={i} id={uid + 'g' + i} x={200 + i * 520} y={140} r={260} c="#ffcf7a" o={0.3} />)}
  </g>
);

// S26 Galluccio dan adiknya
export const S26: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 1040, y: 500, z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1414">
        <Layer p={0.7}><W><BarRoom uid="s26" /></W></Layer>
        <Layer p={1}><W>
          <Galluccio f={f} uid="s26g" x={760} y={1120} h={920} mouth="talk" seed={3} pose={{armR: 20, elbR: -90, foreFrontR: true}} />
          <Sister f={f} uid="s26s" x={1220} y={1120} h={860} flip mouth="smile" seed={5} />
          {R(560, 840, 860, 40, '#6a3a20')}{R(600, 880, 30, 300, '#4a2a14', 3)}{R(1350, 880, 30, 300, '#4a2a14', 3)}
          <g transform="translate(860 840)">{P('M-20 0 L20 0 L26 -70 L-26 -70 Z', '#e8dcc0', 3)}</g>
          <g transform="translate(1120 840)">{P('M-20 0 L20 0 L26 -70 L-26 -70 Z', '#e8dcc0', 3)}</g>
        </W></Layer>
      </Camera>
      {(() => { const [x, y] = scr(cam, 760, 250); return <NameLabel f={f} at={a(119.9)} x={x - 80} y={y - 40} name="FRANK GALLUCCIO" />; })()}
      {(() => { const [x, y] = scr(cam, 1220, 300); return <NameLabel f={f} at={a(121.6)} x={x + 80} y={y - 20} name="HIS SISTER" />; })()}
    </>
  );
};

// S27 Capone mendekat, ucapan disensor
export const S27: React.FC<SP> = ({f, d, a}) => {
  const lean = pr(f, a(123.0), a(123.6), eo);
  const cam = camKeys(f, [[0, {x: 1000, y: 460, z: 1.25}], [d, {x: 1100, y: 420, z: 1.45}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1414">
        <Layer p={0.7}><W><BarRoom uid="s27" /></W></Layer>
        <Layer p={1}><W>
          <Sister f={f} uid="s27s" x={1260} y={1120} h={860} flip mouth={f > a(124.4) ? 'o' : 'neutral'} brow={f > a(124.4) ? 'angry' : 'neutral'} eyes={f > a(124.4) ? 'wide' : 'auto'} seed={5} />
          <Capone f={f} uid="s27c" era="young" scars={false} x={800} y={1120} h={940} mouth={f > a(123.9) ? 'talk' : 'grin'} tilt={lean * 8} pose={{armR: 30 * lean, elbR: -40 * lean, handR: 'open'}} />
          {R(560, 860, 960, 40, '#6a3a20')}
        </W></Layer>
      </Camera>
      {f > a(123.9) ? <Quote f={f} at={a(123.9)} text="#@%&! ✱ $#@!" x={1000} y={200} w={520} size={60} tail="l" /> : null}
      {f > a(124.4) ? <div style={{position: 'absolute', left: 740, top: 170, transform: `rotate(-8deg) scale(${pop(f, a(124.4), 8)})`, background: OL, color: CREAM, fontFamily: FONT.title, fontSize: 64, padding: '4px 22px', border: `5px solid ${CREAM}`}}>CENSORED</div> : null}
    </>
  );
};

// S28 Galluccio tak berdebat — pisau lipat
export const S28: React.FC<SP> = ({f, d, a}) => {
  const tk = a(128.4), ts = a(129.3);
  const cam = camKeys(f, [[0, {x: 960, y: 500, z: 1.1}], [tk, {x: 900, y: 460, z: 1.35}], [ts, {x: 960, y: 420, z: 1.6}], [d, {x: 960, y: 420, z: 1.7}]]);
  const rise = pr(f, a(126.2), a(127.0), eo);
  return (
    <>
      <Camera cam={cam} bg="#2a1414" shake={f > ts && f < ts + 12 ? 20 : 0}>
        <Layer p={0.7}><W><BarRoom uid="s28" /></W></Layer>
        <Layer p={1}><W>
          <Galluccio f={f} uid="s28g" x={700} y={1120 - rise * 40} h={920} brow="angry" mouth="frown" seed={3}
            pose={{armR: f > tk ? lerp(30, 100, pr(f, ts - 4, ts + 2)) : 10, elbR: f > tk ? -40 : -10, handR: f > tk ? 'hold' : 'relax', propR: f > tk ? up('R', 60, -40, <Knife x={0} y={0} s={0.8} r={-90} glint={f < ts ? pr(f, tk, tk + 6) : 0} />, 0, 30) : undefined}} />
          <Capone f={f} uid="s28c" era="young" scars={false} x={1240} y={1120} h={940} flip mouth={f > ts ? 'open' : 'grin'} eyes={f > ts ? 'wide' : 'auto'} tilt={f > ts ? -6 : 0} />
        </W></Layer>
      </Camera>
      <Flash at={[ts]} d={8} color="#fff" o={0.95} />
      <Flash at={[ts + 3]} d={14} color="#a01020" o={0.5} />
      {f > ts + 6 ? <Big f={f} at={ts + 6} text="SLASH!" x={1340} y={300} size={140} color={CREAM} shadow="#a01020" rot={-12} /> : null}
    </>
  );
};

// S29 tiga sayatan — wajah close-up, garis luka tergambar
export const S29: React.FC<SP> = ({f, d, a}) => {
  const ts = [a(130.9), a(131.9), a(133.3)];
  const cam = camKeys(f, [[0, {x: 1000, y: 330, z: 2.4}], [d, {x: 1000, y: 340, z: 2.7}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1414">
        <Layer p={0.3}><W><Backdrop id="s29b" c1="#5a1a24" c2="#1a080c" /></W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s29c" era="young" scars={false} x={960} y={1300} h={1100} mouth="frown" brow="sad" eyes="half" />
          <g transform={headTf(960, 1300, 1100)}>
            {B.SCARS.map(([dd, w], i) => {
              const t = pr(f, ts[i] ?? ts[2], (ts[i] ?? ts[2]) + 8, eo);
              return t > 0 ? <g key={i}>
                <path d={dd as string} fill="none" stroke="#a35546" strokeWidth={(w as number) * 1.9} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} />
                <path d={dd as string} fill="none" stroke="#f6d6c0" strokeWidth={(w as number) * 0.6} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} />
              </g> : null;
            })}
          </g>
        </W></Layer>
      </Camera>
      {ts.map((t, i) => f >= t ? <div key={i} style={{position: 'absolute', left: 1500, top: 260 + i * 200, transform: `translate(-50%,-50%) scale(${pop(f, t, 10)})`, fontFamily: FONT.title, fontSize: 150, color: RED, WebkitTextStroke: `7px ${CREAM}`, paintOrder: 'stroke fill'}}>{i + 1}</div> : null)}
      {f > a(132.4) ? <Tag f={f} at={a(132.4)} text="LEFT CHEEK · JAW" /> : null}
    </>
  );
};

// S30 bertahan hidup — perban dibuka, luka tetap
export const S30: React.FC<SP> = ({f, d, a}) => {
  const tOff = a(135.9);
  const cam = camKeys(f, [[0, {x: 960, y: 420, z: 1.8}], [d, {x: 960, y: 380, z: 2.0}]]);
  return (
    <>
      <Camera cam={cam} bg="#c8d0d0">
        <Layer p={0.6}><W>{R(-700, -700, 3320, 2480, '#c8d4d0', 0)}{Array.from({length: 30}).map((_, i) => Ln(`M${-700 + i * 120} -700 L${-700 + i * 120} 1780`, '#b8c4c0', 3))}</W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s30c" era="young" x={960} y={1300} h={1100} bandage={f < tOff} mouth={f < tOff ? 'neutral' : 'frown'} brow={f < tOff ? 'neutral' : 'angry'} />
        </W></Layer>
      </Camera>
      {f < tOff ? <Big f={f} at={a(134.6)} text="YOU SURVIVE" x={1500} y={200} size={86} color={CREAM} /> : <Big f={f} at={tOff + 4} text="THE SCARS DON'T FADE" x={960} y={170} size={86} color={CREAM} shadow="#a01020" />}
    </>
  );
};

// S31 bilang ke orang asing: "dapat di Prancis"
export const S31: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.05}], [d, {x: 920, y: 460, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1414">
        <Layer p={0.7}><W><BarRoom uid="s31" /></W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s31c" era="young" x={700} y={1100} h={920} mouth="talk" seed={2} pose={{armR: 60, elbR: -100, handR: 'point', foreFrontR: true}} />
          {[0, 1].map((i) => <Worker key={i} f={f} uid={'s31w' + i} x={1240 + i * 300} y={1100} h={860 - i * 20} flip seed={i + 7} mouth={f > a(141.4) ? 'o' : 'neutral'} eyes={f > a(141.4) ? 'wide' : 'auto'} face={{hat: i ? 'boater' : 'none', hatC: '#e8d8a8', stubble: false}} outfit={i ? OUT.dark : OUT.waiter} />)}
          {R(480, 860, 1500, 40, '#6a3a20')}
        </W></Layer>
      </Camera>
      {f > a(139.1) ? <Quote f={f} at={a(139.1)} text="How'd you get those scars?" x={1460} y={170} w={620} size={46} tail="r" /> : null}
      {f > a(140.4) ? <Quote f={f} at={a(140.4)} text="Got 'em in FRANCE." x={620} y={210} w={560} size={54} tail="l" /> : null}
    </>
  );
};

// S32 parit perang palsu (sepia)
export const S32: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {z: 1.0}], [d, {z: 1.12}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c14">
        <Layer p={0.4}><W><Backdrop id="s32b" c1="#4a3424" c2="#1a100c" /></W></Layer>
        <Layer p={1}><W>
          <Photo x={960} y={480} w={1100} h={620} r={-2} id="s32p" sepia caption="FRANCE, 1918 (?)">
            {R(-550, -310, 1100, 620, '#c8b490', 0)}
            {P('M-550 80 C-300 40 -100 90 100 60 C300 30 450 70 550 50 L550 310 L-550 310 Z', '#7a6040', 3)}
            {Array.from({length: 12}).map((_, i) => Ln(`M${-520 + i * 90} 40 L${-470 + i * 90} 10 L${-430 + i * 90} 40`, '#4a3a2a', 3))}
            {Ln('M-550 25 L550 25', '#4a3a2a', 2)}
            {[[-300, 60, 0.42], [-80, 50, 0.46], [200, 60, 0.42]].map(([x, y, s], i) => <Silhouette key={i} x={x} y={y + 160} s={s} c="#3a2a1a" hat={false} />)}
            <circle cx={380} cy={-180} r={90} fill="#e8d8b0" opacity={0.6} />
            <Capone f={0} uid="s32c" era="young" x={60} y={330} h={520} mouth="grin" />
            {P('M8 -142 C8 -196 112 -196 112 -142 Z', '#5a5a3a', 3)}{P('M-22 -142 L142 -142 L126 -130 L-6 -130 Z', '#5a5a3a', 3)}
          </Photo>
        </W></Layer>
      </Camera>
      <Big f={f} at={a(143.6)} text="THE LOST BATTALION" x={960} y={120} size={90} color={CREAM} shadow="#5a3a1a" />
    </>
  );
};

// S33 foto robek — "tak pernah ke Prancis"
export const S33: React.FC<SP> = ({f, d, a}) => {
  const tear = pr(f, 4, 16, eo);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1.1}} bg="#1a100c">
        <Layer p={1}><W>
          <Backdrop id="s33b" c1="#4a3424" c2="#1a100c" />
          {[-1, 1].map((sgn) => (
            <g key={sgn} transform={`translate(${sgn * tear * 180} ${tear * 60}) rotate(${sgn * tear * 10} 960 500)`}>
              <defs><clipPath id={'s33c' + sgn}><path d={sgn < 0 ? 'M-700 -700 L960 -700 L930 100 L990 300 L920 500 L980 700 L940 1780 L-700 1780 Z' : 'M960 -700 L2620 -700 L2620 1780 L940 1780 L980 700 L920 500 L990 300 L930 100 Z'} /></clipPath></defs>
              <g clipPath={`url(#s33c${sgn})`}>
                {R(380, 180, 1160, 640, '#e8dcc0', 4)}{R(410, 210, 1100, 580, '#a88a60', 0)}
                {P('M410 590 C700 540 1000 600 1510 560 L1510 790 L410 790 Z', '#7a6040', 0)}
                <text x={960} y={460} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={120} fill="#5a4024" opacity={0.6}>FRANCE</text>
              </g>
            </g>
          ))}
        </W></Layer>
      </Camera>
      {f > a(145.6) ? <Big f={f} at={a(145.6)} text="NEVER WENT" x={960} y={300} size={120} color={CREAM} shadow="#a01020" rot={-5} /> : null}
      <Remember f={f} at={a(147.2)} x={960} y={720} text="REMEMBER THAT LIE" size={80} rot={-4} />
    </>
  );
};

// S34 dunia menjawab: SCARFACE
export const S34: React.FC<SP> = ({f, d, a}) => {
  const tS = a(154.0);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tS, {x: 960, y: 500, z: 1.2}], [d, {x: 960, y: 480, z: 1.3}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c18" shake={f > tS && f < tS + 12 ? 18 : 0}>
        <Layer p={0.4}><W><Backdrop id="s34b" c1="#5a3a2a" c2="#1a0c0c" /></W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s34c" era="young" x={960} y={1200} h={1000} mouth={f > tS ? 'frown' : 'neutral'} brow={f > tS ? 'angry' : 'neutral'} />
        </W></Layer>
      </Camera>
      <Newspaper f={f} at={a(149.0)} head="WHO IS THE MAN WITH THE SCARS?" x={420} y={320} rot={-8} w={560} date="NEW YORK" />
      <Newspaper f={f} at={a(150.3)} head="THE SCARRED STRANGER" x={1500} y={360} rot={6} w={560} date="CHICAGO" />
      <Newspaper f={f} at={a(151.9)} head="A NAME HE HATES" x={1480} y={760} rot={-5} w={520} date="BROOKLYN" />
      {f > tS ? <Big f={f} at={tS} text="SCARFACE" x={960} y={540} size={260} color={RED} shadow="#1d1820" rot={-4} /> : null}
    </>
  );
};

// ================= BAB IV =================
// S35 menikah dengan Mae
export const S35: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.05}], [d, {x: 960, y: 460, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#3a2a3a">
        <Layer p={0.6}><W>
          <Room uid="s35" wall="#d8c8b0" floor="#8a6a4a" wains="#a88a6a" y={900} plank={false} />
          {[340, 1580].map((x, i) => <g key={i}>{P(`M${x - 130} 700 L${x - 130} 260 C${x - 130} 120 ${x + 130} 120 ${x + 130} 260 L${x + 130} 700 Z`, '#8a5a8a')}{[0, 1, 2].map((k) => P(`M${x - 130} ${300 + k * 130} L${x + 130} ${300 + k * 130}`, 'none', 3))}{Ln(`M${x} 140 L${x} 700`, OL, 3)}<Glow id={'s35g' + i} x={x} y={400} r={300} c="#ffe0a0" o={0.3} /></g>)}
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={760 + i * 130} cy={-20 + (i % 2) * 30} r={24} fill="#f0e0e8" stroke={OL} strokeWidth={3} />)}
        </W></Layer>
        <Layer p={1}><W>
          {Array.from({length: 18}).map((_, i) => { const t = ((f * 1.2 + i * 37) % 240) / 240; return <rect key={i} x={300 + ((i * 97) % 1320) + Math.sin(f / 20 + i) * 30} y={-100 + t * 1200} width={14} height={20} fill={['#f0c0d0', '#fff3dc', '#c8e0f0'][i % 3]} transform={`rotate(${f * 3 + i * 40} ${300 + ((i * 97) % 1320)} ${-100 + t * 1200})`} />; })}
          <Capone f={f} uid="s35c" era="groom" hat={false} x={780} y={1080} h={920} mouth="smile" pose={{armR: 14, elbR: -30}} />
          {P('M1060 270 C1080 180 1240 180 1260 270 L1300 640 L1020 640 Z', '#ffffff', 2, {opacity: 0.7})}
          <Mae f={f} uid="s35m" x={1150} y={1080} h={830} outfit={OUT.bride} flip mouth="smile" seed={3} />
          <g transform="translate(1000 640)">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-30 + i * 15} cy={-((i % 2) * 18)} r={18} fill={['#f0f0e6', '#f0c0d0'][i % 2]} stroke={OL} strokeWidth={2} />)}</g>
        </W></Layer>
      </Camera>
      <Tag f={f} at={a(155.7)} text="1918 · AGE 19" />
      {(() => { const [x, y] = scr(cam, 1150, 290); return <NameLabel f={f} at={a(157.1)} x={x + 90} y={y - 60} name="MAE COUGHLIN" sub="Irish · good family" />; })()}
    </>
  );
};

// S36 anakmu lahir
export const S36: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.5}], [d, {x: 960, y: 560, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#3a2a2a">
        <Layer p={0.7}><W><Room uid="s36" wall="#c8b8a0" floor="#7a5a3a" wains="#9a7a5a" y={900} stripe /><Glow id="s36g" x={960} y={620} r={520} c="#ffe0a0" o={0.35} /></W></Layer>
        <Layer p={1}><W>
          <Crib x={960} y={940} s={1.6} f={f} />
          {[0, 1, 2].map((i) => { const t = ((f + i * 25) % 75) / 75; return <path key={i} d="M0 0 C-10 -12 -24 -2 -12 12 L0 22 L12 12 C24 -2 10 -12 0 0 Z" transform={`translate(${1060 + i * 40} ${640 - t * 180}) scale(${1.2 + t})`} fill="#e86a8a" opacity={1 - t} />; })}
        </W></Layer>
      </Camera>
      <Big f={f} at={a(161.0)} text="IT'S A BOY!" x={960} y={170} size={110} color={CREAM} shadow="#3a5a8a" />
    </>
  );
};

// S37 Albert Francis -> Sonny
export const S37: React.FC<SP> = ({f, d, a}) => {
  const full = 'ALBERT FRANCIS CAPONE';
  const n = Math.round(clamp((f - (a(162.9) - 2)) / 22) * full.length);
  const tS = a(165.6);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1 + f * 0.0015}} bg="#2a1c2a">
        <Layer p={1}><W><Backdrop id="s37b" c1="#3a5a8a" c2="#14182a" dots /></W></Layer>
      </Camera>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{background: '#f6f0e0', border: `6px solid ${OL}`, borderRadius: 16, padding: '26px 60px', transform: `rotate(-2deg)`, boxShadow: '12px 12px 0 rgba(0,0,0,0.35)', textAlign: 'center', minWidth: 1100}}>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 34, color: '#5a4a40', letterSpacing: 6}}>CERTIFICATE OF BIRTH · BROOKLYN · 1918</div>
          <div style={{position: 'relative', fontFamily: FONT.title, fontSize: 104, color: OL, marginTop: 14}}>
            {full.slice(0, n)}
            {f > tS ? <div style={{position: 'absolute', left: '4%', right: '4%', top: '48%', height: 12, background: RED, transform: `scaleX(${pr(f, tS, tS + 8)})`, transformOrigin: 'left'}} /> : null}
          </div>
        </div>
      </AbsoluteFill>
      {f > tS + 4 ? <Big f={f} at={tS + 4} text='"SONNY"' x={1260} y={790} size={190} color={GOLD} rot={-6} /> : null}
    </>
  );
};

// S38 pegang nama itu — polaroid
export const S38: React.FC<SP> = ({f, d, a}) => {
  const fade = pr(f, a(169.7), d, lin2);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 520, z: 1.2}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c18">
        <Layer p={1}><W>
          {R(-700, -700, 3320, 2480, '#6a4a32', 0)}
          {Array.from({length: 20}).map((_, i) => Ln(`M-700 ${-600 + i * 130} L2620 ${-560 + i * 130}`, '#5a3e2a', 4))}
          <Photo x={740} y={470} w={520} h={460} r={-4} id="s38p" caption="SONNY · 1918">
            {R(-260, -230, 520, 460, '#c8d8e0', 0)}
            <g opacity={1 - fade * 0.7}><Crib x={0} y={250} s={1.3} f={f} /></g>
            <rect x={-260} y={-230} width={520} height={460} fill="#f6f0e0" opacity={fade * 0.6} />
          </Photo>
          <circle cx={740} cy={240} r={18} fill={RED} stroke={OL} strokeWidth={4} />
        </W></Layer>
      </Camera>
      <Remember f={f} at={a(166.5)} x={1500} y={200} text="HOLD ON TO IT" size={78} />
      {f > a(168.3) ? <Big f={f} at={a(168.3)} text="IT COMES BACK AT THE END" x={1480} y={760} size={64} rot={-4} color={CREAM} /> : null}
    </>
  );
};
const lin2 = (t: number) => t;
