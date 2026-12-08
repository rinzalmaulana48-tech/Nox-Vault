// BAB VII (SANG BOS) + AJAKAN KOMENTAR TENGAH
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Layer, W, camKeys, Tag, Big, Flash, Cross, NameLabel, Remember, Dim, Quote, Newspaper, Counter, pr, eo, io, lerp, wob, clamp, OL, CREAM, RED, GOLD, FONT, pop} from './kit';
import {Capone, Gangster, Worker, Waiter, Reporter, Cop, OUT, shade} from './chars';
import {Sky, Skyline, Building, Bricks, Window, StreetLamp, Glow, Backdrop, Photo, Silhouette, Bulb, BallotBox, Bill, Money, Car, SoupPot, Magazine, Crown, Spot, PressCamera, R, P, Ln, CelBox} from './world';
import {SP, Room, scr} from './shot';
import {up, NightCity} from './shots1';

const lin = (t: number) => t;
const walkPose = (f: number, k = 0.45, a = 14) => ({legL: Math.sin(f * k) * a, legR: -Math.sin(f * k) * a, armL: 4 + Math.sin(f * k) * 8, armR: 4 - Math.sin(f * k) * 8});

// S59 sekarang kamu bosnya — sudut rendah
export const S59: React.FC<SP> = ({f, d}) => {
  const cam = camKeys(f, [[0, {x: 960, y: 700, z: 0.9}], [d, {x: 960, y: 580, z: 1.12}]], lin);
  return (
    <>
      <Camera cam={cam} bg="#140c1e">
        <NightCity uid="s59" lit={0.55} />
        <Layer p={1}><W>
          {R(-700, 1000, 3320, 800, '#2a2030')}
          <Capone f={f} uid="s59c" era="boss" x={960} y={1060 + f * 0.6} h={lerp(880, 980, f / d)} mouth="smile" pose={walkPose(f, 0.4, 10)} />
          {[0, 1].map((i) => <Gangster key={i} f={f} uid={'s59g' + i} x={560 + i * 800} y={1040} h={800} seed={i + 1} pose={walkPose(f + i * 6, 0.4, 10)} />)}
        </W></Layer>
      </Camera>
    </>
  );
};

// S60 Cicero: pemilu dijalankan seperti pabrik bir
export const S60: React.FC<SP> = ({f, d, a}) => {
  const te = a(274.4);
  const cam = camKeys(f, [[0, {x: 900, y: 540, z: 1.0}], [d, {x: 1000, y: 520, z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#a8b8c0">
        <Layer p={0.3}><W><Sky id="s60s" top="#98a8b8" bot="#e0dcd0" /></W></Layer>
        <Layer p={1}><W>
          {R(-700, 900, 3320, 800, '#8a8078')}
          <CelBox x={300} y={260} w={1200} h={640} c="#c8b898" />
          {R(260, 180, 1280, 100, '#7a4a3a', 4)}<text x={900} y={258} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={80} fill={CREAM}>POLLING PLACE</text>
          {R(780, 520, 240, 380, '#5a3a24')}
          <Window id="s60w" x={400} y={380} w={260} h={240} sky="#c8d8e0" /><Window id="s60w2" x={1140} y={380} w={260} h={240} sky="#c8d8e0" />
          <g transform="translate(1700 900)">{R(-10, -380, 20, 380, '#5a5a60', 3)}{R(-170, -400, 340, 130, '#2e6a4a', 5, 10)}<text x={0} y={-330} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={CREAM}>CICERO</text><text x={0} y={-290} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={26} fill={CREAM}>TOWN LIMIT</text></g>
          <BallotBox x={900} y={1000} s={1.1} />
          {f > te ? <g transform={`translate(900 640) scale(${pop(f, te, 10)}) rotate(-8)`}>{R(-200, -50, 400, 100, '#f6f0e0', 6, 10)}<text x={0} y={22} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={56} fill={RED}>APPROVED</text></g> : null}
          {[0, 1].map((i) => <Gangster key={i} f={f} uid={'s60g' + i} x={560 + i * 680} y={1060} h={820} seed={i + 3} brow="angry" pose={{armL: 22, elbL: -100, armR: 22, elbR: -100, foreFrontL: true, foreFrontR: true, handL: 'fist', handR: 'fist'}} />)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="CICERO, ILLINOIS" sub="the town next door" />
    </>
  );
};

// S61 pemilih ragu dapat "obrolan", pemilih membantah dapat lebih buruk
export const S61: React.FC<SP> = ({f, d, a}) => {
  const tc = a(279.1), tw = a(281.5);
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.1}], [tc, {x: 1000, y: 480, z: 1.3}], [d, {x: 1000, y: 460, z: 1.45}]]);
  return (
    <>
      <Camera cam={cam} bg="#5a5050">
        <Layer p={0.7}><W><Room uid="s61" wall="#a89880" floor="#5a4a3a" wains="#7a6a5a" y={880} /></W></Layer>
        <Layer p={1}><W>
          <Worker f={f} uid="s61w" x={760} y={1080} h={860} seed={5} mouth={f > tw ? 'o' : 'frown'} brow="sad" eyes={f > tc ? 'wide' : 'auto'} pose={{armL: 22, elbL: -90, foreFrontL: true, handL: 'hold', propL: up('L', 22, -90, <g>{R(-50, 0, 100, 130, '#f6f0e0', 3)}{Ln('M-30 30 L30 30 M-30 60 L30 60', '#8a8070', 3)}</g>)}} />
          <Gangster f={f} uid="s61g" x={1200} y={1080} h={960} flip seed={2} brow="angry" mouth={f > tc ? 'talk' : 'neutral'} pose={{armL: 60, elbL: -60, handL: 'point'}} />
          {[0, 1, 2].map((i) => { const t = ((f + i * 20) % 50) / 50; return <path key={i} d="M0 0 C-10 14 -10 24 0 28 C10 24 10 14 0 0 Z" transform={`translate(${690 + i * 30} ${300 + t * 120})`} fill="#9ac8e8" stroke={OL} strokeWidth={2} opacity={1 - t} />; })}
        </W></Layer>
      </Camera>
      {f > a(278.2) && f < tc ? <Big f={f} at={a(278.2)} text="HESITATES..." x={560} y={180} size={80} color={CREAM} /> : null}
      {f >= tc && f < a(280.5) ? <Quote f={f} at={tc} text={'"Let\'s have a little conversation."'} x={560} y={300} w={560} size={44} tail="r" /> : null}
      {f >= a(280.5) ? <Big f={f} at={a(280.5)} text="ARGUES?" x={560} y={180} size={90} color={CREAM} /> : null}
      <Dim o={pr(f, tw, tw + 10) * 0.85} />
      {f > tw + 6 ? <Big f={f} at={tw + 6} text="WORSE." x={960} y={520} size={180} color={RED} shadow="#1d1820" /> : null}
    </>
  );
};

// S62 sampul majalah + lemparan pertama di pertandingan
export const S62: React.FC<SP> = ({f, d, a}) => {
  const tb = a(285.1);
  const thr = pr(f, a(285.6), a(286.4), eo);
  return (
    <>
      {f < tb ? (
        <Camera cam={camKeys(f, [[0, {z: 1.0, r: -2}], [tb, {z: 1.12, r: 1}]])} bg="#2a1c2a">
          <Layer p={1}><W>
            <Backdrop id="s62b" c1="#4a2a3a" c2="#1a0c18" dots />
            <Magazine x={960} y={540} s={0.95} r={-4} title="THE WEEKLY" id="s62m">
              {R(-300, -400, 600, 800, '#e8d8b8', 0)}
              <Capone f={f} uid="s62c" era="silk" x={0} y={640} h={900} mouth="smile" />
              <text x={0} y={300} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={56} fill={CREAM} stroke={OL} strokeWidth={6} paintOrder="stroke">CHICAGO'S MR. BIG</text>
            </Magazine>
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={camKeys(f, [[tb, {x: 960, y: 560, z: 1.1}], [d, {x: 1060, y: 480, z: 1.2}]])} bg="#6a9ac8">
          <Layer p={0.3}><W><Sky id="s62s" top="#6a9ac8" bot="#d8e8f0" />{R(-700, 380, 3320, 300, '#4a5a6a', 0)}{Array.from({length: 80}).map((_, i) => <circle key={i} cx={-600 + (i % 40) * 80} cy={420 + Math.floor(i / 40) * 70 + Math.sin(f / 4 + i) * 4} r={22} fill={['#c8283c', '#f0ece4', '#3a5a8a', '#e8c060'][i % 4]} />)}</W></Layer>
          <Layer p={1}><W>
            {R(-700, 760, 3320, 1000, '#4a8a4a', 0)}{P('M500 1080 L760 760 L1160 760 L1420 1080 Z', '#b88a5a', 0)}
            <Capone f={f} uid="s62p" era="silk" x={900} y={1000} h={760} mouth="grin" pose={{armR: lerp(160, 70, thr), elbR: lerp(-60, 0, thr), handR: thr < 0.6 ? 'fist' : 'open'}} />
            {thr > 0.5 ? <g transform={`translate(${lerp(1100, 2200, pr(f, a(286.0), a(287.0), lin))} ${lerp(420, 300, pr(f, a(286.0), a(287.0), lin))}) rotate(${f * 20})`}><circle r={28} fill="#f6f0e0" stroke={OL} strokeWidth={4} /><path d="M-18 -16 C-8 0 -8 0 -18 16 M18 -16 C8 0 8 0 18 16" stroke={RED} strokeWidth={3} fill="none" /></g> : null}
          </W></Layer>
        </Camera>
      )}
      {f > tb + 4 ? <Big f={f} at={tb + 4} text="FIRST PITCH" x={1420} y={180} size={90} color={CREAM} /> : null}
    </>
  );
};

// S63 tip $100 untuk pelayan, "aku cuma pengusaha"
export const S63: React.FC<SP> = ({f, d, a}) => {
  const tt = a(288.2), tq = a(290.5);
  const bill = pr(f, tt, tt + 14, eo);
  const fl = [tq, tq + 9, tq + 20, tq + 34];
  const cam = camKeys(f, [[0, {x: 960, y: 500, z: 1.15}], [tq, {x: 900, y: 500, z: 1.05}], [d, {x: 900, y: 480, z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#3a2420">
        <Layer p={0.7}><W>
          <Room uid="s63" wall="#7a2a2a" floor="#3a2418" wains="#4a2a1a" y={860} stripe />
          {Array.from({length: 4}).map((_, i) => <Glow key={i} id={'s63g' + i} x={100 + i * 560} y={120} r={260} c="#ffcf7a" o={0.35} />)}
        </W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s63c" era="silk" x={760} y={1080} h={900} mouth={f > tq ? 'talk' : 'smile'} seed={4} pose={{armR: lerp(20, 60, bill), elbR: lerp(-60, -30, bill), handR: 'hold', propR: up('R', lerp(20, 60, bill), lerp(-60, -30, bill), <Bill x={0} y={30} s={0.6} />)}} />
          <Waiter f={f} uid="s63w" x={1240} y={1080} h={860} flip mouth={bill > 0.5 ? 'o' : 'neutral'} eyes={bill > 0.5 ? 'wide' : 'auto'} pose={{armR: 30, elbR: -100, foreFrontR: true}} />
          {R(500, 860, 900, 40, '#f4f0e6')}{R(520, 900, 860, 200, '#e8e0d0')}
          {f > tq ? [0, 1].map((i) => <PressCamera key={i} x={i ? 1820 : 120} y={560} s={1.3} flip={!!i} flash={clamp(1 - (f - fl[i * 2]) / 6) * (f >= fl[i * 2] ? 1 : 0)} />) : null}
        </W></Layer>
      </Camera>
      {f > tt + 6 ? <Big f={f} at={tt + 6} text="$100 TIP" x={1500} y={170} size={100} color={GOLD} /> : null}
      <Flash at={fl} d={5} o={0.5} />
      {f > a(291.3) ? <Quote f={f} at={a(291.3)} text={'"I\'m just a businessman."'} x={380} y={420} w={520} size={48} tail="r" /> : null}
    </>
  );
};

// S64 Depresi: antrean roti
export const S64: React.FC<SP> = ({f, d, a}) => {
  const cam = camKeys(f, [[0, {x: 700, y: 540, z: 1.1}], [d, {x: 1240, y: 540, z: 1.1}]], lin);
  return (
    <>
      <Camera cam={cam} bg="#8a8a8a">
        <Layer p={0.3}><W><Sky id="s64s" top="#7a7a80" bot="#c8c4c0" /><Skyline far y={600} c="#6a6a70" seed="s64" lit={0} /></W></Layer>
        <Layer p={1}><W>
          <Bricks x={-700} y={160} w={3320} h={760} c="#6a6060" id="s64b" />
          {R(-700, 920, 3320, 800, '#7a7470')}
          {Array.from({length: 9}).map((_, i) => <Worker key={i} f={f} uid={'s64w' + i} x={-200 + i * 300} y={1060 + (i % 2) * 10} h={800 - (i % 3) * 30} seed={i} mouth="frown" brow="sad" flip={i % 2 === 1}
            face={{hat: i % 3 === 0 ? 'newsboy' : i % 3 === 1 ? 'cap' : 'fedora', hatC: ['#5a5048', '#4a4a50', '#3a3a40'][i % 3], stubble: true}} outfit={{...OUT.worker, c1: ['#6a6050', '#5a5a60', '#4a4a44'][i % 3]}} />)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="THE GREAT DEPRESSION" sub="1930 · bread lines" />
    </>
  );
};

// S65 dapur umum gratis
export const S65: React.FC<SP> = ({f, d, a}) => {
  const tt = a(300.0);
  const cam = camKeys(f, [[0, {x: 960, y: 480, z: 1.2}], [d, {x: 960, y: 540, z: 1.0}]]);
  return (
    <>
      <Camera cam={cam} bg="#7a7470">
        <Layer p={0.6}><W>
          <Bricks x={-700} y={-300} w={3320} h={1200} c="#7a5a4a" id="s65b" />
          {R(260, 60, 1400, 230, '#f6f0e0', 6, 10)}
          <text x={960} y={150} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={78} fill={OL}>FREE SOUP · COFFEE & DONUTS</text>
          <text x={960} y={240} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={50} fill={RED}>FOR THE UNEMPLOYED</text>
        </W></Layer>
        <Layer p={1}><W>
          {R(-700, 900, 3320, 800, '#5a4a40')}
          {R(300, 700, 1320, 40, '#8a6a4a')}{R(320, 740, 1280, 200, '#6a4a30')}
          <SoupPot x={700} y={700} s={1.2} f={f} /><SoupPot x={1220} y={700} s={1.0} f={f + 30} />
          <Waiter f={f} uid="s65w" x={960} y={900} h={560} mouth="smile" pose={{armR: 50, elbR: -60, handR: 'hold', propR: up('R', 50, -60, P('M-40 0 L40 0 L30 40 L-30 40 Z', '#e8e0d0', 3))}} />
        </W></Layer>
        <Layer p={1.3}><W>
          {Array.from({length: 6}).map((_, i) => <Worker key={i} f={f} uid={'s65q' + i} x={-100 + i * 380} y={1500} h={900} seed={i + 3} mouth={f > tt ? 'smile' : 'neutral'} face={{hat: 'cap', hatC: '#5a5048', stubble: true}} />)}
        </W></Layer>
      </Camera>
      <Counter f={f} at={tt} from={0} to={3000} d={40} x={1580} y={380} size={120} suffix="+" />
      {f > a(301.9) ? <Big f={f} at={a(301.9)} text="NO QUESTIONS · NO CHARGE" x={960} y={860} size={60} color={CREAM} /> : null}
    </>
  );
};

// S66 Chicago: dermawan publik
export const S66: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={{x: 960, y: 540, z: 1 + f * 0.002}} bg="#2a1c2a">
      <Layer p={1}><W>
        <Backdrop id="s66b" c1="#e8c060" c2="#8a5a20" rays f={f} />
        <Capone f={f} uid="s66c" era="silk" x={960} y={1100} h={900} mouth="grin" pose={{armR: 150, elbR: -10, handR: 'open', armL: 150, elbL: -10, handL: 'open'}} />
      </W></Layer>
    </Camera>
    <Big f={f} at={a(305.4)} text="PUBLIC BENEFACTOR" x={960} y={200} size={110} color={CREAM} shadow="#8a5a20" />
  </>
);

// S67 Washington: musuh publik nomor satu
export const S67: React.FC<SP> = ({f, d, a}) => {
  const t1 = a(309.7);
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.0}], [t1, {x: 960, y: 420, z: 1.25}], [d, {x: 960, y: 400, z: 1.35}]]);
  const names = ['CAPONE, ALPHONSE', '', '', '', ''];
  return (
    <>
      <Camera cam={cam} bg="#1d1418" shake={f > t1 && f < t1 + 10 ? 10 : 0}>
        <Layer p={1}><W>
          <Backdrop id="s67b" c1="#3a3a44" c2="#101014" />
          <g transform="rotate(-2 960 540)">
            {R(560, 80, 800, 1000, '#f4ecd8', 6)}
            <text x={960} y={190} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={78} fill={OL}>PUBLIC ENEMIES</text>
            {Ln('M600 230 L1320 230', OL, 4)}
            {names.map((n, i) => <g key={i}><text x={620} y={320 + i * 120} fontFamily="Luckiest Guy" fontSize={64} fill={i === 0 ? RED : '#8a8070'}>{i + 1}.</text>{i === 0 && f > t1 ? <text x={700} y={320} fontFamily="Caveat" fontWeight={700} fontSize={72} fill={OL}>{n.slice(0, Math.floor((f - t1) / 1.2))}</text> : Ln(`M700 ${310 + i * 120} L1300 ${310 + i * 120}`, '#c8bca8', 4)}</g>)}
          </g>
        </W></Layer>
      </Camera>
      {f > t1 + 6 ? <Big f={f} at={t1 + 6} text="PUBLIC ENEMY No. 1" x={960} y={860} size={96} color={RED} shadow="#1d1820" /> : null}
    </>
  );
};

// S68 keduanya benar — terlalu terkenal untuk sembunyi
export const S68: React.FC<SP> = ({f, d, a}) => {
  const tf = a(314.5), tp = a(316.1);
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 500, z: 1.15}]]);
  return (
    <>
      <Camera cam={cam} bg="#1d1418">
        <Layer p={1}><W>
          {R(-700, -700, 1660, 2480, '#3a5a3a', 0)}{R(960, -700, 1660, 2480, '#5a1a24', 0)}
          <Capone f={f} uid="s68c" era="silk" x={960} y={1080} h={900} mouth={f > tp ? 'smile' : 'neutral'} brow={f > tf ? 'up' : 'neutral'} pose={{head: wob(f, 2, 4, 50)}} />
        </W></Layer>
      </Camera>
      <Newspaper f={f} at={2} head="HERO OF THE POOR" x={420} y={360} rot={-6} w={560} spin={false} />
      <Newspaper f={f} at={10} head="PUBLIC ENEMY No. 1" x={1500} y={360} rot={6} w={560} spin={false} />
      {f > a(311.6) && f < tf ? <Big f={f} at={a(311.6)} text="BOTH ARE TRUE" x={960} y={760} size={90} color={GOLD} /> : null}
      {f >= tf ? <Big f={f} at={tf} text="TOO FAMOUS TO HIDE" x={960} y={720} size={76} color={CREAM} /> : null}
      {f >= tp ? <Big f={f} at={tp} text="TOO PROUD TO TRY" x={960} y={840} size={76} color={GOLD} /> : null}
    </>
  );
};

// S69 Hotel Lexington, pintu tanpa nama
export const S69: React.FC<SP> = ({f, d, a}) => {
  const td = a(321.2);
  return (
    <>
      {f < td ? (
        <Camera cam={camKeys(f, [[0, {x: 960, y: 700, z: 1.0}], [td, {x: 960, y: 420, z: 1.2}]])} bg="#140c1e">
          <Layer p={0.2}><W><Sky id="s69s" top="#120a24" bot="#4a2a48" stars /></W></Layer>
          <Layer p={1}><W>
            <Building x={480} y={100} w={960} h={1300} c="#8a5a44" seed="s69" lit={0.6} cols={8} />
            {R(420, 140, 1080, 140, '#1d1820', 6, 10)}
            <text x={960} y={240} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={96} fill="#ffe6a0" stroke="#e8a040" strokeWidth={3}>LEXINGTON HOTEL</text>
            {R(-700, 1000, 3320, 600, '#3a3440')}
            <Car x={1500} y={1060} s={0.9} />
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={camKeys(f, [[td, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 480, z: 1.35}]])} bg="#3a2420">
          <Layer p={1}><W>
            <Room uid="s69r" wall="#7a3a34" floor="#4a2a1a" wains="#5a2a20" y={900} stripe />
            {P('M-700 1080 L760 900 L1160 900 L2620 1080 L2620 1780 L-700 1780 Z', '#8a2a2a', 0)}
            <CelBox x={720} y={260} w={480} h={640} c="#5a3420" />
            {R(760, 300, 400, 260, '#6a4028', 3)}{R(760, 600, 400, 260, '#6a4028', 3)}
            {R(880, 180, 160, 60, '#d8b860', 4, 8)}
            <circle cx={1160} cy={620} r={16} fill="#d8b860" stroke={OL} strokeWidth={3} />
            <Gangster f={f} uid="s69g" x={420} y={1060} h={820} seed={4} brow="angry" />
            <Gangster f={f} uid="s69h" x={1500} y={1060} h={820} seed={5} flip brow="angry" />
          </W></Layer>
        </Camera>
      )}
      {f > a(322.3) ? <Big f={f} at={a(322.3)} text="NO NAME" x={960} y={190} size={86} color={CREAM} /> : null}
    </>
  );
};

// S70 Cadillac berlapis baja dengan keterangan
export const S70: React.FC<SP> = ({f, d, a}) => {
  const ts = a(325.9), tg = a(327.2), tj = a(329.0), tt = a(331.6);
  const cam = camKeys(f, [[0, {x: 960, y: 640, z: 1.2}], [tj - 10, {x: 960, y: 620, z: 1.1}], [d, {x: 960, y: 560, z: 0.95}]]);
  const lbl = (x: number, y: number, t: number, txt: string, tx: number, ty: number) => {
    const [sx, sy] = scr(cam, tx, ty);
    return f >= t ? <NameLabel key={txt} f={f} at={t} x={x} y={y} tx={sx} ty={sy} name={txt} /> : null;
  };
  return (
    <>
      <Camera cam={cam} bg="#140c1e">
        <NightCity uid="s70" />
        <Layer p={1}><W>
          {R(-700, 960, 3320, 800, '#2a2430')}
          <StreetLamp x={300} y={970} id="s70l" />
          <Car x={960} y={960} s={1.6} armor c="#16161c" />
          {f >= tj ? Array.from({length: 4}).map((_, i) => <Silhouette key={i} x={-300 + i * 120} y={1000} s={0.8} c="#0c0810" o={pr(f, tj + i * 3, tj + i * 3 + 8)} />) : null}
          {f >= tt ? Array.from({length: 4}).map((_, i) => <Silhouette key={i} x={1850 + i * 120} y={1000} s={0.8} c="#0c0810" o={pr(f, tt + i * 3, tt + i * 3 + 8)} />) : null}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="CADILLAC V-8 · ARMORED" />
      {lbl(600, 170, ts, 'STEEL PLATE', 700, 860)}
      {lbl(1360, 170, tg, '1-INCH GLASS', 1040, 640)}
      {f >= tj ? <Big f={f} at={tj} text="WANT YOUR JOB" x={360} y={500} size={56} color={CREAM} rot={-4} /> : null}
      {f >= tt ? <Big f={f} at={tt} text="WANT YOUR TERRITORY" x={1560} y={500} size={56} color={CREAM} rot={4} /> : null}
    </>
  );
};

// S71 tujuh ton — hanya untuk makan malam
export const S71: React.FC<SP> = ({f, d, a}) => {
  const drop = pr(f, 0, 10, (t) => t * t);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1c2a" shake={f > 10 && f < 20 ? 18 : 0}>
        <Layer p={1}><W>
          <Backdrop id="s71b" c1="#4a3a4a" c2="#140c14" />
          {R(360, 880, 1200, 40, '#8a8a90', 4)}{P('M940 920 L980 920 L1010 1000 L910 1000 Z', '#6a6a70', 4)}
          <g transform={`translate(0 ${lerp(-900, 0, drop)})`}>
            <Car x={960} y={820} s={1.15} armor c="#16161c" />
            {P('M760 480 L1160 480 L1200 600 L720 600 Z', '#4a4a52')}<text x={960} y={572} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={80} fill={CREAM}>7 TONS</text>
          </g>
        </W></Layer>
      </Camera>
      {f > a(335.5) ? <Big f={f} at={a(335.5)} text="...JUST TO GO TO DINNER" x={960} y={170} size={74} color={GOLD} /> : null}
    </>
  );
};

// S72 berpakaian paling mencolok: jas sutra, cincin berlian, fedora abu mutiara
export const S72: React.FC<SP> = ({f, d, a}) => {
  const ts = a(339.5), tr = a(340.5), tf = a(342.7);
  const cam = camKeys(f, [[0, {x: 960, y: 560, z: 1.0}], [ts, {x: 900, y: 600, z: 1.15}], [tr, {x: 1000, y: 480, z: 2.0}], [tf, {x: 960, y: 260, z: 1.8}], [d, {x: 960, y: 250, z: 1.9}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a1c2a">
        <Layer p={0.5}><W><Backdrop id="s72b" c1="#7a5a8a" c2="#1d1020" dots /></W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s72c" era="silk" x={960} y={1080} h={940} mouth="smile" pose={{armR: 10, elbR: -120, handR: 'cigar', foreFrontR: true}} />
          {f > tr ? Array.from({length: 4}).map((_, i) => <path key={i} d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z" transform={`translate(${975 + Math.cos(i * 1.6 + f / 10) * 40} ${475 + Math.sin(i * 1.6 + f / 10) * 34}) scale(${0.3 + 0.4 * Math.abs(Math.sin(f / 6 + i))})`} fill="#ffffff" />) : null}
        </W></Layer>
      </Camera>
      {f < ts ? <><Big f={f} at={a(337.0)} text="LOUDER THAN" x={400} y={470} size={64} color={CREAM} /><Big f={f} at={a(337.2)} text="ANY MAN IN CHICAGO" x={400} y={550} size={58} color={CREAM} /></> : null}
      {f >= ts && f < tr ? <Big f={f} at={ts} text="SILK SUITS" x={1500} y={460} size={90} color={GOLD} /> : null}
      {f >= tr && f < tf ? <Big f={f} at={tr} text="DIAMOND RING" x={1500} y={420} size={90} color={GOLD} sub="the size of a marble" /> : null}
      {f >= tf ? <Big f={f} at={tf} text="PEARL-GREY FEDORA" x={1460} y={760} size={80} color={GOLD} /> : null}
    </>
  );
};

// S73 raja harus terlihat
export const S73: React.FC<SP> = ({f, d, a}) => {
  const tc = a(346.0);
  const crown = pr(f, tc - 6, tc + 8, eo);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 600, z: 1.0}], [d, {x: 960, y: 460, z: 1.2}]])} bg="#0c0810">
        <Layer p={1}><W>
          {R(-700, -700, 3320, 2480, '#140a14', 0)}
          {R(-700, 980, 3320, 800, '#2a0c14', 0)}
          <Spot x={960} w={760} o={0.4} id="s73s" />
          {P('M700 980 L700 380 C700 300 760 260 820 280 L960 200 L1100 280 C1160 260 1220 300 1220 380 L1220 980 Z', '#8a1a2a')}{P('M660 980 L660 700 L760 700 L760 980 Z M1160 980 L1160 700 L1260 700 L1260 980 Z', '#c8a040')}
          <Capone f={f} uid="s73c" era="silk" x={960} y={1050} h={860} mouth="grin" pose={{armL: 40, elbL: -20, armR: 40, elbR: -20, handL: 'open', handR: 'open'}} />
          <Crown x={960} y={lerp(-200, 230, crown)} s={0.55} r={wob(f, 1, 3, 40)} />
        </W></Layer>
      </Camera>
      {f > a(347.3) ? <><Big f={f} at={a(347.3)} text="THE WHOLE POINT" x={330} y={470} size={62} color={CREAM} /><Big f={f} at={a(347.5)} text="OF A KING" x={330} y={550} size={62} color={GOLD} /></> : null}
    </>
  );
};

// S74 ingat juga: terlihat membangunmu... dan akan menguburmu
export const S74: React.FC<SP> = ({f, d, a}) => {
  const tb = a(353.3);
  const fl = [a(350.3), a(350.7), a(351.1), a(352.3), a(352.6)];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 420, z: 1.5}], [d, {x: 960, y: 380, z: 1.9}]])} bg="#0c0810">
        <Layer p={1}><W>
          {R(-700, -700, 3320, 2480, '#140a14', 0)}
          <Spot x={960} w={760} o={0.4 * (1 - pr(f, tb, tb + 8))} id="s74s" />
          <Capone f={f} uid="s74c" era="silk" x={960} y={1050} h={860} mouth={f > tb ? 'frown' : 'smile'} brow={f > tb ? 'sad' : 'neutral'} />
        </W></Layer>
      </Camera>
      <Remember f={f} at={a(348.8)} x={1480} y={220} text="REMEMBER" />
      <Flash at={fl} d={5} o={0.7} />
      {f > a(350.3) && f < tb ? <Big f={f} at={a(350.3)} text="BUILT YOU" x={420} y={300} size={90} color={GOLD} /> : null}
      <Dim o={pr(f, tb, tb + 12) * 0.92} />
      {f > tb + 4 ? <Big f={f} at={tb + 4} text="...WILL BURY YOU" x={960} y={540} size={110} color={RED} shadow="#000" /> : null}
    </>
  );
};

// S75 jeda cepat: siapa yang lahir berikutnya? (ajakan komentar)
export const S75: React.FC<SP> = ({f, d, a}) => {
  const tc = a(357.3);
  const names = ['Napoleon', 'Cleopatra', 'Al Capone 2?', 'Genghis Khan', 'Houdini'];
  const typed = 'Napoleon!';
  const n = Math.round(clamp((f - tc - 10) / 24) * typed.length);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1 + f * 0.001}} bg="#1d1020">
        <Layer p={1}><W>
          <Backdrop id="s75b" c1="#3a2a5a" c2="#120a1a" dots />
          {Array.from({length: 5}).map((_, i) => <g key={i} opacity={0.75}><Silhouette x={360 + i * 300} y={1000} s={0.8} c="#2a1c3a" hat={i % 2 === 0} /><text x={360 + i * 300} y={480} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill={GOLD} opacity={0.6 + 0.4 * Math.sin(f / 8 + i)}>?</text></g>)}
        </W></Layer>
      </Camera>
      <div style={{position: 'absolute', left: 960, top: 210, transform: `translate(-50%,-50%) scale(${pop(f, 2, 10)})`, display: 'flex', alignItems: 'center', gap: 26}}>
        <div style={{display: 'flex', gap: 14}}><div style={{width: 34, height: 110, background: CREAM, border: `5px solid ${OL}`, borderRadius: 6}} /><div style={{width: 34, height: 110, background: CREAM, border: `5px solid ${OL}`, borderRadius: 6}} /></div>
        <div style={{fontFamily: FONT.title, fontSize: 110, color: CREAM, WebkitTextStroke: `7px ${OL}`, paintOrder: 'stroke fill'}}>QUICK PAUSE</div>
      </div>
      {f > a(355.9) ? <Big f={f} at={a(355.9)} text="WHO SHOULD BE BORN NEXT?" x={960} y={380} size={80} color={GOLD} /> : null}
      {f > tc ? (
        <div style={{position: 'absolute', left: 960, top: 640, transform: `translate(-50%,-50%) scale(${pop(f, tc, 10)})`, width: 980, background: CREAM, border: `6px solid ${OL}`, borderRadius: 24, padding: '20px 28px', boxShadow: '10px 10px 0 rgba(0,0,0,0.35)'}}>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 30, color: '#6a5a50'}}>Add a comment…</div>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 56, color: OL}}>{typed.slice(0, n)}<span style={{opacity: Math.floor(f / 8) % 2}}>|</span></div>
        </div>
      ) : null}
      {f > a(359.1) ? names.map((nm, i) => <div key={i} style={{position: 'absolute', left: 200 + i * 380, top: 820 - ((f - a(359.1) - i * 4) * 3), opacity: clamp((f - a(359.1) - i * 4) / 8) * (1 - clamp((f - a(359.1) - i * 4 - 50) / 20)), fontFamily: FONT.ui, fontWeight: 700, fontSize: 34, color: CREAM, background: 'rgba(29,24,32,0.8)', padding: '6px 16px', borderRadius: 30}}>{nm}</div>) : null}
    </>
  );
};
