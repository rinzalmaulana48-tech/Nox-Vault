// BAB VIII (HARI VALENTINE) · BAB IX (SANG AKUNTAN)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Layer, W, camKeys, Tag, Big, Flash, Cross, NameLabel, Remember, Dim, Quote, Newspaper, Counter, pr, eo, io, lerp, wob, clamp, OL, CREAM, RED, GOLD, FONT, pop} from './kit';
import {Capone, Gangster, Cop, Wilson, Ness, Judge, Reporter, Worker, OUT, shade} from './chars';
import {Sky, Skyline, Building, Bricks, Window, StreetLamp, Glow, Backdrop, Silhouette, Bulb, Chalkboard, Barrel, Calendar, Desk, DeskLamp, Ledger, PaperStack, Receipt, Money, Bill, Gavel, Train, PressCamera, Car, Clock, Envelope, R, P, Ln, CelBox} from './world';
import {SP, Room, scr} from './shot';
import {up, NightCity} from './shots1';

const lin = (t: number) => t;

// garasi dalam (dipakai ulang)
const Garage: React.FC<{uid: string}> = ({uid}) => (
  <g>
    <Bricks x={-700} y={-700} w={3320} h={1700} c="#7a4a3a" id={uid + 'b'} />
    {R(-700, 900, 3320, 800, '#4a4040')}
    <Bulb x={960} y={-120} id={uid + 'bl'} len={260} />
  </g>
);

// ================= BAB VIII =================
// S76 pagi saat kamu melanggar aturan Torrio
export const S76: React.FC<SP> = ({f, d, a}) => {
  const tc = a(363.1);
  return (
    <Camera cam={camKeys(f, [[0, {x: 960, y: 520, z: 1.2}], [d, {x: 960, y: 520, z: 1.35}]])} bg="#1d1418" shake={f > tc && f < tc + 10 ? 12 : 0}>
      <Layer p={1}><W>
        {R(-700, -700, 3320, 2480, '#4a3a2e', 0)}
        <Chalkboard x={960} y={500} w={1400} h={700} lines={['RULE #1', 'VIOLENCE = BAD', 'FOR BUSINESS']} f={200} crack={pr(f, tc, tc + 12, eo)} />
      </W></Layer>
    </Camera>
  );
};

// S77 14 Februari 1929
export const S77: React.FC<SP> = ({f, d, a}) => {
  const tv = a(368.0);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {z: 1.0}], [d, {z: 1.15}]])} bg="#2a1c2a">
        <Layer p={1}><W>
          <Backdrop id="s77b" c1="#6e1634" c2="#1d1020" />
          <g transform={`translate(0 ${lerp(-700, 0, pr(f, 0, 14, eo))})`}><Calendar x={960} y={580} s={1.3} month="FEBRUARY" day="14" year="1929" heart={f > tv} r={-3} /></g>
          {f > tv ? Array.from({length: 8}).map((_, i) => { const t = ((f - tv + i * 9) % 60) / 60; return <path key={i} d="M0 0 C-14 -18 -34 -4 -18 16 L0 32 L18 16 C34 -4 14 -18 0 0 Z" transform={`translate(${400 + i * 160} ${800 - t * 500}) scale(${1.5 + t})`} fill={RED} stroke={OL} strokeWidth={2} opacity={1 - t} />; }) : null}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="CHICAGO · 1929" />
      {f > tv ? <Big f={f} at={tv} text="VALENTINE'S DAY" x={960} y={110} size={96} color={CREAM} shadow="#6e1634" /> : null}
    </>
  );
};

// S78 tujuh orang di dinding garasi, polisi palsu (tanpa darah)
export const S78: React.FC<SP> = ({f, d, a}) => {
  const tp = a(372.6), ts = a(374.2);
  const enter = pr(f, tp - 6, tp + 20, eo);
  const fl = [ts, ts + 3, ts + 6, ts + 9, ts + 13, ts + 17, ts + 22, ts + 28];
  const cam = camKeys(f, [[0, {x: 960, y: 540, z: 1.1}], [tp, {x: 960, y: 560, z: 1.0}], [d, {x: 960, y: 560, z: 1.0}]]);
  return (
    <>
      <Camera cam={cam} bg="#140c14" shake={f > ts && f < ts + 30 ? 8 : 0}>
        <Layer p={0.5}><W><Garage uid="s78" /></W></Layer>
        <Layer p={1}><W>
          {Array.from({length: 7}).map((_, i) => <Silhouette key={i} x={300 + i * 220} y={900} s={0.72} c="#1d1220" arms="up" />)}
        </W></Layer>
        <Layer p={1.3}><W>
          {[0, 1].map((i) => <Cop key={i} f={f} uid={'s78p' + i} x={lerp(-500 + i * 300, 260 + i * 1400, enter)} y={1500} h={1100} seed={i} flip={i === 1} brow="angry" pose={{armR: 14, elbR: -20, armL: 14, elbL: -20}} />)}
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="2122 N. CLARK ST." sub="February 14, 1929 · morning" />
      {f > tp ? <Big f={f} at={tp} text="FAKE POLICE" x={960} y={180} size={86} color={CREAM} shadow="#2a3450" /> : null}
      <Flash at={fl} d={3} color="#fff2c0" o={0.9} />
      <Dim o={pr(f, ts, ts + 30) * 0.88} />
    </>
  );
};

// S79 tak ada yang dihukum
export const S79: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={camKeys(f, [[0, {z: 1.0, r: -1}], [d, {z: 1.12, r: 1}]])} bg="#2a2420">
      <Layer p={1}><W>
        {R(-700, -700, 3320, 2480, '#3a2a20', 0)}
        <g transform="translate(-220 0) rotate(-3 960 540)">
          {R(520, 120, 880, 860, '#c8a870', 6, 10)}{R(560, 60, 300, 90, '#c8a870', 6, 10)}
          {R(600, 200, 720, 700, '#f4ecd8', 4)}
          <text x={960} y={300} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={66} fill={OL}>CASE FILE · 1929</text>
          {[0, 1, 2, 3, 4].map((i) => Ln(`M660 ${380 + i * 70} L1260 ${380 + i * 70}`, '#c8bca8', 6))}
          <text x={680} y={420} fontFamily="Caveat" fontWeight={700} fontSize={50} fill={OL}>Suspects: ?</text>
          <text x={680} y={490} fontFamily="Caveat" fontWeight={700} fontSize={50} fill={OL}>Convicted: 0</text>
        </g>
      </W></Layer>
    </Camera>
    <Remember f={f} at={a(377.3)} x={720} y={640} text="UNSOLVED" size={150} rot={-12} />
    {f > a(378.5) ? <Big f={f} at={a(378.5)} text="NOBODY HAS TO BE" x={1560} y={520} size={58} rot={4} color={CREAM} /> : null}
  </>
);

// S80 foto keliling dunia, Amerika berhenti tersenyum
export const S80: React.FC<SP> = ({f, d, a}) => {
  const tf = a(382.9);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {z: 1.0}], [d, {z: 1.1}]])} bg="#1d1418">
        <Layer p={1}><W>
          <Backdrop id="s80b" c1="#3a3a4a" c2="#101014" />
          <Capone f={f} uid="s80c" era="silk" x={960} y={1200} h={1000} mouth={f > tf ? 'frown' : 'smile'} brow={f > tf ? 'sad' : 'neutral'} />
        </W></Layer>
      </Camera>
      <Newspaper f={f} at={2} head="MASSACRE IN CHICAGO" x={430} y={330} rot={-7} w={560} date="NEW YORK" />
      <Newspaper f={f} at={a(380.5)} head="CHICAGO HORROR" x={1500} y={330} rot={6} w={520} date="LONDON" />
      <Newspaper f={f} at={a(381.0)} head="7 SLAIN" x={420} y={760} rot={5} w={460} date="PARIS" />
      <Newspaper f={f} at={a(381.6)} head="WHO WILL STOP HIM?" x={1500} y={760} rot={-5} w={520} date="WASHINGTON" />
      {f > tf ? <Big f={f} at={tf} text="NO MORE SMILES" x={960} y={140} size={80} color={RED} shadow="#1d1820" /> : null}
    </>
  );
};

// S81 tujuh orang, satu dinding, satu pagi
export const S81: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={{x: 960, y: 540, z: 1 + f * 0.002}} bg="#140c14">
      <Layer p={1}><W><Garage uid="s81" /><rect x={-700} y={-700} width={3320} height={2480} fill="#140c14" opacity={0.6} /></W></Layer>
    </Camera>
    <Big f={f} at={a(385.1)} text="7 MEN" x={480} y={460} size={140} color={CREAM} rot={-4} />
    <Big f={f} at={a(386.1)} text="1 WALL" x={1000} y={560} size={140} color={CREAM} rot={3} />
    <Big f={f} at={a(387.2)} text="1 MORNING" x={1460} y={420} size={120} color={GOLD} rot={-3} />
  </>
);

// S82 ingat angka itu — seluruh negeri menghitung mundur
export const S82: React.FC<SP> = ({f, d, a}) => {
  const tc = a(393.1);
  const n = Math.max(1, 10 - Math.floor(Math.max(0, f - a(390.3)) / 12));
  return (
    <>
      <Camera cam={camKeys(f, [[0, {z: 1.0}], [d, {z: 1.15}]])} bg="#1d1020">
        <Layer p={1}><W>
          <Backdrop id="s82b" c1="#5a1a24" c2="#140810" />
          <Clock x={960} y={560} s={1.8} t={-f / 30} />
        </W></Layer>
      </Camera>
      <Remember f={f} at={a(388.3)} x={960} y={170} text="REMEMBER THOSE NUMBERS" size={70} rot={-3} />
      {f > a(390.3) ? <div style={{position: 'absolute', left: 1600, top: 560, transform: `translate(-50%,-50%) scale(${1 + 0.15 * clamp(1 - ((f - a(390.3)) % 12) / 6)})`, fontFamily: FONT.title, fontSize: 220, color: RED, WebkitTextStroke: `8px ${CREAM}`, paintOrder: 'stroke fill'}}>{n}</div> : null}
      {f > tc ? <Big f={f} at={tc} text="COUNTING DOWN" x={340} y={560} size={70} color={CREAM} rot={-6} /> : null}
    </>
  );
};

// S83 bisnis rasa takut ikut mati — takut hanya bekerja saat sunyi
export const S83: React.FC<SP> = ({f, d, a}) => {
  const tk = a(396.8), tq = a(398.7), tw = a(401.2);
  return (
    <>
      {f < tq ? (
        <Camera cam={camKeys(f, [[0, {z: 1.2}], [tq, {z: 1.35}]])} bg="#1d1418" shake={f > tk && f < tk + 12 ? 14 : 0}>
          <Layer p={1}><W>
            {R(-700, -700, 3320, 2480, '#4a3a2e', 0)}
            <Chalkboard x={960} y={500} w={1400} h={700} lines={['FEAR', '= PRICELESS']} f={200} crack={pr(f, tk, tk + 10, eo)} />
            {f > tk ? Array.from({length: 12}).map((_, i) => { const t = pr(f, tk + 4, tk + 30); return <rect key={i} x={760 + (i % 4) * 110 + t * (i % 4 - 1.5) * 200} y={360 + Math.floor(i / 4) * 110 + t * t * 900} width={90} height={80} fill="#2e4a3e" stroke={OL} strokeWidth={3} transform={`rotate(${t * (i * 37 % 90 - 45)} ${800 + (i % 4) * 110} ${400 + Math.floor(i / 4) * 110})`} />; }) : null}
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={camKeys(f, [[tq, {z: 1.0}], [d, {z: 1.1}]])} bg="#140c14" shake={f > tw ? 6 : 0}>
          <Layer p={1}><W>
            <Garage uid="s83" />
            {f > tw ? [0, 1, 2, 3].map((i) => { const t = ((f - tw + i * 10) % 40) / 40; return <ellipse key={i} cx={960} cy={500} rx={200 + t * 900} ry={120 + t * 500} fill="none" stroke={CREAM} strokeWidth={10 * (1 - t)} opacity={1 - t} />; }) : null}
          </W></Layer>
        </Camera>
      )}
      {f > tk && f < tq ? <Big f={f} at={tk + 4} text="YOU KILLED THE FEAR BUSINESS" x={960} y={800} size={62} color={GOLD} /> : null}
      {f >= tq && f < tw ? <Big f={f} at={tq} text="SHHH..." x={960} y={460} size={150} color={CREAM} sub="FEAR ONLY WORKS WHEN IT'S QUIET" /> : null}
      {f >= tw ? <Big f={f} at={tw} text="NOT QUIET." x={960} y={480} size={170} color={RED} shadow="#1d1820" /> : null}
    </>
  );
};

// ================= BAB IX =================
// S84 gangster tak bisa menyentuhmu, polisi tak bisa membuktikan
export const S84: React.FC<SP> = ({f, d, a}) => {
  const tp = a(405.8);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {z: 1.05}], [d, {z: 1.15}]])} bg="#2a1c2a">
        <Layer p={1}><W>
          <Backdrop id="s84b" c1="#4a3a4a" c2="#140c14" />
          <Capone f={f} uid="s84c" era="silk" x={960} y={1080} h={900} mouth="grin" />
          {f < tp ? Array.from({length: 6}).map((_, i) => { const t = ((f + i * 7) % 30) / 30; const s = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${960 + s * lerp(900, 230, Math.min(1, t * 2)) + (t > 0.5 ? s * (t - 0.5) * 600 : 0)} ${380 + i * 70 - (t > 0.5 ? (t - 0.5) * 400 : 0)})`}><ellipse rx={18} ry={8} fill="#c8a040" stroke={OL} strokeWidth={3} /></g>; }) : null}
          {f >= tp ? <g transform={`translate(1500 600) scale(${pop(f, tp, 10)}) rotate(6)`}>{R(-200, -150, 400, 300, '#c8a870', 6, 10)}<text x={0} y={20} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={60} fill={OL}>EVIDENCE</text><text x={0} y={90} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={56} fill={RED}>(empty)</text></g> : null}
        </W></Layer>
      </Camera>
      {f < tp ? <Big f={f} at={a(404.7)} text="CAN'T TOUCH YOU" x={960} y={150} size={86} color={CREAM} /> : <Big f={f} at={tp} text="CAN'T PROVE ANYTHING" x={960} y={150} size={86} color={CREAM} />}
    </>
  );
};

// S85 pemerintah mengirim satu orang
export const S85: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={camKeys(f, [[0, {x: 960, y: 600, z: 1.0}], [d, {x: 960, y: 520, z: 1.2}]])} bg="#a8b8c8">
      <Layer p={0.3}><W><Sky id="s85s" top="#8aa0b8" bot="#e8e4dc" /></W></Layer>
      <Layer p={1}><W>
        {R(-700, 900, 3320, 800, '#a8a49c')}
        {P('M260 300 L960 60 L1660 300 Z', '#e8e4dc')}
        {R(260, 300, 1400, 60, '#d8d4cc')}
        {Array.from({length: 8}).map((_, i) => <g key={i}>{R(320 + i * 175, 360, 70, 480, '#f0ece4', 4)}{R(334 + i * 175, 360, 14, 480, '#d8d4cc', 0)}</g>)}
        {R(220, 840, 1480, 70, '#d8d4cc')}
        <text x={960} y={260} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={64} fill={OL}>U.S. TREASURY</text>
        <Silhouette x={960} y={900} s={0.55} c="#2a2430" />
      </W></Layer>
    </Camera>
    <Tag f={f} at={4} text="WASHINGTON, D.C." />
    {f > a(408.7) ? <Big f={f} at={a(408.7)} text="ONE MAN" x={1560} y={170} size={100} color={OL} shadow="#c8bca8" /> : null}
  </>
);

// S86 Frank J. Wilson: kacamata, suara pelan, meja, akuntan
export const S86: React.FC<SP> = ({f, d, a}) => {
  const tags: [number, string][] = [[a(412.6), 'GLASSES'], [a(413.4), 'SOFT VOICE'], [a(414.3), 'A DESK AT THE TREASURY'], [a(416.4), 'AN ACCOUNTANT']];
  const cam = camKeys(f, [[0, {x: 960, y: 520, z: 1.0}], [d, {x: 900, y: 440, z: 1.25}]]);
  return (
    <>
      <Camera cam={cam} bg="#2a2620">
        <Layer p={0.7}><W>
          <Room uid="s86" wall="#6a6a58" floor="#4a3a2a" wains="#5a4a36" y={880} />
          {R(1300, 200, 360, 460, '#6a4a2a')}{Array.from({length: 4}).map((_, i) => R(1316, 216 + i * 110, 328, 96, '#7a5a3a', 3))}
        </W></Layer>
        <Layer p={1}><W>
          <Wilson f={f} uid="s86w" x={800} y={1150} h={1050} mouth={f > a(413.4) && f < a(414.3) ? 'talk' : 'neutral'} pose={{armL: 22, elbL: -70, armR: 22, elbR: -70, foreFrontL: true, foreFrontR: true}} />
          <Desk x={800} y={800} w={900} />
          <DeskLamp x={460} y={800} id="s86l" />
          <PaperStack x={1040} y={800} n={12} s={0.8} />
          <g transform="translate(800 790)">{R(-120, -20, 240, 20, '#f6f0e0', 3)}<text x={0} y={-2} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={16} fill={OL}>F. J. WILSON · IRS</text></g>
        </W></Layer>
      </Camera>
      <NameLabel f={f} at={a(411.0)} x={360} y={300} tx={scr(cam, 690, 230)[0]} ty={scr(cam, 690, 230)[1]} name="FRANK J. WILSON" sub="U.S. Treasury" />
      <div style={{position: 'absolute', right: 70, top: 260, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
        {tags.map(([t, s], i) => f >= t ? <div key={i} style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, color: CREAM, background: i === 3 ? 'rgba(200,40,60,0.9)' : 'rgba(29,24,32,0.85)', padding: '6px 18px', borderRadius: 10, marginBottom: 12, transform: `translateX(${lerp(60, 0, pr(f, t, t + 8, eo))}px)`, opacity: pr(f, t, t + 6)}}>{s}</div> : null)}
      </div>
    </>
  );
};

const Axe: React.FC<{r?: number; flip?: boolean}> = ({r = 0, flip}) => (
  <g transform={`rotate(${r})${flip ? ' scale(-1 1)' : ''} scale(2.4)`}>
    {R(-7, -170, 14, 210, '#8a5a30', 3, 4)}
    {P('M7 -170 L70 -190 Q84 -150 70 -110 L7 -128 Z', '#9aa0a8')}
    {Ln('M64 -186 Q76 -150 64 -114', '#e8ecf0', 4)}
  </g>
);

// S87 Eliot Ness dan Untouchables menghancurkan pabrik bir untuk kamera
export const S87: React.FC<SP> = ({f, d, a}) => {
  const fl = [a(421.0), a(421.3), a(421.7)];
  const swing = Math.sin(f * 0.35);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.05}], [d, {x: 1000, y: 520, z: 1.15}]])} bg="#3a2a20" shake={swing > 0.9 ? 6 : 0}>
        <Layer p={0.6}><W><Bricks x={-700} y={-700} w={3320} h={1700} c="#6a4a3a" id="s87b" />{R(-700, 900, 3320, 800, '#4a3a2e')}</W></Layer>
        <Layer p={1}><W>
          {[0, 1, 2, 3].map((i) => <Barrel key={i} x={300 + i * 420} y={1000} s={1.1} label="BEER" />)}
          {[0, 1, 2].map((i) => { const t = ((f + i * 13) % 26) / 26; return <circle key={i} cx={500 + i * 420 + t * 80} cy={900 - t * 200 + t * t * 300} r={14} fill="#e8b040" opacity={1 - t} />; })}
          <Ness f={f} uid="s87n" x={760} y={1060} h={860} seed={2} brow="angry" mouth="frown" pose={{armR: lerp(150, 70, (swing + 1) / 2), elbR: -10, handR: 'hold', propR: up('R', lerp(150, 70, (swing + 1) / 2), -10, <Axe r={lerp(-10, 60, (swing + 1) / 2)} />, 0, 0), armL: 14, elbL: -20}} />
          <Ness f={f} uid="s87m" x={1320} y={1060} h={840} seed={5} flip face={{hat: 'fedora', hatC: '#4a4a40'}} pose={{armL: lerp(150, 70, (1 - swing) / 2), elbL: -10, handL: 'hold', propL: up('L', lerp(150, 70, (1 - swing) / 2), -10, <Axe r={-lerp(-10, 60, (1 - swing) / 2)} flip />, 0, 0), armR: 14, elbR: -20}} />
          <PressCamera x={1680} y={520} s={1.2} flip flash={fl.reduce((m, t) => Math.max(m, f >= t ? clamp(1 - (f - t) / 6) : 0), 0)} />
        </W></Layer>
      </Camera>
      <NameLabel f={f} at={a(417.8)} x={560} y={170} name="ELIOT NESS" sub="& the Untouchables" />
      <Flash at={fl} d={5} o={0.5} />
      {f > a(421.4) ? <Big f={f} at={a(421.4)} text="FOR THE CAMERAS" x={1400} y={190} size={74} color={GOLD} /> : null}
    </>
  );
};

// S88 Wilson membaca
export const S88: React.FC<SP> = ({f, d, a}) => {
  const tr = a(425.8);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 560, z: 1.0}], [tr, {x: 960, y: 600, z: 1.18}], [d, {x: 960, y: 610, z: 1.28}]])} bg="#120e0a">
        <Layer p={1}><W>
          {R(-700, -700, 3320, 2480, '#1d1610', 0)}
          <Glow id="s88g" x={960} y={620} r={700} c="#ffd27a" o={0.4} />
          <Wilson f={f} uid="s88w" x={960} y={1300} h={1050} look={0} eyes="half" mouth="neutral" pose={{armL: 22, elbL: -80, armR: 22, elbR: -80, foreFrontL: true, foreFrontR: true, head: 8}} />
          <Desk x={960} y={820} w={1000} c="#4a2a18" />
          <Ledger x={960} y={810} s={1.3} open />
          <DeskLamp x={1340} y={820} id="s88l" />
        </W></Layer>
      </Camera>
      {f < tr ? <Big f={f} at={a(423.6)} text="FAR MORE DANGEROUS" x={960} y={95} size={76} color={RED} shadow="#1d1820" /> : <Big f={f} at={tr} text="HE'S READING." x={960} y={100} size={96} color={CREAM} />}
    </>
  );
};

// S89 buku besar, kuitansi, catatan bank — benang merah
export const S89: React.FC<SP> = ({f, d, a}) => {
  const ts = [a(427.6), a(428.4), a(429.2)];
  const tl = pr(f, a(430.5), a(432.9), io);
  const pins: [number, number][] = [[460, 360], [960, 300], [1460, 380], [700, 720], [1260, 740]];
  const order = [0, 3, 1, 4, 2];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {z: 1.0}], [d, {z: 1.1}]])} bg="#5a3a24">
        <Layer p={1}><W>
          {R(-700, -700, 3320, 2480, '#8a6a44', 0)}
          {Array.from({length: 600}).filter((_, i) => i % 7 === 0).map((_, i) => <circle key={i} cx={(i * 137) % 2400 - 200} cy={(i * 251) % 1400 - 160} r={3} fill="#6a4a2a" />)}
          {f >= ts[0] ? <g transform={`translate(460 360) scale(${pop(f, ts[0], 10)}) rotate(-6)`}><Ledger x={0} y={60} s={1.1} open /><text x={0} y={-90} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={50} fill={CREAM} stroke={OL} strokeWidth={5} paintOrder="stroke">LEDGERS</text></g> : null}
          {f >= ts[1] ? <g transform={`scale(1)`}>{[0, 1, 2].map((i) => <Receipt key={i} x={900 + i * 70} y={300 + i * 10} r={(i - 1) * 10} s={pop(f, ts[1] + i * 3, 8)} amt={['$8,000', '$12,500', '$7,200'][i]} />)}<text x={960} y={140} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={50} fill={CREAM} stroke={OL} strokeWidth={5} paintOrder="stroke">RECEIPTS</text></g> : null}
          {f >= ts[2] ? <g transform={`translate(1460 380) scale(${pop(f, ts[2], 10)}) rotate(5)`}>{R(-170, -110, 340, 220, '#e8f0e8', 4)}{[0, 1, 2, 3].map((i) => Ln(`M-140 ${-60 + i * 40} L140 ${-60 + i * 40}`, '#8aa08a', 4))}<text x={0} y={-140} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={50} fill={CREAM} stroke={OL} strokeWidth={5} paintOrder="stroke">BANK RECORDS</text></g> : null}
          {tl > 0 ? <g>
            {order.slice(0, -1).map((k, i) => { const [x1, y1] = pins[k], [x2, y2] = pins[order[i + 1]]; const t = clamp(tl * 4 - i); return t > 0 ? <path key={i} d={`M${x1} ${y1} L${lerp(x1, x2, t)} ${lerp(y1, y2, t)}`} stroke={RED} strokeWidth={8} /> : null; })}
            {pins.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={16} fill={RED} stroke={OL} strokeWidth={4} />)}
          </g> : null}
          <g transform="translate(700 720) rotate(-4)">{R(-150, -70, 300, 140, '#f6f0e0', 4)}<text x={0} y={16} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={44} fill={OL} opacity={tl}>Lexington: $$$</text></g>
          <g transform="translate(1260 740) rotate(5)">{R(-150, -70, 300, 140, '#f6f0e0', 4)}<text x={0} y={16} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={44} fill={OL} opacity={tl}>Cash in: ???</text></g>
        </W></Layer>
      </Camera>
      <Remember f={f} at={a(431.6)} x={330} y={640} text="NEVER REPORTED" size={52} rot={-6} />
      {f > a(432.6) ? <Remember f={f} at={a(432.6)} x={1640} y={680} text="NEVER TAXED" size={52} rot={7} /> : null}
    </>
  );
};

// S90 kekaisaran dari uang tunai — belanja meninggalkan jejak
export const S90: React.FC<SP> = ({f, d, a}) => {
  const tw = a(436.4), tk = a(438.6), tt = a(440.6);
  const trail = pr(f, tt, d, io);
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 540, z: 1.0}], [tt, {x: 960, y: 540, z: 1.0}], [d, {x: 760, y: 580, z: 0.92}]])} bg="#1d2a1d">
        <Layer p={1}><W>
          <Backdrop id="s90b" c1="#2e4a2e" c2="#0c140c" />
          {f < tk ? Array.from({length: 5}).map((_, i) => <Money key={i} x={560 + i * 200} y={900} s={0.9} n={3 + (i % 3) * 2} />) : null}
          {f < tk ? <Capone f={f} uid="s90c" era="silk" x={960} y={800} h={640} mouth="smile" /> : null}
          {f >= tk ? <g>
            <Capone f={f} uid="s90d" era="silk" x={1300} y={1040} h={860} mouth="grin" pose={{armL: 60, elbL: -30, handL: 'open', armR: 10, elbR: -120, handR: 'cigar', foreFrontR: true}} />
            {f < tt ? [0, 1, 2].map((i) => <g key={i} transform={`translate(${520 + i * 0} ${320 + i * 220}) scale(${pop(f, tk + i * 8, 10)})`}>{i === 0 ? <Car x={0} y={60} s={0.4} /> : i === 1 ? <g>{R(-60, -80, 120, 160, '#8a8ab0', 4, 10)}{R(-10, -80, 20, 120, GOLD, 2)}</g> : <g><circle r={50} fill="none" stroke={GOLD} strokeWidth={14} /><path d="M0 -80 L30 -50 L0 -30 L-30 -50 Z" fill="#e8f4ff" stroke={OL} strokeWidth={3} /></g>}</g>) : null}
            {f >= tt ? Array.from({length: 10}).map((_, i) => { const t = clamp(trail * 10 - i); return t > 0 ? <Receipt key={i} x={1150 - i * 170} y={840 - Math.sin(i) * 40} r={(i * 31) % 30 - 15} s={0.55 * t} amt="$" /> : null; }) : null}
          </g> : null}
        </W></Layer>
      </Camera>
      {f > tw && f < tk ? <Big f={f} at={tw} text="CASH = NO WITNESSES" x={960} y={180} size={86} color={CREAM} /> : null}
      {f >= tk && f < tt ? <Big f={f} at={tk} text="SPENT LIKE A KING" x={960} y={170} size={90} color={GOLD} /> : null}
      {f >= tt ? <Big f={f} at={tt} text="SPENDING LEAVES A TRAIL" x={960} y={170} size={80} color={RED} shadow="#1d1820" /> : null}
    </>
  );
};

// ruang sidang
const Court: React.FC<{uid: string}> = ({uid}) => (
  <g>
    <Room uid={uid} wall="#7a5a3a" floor="#4a3020" wains="#5a3a24" y={880} />
    {Array.from({length: 6}).map((_, i) => R(-300 + i * 460, 0, 60, 880, '#6a4a2a', 3))}
    <circle cx={960} cy={170} r={90} fill="#c8a040" stroke={OL} strokeWidth={5} /><circle cx={960} cy={170} r={60} fill="#e8c060" stroke={OL} strokeWidth={3} />
  </g>
);

// S91 Oktober 1931: bersalah — bukan pembunuhan, bukan miras, tapi aritmetika
export const S91: React.FC<SP> = ({f, d, a}) => {
  const tg = a(446.2);
  const items: [number, string, boolean][] = [[a(447.4), 'MURDER', false], [a(448.5), 'BOOTLEGGING', false], [a(449.9), 'ARITHMETIC', true]];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 520, z: 1.0}], [tg, {x: 960, y: 480, z: 1.15}], [d, {x: 760, y: 480, z: 1.15}]])} bg="#3a2418">
        <Layer p={0.7}><W><Court uid="s91" /></W></Layer>
        <Layer p={1}><W>
          <Judge f={f} uid="s91j" x={960} y={1000} h={760} mouth={f > tg ? 'talk' : 'neutral'} seed={2} />
          {R(560, 640, 800, 380, '#5a3420', 5)}{R(560, 620, 800, 40, '#6a4028', 5)}
          {Array.from({length: 6}).map((_, i) => <Worker key={i} f={f} uid={'s91r' + i} x={1500 + (i % 3) * 150} y={1000 + Math.floor(i / 3) * 120} h={560} seed={i + 2} face={{hat: 'none', stubble: false}} outfit={OUT.dark} />)}
          {R(1380, 900, 500, 220, '#5a3420', 4)}
          <Capone f={f} uid="s91c" era="brown" hat={false} x={300} y={1160} h={900} mouth={f > tg ? 'frown' : 'neutral'} brow={f > tg ? 'sad' : 'neutral'} />
        </W></Layer>
      </Camera>
      <Tag f={f} at={4} text="OCTOBER 1931 · CHICAGO" />
      {f > tg ? <Remember f={f} at={tg} x={960} y={190} text="GUILTY" size={120} rot={-6} /> : null}
      <div style={{position: 'absolute', right: 70, top: 330}}>
        {items.map(([t, s, ok], i) => f >= t ? <div key={i} style={{fontFamily: FONT.title, fontSize: 64, color: ok ? GOLD : CREAM, WebkitTextStroke: `6px ${OL}`, paintOrder: 'stroke fill', marginBottom: 16, transform: `scale(${pop(f, t, 8)})`, textAlign: 'right', textDecoration: ok ? 'none' : 'line-through', textDecorationColor: RED}}>{ok ? '✓ ' : '✗ '}{s}</div> : null)}
      </div>
    </>
  );
};

// S92 sebelas tahun
export const S92: React.FC<SP> = ({f, d, a}) => (
  <>
    <Camera cam={{x: 960, y: 540, z: 1 + f * 0.003}} bg="#140810" shake={f < 10 ? 16 : 0}>
      <Layer p={1}><W><Backdrop id="s92b" c1="#5a1a24" c2="#140810" /></W></Layer>
    </Camera>
    <Big f={f} at={0} text="11 YEARS" x={960} y={520} size={240} color={CREAM} shadow="#a01020" />
  </>
);

// S93 tangga gedung pengadilan: raja melambai
export const S93: React.FC<SP> = ({f, d, a}) => {
  const fl = [a(453.9), a(454.3), a(454.9), a(456.0), a(456.6), a(458.0)];
  return (
    <>
      <Camera cam={camKeys(f, [[0, {x: 960, y: 520, z: 1.0}], [d, {x: 960, y: 460, z: 1.2}]])} bg="#a8b0b8">
        <Layer p={0.4}><W>
          <Sky id="s93s" top="#98a8b8" bot="#e0dcd0" />
          {R(160, -100, 1600, 900, '#d8d4cc')}
          {Array.from({length: 7}).map((_, i) => <g key={i}>{R(240 + i * 230, -60, 90, 860, '#f0ece4', 4)}</g>)}
          <text x={960} y={-130} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={70} fill={OL}>FEDERAL BUILDING</text>
        </W></Layer>
        <Layer p={1}><W>
          {Array.from({length: 5}).map((_, i) => R(-700, 760 + i * 60, 3320, 60, i % 2 ? '#c8c4bc' : '#d8d4cc', 3))}
          <Capone f={f} uid="s93c" era="brown" x={960} y={1000} h={820} mouth="grin" pose={{armR: 150 + Math.sin(f * 0.4) * 14, elbR: -10, handR: 'open'}} />
          {[0, 1].map((i) => <Cop key={i} f={f} uid={'s93p' + i} x={640 + i * 640} y={1010} h={800} seed={i + 3} flip={i === 1} />)}
        </W></Layer>
        <Layer p={1.3}><W>
          {[[100, false], [1820, true]].map(([x, fp], i) => <g key={i}><Reporter f={f} uid={'s93r' + i} x={x as number} y={1500} h={1000} flip={!!fp} seed={i} pose={{armR: 40, elbR: -120, armL: 40, elbL: -120, handL: 'fist', handR: 'fist', foreFrontL: true, foreFrontR: true}} /><PressCamera x={(x as number) + (fp ? -30 : 30)} y={680} s={1.1} flip={!!fp} flash={fl.reduce((m, t) => Math.max(m, f >= t ? clamp(1 - (f - t) / 6) : 0), 0)} /></g>)}
        </W></Layer>
      </Camera>
      <Flash at={fl} d={5} o={0.5} />
      {f > a(455.9) ? <Big f={f} at={a(455.9)} text="ONE LAST PERFORMANCE" x={960} y={160} size={76} color={CREAM} /> : null}
    </>
  );
};

// S94 hakim menolak jaminan
export const S94: React.FC<SP> = ({f, d, a}) => {
  const tb = a(460.9);
  const g = pr(f, tb - 6, tb, (t) => t * t);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1.2}} bg="#3a2418" shake={f > tb && f < tb + 10 ? 18 : 0}>
        <Layer p={1}><W>
          <Backdrop id="s94b" c1="#6a4a2a" c2="#1a0c08" />
          {R(460, 760, 1000, 60, '#6a3a1a')}{P('M860 760 L1060 760 L1040 700 L880 700 Z', '#5a3018', 4)}
          <Gavel x={1000} y={lerp(400, 640, g)} s={1.5} r={lerp(-40, 0, g)} />
        </W></Layer>
      </Camera>
      {f > tb ? <Remember f={f} at={tb} x={960} y={300} text="BAIL REFUSED" size={110} rot={-5} /> : null}
    </>
  );
};

// S95 kereta ke selatan sebelum koran selesai dicetak
export const S95: React.FC<SP> = ({f, d, a}) => {
  const tn = a(463.5);
  return (
    <>
      {f < tn ? (
        <Camera cam={camKeys(f, [[0, {x: 960, y: 560, z: 1.0}], [tn, {x: 1060, y: 560, z: 1.05}]])} bg="#6a7a8a">
          <Layer p={0.2}><W><Sky id="s95s" top="#7a8aa0" bot="#d8d4c8" /></W></Layer>
          <Layer p={0.5}><W>{Array.from({length: 8}).map((_, i) => P(`M${-600 + i * 420} 760 L${-400 + i * 420} 520 L${-180 + i * 420} 760 Z`, '#5a7a5a', 3))}</W></Layer>
          <Layer p={1}><W>
            {R(-700, 760, 3320, 800, '#7a8a5a')}
            {R(-700, 900, 3320, 20, '#5a4a3a')}{Array.from({length: 40}).map((_, i) => R(-680 + i * 90, 920, 50, 16, '#4a3a2a', 0))}
            <Train x={lerp(-300, 2400, pr(f, 0, tn, lin))} y={910} s={0.9} f={f} cars={3} />
          </W></Layer>
        </Camera>
      ) : (
        <Camera cam={{x: 960, y: 540, z: 1.1}} bg="#2a2420">
          <Layer p={1}><W>
            <Backdrop id="s95b" c1="#4a4040" c2="#141010" />
            {[0, 1].map((i) => <g key={i} transform={`rotate(${f * (i ? -8 : 8)} ${560 + i * 800} 560)`}><circle cx={560 + i * 800} cy={560} r={220} fill="#5a5a62" stroke={OL} strokeWidth={6} />{Array.from({length: 6}).map((_, k) => <path key={k} d={`M${560 + i * 800} 560 L${560 + i * 800 + 200} 560`} transform={`rotate(${k * 60} ${560 + i * 800} 560)`} stroke={OL} strokeWidth={6} />)}</g>)}
            {R(-700, 740, 3320, 30, '#efe6cf', 3)}
          </W></Layer>
        </Camera>
      )}
      {f < tn ? <Tag f={f} at={4} text="TRAIN SOUTH · TO ATLANTA" /> : <Newspaper f={f} at={tn} head="CAPONE GETS 11 YEARS" x={960} y={480} w={760} rot={-3} date="OCT 24, 1931" />}
    </>
  );
};
