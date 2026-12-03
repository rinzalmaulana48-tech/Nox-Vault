// COLD OPEN + BAB I (BROOKLYN)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Layer, W, camKeys, Tag, Big, Flash, Cross, NameLabel, Remember, Rewind, Dim, Quote, Counter, pr, eo, io, lerp, wob, clamp, OL, CREAM, RED, GOLD, FONT, pop} from './kit';
import {Capone, Mayor, Cop, Reporter, Wilson, Gangster, Father, Mother, Teacher, Worker, SonnyKid, CaponeHead, shade} from './chars';
import {Sky, Skyline, Building, Bricks, Window, StreetLamp, Car, Palm, Envelope, Money, Phone, Desk, DeskLamp, PaperStack, Receipt, Calendar, Bars, Cot, BarberChair, BarberPole, Crib, SewingMachine, Glow, Backdrop, Photo, Silhouette, Bulb, PressCamera, Chalkboard, R, P, Ln, CelBox} from './world';
import {SP, Room, Frame, ShadowMan, scr} from './shot';

// prop tegak di tangan (membatalkan rotasi lengan)
export const up = (side: 'L' | 'R', a: number, e: number, node: React.ReactNode, dx = 0, dy = 40) =>
  <g transform={`rotate(${-e}) rotate(${-a})${side === 'R' ? ' scale(-1 1)' : ''} translate(${dx} ${dy})`}>{node}</g>;

export const NightCity: React.FC<{uid: string; lit?: number; moon?: boolean}> = ({uid, lit = 0.45, moon = true}) => (
  <>
    <Layer p={0.1}><W><Sky id={uid + 'sk'} top="#120a24" bot="#5a2a4a" stars moon={moon ? [1500, 200, 70] : undefined} /></W></Layer>
    <Layer p={0.35}><W><Skyline far y={720} c="#3a2848" seed={uid + 'a'} lit={lit * 0.8} /></W></Layer>
    <Layer p={0.6}><W><Skyline y={860} c="#2a1c34" seed={uid + 'b'} lit={lit} /></W></Layer>
  </>
);

// ---------- S01 Chicago 1929: Capone di teras atap ----------
export const S01: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 760, y: 420, z: 1.25}], [d, {x: 1080, y: 560, z: 1.05}]]);
  const spread = pr(f, a(3.0), a(3.9), eo);
  return (
    <>
      <Camera cam={cam} bg="#120a24">
        <NightCity uid="s01" />
        <Layer p={1}><W>
          {R(-700, 900, 3320, 600, '#3a2a36')}
          {Array.from({length: 26}).map((_, i) => R(-640 + i * 120, 820, 30, 110, '#8a7a7a', 3, 6))}
          {R(-700, 800, 3320, 30, '#a89898')}
          <Capone f={f} uid="s01c" era="boss" x={1300} y={1010} h={860} mouth={f > a(3.4) ? 'smile' : 'neutral'}
            pose={{armL: lerp(6, 48, spread), elbL: lerp(-6, -20, spread), armR: lerp(6, 48, spread), elbR: lerp(-6, -20, spread), handL: spread > 0.5 ? 'open' : 'relax', handR: spread > 0.5 ? 'open' : 'relax', bob: wob(f, 1, 4, 100)}} />
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="CHICAGO · 1929" />
    </>
  );
};

// ---------- S02 layar terbelah: walikota menelepon / Capone ----------
export const S02: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 0, 12, eo);
  const cam = camKeys(f, [[0, {z: 1.08}], [d, {z: 1.0}]]);
  const receiver = (x: number, y: number, r = 0) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      {P('M-20 -60 C-34 -60 -36 60 -20 60 L10 60 L10 -60 Z', '#1d1820', 3)}
      {P('M-30 -80 C-60 -80 -60 -40 -30 -40 Z', '#1d1820', 3)}
    </g>
  );
  return (
    <Camera cam={cam} bg="#1d1820">
      <Layer p={1}><W>
        <defs>
          <clipPath id="s02l"><path d={`M-700 -700 L${lerp(-200, 1060, t)} -700 L${lerp(-400, 860, t)} 1780 L-700 1780 Z`} /></clipPath>
          <clipPath id="s02r"><path d={`M${lerp(2200, 1060, t)} -700 L2620 -700 L2620 1780 L${lerp(2000, 860, t)} 1780 Z`} /></clipPath>
        </defs>
        <g clipPath="url(#s02l)">
          <Room uid="s02a" wall="#6a7a6a" floor="#5a4030" wains="#4a3a2a" y={900} stripe />
          <Frame x={120} y={170} w={220} h={160}><text x={230} y={270} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={40} fill="#5a4a30">CITY</text></Frame>
          <Mayor f={f} uid="s02m" x={470} y={1120} h={1000} mouth="talk" seed={3} pose={{armR: 20, elbR: -120, handR: 'hold', foreFrontR: true, propR: up('R', 20, -120, <Phone x={0} y={60} s={0.7} />)}} />
          {receiver(392, 262, -8)}
          <Desk x={480} y={820} w={820} />
        </g>
        <g clipPath="url(#s02r)">
          <Room uid="s02b" wall="#5a2a34" floor="#3a2420" wains="#3a1a22" y={900} />
          <Window id="s02w" x={1560} y={140} w={280} h={360} sky="#1a1030"><Skyline far y={500} c="#3a2848" seed="s02s" /></Window>
          <Capone f={f} uid="s02c" era="boss" x={1380} y={1120} h={1000} mouth="smile" cigar={false} pose={{armL: 20, elbL: -120, handL: 'hold', foreFrontL: true, propL: up('L', 20, -120, <Phone x={0} y={60} s={0.7} />)}} />
          {receiver(1468, 262, 8)}
          <Desk x={1400} y={820} w={820} c="#4a2a1a" />
        </g>
        <path d={`M${lerp(-200, 1060, t)} -700 L${lerp(-400, 860, t)} 1780`} stroke={CREAM} strokeWidth={16} />
        <path d={`M${lerp(2200, 1060, t)} -700 L${lerp(2000, 860, t)} 1780`} stroke={CREAM} strokeWidth={16} />
      </W></Layer>
    </Camera>
  );
};

// ---------- S03 polisi menerima amplop ----------
export const S03: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.1}], [d, {x: 1010, y: 470, z: 1.3}]]);
  const g = pr(f, a(7.1), a(7.9), eo);
  return (
    <Camera cam={cam} bg="#1a1424">
      <Layer p={0.3}><W><Sky id="s03s" top="#1a1030" bot="#4a2a40" /><Skyline y={760} c="#2a1c34" seed="s03" /></W></Layer>
      <Layer p={1}><W>
        {R(-700, 930, 3320, 600, '#3a3440')}
        <StreetLamp x={300} y={940} id="s03l" />
        <Cop f={f} uid="s03p" x={1320} y={1040} h={900} flip mouth={g > 0.6 ? 'grin' : 'neutral'} pose={{armL: lerp(8, 50, g), elbL: lerp(-6, -40, g), handL: 'open'}} />
        <Capone f={f} uid="s03c" era="boss" x={640} y={1040} h={900} mouth="smile" pose={{armR: lerp(30, 58, g), elbR: lerp(-40, -20, g), handR: 'hold', propR: up('R', lerp(30, 58, g), lerp(-40, -20, g), <Envelope x={0} y={30} s={0.8} />)}} />
      </W></Layer>
    </Camera>
  );
};

// ---------- S04 wartawan memotret, Capone tersenyum ----------
export const S04: React.FC<SP> = ({f, d, a}) => {
  const flashes = [a(9.0), a(9.5), a(10.6), a(11.3), a(11.7), a(12.0)];
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1}], [d, {x: 960, y: 380, z: 1.35}]]);
  const fl = (i: number) => clamp(1 - (f - flashes[i]) / 6) * (f >= flashes[i] ? 1 : 0);
  return (
    <>
      <Camera cam={cam} bg="#1d1424">
        <Layer p={0.4}><W>
          <Bricks x={-700} y={-700} w={3320} h={2000} c="#6a3a34" id="s04b" />
          <Glow id="s04g" x={960} y={400} r={700} c="#ffd27a" o={0.35} />
        </W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s04c" era="silk" x={960} y={1060} h={920} mouth={f > a(10.4) ? 'grin' : 'smile'} pose={{armR: 130, elbR: -10, handR: 'open', bob: wob(f, 2, 4, 60)}} />
        </W></Layer>
        <Layer p={1.25}><W>
          {[[150, false], [500, false], [1420, true], [1770, true]].map(([x, fl2], i) => (
            <g key={i}>
              <Reporter f={f} uid={'s04r' + i} x={x as number} y={1380} h={1000} flip={!!fl2} seed={i} mouth="o" pose={{armR: 40, elbR: -120, armL: 40, elbL: -120, handL: 'fist', handR: 'fist', foreFrontL: true, foreFrontR: true}} />
              <PressCamera x={(x as number) + (fl2 ? -30 : 30)} y={560} s={1.1} flash={fl(i % 6)} flip={!!fl2} />
            </g>
          ))}
        </W></Layer>
      </Camera>
      <Flash at={flashes} d={5} o={0.6} />
    </>
  );
};

// ---------- S05 garasi: tujuh siluet di depan dinding ----------
export const S05: React.FC<SP> = ({f, d, a}) => {
  const tSeven = a(15.2), tWall = a(17.7), tCost = a(20.3);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tWall, {x: 960, y: 560, z: 1.12}], [d, {x: 960, y: 580, z: 1.3}]]);
  const red = pr(f, tCost - 6, tCost + 10);
  return (
    <>
      <Camera cam={cam} bg="#140c14">
        <Layer p={0.5}><W>
          <Bricks x={-700} y={-700} w={3320} h={1700} c="#7a4a3a" id="s05b" />
          {R(-700, 900, 3320, 800, '#4a4040')}
          <Bulb x={960} y={-120} id="s05bl" len={260} />
        </W></Layer>
        <Layer p={1}><W>
          {Array.from({length: 7}).map((_, i) => {
            const at = tSeven + i * 3;
            const o = pr(f, at, at + 8);
            return <Silhouette key={i} x={300 + i * 220} y={960 + (i % 2) * 8} s={0.78} o={o} arms={f > tWall ? 'up' : 'down'} c="#1d1220" />;
          })}
        </W></Layer>
      </Camera>
      <Tag f={f} at={6} text="2122 N. CLARK ST." sub="a garage across town" />
      <Big f={f} at={tSeven + 4} text="7" x={1720} y={250} size={230} />
      <Dim o={red * 0.5} color="#5a0010" />
    </>
  );
};

// ---------- S06a dua tahun lagi: sel penjara ----------
export const S06a: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.25}], [d, {x: 960, y: 520, z: 1.05}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a2a30">
        <Layer p={0.6}><W>
          {R(-700, -700, 3320, 1600, '#8a8a8e', 0)}
          {Array.from({length: 14}).map((_, i) => Ln(`M-700 ${-600 + i * 110} L2620 ${-600 + i * 110}`, '#7a7a7e', 3))}
          {R(-700, 900, 3320, 800, '#5a5a60', 0)}
          <Window id="s06w" x={880} y={120} w={180} h={150} sky="#c8d8e8" bars />
          <Cot x={1250} y={900} w={560} />
        </W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s06c" era="prisonAtl" x={760} y={1010} h={860} mouth="frown" brow="sad" eyes="half" pose={{head: wob(f, 1, 2, 90)}} />
        </W></Layer>
        <Layer p={1.4}><W><Bars x={-300} y={-500} w={2520} h={2200} n={12} /></W></Layer>
      </Camera>
      <Big f={f} at={2} text="1931" x={1560} y={190} size={120} color={CREAM} shadow="#1d1820" sub="TWO YEARS FROM NOW" />
    </>
  );
};

// ---------- S06b bukan geng saingan, bukan polisi ----------
export const S06b: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {z: 1.05}], [d, {z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <Layer p={0.3}><W><Backdrop id="s06bb" c1="#4a2a3a" c2="#1a0c18" dots /></W></Layer>
        <Layer p={1}><W>
          <g opacity={pr(f, 0, 8)}>
            {[0, 1, 2].map((i) => <Gangster key={i} f={f} uid={'s06g' + i} x={300 + i * 200} y={1030} h={720} seed={i + 2} brow="angry" mouth={i === 1 ? 'grin' : 'neutral'} />)}
            <text x={500} y={190} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={84} fill={CREAM} stroke={OL} strokeWidth={6} paintOrder="stroke">RIVAL GANG</text>
          </g>
          <g opacity={pr(f, a(27.1), a(27.1) + 8)}>
            {[0, 1].map((i) => <Cop key={i} f={f} uid={'s06p' + i} x={1320 + i * 240} y={1030} h={720} seed={i} brow="angry" />)}
            <text x={1440} y={190} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={84} fill={CREAM} stroke={OL} strokeWidth={6} paintOrder="stroke">POLICE</text>
          </g>
        </W></Layer>
      </Camera>
      <Cross f={f} at={a(26.1)} x={500} y={620} s={240} />
      <Cross f={f} at={a(27.7)} x={1440} y={620} s={240} />
    </>
  );
};

// ---------- S06c pria pendiam berkacamata, meja, kuitansi ----------
export const S06c: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 440, z: 1.5}], [a(30.8), {x: 960, y: 520, z: 1.15}], [d, {x: 960, y: 560, z: 1.0}]]);
  const pile = pr(f, a(31.6), a(33.6), eo);
  return (
    <>
      <Camera cam={cam} bg="#2a2620">
        <Layer p={0.6}><W>
          <Room uid="s06c" wall="#6a6a58" floor="#4a3a2a" wains="#5a4a36" y={880} />
          <Window id="s06cw" x={1380} y={150} w={320} h={380} sky="#a8b8c0" />
          {R(200, 220, 260, 440, '#6a4a2a')}{Array.from({length: 4}).map((_, i) => R(214, 236 + i * 106, 232, 90, '#7a5a3a', 3))}
        </W></Layer>
        <Layer p={1}><W>
          <Wilson f={f} uid="s06w" x={960} y={1160} h={1050} mouth="neutral" pose={{armL: 22, elbL: -70, armR: 22, elbR: -70, handL: 'relax', handR: 'relax', foreFrontL: true, foreFrontR: true}} />
          <Desk x={960} y={800} w={1000} />
          <DeskLamp x={600} y={800} id="s06l" />
          {Array.from({length: 14}).map((_, i) => {
            const t = clamp(pile * 14 - i);
            return t > 0 ? <Receipt key={i} x={1100 + (i % 5) * 70 - 80} y={790 - Math.floor(i / 5) * 40 - (1 - t) * 300} r={(i * 37) % 30 - 15} s={0.8} amt={'$' + (i * 7 + 3) + '0'} /> : null;
          })}
          <PaperStack x={760} y={800} n={10} s={0.8} />
        </W></Layer>
      </Camera>
      {f > a(29.8) ? (() => { const [gx, gy] = scr(cam, 935, 225); return <NameLabel f={f} at={a(29.8)} x={gx - 380} y={gy - 60} tx={gx - 70} ty={gy} name="GLASSES" />; })() : null}
    </>
  );
};

// ---------- S07 Florida: Capone tua, foto Sonny memudar ----------
export const S07: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 1100, y: 480, z: 1.3}]]);
  const fade = pr(f, a(40.0), a(41.5));
  return (
    <>
      <Camera cam={cam} bg="#e8c8a0">
        <Layer p={0.8}><W>
          <Room uid="s07r" wall="#d8b8a0" floor="#a07858" wains="#c8a888" y={900} plank={false} />
          <Window id="s07w" x={1300} y={120} w={540} h={520} sky="#f4c890" frame="#f0ece4">
            {R(1300, 420, 540, 240, '#5a9ab0', 0)}<circle cx={1560} cy={400} r={60} fill="#fff0c0" />
            <Palm x={1420} y={700} s={0.7} f={f} /><Palm x={1720} y={720} s={0.55} f={f + 30} />
          </Window>
        </W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s07c" era="old" x={700} y={1030} h={880} mouth="neutral" brow="sad" eyes="half" look={1} pose={{head: -4 + wob(f, 1, 2, 120)}} />
          <Photo x={1100} y={380} w={170} h={200} r={-5} id="s07p" caption={fade > 0.5 ? '???' : 'SONNY'}>
            <rect x={-85} y={-100} width={170} height={200} fill="#c8b898" />
            <g opacity={1 - fade}><SonnyKid f={0} uid="s07k" x={0} y={330} h={420} mouth="smile" /></g>
          </Photo>
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="FLORIDA · 1947" />
      <Dim o={pr(f, d - 20, d) * 0.6} />
    </>
  );
};

// ---------- S08 "belum terjadi" — putar balik + judul ----------
export const S08: React.FC<SP> = ({f, d}) => {
  const t = pr(f, 0, 14, eo);
  return (
    <AbsoluteFill style={{background: '#1d1020'}}>
      <Camera cam={{x: 960, y: 540, z: 1 + f * 0.002, r: 0}}>
        <Layer p={1}><W><Backdrop id="s08b" c1="#6e1634" c2="#1d1020" rays f={f * 3} /></W></Layer>
      </Camera>
      <Rewind o={1 - pr(f, 8, 20)} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{textAlign: 'center', transform: `scale(${lerp(0.6, 1, t)})`, opacity: t}}>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 54, color: CREAM, letterSpacing: 10, WebkitTextStroke: `5px ${OL}`, paintOrder: 'stroke fill'}}>IF YOU HAD BEEN BORN AS</div>
          <div style={{fontFamily: FONT.title, fontSize: 210, color: GOLD, WebkitTextStroke: `10px ${OL}`, paintOrder: 'stroke fill', textShadow: `12px 12px 0 #6e1634`, lineHeight: 1}}>AL CAPONE</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= BAB I =================
// S09a rumah susun Brooklyn 1899
export const S09a: React.FC<SP> = ({f, d}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 500, z: 1.0}], [d, {x: 1040, y: 420, z: 1.45}]]);
  return (
    <>
      <Camera cam={cam} bg="#c8b090">
        <Layer p={0.2}><W><Sky id="s09s" top="#d8c4a0" bot="#f0e0c0" /></W></Layer>
        <Layer p={0.6}><W>
          {[[-500, 420, '#8a5a44'], [-60, 380, '#7a4a3a'], [340, 460, '#9a6a50'], [1500, 400, '#7a5040'], [1920, 380, '#8a5a44']].map(([x, w, c], i) => <Building key={i} x={x as number} y={160 + (i % 2) * 60} w={w as number} h={1200} c={c as string} seed={'s09' + i} lit={0.15} win="#e8d8a8" cols={3} />)}
        </W></Layer>
        <Layer p={1}><W>
          <CelBox x={760} y={60} w={560} h={1200} c="#8a4a3a" />
          {[0, 1, 2].map((r) => [0, 1].map((c) => <Window key={r + '' + c} id={'s09w' + r + c} x={820 + c * 260} y={130 + r * 250} w={180} h={180} sky={r === 1 && c === 1 ? '#ffd27a' : '#6a7a8a'} frame="#5a3a2a" />))}
          {R(-700, 940, 3320, 600, '#8a8078')}
          {Ln('M-700 960 L2620 960', '#6a6058', 4)}
          {[0, 1, 2, 3, 4].map((i) => Ln(`M${880 + i * 80} ${-60 + i * 40} L${930 + i * 80} ${-30 + i * 40}`, '#e8e0d0', 3, 0.6))}
          {Ln('M760 330 C900 360 1100 360 1320 330', '#4a3a30', 3)}
          {['#c8283c', '#f0ece4', '#3a5a8a', '#e8c060'].map((c, i) => <rect key={i} x={820 + i * 110} y={335 + Math.sin(i) * 6} width={60} height={70} fill={c} stroke={OL} strokeWidth={3} transform={`rotate(${wob(f, i, 4, 50)} ${850 + i * 110} 340)`} />)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={a1(f)} text="BROOKLYN · 1899" />
    </>
  );
};
const a1 = (_f: number) => 24;

// S09b bayi di boks, sembilan mangkuk
export const S09b: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.3}], [d, {x: 960, y: 560, z: 1.0}]]);
  const tn = a(48.7);
  return (
    <>
      <Camera cam={cam} bg="#5a4030">
        <Layer p={0.7}><W>
          <Room uid="s09b" wall="#a88a6a" floor="#6a4a30" wains="#7a5a3a" y={880} stripe />
          <Window id="s09bw" x={1450} y={180} w={260} h={300} sky="#c8d0d8" />
          <Bulb x={960} y={-200} id="s09bl" len={180} />
        </W></Layer>
        <Layer p={1}><W>
          <Crib x={960} y={900} s={1.4} f={f} />
          {Array.from({length: 9}).map((_, i) => {
            const at = tn + i * 2;
            const s = pop(f, at, 8);
            return f >= at ? <g key={i} transform={`translate(${360 + i * 150} 330) scale(${s * 0.8})`}>{P('M-60 -40 L60 -40 C60 10 30 30 0 30 C-30 30 -60 10 -60 -40 Z', '#e8dcc4')}{R(-66, -50, 132, 14, '#c8b898', 3, 6)}</g> : null;
          })}
        </W></Layer>
      </Camera>
      {f >= tn ? <Big f={f} at={tn + 4} text="9 MOUTHS" x={960} y={130} size={100} color={CREAM} /> : null}
    </>
  );
};

// S10 satu kursi cukur
export const S10: React.FC<SP> = ({f, d}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 600, z: 1.4}], [d, {x: 960, y: 560, z: 1.1}]]);
  return (
    <>
      <Camera cam={cam} bg="#1d1418">
        <Layer p={1}><W>
          <Backdrop id="s10b" c1="#5a3a2a" c2="#1d1418" />
          <ellipse cx={960} cy={980} rx={520} ry={70} fill="#fff6d0" opacity={0.15} />
          <path d="M880 -100 L1040 -100 L1400 1000 L520 1000 Z" fill="#fff6d0" opacity={0.08} />
          <BarberChair x={960} y={980} s={1.8} />
          <BarberPole x={1460} y={1000} f={f} s={1.6} />
        </W></Layer>
      </Camera>
      <Big f={f} at={14} text="1 CHAIR" x={1500} y={300} size={110} color={CREAM} rot={-6} />
    </>
  );
};

// S11 tanpa fedora / rumah mewah / bekas luka — belum
export const S11: React.FC<SP> = ({f, d, a}) => {
  const ts = [a(52.6), a(53.6), a(54.6)];
  const cam = camKeys(f, [[0, {z: 1.0}], [d, {z: 1.08}]]);
  const icon = (i: number) => {
    const s = pop(f, ts[i], 10);
    const x = 480 + i * 480;
    return f >= ts[i] ? (
      <g key={i} transform={`translate(${x} 520) scale(${s})`}>
        <circle cx={0} cy={0} r={190} fill="#f0e4cc" stroke={OL} strokeWidth={6} />
        {i === 0 ? <g transform="translate(0 30)">{P('M-150 0 C-150 -20 150 -20 150 0 C150 20 -150 20 -150 0 Z', '#cfc8bd', 5)}{P('M-80 -6 C-90 -110 90 -110 80 -6 Z', '#cfc8bd', 5)}{R(-84, -40, 168, 30, '#2a2428', 4)}</g> : null}
        {i === 1 ? <g transform="translate(0 60)"><CelBox x={-130} y={-120} w={260} h={120} c="#e8dcc4" />{P('M-150 -120 L0 -200 L150 -120 Z', '#a84a3a', 5)}{[-90, -30, 30, 90].map((xx) => R(xx - 10, -110, 20, 110, '#f6f0e0', 3))}</g> : null}
        {i === 2 ? <g transform="scale(0.5) translate(-337 -380)"><CaponeHead uid="s11h" f={0} hat={false} cigar={false} scars /></g> : null}
      </g>
    ) : null;
  };
  const words = ['NO FEDORA', 'NO MANSION', 'NO SCARS'];
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <Layer p={1}><W><Backdrop id="s11b" c1="#4a2a3a" c2="#1a0c18" dots />{[0, 1, 2].map(icon)}</W></Layer>
      </Camera>
      {ts.map((t, i) => <React.Fragment key={i}><Cross f={f} at={t + 8} x={480 + i * 480} y={520} s={150} />{f > t + 2 ? <div style={{position: 'absolute', left: 480 + i * 480, top: 790, transform: 'translateX(-50%)', fontFamily: FONT.title, fontSize: 52, color: CREAM, WebkitTextStroke: `5px ${OL}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{words[i]}</div> : null}</React.Fragment>)}
      <Remember f={f} at={a(55.7)} x={960} y={190} text="NOT YET" rot={-6} size={110} />
    </>
  );
};

// S12 kalender 17 Jan 1899, anak ke-4 dari 9
export const S12: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 700, y: 540, z: 1.25}], [a(60.5), {x: 760, y: 540, z: 1.15}], [d, {x: 960, y: 560, z: 1.0}]]);
  const t4 = a(60.7);
  const kids = Array.from({length: 9});
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <Layer p={0.4}><W><Backdrop id="s12b" c1="#6a4a3a" c2="#2a1a18" /></W></Layer>
        <Layer p={1}><W>
          <g transform={`translate(0 ${lerp(-600, 0, pr(f, 0, 14, eo))})`}><Calendar x={560} y={480} s={1.3} month="JANUARY" day="17" year="1899" r={-4} /></g>
          {kids.map((_, i) => {
            const at = a(61.2) - 20 + i * 2;
            const hi = i === 3 && f > t4;
            const h = 300 + (8 - i) * 22;
            return f >= at ? <g key={i} opacity={pr(f, at, at + 6)}>
              {hi ? <circle cx={1060 + i * 100} cy={1000 - h / 2} r={h / 2 + 30} fill={GOLD} opacity={0.35} /> : null}
              <Silhouette x={1060 + i * 100} y={1000} s={h / 640} hat={false} c={hi ? '#c8283c' : '#3a2430'} />
            </g> : null;
          })}
        </W></Layer>
      </Camera>
      {f > t4 ? <NameLabel f={f} at={t4} x={1360} y={420} tx={1360} ty={560} name="YOU" sub="4th of 9" /> : null}
    </>
  );
};

// S13 ayah Gabriele, tukang cukur
export const S13: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 900, y: 520, z: 1.15}], [d, {x: 960, y: 500, z: 1.3}]]);
  const snip = Math.sin(f * 0.8) * 8;
  return (
    <>
      <Camera cam={cam} bg="#4a3a2a">
        <Layer p={0.7}><W>
          <Room uid="s13" wall="#c8b898" floor="#7a6a5a" wains="#8a6a4a" y={900} stripe />
          {R(1100, 160, 420, 320, '#c8a040')}{R(1120, 180, 380, 280, '#bcd0d8', 3)}
          <BarberPole x={1700} y={900} f={f} s={1.3} />
        </W></Layer>
        <Layer p={1}><W>
          <BarberChair x={1060} y={1020} s={1.6} />
          <Worker f={f} uid="s13w" x={1060} y={1000} h={760} eyes="closed" mouth="smile" face={{hat: 'none'}} />
          {P('M880 620 L1240 620 L1300 1000 L820 1000 Z', '#f0ece4')}
          <Father f={f} uid="s13f" x={620} y={1040} h={900} mouth="talk" pose={{armR: 60 + snip, elbR: -60, handR: 'fist', foreFrontR: true, armL: 30, elbL: -80, handL: 'relax', foreFrontL: true}} />
        </W></Layer>
      </Camera>
      <NameLabel f={f} at={a(63.4)} x={620} y={140} tx={620} ty={220} name="GABRIELE" sub="your father · barber" />
    </>
  );
};

// S14 ibu Teresa menjahit
export const S14: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.25}], [d, {x: 900, y: 540, z: 1.1}]]);
  return (
    <>
      <Camera cam={cam} bg="#4a3a2a">
        <Layer p={0.7}><W>
          <Room uid="s14" wall="#a8907a" floor="#6a4a30" wains="#7a5a3a" y={880} stripe />
          <Window id="s14w" x={260} y={160} w={280} h={330} sky="#c8d0d8" />
          {Ln('M100 120 C600 200 1300 200 1800 120', '#5a4a40', 3)}
          {['#e8dcc4', '#8a3a3a', '#3a5a7a', '#f0ece4', '#6a7a4a'].map((c, i) => <rect key={i} x={360 + i * 260} y={170} width={150} height={190 + (i % 2) * 40} fill={c} stroke={OL} strokeWidth={3} transform={`rotate(${wob(f, i, 3, 70)} ${430 + i * 260} 170)`} />)}
        </W></Layer>
        <Layer p={1}><W>
          <Mother f={f} uid="s14m" x={1000} y={1110} h={980} mouth="neutral" look={-1} pose={{armL: 18, elbL: -76, armR: 18, elbR: -76, foreFrontL: true, foreFrontR: true, head: 6}} />
          {R(680, 780, 640, 40, '#7a4a2a')}{R(700, 820, 600, 300, '#6a3a1a')}
          <SewingMachine x={1000} y={780} s={1.4} f={f} />
          {P('M640 790 L900 790 L920 760 L660 760 Z', '#c84a5a', 3)}
        </W></Layer>
      </Camera>
      <NameLabel f={f} at={a(65.8)} x={1000} y={140} tx={1000} ty={220} name="TERESA" sub="your mother · seamstress" />
    </>
  );
};

// S15 flat sempit, uang lebih sedikit, semua bekerja
export const S15: React.FC<SP> = ({f, d, a}) => {
  const sq = pr(f, a(69.2), a(69.9), eo);
  const tm = a(70.4), tw = a(71.7);
  const cam = camKeys(f, [[0, {z: 1.0}], [d, {z: 1.12}]]);
  return (
    <>
      <Camera cam={cam} bg="#3a2a20">
        <Layer p={1}><W>
          <Room uid="s15" wall="#a88a6a" floor="#6a4a30" wains="#7a5a3a" y={900} stripe />
          {R(-700, -700, 700 + lerp(0, 340, sq), 2480, '#4a3020')}{R(1920 - lerp(0, 340, sq), -700, 1100, 2480, '#4a3020')}
          {Ln(`M${lerp(0, 340, sq)} -700 L${lerp(0, 340, sq)} 1780`, OL, 6)}{Ln(`M${1920 - lerp(0, 340, sq)} -700 L${1920 - lerp(0, 340, sq)} 1780`, OL, 6)}
          {f < tw ? (
            <g transform={`translate(960 760) scale(${pop(f, tm, 10)})`} opacity={f >= tm ? 1 : 0}>
              {P('M-200 0 C-200 -120 200 -120 200 0 L180 120 L-180 120 Z', '#9a7a4a')}
              {[[-40, 60], [30, 80]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 140} r={34} fill="#d8b860" stroke={OL} strokeWidth={4} /><text x={x} y={y - 128} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#7a5a20">¢</text></g>)}
            </g>
          ) : null}
          {f >= tw ? [
            <Father key="a" f={f} uid="s15f" x={560} y={1030} h={840} mouth="neutral" pose={{armR: 50 + Math.sin(f * 0.6) * 10, elbR: -70, handR: 'fist', foreFrontR: true}} />,
            <Mother key="b" f={f} uid="s15m" x={960} y={1030} h={800} pose={{armL: 20, elbL: -80, armR: 20, elbR: -80, foreFrontL: true, foreFrontR: true}} />,
            <Capone key="c" f={f} uid="s15k" era="kid" x={1320} y={1030} h={520} mouth="neutral" pose={{armL: 30, elbL: -110, armR: 30, elbR: -110, foreFrontL: true, foreFrontR: true, bob: Math.abs(Math.sin(f * 0.3)) * 20}} />,
          ] : null}
          {f >= tw ? <g transform={`translate(1320 ${780 - Math.abs(Math.sin(f * 0.3)) * 20})`}><CelBox x={-90} y={-60} w={180} h={110} c="#a87a4a" /></g> : null}
        </W></Layer>
      </Camera>
      {f > a(69.6) && f < tm ? <Big f={f} at={a(69.6)} text="SMALL" x={960} y={200} size={110} color={CREAM} /> : null}
      {f >= tm && f < tw ? <Big f={f} at={tm} text="SMALLER" x={960} y={200} size={110} color={CREAM} /> : null}
      {f >= tw ? <Big f={f} at={tw + 4} text="EVERYBODY WORKS" x={960} y={170} size={96} color={CREAM} /> : null}
    </>
  );
};

// S16 anak besar, suka bercanda, cepat main tinju
export const S16: React.FC<SP> = ({f, d, a}) => {
  const tBig = a(73.8), tJoke = a(75.0), tFist = a(76.2);
  const grow = pr(f, tBig, tBig + 12, eo);
  const fist = pr(f, tFist, tFist + 6, eo);
  const cam = camKeys(f, [[0, {x: 960, y: 640, z: 1.2}], [tFist, {x: 960, y: 600, z: 1.1}], [tFist + 8, {x: 1000, y: 560, z: 1.4}], [d, {x: 1000, y: 560, z: 1.45}]]);
  return (
    <>
      <Camera cam={cam} bg="#6a7a8a" shake={f > tFist + 6 && f < tFist + 16 ? 14 : 0}>
        <Layer p={0.5}><W>
          <Sky id="s16s" top="#9ab0c0" bot="#d8d0c0" />
          {[[-400, '#8a5a44'], [100, '#7a4a3a'], [600, '#9a6a50'], [1100, '#8a5a44'], [1600, '#7a5040']].map(([x, c], i) => <Building key={i} x={x as number} y={120 + (i % 2) * 70} w={460} h={1000} c={c as string} seed={'s16' + i} lit={0.1} win="#d8d0c0" cols={3} />)}
        </W></Layer>
        <Layer p={1}><W>
          {R(-700, 960, 3320, 600, '#8a8078')}
          {[0, 1].map((i) => <Worker key={i} f={f} uid={'s16o' + i} x={360 + i * 1260} y={1050} h={560} hs={1.5} bw={0.85} seed={i + 4} mouth={f > tJoke && f < tFist ? 'grin' : 'o'} face={{hat: 'newsboy', hatC: '#6a5a4a', stubble: false, age: 0}} outfit={{...{top: 'sweater', c1: i ? '#4a6a4a' : '#6a4a6a', c1s: i ? '#3a5a3a' : '#5a3a5a', pants: '#4a4a52', pantsS: '#3a3a42', shoe: '#2a2024', shoeS: '#1d1820'}}} flip={i === 1} />)}
          <Capone f={f} uid="s16c" era="kid" x={960} y={1050} h={lerp(560, 700, grow)} mouth={f > tJoke && f < tFist ? 'grin' : f >= tFist ? 'frown' : 'smile'} brow={f >= tFist ? 'angry' : 'neutral'}
            pose={{armR: lerp(6, 40, fist), elbR: lerp(-6, -130, fist), handR: f >= tFist ? 'fist' : 'relax', foreFrontR: true, armL: lerp(6, 30, fist), elbL: lerp(-6, -120, fist), handL: f >= tFist ? 'fist' : 'relax', foreFrontL: true}} />
        </W></Layer>
      </Camera>
      {f >= tBig && f < tJoke ? <Big f={f} at={tBig + 4} text="BIG FOR YOUR AGE" x={960} y={170} size={90} color={CREAM} /> : null}
      {f >= tJoke && f < tFist ? <Quote f={f} at={tJoke + 2} text="HA! HA!" x={1200} y={240} w={360} size={64} tail="l" /> : null}
      {f >= tFist + 6 ? <Big f={f} at={tFist + 6} text="POW!" x={1340} y={300} size={170} color={GOLD} rot={-10} /> : null}
    </>
  );
};

// S17 kelas: umur 14 memukul guru lalu pergi
export const S17: React.FC<SP> = ({f, d, a}) => {
  const tHit = a(81.4), tWalk = a(82.6);
  const hit = pr(f, tHit - 4, tHit + 2, eo);
  const walk = pr(f, tWalk, d, io);
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.05}], [tHit - 6, {x: 1000, y: 500, z: 1.2}], [tHit + 2, {x: 1060, y: 480, z: 1.35}], [d, {x: 1200, y: 520, z: 1.1}]]);
  return (
    <>
      <Camera cam={cam} bg="#5a5040" shake={f > tHit && f < tHit + 10 ? 16 : 0}>
        <Layer p={0.8}><W>
          <Room uid="s17" wall="#c8b898" floor="#7a5a3a" wains="#8a6a4a" y={880} />
          <Chalkboard x={760} y={360} w={900} h={420} lines={['1913', '7 × 8 = 56']} f={60} />
          <Window id="s17w" x={1460} y={150} w={300} h={380} sky="#c8d8e0" />
          {R(1800, 300, 220, 580, '#6a4020')}<circle cx={1830} cy={620} r={12} fill="#d8b860" stroke={OL} strokeWidth={3} />
        </W></Layer>
        <Layer p={1}><W>
          <Teacher f={f} uid="s17t" x={1020 + hit * 60} y={1020} h={880} flip tilt={hit * -8} mouth={f > tHit ? 'o' : 'talk'} brow={f > tHit ? 'up' : 'angry'} eyes={f > tHit ? 'wide' : 'auto'} pose={{armL: 60, elbL: -40, handL: 'point'}} />
          <Capone f={f} uid="s17c" era="teen" x={lerp(700, 2000, walk)} y={1030} h={830} mouth={f > tHit ? 'smile' : 'frown'} brow="angry" flip={walk > 0}
            pose={{armR: lerp(20, 88, hit), elbR: lerp(-60, 0, hit), handR: 'fist', foreFrontR: true, legL: walk > 0 ? Math.sin(f * 0.5) * 16 : 0, legR: walk > 0 ? -Math.sin(f * 0.5) * 16 : 0}} />
          {[0, 1, 2].map((i) => <g key={i}>{R(160 + i * 230, 900, 180, 30, '#8a5a34')}{R(176 + i * 230, 930, 14, 110, '#4a4a52', 2)}{R(320 + i * 230, 930, 14, 110, '#4a4a52', 2)}</g>)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={a(80.1)} text="AGE 14" />
      {f > tHit ? <Big f={f} at={tHit} text="WHAM!" x={1500} y={600} size={150} rot={8} /> : null}
    </>
  );
};

// S18 meja kosong, pintu tertutup
export const S18: React.FC<SP> = ({f, d}) => {
  const door = pr(f, 0, 18, eo);
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.2}], [d, {x: 960, y: 560, z: 1.0}]]);
  return (
    <Camera cam={cam} bg="#5a5040">
      <Layer p={0.8}><W>
        <Room uid="s18" wall="#c8b898" floor="#7a5a3a" wains="#8a6a4a" y={880} />
        <Chalkboard x={560} y={360} w={760} h={420} lines={['NEVER AGAIN']} f={f} at={10} />
        {R(1300, 280, 380, 600, '#3a2a1a')}
        <g transform={`translate(1300 280) scale(${lerp(0.25, 1, door)} 1)`}>{R(0, 0, 380, 600, '#7a4a2a')}{R(30, 40, 320, 220, '#8a5a34', 3)}{R(30, 300, 320, 260, '#8a5a34', 3)}</g>
      </W></Layer>
      <Layer p={1}><W>
        {R(800, 900, 320, 36, '#8a5a34')}{R(820, 936, 18, 140, '#4a4a52', 2)}{R(1080, 936, 18, 140, '#4a4a52', 2)}
        {R(860, 760, 200, 30, '#8a5a34')}{R(1040, 790, 18, 110, '#4a4a52', 2)}
        <g transform="translate(940 880) rotate(-6)">{R(-60, -16, 120, 16, '#c8283c', 2)}{R(-60, -32, 120, 16, '#3a5a8a', 2)}</g>
      </W></Layer>
    </Camera>
  );
};
