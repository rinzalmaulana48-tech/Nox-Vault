// BAB X (NOMOR 85) · BAB XI (PALM ISLAND) · PENUTUP
import React from 'react';
import {Camera, Layer, W, camKeys, Tag, Big, Flash, Cross, NameLabel, Remember, Dim, pr, eo, io, lerp, wob, clamp, OL, CREAM, RED, GOLD, FONT, pop} from './kit';
import {Capone, Torrio, Guard, MaeOld, SonnyAdult, Gangster, OUT} from './chars';
import {Sky, Glow, Backdrop, Silhouette, Bulb, Bars, Cot, Broom, Envelope, Phone, Window, Palm, Photo, Calendar, Clock, Mirror, Ticket, Keys, Crown, Money, Car, Cards, Magazine, Spot, R, P, Ln} from './world';
import {SP, Room, scr} from './shot';
import {up, NightCity} from './shots1';

const lin = (t: number) => t;

// ---------- elemen bersama ----------
const CellWall: React.FC<{uid: string; tally?: number}> = ({uid, tally = 0}) => (
  <g>
    {R(-700, -700, 3320, 1600, '#7a7a80', 0)}
    {Array.from({length: 14}).map((_, i) => Ln(`M-700 ${-600 + i * 110} L2620 ${-600 + i * 110}`, '#6a6a70', 3))}
    {R(-700, 900, 3320, 800, '#4a4a52', 0)}
    {Array.from({length: tally}).map((_, i) => {
      const g = Math.floor(i / 5), k = i % 5;
      const x0 = 260 + (g % 6) * 120, y0 = 200 + Math.floor(g / 6) * 140;
      return k < 4 ? <path key={i} d={`M${x0 + k * 18} ${y0} L${x0 + k * 18 + 4} ${y0 + 90}`} stroke="#3a3a40" strokeWidth={6} strokeLinecap="round" />
        : <path key={i} d={`M${x0 - 14} ${y0 + 70} L${x0 + 80} ${y0 + 20}`} stroke="#3a3a40" strokeWidth={6} strokeLinecap="round" />;
    })}
  </g>
);

const Island: React.FC<{x: number; y: number; s?: number; c?: string; lit?: number}> = ({x, y, s = 1, c = '#3a3a48', lit = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-520 0 C-460 -90 -360 -140 -240 -160 L260 -170 C380 -150 470 -90 540 0 Z', c)}
    {R(-300, -330, 520, 170, shadeHex(c, 1.25), 4)}
    {Array.from({length: 9}).map((_, i) => R(-270 + i * 54, -300, 24, 34, lit ? '#f0c060' : shadeHex(c, 0.8), 2))}
    {Array.from({length: 9}).map((_, i) => R(-270 + i * 54, -240, 24, 34, lit ? '#f0c060' : shadeHex(c, 0.8), 2))}
    {R(260, -420, 50, 260, shadeHex(c, 1.35), 4)}{P('M250 -420 L320 -420 L300 -460 L270 -460 Z', shadeHex(c, 1.1), 3)}
    {lit ? <circle cx={285} cy={-440} r={18} fill="#fff0b0" /> : null}
  </g>
);
function shadeHex(c: string, k: number) {
  const n = parseInt(c.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, '0');
  return '#' + ch((n >> 16) & 255) + ch((n >> 8) & 255) + ch(n & 255);
}

const Water: React.FC<{y: number; c: string; f: number}> = ({y, c, f}) => (
  <g>
    {R(-700, y, 3320, 1500, c, 0)}
    {Array.from({length: 18}).map((_, i) => <path key={i} d={`M${-700 + ((i * 260 + f * 2) % 3320)} ${y + 40 + (i % 5) * 70} q 30 -14 60 0`} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={4} />)}
  </g>
);

const Launch: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => (
  <g transform={`translate(${x} ${y + wob(f, 1, 5, 50)}) rotate(${wob(f, 2, 2, 60)}) scale(${s})`}>
    {P('M-200 -20 L200 -20 L160 40 L-170 40 Z', '#2a2a34')}
    {R(-90, -90, 160, 70, '#d8d4cc', 4)}{R(-70, -76, 40, 30, '#9ab8c8', 2)}{R(-10, -76, 40, 30, '#9ab8c8', 2)}
    {R(60, -130, 16, 110, '#4a4a52', 3)}
  </g>
);

const Armchair: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = '#7a4a3a'}) => (
  <g>
    {R(x - 190, y - 520, 380, 420, c, 6, 40)}
    {R(x - 230, y - 260, 90, 260, shadeHex(c, 0.85), 5, 20)}{R(x + 140, y - 260, 90, 260, shadeHex(c, 0.85), 5, 20)}
    {R(x - 170, y - 160, 340, 110, shadeHex(c, 1.1), 5, 16)}
  </g>
);

// teks daftar yang dicoret
const StrikeList: React.FC<{f: number; items: [number, string, number?][]; x: number; y: number}> = ({f, items, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {items.map(([t, s, tx], i) => f >= t ? (
      <div key={i} style={{position: 'relative', fontFamily: FONT.title, fontSize: 68, color: CREAM, WebkitTextStroke: `6px ${OL}`, paintOrder: 'stroke fill', marginBottom: 14, transform: `scale(${pop(f, t, 8)})`, transformOrigin: 'left center'}}>
        {s}
        {tx !== undefined && f >= tx ? <div style={{position: 'absolute', left: -10, top: '50%', height: 12, width: `${pr(f, tx, tx + 8, eo) * 105}%`, background: RED, border: `3px solid ${OL}`, borderRadius: 6}} /> : null}
      </div>
    ) : null)}
  </div>
);

// ================= BAB X =================
// S96 Atlanta: jas diambil, nama diambil, diberi nomor
export const S96: React.FC<SP> = ({f, d, a}) => {
  const ts = a(467.1), tn = a(468.0), tg = a(469.3);
  const sw = f >= ts;
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 520, z: 1.0}], [d, {x: 960, y: 500, z: 1.1}]])} bg="#5a5a60">
        <Layer p={0.6}><W>
          {R(-700, -700, 3320, 2480, '#9a9aa0', 0)}
          {Array.from({length: 10}).map((_, i) => <g key={i}>{Ln(`M560 ${120 + i * 80} L1360 ${120 + i * 80}`, '#5a5a62', i % 2 ? 3 : 6)}{i % 2 === 0 ? <text x={540} y={132 + i * 80} textAnchor="end" fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#3a3a42">{`${7 - i / 2}'`}</text> : null}</g>)}
          {R(-700, 960, 3320, 700, '#5a5a62')}
        </W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s96c" era={sw ? 'prisonAtl' : 'silk'} hat={!sw} cigar={!sw} x={960} y={1060} h={880} mouth={sw ? 'frown' : 'neutral'} brow={sw ? 'sad' : 'neutral'} />
          {f >= tg ? <g transform={`translate(960 ${lerp(1240, 690, pr(f, tg, tg + 10, eo))})`}>{R(-210, -70, 420, 140, '#1d1820', 5, 8)}<text x={0} y={24} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={72} fill={CREAM}>40886</text></g> : null}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="ATLANTA FEDERAL PENITENTIARY" sub="1932" />
      <Flash at={[ts]} d={6} o={0.7} />
      <StrikeList f={f} x={1380} y={250} items={[[ts, 'SUITS', ts + 6], [tn, 'NAME', tn + 6]]} />
    </>
  );
};

// S97 40886 — ingat — menjadi lebih pendek
export const S97: React.FC<SP> = ({f, d, a}) => {
  const ts = a(474.6);
  const digits = '40886'.split('');
  const k = pr(f, ts, ts + 26, io);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1 + f * 0.0015}} bg="#2a2a30">
        <Layer p={1}><W>
          <Backdrop id="s97b" c1="#5a5a64" c2="#141418" />
          <g transform={`translate(960 520) scale(${pop(f, 0, 10)})`}>
            {R(lerp(-460, -190, k), -150, lerp(920, 380, k), 300, '#1d1820', 8, 16)}
            {digits.map((c, i) => {
              const drop = clamp(k * 5 - i);
              return <text key={i} x={-320 + i * 160} y={60 + drop * drop * 900} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={200} fill={CREAM} opacity={1 - drop} transform={`rotate(${drop * (i % 2 ? 30 : -30)} ${-320 + i * 160} 0)`}>{c}</text>;
            })}
            {k > 0.8 ? <text x={0} y={70} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={200} fill={GOLD} opacity={pr(f, ts + 20, ts + 28)}>??</text> : null}
          </g>
        </W></Layer>
      </Camera>
      <Big f={f} at={2} text="PRISONER" x={960} y={200} size={80} color={CREAM} />
      <Remember f={f} at={a(473.6)} x={1500} y={760} text="REMEMBER IT" size={70} rot={-8} />
      {f > ts ? <Big f={f} at={ts + 4} text="IT GETS SHORTER" x={500} y={790} size={64} color={GOLD} rot={-4} /> : null}
    </>
  );
};

// S98 1934: perahu ke batu karang di Teluk San Francisco
export const S98: React.FC<SP> = ({f, d, a}) => {
  const tf = a(480.3);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 860, y: 540, z: 1.0}], [d, {x: 1120, y: 520, z: 1.1}]], lin)} bg="#8a98a8">
        <Layer p={0.2}><W><Sky id="s98s" top="#7a8a9a" bot="#c8ccd0" /></W></Layer>
        <Layer p={0.5}><W>
          {P('M-700 640 L-300 560 L0 600 L300 540 L600 610 L-700 700 Z', '#8a96a2', 0)}
          <Island x={1500} y={690} s={0.9} c="#4a4e5a" />
        </W></Layer>
        <Layer p={1}><W>
          <Water y={700} c="#4a6a7a" f={f} />
          <Launch x={lerp(-100, 900, pr(f, 0, d, lin))} y={780} f={f} s={1.1} />
          {Array.from({length: 4}).map((_, i) => <ellipse key={i} cx={((i * 700 + f * 1.5) % 3000) - 700} cy={620 + i * 30} rx={500} ry={50} fill="#e8ecf0" opacity={0.35} />)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={a(476.9)} text="SAN FRANCISCO BAY" sub="1934" />
      {f > tf ? <Big f={f} at={tf} text="FOR MEN THE COUNTRY WANTS TO FORGET" x={960} y={180} size={62} color={CREAM} /> : null}
    </>
  );
};

// S99 ALCATRAZ — nomor 85
export const S99: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={{x: 960, y: 560, z: 1.0 + f * 0.002}} bg="#2a2a3a">
      <Layer p={0.2}><W><Sky id="s99s" top="#1d1d30" bot="#5a5a70" /></W></Layer>
      <Layer p={1}><W>
        <Island x={960} y={900} s={1.25} c="#2a2a38" lit={1} />
        <Water y={900} c="#2a3a4a" f={f} />
        <path d="M1316 340 L1700 0 L1900 140 Z" fill="#fff0b0" opacity={0.15 + 0.1 * Math.sin(f / 6)} />
      </W></Layer>
    </Camera>
    <Big f={f} at={a(483.5)} text="ALCATRAZ" x={960} y={230} size={170} color={CREAM} shadow="#1d1820" />
    {f > a(484.9) ? <Remember f={f} at={a(484.9)} x={960} y={500} text="NUMBER 85" size={96} rot={-5} /> : null}
  </>
);

// S100 hening ~11 detik: pintu sel menutup, waktu berlalu (turus di dinding)
export const S100: React.FC<SP> = ({f, d, a}) => {
  const tc = a(486.6);
  const door = pr(f, 4, tc, (t) => t * t);
  const tally = Math.floor(pr(f, a(488.0), a(495.6), lin) * 34);
  const sun = pr(f, a(487.5), d, lin);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tc + 10, {x: 960, y: 540, z: 1.0}], [d, {x: 900, y: 520, z: 1.25}]])} bg="#2a2a30" shake={f > tc && f < tc + 10 ? 14 : 0}>
        <Layer p={0.6}><W>
          <CellWall uid="s100" tally={tally} />
          <Window id="s100w" x={1180} y={110} w={160} h={130} sky="#c8d8e8" bars />
          <path d={`M${1180 + sun * -400} 920 L${1340 + sun * -400} 920 L${1420 + sun * -500} 1100 L${1220 + sun * -500} 1100 Z`} fill="#f0e8c0" opacity={0.25} />
          <Cot x={1250} y={900} w={560} />
        </W></Layer>
        <Layer p={1}><W>
          <Capone f={f} uid="s100c" era="prisonAlc" x={700} y={1010} h={860} mouth="frown" brow="sad" eyes="open" look={f > a(491) ? -1 : 0} pose={{head: wob(f, 1, 2, 120) + pr(f, a(492), a(495)) * 8}} />
        </W></Layer>
        <Layer p={1.4}><W>
          <g transform={`translate(${lerp(2600, 0, door)} 0)`}><Bars x={-300} y={-500} w={2520} h={2200} n={12} /></g>
        </W></Layer>
      </Camera>
      <Dim o={(1 - pr(f, 0, 6)) * 0.9} />
    </>
  );
};

// S101 tak ada amplop, tak ada telepon — hanya sel, sapu, dan sunyi
export const S101: React.FC<SP> = ({f, d, a}) => {
  const tj = a(500.9);
  return (
    <>
      {f < tj ? (
        <Camera cam={{x: 960, y: 540, z: 1.0 + f * 0.002}} bg="#1d1d24">
          <Layer p={1}><W>
            <Backdrop id="s101b" c1="#3a3a48" c2="#101014" />
            <circle cx={620} cy={520} r={240} fill="#5a5a6a" opacity={0.5} /><circle cx={1300} cy={520} r={240} fill="#5a5a6a" opacity={0.5} />
            <g transform={`translate(620 520) scale(${pop(f, a(497.2), 10)})`}><Envelope x={0} y={0} s={2.2} r={-6} /></g>
            {f > a(499.0) ? <g transform={`translate(1300 520) scale(${pop(f, a(499.0), 10)})`}><Phone x={0} y={60} s={1.6} /></g> : null}
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={camKeys(f, [[tj, {x: 960, y: 540, z: 1.05}], [d, {x: 960, y: 560, z: 1.18}]])} bg="#2a2a30">
          <Layer p={0.6}><W><CellWall uid="s101" tally={34} /><Cot x={1300} y={900} w={520} /><Bulb x={960} y={-200} id="s101l" len={300} /></W></Layer>
          <Layer p={1}><W>
            <Capone f={f} uid="s101c" era="prisonAlc" x={760} y={1020} h={860} mouth="frown" brow="sad" eyes="open" pose={{head: wob(f, 1, 2, 140)}} />
            {f > a(502.8) ? <g transform={`translate(1000 ${1000}) scale(${pop(f, a(502.8), 10)})`}><Broom x={0} y={0} s={1.3} r={-12} /></g> : null}
          </W></Layer>
        </Camera>
      )}
      {f < tj ? <Cross f={f} at={a(497.7)} x={620} y={520} s={240} /> : null}
      {f < tj ? <Cross f={f} at={a(499.8)} x={1300} y={520} s={240} /> : null}
      {f < tj ? <Big f={f} at={a(497.0)} text="NO ENVELOPES. NO CALLS." x={960} y={170} size={74} color={CREAM} /> : null}
      {f >= tj ? <StrikeList f={f} x={1340} y={160} items={[[a(501.6), 'A CELL'], [a(502.8), 'A BROOM'], [a(504.0), 'SILENCE']]} /> : null}
      <Dim o={pr(f, a(504.0), d) * 0.45} />
    </>
  );
};

// S102 sesuatu yang lain ikut ke batu karang — tertidur 20 tahun sejak Brooklyn
export const S102: React.FC<SP> = ({f, d, a}) => {
  const tb = a(509.1), ty = a(512.4);
  const g = pr(f, 0, d, lin);
  const tendrils = ['M-200 1200 C 100 1000 200 1100 420 900 S 600 640 520 420', 'M300 1300 C 400 1100 600 1150 640 960 S 820 760 700 560', 'M2100 1200 C 1800 1050 1700 1150 1500 960 S 1300 700 1200 520', 'M1700 1300 C 1500 1150 1400 1150 1250 1000'];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 560, z: 1.0}], [d, {x: 960, y: 580, z: 1.12}]])} bg="#141018">
        <Layer p={0.6}><W><CellWall uid="s102" tally={34} /><rect x={-700} y={-700} width={3320} height={2480} fill="#0c0810" opacity={0.55} /></W></Layer>
        <Layer p={1}><W>
          {tendrils.map((t, i) => <path key={i} d={t} fill="none" stroke="#3e1042" strokeWidth={70 - i * 8} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp(g * 1.4 - i * 0.12)} 1`} opacity={0.9} />)}
          <Capone f={f} uid="s102c" era="prisonAlc" x={960} y={1060} h={860} mouth="frown" brow="sad" eyes="open" pose={{head: wob(f, 1, 2, 140)}} />
          {f > tb ? <g transform={`translate(420 380) scale(${pop(f, tb, 10)})`}>
            <Photo x={0} y={0} w={300} h={340} r={-6} id="s102p" caption="BROOKLYN" sepia>
              <rect x={-150} y={-170} width={300} height={340} fill="#c8b090" />
              <Capone f={0} uid="s102t" era="teen" x={0} y={560} h={760} mouth="grin" />
            </Photo>
          </g> : null}
        </W></Layer>
      </Camera>
      <Big f={f} at={a(505.5)} text="SOMETHING ELSE FOLLOWED YOU" x={1110} y={110} size={62} color={CREAM} />
      {f > ty ? <Big f={f} at={ty} text="20 YEARS ASLEEP" x={1440} y={700} size={76} color={GOLD} rot={-4} /> : null}
    </>
  );
};

// S103 sekarang bangun: ingatan (berkeping), keseimbangan, pikiran
export const S103: React.FC<SP> = ({f, d, a}) => {
  const tw = a(514.1), tm = a(515.8), tp = a(517.0), tb = a(518.6), tmd = a(520.1);
  const crack = pr(f, tp, tp + 18, eo);
  const tilt = f > tb ? Math.sin((f - tb) / 9) * 7 * pr(f, tb, tb + 10) : 0;
  const mems: [number, number, number, React.ReactNode][] = [
    [520, 330, -6, <><rect x={-110} y={-130} width={220} height={260} fill="#d8c0a0" /><circle cx={0} cy={-10} r={60} fill="#e8c0a0" /></>],
    [1400, 300, 5, <><rect x={-110} y={-130} width={220} height={260} fill="#c8d0a0" />{R(-60, -20, 120, 80, '#4a6a3a', 3)}</>],
    [1460, 640, -4, <><rect x={-110} y={-130} width={220} height={260} fill="#a8b8c8" /><circle cx={-30} cy={0} r={40} fill="#e8c0a0" /><circle cx={40} cy={10} r={30} fill="#e8c0a0" /></>],
  ];
  return (
    <>
      <Camera cam={{...camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 540, z: 1.1}]]), r: tilt * 0.4}} bg="#141018">
        <Layer p={0.6}><W><CellWall uid="s103" tally={34} /><rect x={-700} y={-700} width={3320} height={2480} fill="#0c0810" opacity={0.6} /></W></Layer>
        <Layer p={1}><W>
          {f > tw ? <g opacity={pr(f, tw, tw + 8)}>{[-60, 60].map((dx) => <ellipse key={dx} cx={260 + dx} cy={180} rx={40} ry={lerp(2, 14, pr(f, tw, tw + 10))} fill="#d8c040" />)}</g> : null}
          {mems.map(([x, y, r, ch], i) => {
            if (f < tm) return null;
            const s = pop(f, tm + i * 4, 8);
            return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              {[0, 1].map((h) => <g key={h} transform={`translate(${(h ? 1 : -1) * crack * 90} ${crack * crack * 400}) rotate(${(h ? 1 : -1) * crack * 25})`}>
                <defs><clipPath id={`s103m${i}${h}`}><rect x={h ? 0 : -200} y={-200} width={200} height={400} /></clipPath></defs>
                <g clipPath={`url(#s103m${i}${h})`} opacity={1 - crack * 0.6}><Photo x={0} y={0} w={220} h={260} r={r} id={`s103p${i}${h}`}>{ch}</Photo></g>
              </g>)}
            </g>;
          })}
          <g opacity={1 - pr(f, tmd, tmd + 30) * 0.55}>
            <Capone f={f} uid="s103c" era="prisonAlc" x={960} y={1020} h={860} tilt={tilt} mouth={f > tmd ? 'o' : 'frown'} brow="sad" eyes={f > tb ? 'wide' : 'open'} />
          </g>
        </W></Layer>
      </Camera>
      <StrikeList f={f} x={80} y={420} items={[[tm, 'MEMORY', tp], [tb, 'BALANCE', tb + 14], [tmd, 'MIND', tmd + 14]]} />
      {f > tw && f < tm ? <Big f={f} at={tw} text="IT'S AWAKE NOW" x={960} y={170} size={86} color={RED} shadow="#0c0810" /> : null}
      <Dim o={pr(f, tmd, d) * 0.4} />
    </>
  );
};

// S104 penjaga melihat pria paling ditakuti menyapu lorong yang sama dua kali
export const S104: React.FC<SP> = ({f, d, a}) => {
  const t1 = a(523.2), t2 = a(524.4), t3 = a(525.6), tg = a(525.7);
  const back = f >= t2;
  const x = f < t2 ? lerp(380, 1180, pr(f, t1 - 20, t2, io)) : lerp(1180, 420, pr(f, t2, t3 + 10, io));
  const sw = Math.sin(f / 4) * 12;
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 900, y: 540, z: 1.0}], [d, {x: 860, y: 540, z: 1.06}]])} bg="#3a3a42">
        <Layer p={0.6}><W>
          {R(-700, -700, 3320, 2480, '#6a6a72', 0)}
          {[0, 1].map((t) => <g key={t}>
            {Array.from({length: 9}).map((_, i) => <g key={i}>{R(-560 + i * 400, -120 + t * 470, 300, 380, '#2a2a30', 4)}<Bars x={-540 + i * 400} y={-120 + t * 470} w={260} h={380} n={7} c="#4a4a52" /></g>)}
            {R(-700, 260 + t * 470, 3320, 34, '#8a8a92', 4)}
          </g>)}
          {R(-700, 920, 3320, 800, '#7a7a82', 0)}
        </W></Layer>
        <Layer p={1}><W>
          {f > tg ? [[x - 300, 0.3], [x + 260, 0.25], [x - 520, 0.2]].map(([gx, o], i) => <Silhouette key={i} x={gx} y={1060} s={0.85} c="#d8e0f0" o={(o as number) * pr(f, tg + i * 6, tg + i * 6 + 14)} hat={i !== 1} />) : null}
          <Capone f={f} uid="s104c" era="prisonAlc" x={x} y={1060} h={820} mouth={f > tg ? 'talk' : 'frown'} brow="sad" eyes="open"
            pose={{armR: 24, elbR: -40, handR: 'hold', foreFrontR: true, propR: up('R', 24, -40, <Broom x={0} y={520} s={2.2} r={sw} />, 0, 0), armL: 12, elbL: -10}} />
          <Guard f={f} uid="s104g" x={1700} y={1080} h={860} flip mouth="neutral" brow="up" seed={2} />
          <Guard f={f} uid="s104h" x={1960} y={1090} h={840} flip mouth={f > tg ? 'o' : 'neutral'} seed={4} />
        </W></Layer>
      </Camera>
      <Big f={f} at={a(521.6)} text="THE MOST FEARED MAN IN AMERICA" x={960} y={150} size={64} color={CREAM} />
      {back ? <Big f={f} at={t2} text="...TWICE" x={1200} y={300} size={70} color={GOLD} rot={-5} /> : null}
    </>
  );
};

// S105 1939 — pemerintah melepaskan sisa dirimu pulang
export const S105: React.FC<SP> = ({f, d, a}) => {
  const to = a(529.6);
  const op = pr(f, to - 6, to + 54, io);
  const walk = pr(f, to + 10, d, lin);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 520, z: 1.12}]])} bg="#2a2a30">
        <Layer p={0.6}><W>
          {R(-700, -700, 3320, 2480, '#5a5a62', 0)}
          {R(560, 120, 800, 820, '#fff6dc', 0)}
          <Glow id="s105g" x={960} y={520} r={600} c="#fff0c0" o={0.6} />
          {R(-700, 940, 3320, 800, '#4a4a52', 0)}
        </W></Layer>
        <Layer p={1}><W>
          <g opacity={lerp(1, 0.55, walk)}>
            <Capone f={f} uid="s105c" era="prisonAlc" x={960} y={lerp(1060, 980, walk)} h={lerp(820, 600, walk)} mouth="frown" brow="sad" eyes="open" />
          </g>
          <g transform={`translate(${-op * 420} 0)`}><Bars x={560} y={100} w={400} h={900} n={6} /></g>
          <g transform={`translate(${op * 420} 0)`}><Bars x={960} y={100} w={400} h={900} n={6} /></g>
          {R(520, 60, 880, 60, '#3a3a42', 5)}
        </W></Layer>
      </Camera>
      <Big f={f} at={a(528.3)} text="1939" x={960} y={150} size={120} color={CREAM} shadow="#1d1820" />
      {f > a(530.5) ? <Big f={f} at={a(530.5)} text="WHAT IS LEFT OF YOU" x={960} y={290} size={56} color={GOLD} /> : null}
    </>
  );
};

// ================= BAB XI =================
// S106 rumah besar di Florida
export const S106: React.FC<SP> = ({f, d, a}) => {
  const tq = a(535.7);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tq, {x: 980, y: 540, z: 1.06}], [d, {x: 1080, y: 500, z: 1.35}]])} bg="#f0c890">
        <Layer p={0.2}><W><Sky id="s106s" top="#7ab0d8" bot="#f8dca8" /><circle cx={1560} cy={160} r={80} fill="#fff4c8" /></W></Layer>
        <Layer p={0.5}><W><Water y={760} c="#4a9ab0" f={f} /></W></Layer>
        <Layer p={1}><W>
          {R(-700, 840, 3320, 800, '#c8b888', 0)}
          {R(560, 360, 1000, 500, '#f6f0e4', 6)}
          {P('M520 370 L1060 180 L1600 370 Z', '#c8603a')}
          {Array.from({length: 4}).map((_, i) => <g key={i}>{R(620 + i * 240, 440, 120, 150, '#7ab0c8', 4, 50)}{R(620 + i * 240, 660, 120, 150, '#7ab0c8', 4)}</g>)}
          {R(1000, 660, 120, 200, '#8a5a3a', 4)}
          <Palm x={360} y={880} s={1.1} f={f} /><Palm x={1760} y={880} s={1.2} f={f + 20} /><Palm x={1960} y={900} s={0.9} f={f + 40} />
        </W></Layer>
      </Camera>
      <Tag f={f} at={8} text="PALM ISLAND · MIAMI BEACH" sub="Florida" />
      {f > tq ? <Big f={f} at={tq} text="QUIET ROOMS" x={500} y={200} size={80} color={CREAM} shadow="#8a5a3a" /> : null}
    </>
  );
};

// S107 Mae tetap tinggal; Sonny berkunjung — kadang dikenali, kadang tidak
export const S107: React.FC<SP> = ({f, d, a}) => {
  const tm = a(537.3), ta = a(538.4), ts = a(540.1), tq = a(542.6);
  const sx = lerp(2300, 1500, pr(f, ts - 6, ts + 24, eo));
  const flick = f > tq ? (Math.floor((f - tq) / 3) % 2 === 0 || f > tq + 18) : false;
  const cam = camKeys(f, [[0, {x: 900, y: 540, z: 1.05}], [ts, {x: 960, y: 540, z: 1.0}], [d, {x: 1000, y: 520, z: 1.05}]]);
  return (
    <>
      <Camera cam={cam} bg="#e8c8a0">
        <Layer p={0.7}><W>
          <Room uid="s107" wall="#e0c8a8" floor="#a07858" wains="#c8a888" y={900} plank={false} />
          <Window id="s107w" x={1200} y={120} w={400} h={460} sky="#f4c890" frame="#f0ece4">
            {R(1200, 380, 400, 200, '#5a9ab0', 0)}<Palm x={1300} y={620} s={0.55} f={f} />
          </Window>
        </W></Layer>
        <Layer p={1}><W>
          <Armchair x={1120} y={1000} />
          <Capone f={f} uid="s107c" era="old" x={760} y={1080} h={860} mouth="neutral" brow="sad" eyes="open" look={f > ts ? 1 : 0} pose={{head: wob(f, 1, 2, 120)}} />
          <MaeOld f={f} uid="s107m" x={420} y={1080} h={860} mouth="smile" brow="sad" pose={{armL: 30, elbL: -40, foreFrontL: true}} />
          <SonnyAdult f={f} uid="s107s" x={sx} y={1080} h={900} flip mouth={f > tq ? 'frown' : 'smile'} brow={f > tq ? 'sad' : 'neutral'} pose={{armR: 40, elbR: -20, handR: 'open'}} />
        </W></Layer>
      </Camera>
      {(() => { const [mx, my] = scr(cam, 420, 1080 - 0.89 * 860); return <NameLabel f={f} at={tm} x={mx} y={my - 90} name="MAE" />; })()}
      {f > ta && f < ts ? <Big f={f} at={ta} text="SHE ALWAYS STAYS" x={1240} y={170} size={74} color={CREAM} shadow="#8a5a3a" /> : null}
      {f > ts ? (() => { const [sx2, sy2] = scr(cam, sx, 1080 - 0.89 * 900); return <NameLabel f={f} at={ts + 6} x={sx2} y={sy2 - 90} name={flick ? '???' : 'SONNY'} sub={flick ? '' : 'his son'} />; })() : null}
    </>
  );
};

// S108 memancing di dermaga, main kartu dengan orang yang membiarkanmu menang
export const S108: React.FC<SP> = ({f, d, a}) => {
  const tc = a(545.4), tw = a(547.1);
  return (
    <>
      {f < tc ? (
        <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tc, {x: 920, y: 540, z: 1.08}]])} bg="#f0c890">
          <Layer p={0.2}><W><Sky id="s108s" top="#f0a870" bot="#f8dca8" /><circle cx={1400} cy={600} r={110} fill="#fff0b0" /></W></Layer>
          <Layer p={1}><W>
            <Water y={700} c="#5a8aa0" f={f} />
            {R(-700, 860, 1700, 50, '#8a5a3a', 5)}{Array.from({length: 6}).map((_, i) => R(-600 + i * 300, 900, 30, 400, '#6a4028', 3))}
            <Capone f={f} uid="s108c" era="old" x={620} y={880} h={760} mouth="neutral" eyes="half" pose={{armR: 60, elbR: -30, handR: 'fist', foreFrontR: true}} />
            <path d="M826 476 L1080 300" stroke="#6a4028" strokeWidth={12} strokeLinecap="round" />
            <path d={`M1080 300 Q 1220 ${300 + wob(f, 1, 10, 50)} 1330 ${560 + wob(f, 2, 8, 60)}`} fill="none" stroke={OL} strokeWidth={3} />
            <path d={`M1330 ${560 + wob(f, 2, 8, 60)} L1330 ${760 + wob(f, 3, 6, 40)}`} stroke="#e8e8e8" strokeWidth={2} />
            <circle cx={1330} cy={760 + wob(f, 3, 6, 40)} r={10} fill={RED} stroke={OL} strokeWidth={3} />
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={camKeys(f, [[tc, {x: 960, y: 560, z: 1.0}], [d, {x: 960, y: 540, z: 1.1}]])} bg="#3a2a20">
          <Layer p={0.7}><W><Room uid="s108r" wall="#c8a888" floor="#7a5a40" wains="#a88868" y={900} plank={false} /></W></Layer>
          <Layer p={1}><W>
            <Capone f={f} uid="s108d" era="old" x={960} y={1100} h={800} mouth={f > tw ? 'grin' : 'neutral'} eyes={f > tw ? 'auto' : 'half'} />
            <Gangster f={f} uid="s108g1" x={480} y={1120} h={780} seed={3} mouth="smile" eyes={f > tw - 10 && f < tw + 10 ? 'closed' : 'auto'} outfit={OUT.dark} />
            <Gangster f={f} uid="s108g2" x={1440} y={1120} h={780} seed={6} flip mouth="smile" outfit={OUT.dark} />
            <ellipse cx={960} cy={820} rx={760} ry={120} fill="#2e6a4a" stroke={OL} strokeWidth={6} />
            <Cards x={960} y={720} s={1.0} />
            {f > tw ? Array.from({length: 6}).map((_, i) => <circle key={i} cx={lerp(500 + i * 40, 900 + i * 18, pr(f, tw, tw + 14, eo))} cy={820 - i * 10} r={24} fill={i % 2 ? RED : CREAM} stroke={OL} strokeWidth={3} />) : null}
          </W></Layer>
        </Camera>
      )}
      {f >= tc && f > tw ? <Big f={f} at={tw} text="YOU WIN!" x={960} y={180} size={96} color={GOLD} /> : null}
    </>
  );
};

// S109 cermin: wajah dengan bekas luka — "perang di Prancis"
export const S109: React.FC<SP> = ({f, d, a}) => {
  const tsc = a(549.4), tfr = a(551.0), te = a(553.9);
  const fade = pr(f, te, te + 18);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 1100, y: 480, z: 1.2}], [d, {x: 1080, y: 460, z: 1.3}]])} bg="#3a2a2a">
        <Layer p={0.7}><W><Room uid="s109" wall="#8a6a5a" floor="#5a4030" wains="#6a5040" y={920} plank={false} /></W></Layer>
        <Layer p={1}><W>
          <Mirror x={1300} y={440} w={460} h={600} id="s109m">
            <rect x={1000} y={100} width={600} height={700} fill="#9ab0b8" />
            <Capone f={f} uid="s109r" era="old" scars x={1300} y={1690} h={1420} mouth="frown" brow="sad" eyes="open" />
          </Mirror>
          <Capone f={f} uid="s109c" era="old" x={600} y={1120} h={900} mouth="frown" brow="sad" eyes="open" look={1} pose={{head: 4}} />
        </W></Layer>
      </Camera>
      {f > tsc ? <NameLabel f={f} at={tsc} x={1700} y={200} tx={1300} ty={430} name="THE SCARS" /> : null}
      {f > tfr ? <div style={{position: 'absolute', left: 120, top: 120, opacity: 1 - fade}}>
        <div style={{fontFamily: FONT.title, fontSize: 56, color: CREAM, WebkitTextStroke: `6px ${OL}`, paintOrder: 'stroke fill', transform: `scale(${pop(f, tfr, 8)})`, transformOrigin: 'left'}}>THE STORY: <span style={{color: GOLD}}>"A WAR IN FRANCE"</span></div>
        {f > a(552.1) ? <div style={{fontFamily: FONT.title, fontSize: 56, color: CREAM, WebkitTextStroke: `6px ${OL}`, paintOrder: 'stroke fill', marginTop: 10, transform: `scale(${pop(f, a(552.1), 8)})`, transformOrigin: 'left'}}>THE TRUTH: <span style={{color: RED}}>A BROOKLYN BAR</span></div> : null}
      </div> : null}
      {f > te + 16 ? <Big f={f} at={te + 16} text="EITHER WAY... FORGOTTEN" x={560} y={180} size={60} color={CREAM} /> : null}
    </>
  );
};

// S110 25 Januari 1947 — delapan hari setelah ulang tahun ke-48 — jantung berhenti
export const S110: React.FC<SP> = ({f, d, a}) => {
  const tb = a(560.5), th = a(563.4), tst = a(563.8);
  const W2 = 1920;
  const pts: string[] = [];
  for (let x = 0; x <= W2; x += 8) {
    const phase = (x + f * 12) % 360;
    const beat = f < tst ? (phase > 160 && phase < 200 ? Math.sin(((phase - 160) / 40) * Math.PI * 2) * -110 : 0) : 0;
    const alive = x < W2 * (1 - pr(f, tst, tst + 20, lin)) || f < tst;
    pts.push(`${x},${alive ? beat : 0}`);
  }
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 520, z: 1.1}]])} bg="#1d1418">
        <Layer p={1}><W>
          <Backdrop id="s110b" c1="#4a3040" c2="#100810" />
          <g transform={`translate(0 ${lerp(-600, 0, pr(f, 0, 12, eo))})`}><Calendar x={1360} y={420} s={1.2} month="JANUARY" day="25" year="1947" r={4} /></g>
          {f > tb ? <g transform={`translate(520 420) scale(${pop(f, tb, 10)})`}>
            {R(-170, -60, 340, 160, '#f6e0e8', 5, 16)}{R(-170, -60, 340, 40, '#e88aa8', 4, 16)}
            {[-90, -30, 30, 90].map((x) => <g key={x}>{R(x - 8, -150, 16, 90, '#f0ece4', 3)}<ellipse cx={x} cy={-162} rx={10} ry={16} fill="#ffcf5a" opacity={f > th ? 1 - pr(f, th, th + 10) : 1} /></g>)}
            <text x={0} y={70} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={64} fill={OL}>48</text>
          </g> : null}
          {f > tb + 10 ? <path d="M720 420 Q 950 300 1150 400" fill="none" stroke={CREAM} strokeWidth={8} strokeDasharray="20 14" opacity={pr(f, tb + 10, tb + 20)} /> : null}
          <g transform="translate(0 780)"><g><polyline points={pts.join(' ')} fill="none" stroke={f < tst ? '#5ad87a' : '#c8d0c8'} strokeWidth={8} strokeLinejoin="round" /></g></g>
        </W></Layer>
      </Camera>
      {f > tb + 10 ? <Big f={f} at={tb + 10} text="+8 DAYS" x={940} y={250} size={60} color={GOLD} /> : null}
      <Dim o={pr(f, tst + 10, d) * 0.65} />
    </>
  );
};

// S111 kerajaan hilang lebih dulu — nama tidak — SCARFACE
export const S111: React.FC<SP> = ({f, d, a}) => {
  const tn = a(567.8), ts = a(569.9), tw = a(572.5);
  return (
    <>
      {f < tn ? (
        <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tn, {x: 900, y: 560, z: 1.12}]])} bg="#3a2a24">
          <Layer p={0.7}><W>
            <Room uid="s111" wall="#c8b098" floor="#8a6a50" wains="#a88a70" y={900} plank={false} />
            <Window id="s111w" x={1200} y={120} w={400} h={460} sky="#c8a888" frame="#e8e0d0" />
          </W></Layer>
          <Layer p={1}><W>
            <Armchair x={760} y={1000} c="#6a4434" />
            <Crown x={760} y={830} s={0.5} r={-16} />
            {Array.from({length: 14}).map((_, i) => <circle key={i} cx={300 + ((i * 173 + f) % 1400)} cy={200 + ((i * 97 + f * 0.6) % 700)} r={3} fill="#fff0d0" opacity={0.5} />)}
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={{x: 960, y: 540, z: 1.0 + (f - tn) * 0.0015}} bg="#140c10">
          <Layer p={1}><W>
            <Backdrop id="s111b" c1="#4a1a24" c2="#0c0608" rays f={f} />
            {Array.from({length: 7}).map((_, i) => {
              const at = ts + i * 6;
              if (f < at) return null;
              const pos: [number, number, number][] = [[960, 540, 0], [380, 420, -8], [1540, 420, 7], [180, 860, 5], [1740, 860, -6], [640, 900, 4], [1280, 900, -5]];
              const [x, y, r] = pos[i];
              return <g key={i} transform={`translate(${x} ${y}) scale(${pop(f, at, 10) * (i === 0 ? 0.62 : 0.42)})`}>
                <Magazine x={0} y={0} r={r} title="SCARFACE" id={'s111m' + i}>
                  <rect x={-300} y={-400} width={600} height={800} fill={i % 2 ? '#2a1a24' : '#1d1820'} />
                  <Silhouette x={0} y={400} s={1.1} c="#c8283c" />
                </Magazine>
              </g>;
            })}
          </W></Layer>
        </Camera>
      )}
      {f < tn ? <Big f={f} at={a(565.3)} text="THE EMPIRE WAS GONE" x={960} y={170} size={80} color={CREAM} /> : null}
      {f >= tn && f < ts ? <Big f={f} at={tn} text="THE NAME WASN'T." x={960} y={480} size={120} color={GOLD} /> : null}
      {f > tw ? <Big f={f} at={tw} text="IT ALWAYS WILL" x={960} y={120} size={70} color={CREAM} /> : null}
    </>
  );
};

// ================= PENUTUP =================
// S112 Torrio menjawab dengan tiket kapal — kunci kerajaan — pergi kaya — mati tua
export const S112: React.FC<SP> = ({f, d, a}) => {
  const tt = a(576.5), tk = a(578.4), tr = a(580.0), to = a(581.4);
  const kt = pr(f, tk, tk + 16, eo);
  const tx = f > tr ? lerp(1300, 2400, pr(f, tr, to, io)) : 1300;
  return (
    <>
      {f < to ? (
        <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 1000, y: 520, z: 1.05}]])} bg="#2a1c24">
          <Layer p={1}><W>
            <Backdrop id="s112b" c1="#5a3a3a" c2="#1a0c10" />
            <Capone f={f} uid="s112c" era="boss" x={560} y={1170} h={880} mouth={f > tk ? 'grin' : 'neutral'} pose={{armR: 40, elbR: -60, handR: 'open', foreFrontR: true}} />
            <Torrio f={f} uid="s112t" x={tx} y={1170} h={880} flip mouth="smile" pose={{armL: f > tt && f < tr ? 40 : 14, elbL: f > tt && f < tr ? -60 : -20, handL: 'hold', foreFrontL: true, propL: f > tt && f < tk + 30 ? up('L', 40, -60, <g transform="scale(-1 1)"><Ticket x={0} y={90} s={1.1} /></g>) : undefined}} />
            {f > tr ? <g transform={`translate(${tx + 120} 960)`}><Money x={0} y={0} s={0.8} n={5} /></g> : null}
            {f > tk && f < tr + 20 ? <Keys x={lerp(1200, 760, kt)} y={lerp(560, 640, kt) - Math.sin(kt * Math.PI) * 160} s={0.6} r={kt * 360} /> : null}
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={{x: 960, y: 540, z: 1.0 + (f - to) * 0.002}} bg="#1d1418">
          <Layer p={1}><W>
            <Backdrop id="s112c2" c1="#4a3a30" c2="#140c08" />
            <Photo x={960} y={480} w={420} h={500} id="s112p" caption="1882 – 1957" sepia>
              <rect x={-210} y={-250} width={420} height={500} fill="#c8b090" />
              <Torrio f={0} uid="s112o" x={0} y={760} h={1000} mouth="smile" eyes="half" face={{hairC: '#d8d8d8', age: 0.9}} />
            </Photo>
          </W></Layer>
        </Camera>
      )}
      <Big f={f} at={a(574.9)} text="TORRIO'S ANSWER" x={960} y={100} size={70} color={CREAM} />
      {f > tk && f < to ? <Big f={f} at={tk} text="THE KEYS TO A KINGDOM" x={960} y={190} size={52} color={GOLD} /> : null}
      {f > tr && f < to ? <Big f={f} at={tr} text="WALKED AWAY RICH" x={1250} y={420} size={56} color={GOLD} rot={4} /> : null}
      {f >= to ? <Big f={f} at={to + 4} text="DIED AN OLD MAN" x={1500} y={300} size={64} color={GOLD} rot={5} /> : null}
    </>
  );
};

// S113 kamu ambil mahkotanya — mahkota mengambil segalanya
export const S113: React.FC<SP> = ({f, d, a}) => {
  const tc = a(584.5), te = a(585.4);
  const drop = pr(f, tc - 14, tc, eo);
  const pull = pr(f, te, a(586.7), io);
  const items: [number, number, React.ReactNode][] = [
    [380, 340, <Money x={0} y={0} s={1.0} n={5} />],
    [1540, 360, <Car x={0} y={60} s={0.45} />],
    [360, 760, <Photo x={0} y={0} w={180} h={210} r={-6} id="s113p"><rect x={-90} y={-105} width={180} height={210} fill="#d8c8a8" /><circle cx={-30} cy={-10} r={36} fill="#e8c0a0" /><circle cx={34} cy={10} r={28} fill="#e8c0a0" /></Photo>],
    [1560, 760, <Keys x={0} y={-60} s={0.7} />],
  ];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [d, {x: 960, y: 500, z: 1.1}]])} bg="#1d1020">
        <Layer p={1}><W>
          <Backdrop id="s113b" c1="#5a2a3a" c2="#140810" rays f={f} />
          {items.map(([x, y, n], i) => {
            const t = clamp(pull * 1.4 - i * 0.12);
            return <g key={i} transform={`translate(${lerp(x, 960, t)} ${lerp(y, 180, t)}) scale(${1 - t})`} opacity={1 - t}>{n}</g>;
          })}
          <Capone f={f} uid="s113c" era="boss" hat={false} x={960} y={1120} h={940} mouth={f > te ? 'frown' : 'grin'} brow={f > te ? 'sad' : 'neutral'} />
          <Crown x={960} y={lerp(-200, 215, drop)} s={0.5 + pull * 0.2} r={f > te ? wob(f, 1, 4, 20) : 0} />
        </W></Layer>
      </Camera>
      {f > tc && f < a(586.0) ? <Big f={f} at={tc} text="YOU TOOK THE CROWN" x={960} y={840} size={70} color={GOLD} /> : null}
      {f > a(586.0) ? <Big f={f} at={a(586.0)} text="IT TOOK EVERYTHING" x={960} y={840} size={80} color={RED} shadow="#1d1820" /> : null}
    </>
  );
};

// S114 jika kamu lahir sebagai Al Capone — maukah kamu mengambilnya?
export const S114: React.FC<SP> = ({f, d, a}) => {
  const tq = a(589.5);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 560, z: 1.15}], [d, {x: 960, y: 520, z: 1.0}]])} bg="#120a24">
        <NightCity uid="s114" lit={0.55} />
        <Layer p={1}><W>
          {R(-700, 880, 3320, 40, '#2a2030', 5)}{Array.from({length: 24}).map((_, i) => R(-680 + i * 140, 920, 20, 200, '#2a2030', 3))}
          <Capone f={f} uid="s114c" era="boss" x={960} y={1200} h={980} mouth="neutral" eyes="half" look={0} pose={{head: wob(f, 1, 2, 90)}} />
        </W></Layer>
      </Camera>
      {f < tq ? <Big f={f} at={a(587.4)} text="IF YOU HAD BEEN BORN AS AL CAPONE..." x={960} y={150} size={60} color={CREAM} /> : <Big f={f} at={tq} text="WOULD YOU HAVE TAKEN IT?" x={960} y={150} size={80} color={GOLD} />}
    </>
  );
};

// S115 siapa yang harus lahir berikutnya?
export const S115: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={{x: 960, y: 540, z: 1 + f * 0.002}} bg="#120a1a">
      <Layer p={1}><W>
        <Backdrop id="s115b" c1="#2a1a3a" c2="#0c0610" />
        {[0, 1, 2].map((i) => f > 4 + i * 10 ? <g key={i}>
          <Spot x={480 + i * 480} w={360} o={0.3 * pr(f, 4 + i * 10, 14 + i * 10)} id={'s115s' + i} />
          <Silhouette x={480 + i * 480} y={980} s={0.9} c="#2a1c3a" hat={i !== 1} o={pr(f, 4 + i * 10, 14 + i * 10)} />
          <text x={480 + i * 480} y={420} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={140} fill={GOLD} opacity={pr(f, 8 + i * 10, 16 + i * 10)}>?</text>
        </g> : null)}
      </W></Layer>
    </Camera>
    <Big f={f} at={a(591.3)} text="WHO SHOULD BE BORN NEXT?" x={960} y={150} size={84} color={CREAM} />
  </>
);

// S116 kartu akhir: komentar + BORN IN LEGEND
export const S116: React.FC<SP> = ({f, d, a}) => {
  const tl = a(595.1);
  const typed = 'Who should be next?';
  const n = Math.round(clamp((f - 8) / 30) * typed.length);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1 + f * 0.001}} bg="#1d1020">
        <Layer p={1}><W><Backdrop id="s116b" c1="#5a1a24" c2="#120608" rays f={f} /></W></Layer>
      </Camera>
      <div style={{position: 'absolute', left: 960, top: 330, transform: `translate(-50%,-50%) scale(${pop(f, 2, 10)})`, width: 980, background: CREAM, border: `6px solid ${OL}`, borderRadius: 24, padding: '20px 28px', boxShadow: '10px 10px 0 rgba(0,0,0,0.35)', opacity: 1 - pr(f, tl - 4, tl + 6)}}>
        <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 30, color: '#6a5a50'}}>Add a comment…</div>
        <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 56, color: OL}}>{typed.slice(0, n)}<span style={{opacity: Math.floor(f / 8) % 2}}>|</span></div>
      </div>
      {f > tl ? <div style={{position: 'absolute', left: 960, top: 440, transform: `translate(-50%,-50%) scale(${pop(f, tl, 12)})`, textAlign: 'center'}}>
        <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: GOLD}}>YOU'RE WATCHING</div>
        <div style={{fontFamily: FONT.title, fontSize: 170, color: CREAM, WebkitTextStroke: `10px ${OL}`, paintOrder: 'stroke fill', textShadow: `8px 8px 0 ${RED}`, lineHeight: 1}}>BORN IN LEGEND</div>
      </div> : null}
      <Dim o={pr(f, d - 34, d - 4)} color="#000" />
    </>
  );
};
