import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, Easing, interpolate, random, delayRender, continueRender} from 'remotion';
import {Nino, Edward, Joker, R} from './rig';
import WORDS from './vo_words.json';

export const FPS = 30;
export const AUDIO_END = 778;
export const TOTAL = 826;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const io = Easing.bezier(0.45, 0, 0.2, 1);
const eo = Easing.bezier(0.16, 1, 0.3, 1);
const pr = (f: number, a: number, b: number, e: (t: number) => number = io) => e(clamp((f - a) / Math.max(1, b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (s: string | number) => random(String(s));
const OLC = '#2a1d2c';
const FONT = {title: '"Luckiest Guy", sans-serif', ui: 'Fredoka, sans-serif', hand: 'Caveat, cursive'};

// ---------------- fonts ----------------
const useFonts = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const defs: [string, string, string][] = [
      ['Luckiest Guy', 'fonts/luckiest-guy-latin-400-normal.woff2', '400'],
      ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600'],
      ['Fredoka', 'fonts/fredoka-latin-700-normal.woff2', '700'],
      ['Caveat', 'fonts/caveat-latin-700-normal.woff2', '700'],
    ];
    Promise.all(defs.map(async ([fa, file, w]) => { const ff = new FontFace(fa, `url(${staticFile(file)})`, {weight: w}); await ff.load(); document.fonts.add(ff); })).then(() => continueRender(h));
  }, [h]);
};

// ---------------- 3D stage ----------------
type Cam = {x?: number; y?: number; dolly?: number; rx?: number; ry?: number; rz?: number};
const Stage: React.FC<{cam: Cam; persp?: number; bg?: string; children: React.ReactNode}> = ({cam, persp = 1300, bg, children}) => (
  <AbsoluteFill style={{perspective: `${persp}px`, perspectiveOrigin: '50% 50%', overflow: 'hidden', background: bg}}>
    <div style={{position: 'absolute', left: 960, top: 540, width: 0, height: 0, transformStyle: 'preserve-3d',
      transform: `rotateZ(${cam.rz || 0}deg) rotateX(${cam.rx || 0}deg) rotateY(${cam.ry || 0}deg) translate3d(${-(cam.x || 0)}px, ${-(cam.y || 0)}px, ${cam.dolly || 0}px)`}}>
      {children}
    </div>
  </AbsoluteFill>
);
const Plane: React.FC<{x?: number; y?: number; z?: number; w: number; h: number; rx?: number; ry?: number; rz?: number; origin?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x = 0, y = 0, z = 0, w, h, rx = 0, ry = 0, rz = 0, origin, style, children}) => (
  <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, transformStyle: 'preserve-3d', transformOrigin: origin,
    transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, ...style}}>{children}</div>
);
// kotak 3D (bangunan / meja). y = pusat kotak.
const Box: React.FC<{x: number; y: number; z: number; w: number; h: number; d: number; front: React.ReactNode | string; side: string; top: string; ry?: number}> = ({x, y, z, w, h, d, front, side, top, ry = 0}) => {
  const face = (s: React.CSSProperties, c?: React.ReactNode | string) => (
    <div style={{position: 'absolute', boxSizing: 'border-box', border: `3px solid ${OLC}`, overflow: 'hidden', backfaceVisibility: 'hidden', ...s, background: typeof c === 'string' ? c : s.background}}>{typeof c === 'string' ? null : c}</div>
  );
  return (
    <div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg)`}}>
      {face({left: -w / 2, top: -h / 2, width: w, height: h, transform: `translateZ(${d / 2}px)`}, front)}
      {face({left: -d / 2, top: -h / 2, width: d, height: h, transform: `rotateY(-90deg) translateZ(${w / 2}px)`}, side)}
      {face({left: -d / 2, top: -h / 2, width: d, height: h, transform: `rotateY(90deg) translateZ(${w / 2}px)`}, side)}
      {face({left: -w / 2, top: -d / 2, width: w, height: d, transform: `rotateX(90deg) translateZ(${h / 2}px)`}, top)}
    </div>
  );
};

const Fade: React.FC<{dur: number; inF?: number; outF?: number; children: React.ReactNode}> = ({dur, inF = 8, outF = 0, children}) => {
  const f = useCurrentFrame();
  const o = Math.min(inF ? pr(f, 0, inF, (t) => t) : 1, outF ? 1 - pr(f, dur - outF, dur, (t) => t) : 1);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

const Glow: React.FC<{x: number; y: number; r: number; color: string; o?: number}> = ({x, y, r, color, o = 1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, opacity: o, pointerEvents: 'none'}} />
);

const Tag: React.FC<{f: number; text: string; at?: number}> = ({f, text, at = 6}) => {
  const n = Math.round(clamp((f - at) / 22) * text.length);
  return (
    <div style={{position: 'absolute', left: 110, top: 80, fontFamily: FONT.ui, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: '#fff3dc', background: 'rgba(42,29,44,0.82)', padding: '10px 22px', borderRadius: 12, border: '3px solid #fff3dc', opacity: f > at ? 1 : 0}}>
      {text.slice(0, n)}<span style={{opacity: Math.floor(f / 8) % 2 ? 1 : 0}}>▌</span>
    </div>
  );
};

// ================= SC1: tenda Aswan 1981 =================
const TentWall: React.FC = () => (
  <svg viewBox="0 0 2600 1500" width={2600} height={1500} style={{display: 'block'}}>
    <defs>
      <linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a34" /><stop offset="1" stopColor="#c9935a" /></linearGradient>
      <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1230" /><stop offset="1" stopColor="#2a2a5a" /></linearGradient>
    </defs>
    <rect width="2600" height="1500" fill="url(#tw)" />
    {[300, 700, 1100, 1500, 1900, 2300].map((x) => <path key={x} d={`M${x} 0 L${x + 40} 1500`} stroke="#6e4426" strokeWidth="6" opacity="0.6" />)}
    <path d="M1700 1500 L1880 520 L2060 1500 Z" fill="url(#nt)" stroke={OLC} strokeWidth="8" />
    {Array.from({length: 26}).map((_, i) => <circle key={i} cx={1760 + rnd('s' + i) * 260} cy={600 + rnd('t' + i) * 700} r={2 + rnd('r' + i) * 3} fill="#fff" opacity={0.5 + rnd('o' + i) * 0.5} />)}
    <path d="M1790 1500 L1880 1330 L1990 1500 Z" fill="#141432" />
    <path d="M1700 1500 L1880 520 L1840 1500 Z" fill="#a8703e" stroke={OLC} strokeWidth="8" />
    <rect x="1290" y="0" width="40" height="1500" fill="#5a3820" stroke={OLC} strokeWidth="8" />
  </svg>
);
const Desk: React.FC<{f: number}> = ({f}) => (
  <Box x={0} y={330} z={150} w={1250} h={260} d={420} side="#6e4426"
    front={<div style={{width: '100%', height: '100%', background: 'linear-gradient(#8a5a34,#6e4426)'}}><div style={{position: 'absolute', left: 60, right: 60, top: 40, height: 6, background: '#4a2c18'}} /></div>}
    top="#9a6a3e" />
);
const DeskTopProps: React.FC<{f: number}> = ({f}) => (
  // ditaruh di atas permukaan meja (bidang horizontal)
  <Plane x={0} y={200} z={150} w={1250} h={420} rx={90}>
    <svg viewBox="0 0 1250 420" width={1250} height={420}>
      <rect x="470" y="150" width="300" height="200" fill="#f3e6c4" stroke={OLC} strokeWidth="5" transform="rotate(-4 620 250)" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="500" y={180 + i * 30} width={220 * clamp((f - 10 - i * 18) / 18)} height="6" fill="#3a2a2a" transform="rotate(-4 620 250)" />)}
      <rect x="140" y="140" width="220" height="160" rx="10" fill="#1d1418" stroke={OLC} strokeWidth="5" />
      <path d="M250 190 A30 30 0 1 0 270 245 A24 24 0 1 1 250 190 Z" fill="#eeb83c" />
      <rect x="880" y="150" width="200" height="150" fill="#d8c9a6" stroke={OLC} strokeWidth="5" transform="rotate(6 980 225)" />
    </svg>
  </Plane>
);
const Lantern: React.FC<{f: number; x: number; y: number; z: number}> = ({f, x, y, z}) => {
  const fl = 0.85 + 0.15 * Math.sin(f * 0.7) * rnd('lf' + Math.floor(f / 3));
  const sw = Math.sin(f * 0.05) * 4;
  return (
    <Plane x={x} y={y} z={z} w={300} h={600} rz={sw} origin="50% 0%">
      <Glow x={150} y={420} r={330} color="rgba(255,200,110,0.55)" o={fl} />
      <svg viewBox="0 0 300 600" width={300} height={600} style={{position: 'absolute', inset: 0}}>
        <line x1="150" y1="0" x2="150" y2="330" stroke={OLC} strokeWidth="6" />
        <path d="M110 340 L190 340 L205 380 L95 380 Z" fill="#3a2a20" stroke={OLC} strokeWidth="6" />
        <rect x="105" y="380" width="90" height="100" rx="14" fill={`rgba(255,${200 + 30 * fl},120,1)`} stroke={OLC} strokeWidth="6" />
        <path d="M150 400 Q166 430 150 455 Q134 430 150 400 Z" fill="#fff4c0" />
        <rect x="95" y="478" width="110" height="18" fill="#3a2a20" stroke={OLC} strokeWidth="6" />
      </svg>
    </Plane>
  );
};
const SceneTent: React.FC = () => {
  const f = useCurrentFrame();
  const t = pr(f, 0, 150, (x) => x);
  const cam: Cam = {rx: lerp(-4, -11, t), ry: lerp(-12, 5, io(t)), dolly: lerp(-80, 260, io(t)), y: lerp(-40, 20, t)};
  const write = Math.sin(f * 0.55);
  return (
    <Fade dur={150} inF={0} outF={10}>
      <Stage cam={cam} bg="#2a1a12">
        <Plane z={-650} w={2600} h={1500}><TentWall /></Plane>
        <Plane x={-1100} z={-200} ry={70} w={1100} h={1500} style={{background: 'linear-gradient(90deg,#7a4e2e,#a8743f)', border: `6px solid ${OLC}`}} />
        <Plane x={0} y={560} z={-100} w={2800} h={1100} rx={90} style={{background: 'repeating-linear-gradient(90deg,#b98a52 0 120px,#a9794a 120px 240px)', borderTop: `6px solid ${OLC}`}} />
        <Lantern f={f} x={-420} y={-560} z={-150} />
        <Plane x={0} y={150} z={0} w={520} h={900}>
          <div style={{position: 'absolute', left: 0, bottom: 0}}>
            <Edward uid="e_t" height={900} pose={{armR: 12, foreR: -78 + write * 8, armL: 8, foreL: -40, head: 4, look: [0.2, 0.9], blink: 0.25 + (f % 90 > 84 ? 0.75 : 0), mouth: 'neutral'}} />
          </div>
        </Plane>
        <Desk f={f} />
        <DeskTopProps f={f} />
      </Stage>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 35%, rgba(255,190,110,0.18), transparent 60%)'}} />
      <Tag f={f} text="ASWAN, EGYPT · 1981" />
    </Fade>
  );
};

// ================= SC2: close-up surat =================
const LETTER = ['Aswan, June 28, 1981', 'My dear Nino,', 'Take care of your mother.', 'If you need answers, find Arthur.', 'The moon remembers', 'what the sun forgets.'];
const SceneLetter: React.FC = () => {
  const f = useCurrentFrame();
  const total = LETTER.join('').length;
  const shown = clamp(f / 62) * total;
  let acc = 0;
  const cam: Cam = {rx: lerp(52, 46, pr(f, 0, 95)), ry: lerp(-6, 6, pr(f, 0, 95)), rz: lerp(-4, 2, pr(f, 0, 95)), dolly: lerp(140, 300, pr(f, 0, 95)), x: lerp(-120, 80, pr(f, 0, 95)), y: lerp(-60, 40, pr(f, 0, 95))};
  const shadow = pr(f, 46, 88);
  return (
    <Fade dur={95} inF={10} outF={8}>
      <Stage cam={cam} bg="#24140c">
        <Plane w={3200} h={2400} style={{background: 'repeating-linear-gradient(0deg,#8a5a34 0 90px,#7a4e2e 90px 100px,#93603a 100px 190px)'}}>
          <Glow x={1300} y={900} r={1100} color="rgba(255,190,110,0.35)" />
        </Plane>
        <Plane z={2} w={1080} h={1300} rz={-3} style={{background: '#f3e6c4', border: `6px solid ${OLC}`, borderRadius: 6, boxShadow: '20px 30px 0 rgba(0,0,0,0.25)'}}>
          <div style={{position: 'absolute', left: 90, top: 90, right: 80, fontFamily: FONT.hand, fontWeight: 700, color: '#2e1f24', lineHeight: 1.45}}>
            {LETTER.map((line, i) => {
              const st = acc; acc += line.length;
              const n = Math.round(clamp(shown - st, 0, line.length));
              return <div key={i} style={{fontSize: i === 0 ? 46 : i >= 4 ? 78 : 66, marginBottom: i === 1 || i === 3 ? 40 : 6, color: i >= 4 ? '#6e1634' : undefined, minHeight: 60}}>{line.slice(0, n)}</div>;
            })}
          </div>
          <svg viewBox="0 0 120 120" width={120} height={120} style={{position: 'absolute', right: 70, bottom: 70}}><path d="M60 10 A50 50 0 1 0 100 90 A40 40 0 1 1 60 10 Z" fill="#eeb83c" stroke={OLC} strokeWidth="5" /></svg>
        </Plane>
        {/* bayangan orang asing lewat di atas surat */}
        <Plane z={6} x={lerp(-1400, 900, shadow)} y={-100} w={900} h={1700} style={{opacity: 0.45 * Math.sin(shadow * Math.PI), filter: 'blur(18px)'}}>
          <svg viewBox="0 0 900 1700" width={900} height={1700}><path d="M300 0 L600 0 L640 260 L780 300 L760 1700 L140 1700 L120 300 L260 260 Z" fill="#000" /><ellipse cx="450" cy="200" rx="330" ry="70" fill="#000" /></svg>
        </Plane>
      </Stage>
    </Fade>
  );
};

// ================= SC3: pintu terkunci 7 tahun =================
const SceneDoor: React.FC = () => {
  const f = useCurrentFrame();
  const keyIn = pr(f, 4, 32, eo), keyTurn = pr(f, 34, 52, io), open = pr(f, 52, 96, io);
  const yr = Math.round(lerp(1981, 1988, pr(f, 84, 124, io)));
  const cam: Cam = {rx: lerp(-2, 0, pr(f, 0, 160)), ry: lerp(14, 0, pr(f, 0, 110, io)), dolly: lerp(-200, 380, pr(f, 0, 120, io)) + lerp(0, 900, pr(f, 120, 160, Easing.in(Easing.cubic))), y: lerp(-30, 0, pr(f, 0, 100))};
  const flash = pr(f, 136, 160, (x) => x);
  return (
    <Fade dur={160} inF={10}>
      <Stage cam={cam} bg="#140c10">
        <Plane y={480} z={-500} w={1400} h={1600} rx={90} style={{background: 'repeating-linear-gradient(90deg,#5a3824 0 110px,#4a2c1c 110px 120px)'}} />
        <Plane x={-700} z={-500} ry={90} w={1600} h={1100} style={{background: 'repeating-linear-gradient(90deg,#3a2436 0 70px,#422a3e 70px 140px)', borderBottom: `40px solid #2a1a24`}} />
        <Plane x={700} z={-500} ry={-90} w={1600} h={1100} style={{background: 'repeating-linear-gradient(90deg,#3a2436 0 70px,#422a3e 70px 140px)', borderBottom: `40px solid #2a1a24`}} />
        <Plane y={-560} z={-500} w={1400} h={1600} rx={-90} style={{background: '#1e121a'}} />
        {/* dinding ujung dengan cahaya di balik pintu */}
        <Plane z={-1300} w={1400} h={1100} style={{background: '#2e1c2a'}}>
          <div style={{position: 'absolute', left: 480, top: 300, width: 440, height: 800, background: 'linear-gradient(#fff6d8,#ffd27a)', boxShadow: `0 0 ${120 * open}px ${60 * open}px rgba(255,214,140,${0.8 * open})`}} />
        </Plane>
        {/* daun pintu (berengsel kiri) */}
        <Plane x={-220 + 220} y={150} z={-1296} w={440} h={800} ry={-100 * open} origin="0% 50%" style={{left: -220}}>
          <svg viewBox="0 0 440 800" width={440} height={800}>
            <rect x="4" y="4" width="432" height="792" fill="#5a2a1e" stroke={OLC} strokeWidth="8" />
            <rect x="50" y="60" width="340" height="300" fill="#6e3424" stroke={OLC} strokeWidth="6" />
            <rect x="50" y="420" width="340" height="320" fill="#6e3424" stroke={OLC} strokeWidth="6" />
            <path d="M220 130 A70 70 0 1 0 270 260 A56 56 0 1 1 220 130 Z" fill="#eeb83c" stroke={OLC} strokeWidth="6" />
            <circle cx="380" cy="430" r="26" fill="#eeb83c" stroke={OLC} strokeWidth="6" />
            <path d="M372 470 L388 470 L392 510 L368 510 Z" fill="#1a1010" />
          </svg>
          {/* kunci */}
          <div style={{position: 'absolute', left: 380 + lerp(260, 0, keyIn), top: 470, transform: `translate(-10px,-30px) rotate(${90 * keyTurn}deg)`, opacity: keyIn > 0 ? 1 : 0}}>
            <svg viewBox="0 0 220 80" width={220} height={80}><rect x="40" y="32" width="150" height="16" fill="#e0a030" stroke={OLC} strokeWidth="5" /><rect x="160" y="44" width="16" height="24" fill="#e0a030" stroke={OLC} strokeWidth="5" /><circle cx="36" cy="40" r="30" fill="#eeb83c" stroke={OLC} strokeWidth="6" /><circle cx="36" cy="40" r="11" fill="#5a2a1e" /></svg>
          </div>
        </Plane>
        <Plane y={150} z={-1300} w={480} h={840} style={{border: `20px solid #3a1e18`, boxSizing: 'border-box', pointerEvents: 'none'}} />
        {/* sinar cahaya */}
        <Plane y={150} z={-1200} w={1400} h={900} style={{opacity: open * 0.55, background: 'conic-gradient(from 180deg at 50% 40%, transparent 0deg, rgba(255,220,150,0.6) 20deg, transparent 40deg, rgba(255,220,150,0.5) 70deg, transparent 90deg, rgba(255,220,150,0.6) 120deg, transparent 140deg, rgba(255,220,150,0.5) 200deg, transparent 220deg)'}} />
      </Stage>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT.title, fontSize: 150, color: '#ffd27a', textShadow: `6px 6px 0 ${OLC}`, WebkitTextStroke: `4px ${OLC}`, opacity: pr(f, 80, 92, (x) => x) * (1 - pr(f, 128, 140, (x) => x)), transform: `scale(${1 + 0.06 * Math.sin(f * 0.6) * pr(f, 84, 124)})`}}>
        {yr}
      </div>
      <AbsoluteFill style={{background: '#fffaf0', opacity: flash}} />
    </Fade>
  );
};

// ================= SC4: bulan & matahari =================
const SceneMoon: React.FC = () => {
  const f = useCurrentFrame();
  const night = pr(f, 0, 46, io);
  const sunY = lerp(520, 1400, pr(f, 0, 40, io));
  const moonY = lerp(1000, 560, pr(f, 14, 80, eo));
  const cam: Cam = {rx: lerp(5, -3, pr(f, 0, 100, io)), y: lerp(40, -40, pr(f, 0, 100, io)), dolly: lerp(0, 120, pr(f, 0, 100))};
  const sky = `linear-gradient(${['#2a1a4a', '#141a40'][0]} 0%, ${night < 1 ? '#000' : '#000'} 0%)`;
  const words = 'The moon remembers what the sun forgets.'.split(' ');
  const wT = [12.72, 12.88, 13.1, 13.62, 13.9, 14.06, 14.26].map((t) => (t - 12.33) * FPS);
  return (
    <Fade dur={100} inF={0} outF={10}>
      <AbsoluteFill style={{background: `linear-gradient(#ff9a52, #ffcf7a)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(#0a0f2e, #2a2a66 70%, #4a3a7a)', opacity: night}} />
      {Array.from({length: 60}).map((_, i) => <div key={i} style={{position: 'absolute', left: rnd('x' + i) * 1920, top: rnd('y' + i) * 620, width: 4, height: 4, borderRadius: 4, background: '#fff', opacity: night * (0.4 + 0.6 * Math.abs(Math.sin(f * 0.1 + i)))}} />)}
      <Stage cam={cam}>
        <Plane z={-900} y={-120 + 0} w={4000} h={2600}>
          <div style={{position: 'absolute', left: 2000 - 260, top: sunY * 1.6 - 260, width: 520, height: 520, borderRadius: '50%', background: '#ffde7a', border: `8px solid ${OLC}`, opacity: 1 - night}} />
          <Glow x={2000 + 1050} y={moonY * 1.6} r={760} color="rgba(190,210,255,0.55)" o={night} />
          <div style={{position: 'absolute', left: 2000 + 1050 - 230, top: moonY * 1.6 - 230, width: 460, height: 460, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #fffbe8, #e4e2d0)', border: `8px solid ${OLC}`, opacity: night}}>
            {[[120, 140, 50], [280, 260, 36], [200, 330, 28]].map(([x, y, r], i) => <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: '#d4d0bc'}} />)}
          </div>
        </Plane>
        <Plane z={-600} y={420} w={4200} h={1400}>
          <svg viewBox="0 0 4200 1400" width={4200} height={1400}>
            <path d="M1300 700 L1700 260 L2100 700 Z" fill={night > 0.5 ? '#2a2448' : '#b0683a'} stroke={OLC} strokeWidth="10" />
            <path d="M1700 260 L2100 700 L1850 700 Z" fill="rgba(0,0,0,0.25)" />
            <path d="M2200 700 L2480 400 L2760 700 Z" fill={night > 0.5 ? '#262044' : '#a35e34'} stroke={OLC} strokeWidth="10" />
            <rect x="0" y="690" width="4200" height="710" fill={night > 0.5 ? '#2e2650' : '#c98a4e'} />
          </svg>
        </Plane>
        <Plane z={-250} y={520} w={3600} h={900}>
          <svg viewBox="0 0 3600 900" width={3600} height={900}><path d="M0 260 Q900 80 1800 240 T3600 200 L3600 900 L0 900 Z" fill={night > 0.5 ? '#3a2e5e' : '#d9995a'} stroke={OLC} strokeWidth="10" /></svg>
        </Plane>
        <Plane z={-60} x={430} y={120} w={420} h={560}>
          <div style={{position: 'absolute', left: 60, bottom: 0}}><Edward uid="e_m" height={520} pose={{look: [0.4, -1], armL: 10, armR: 10, blink: 0.1, mouth: 'smile', head: -4}} /></div>
        </Plane>
        <Plane z={40} y={640} w={3200} h={700}>
          <svg viewBox="0 0 3200 700" width={3200} height={700}><path d="M0 120 Q800 20 1600 140 T3200 80 L3200 700 L0 700 Z" fill={night > 0.5 ? '#4a3a6e' : '#e6a868'} stroke={OLC} strokeWidth="10" /></svg>
        </Plane>
      </Stage>
      <div style={{position: 'absolute', left: 150, right: 760, top: 130, textAlign: 'left', fontFamily: FONT.hand, fontWeight: 700, fontSize: 104, color: '#fff7e0', textShadow: `4px 4px 0 ${OLC}, 0 0 30px rgba(190,210,255,0.6)`}}>
        {words.map((w, i) => <span key={i} style={{opacity: pr(f, wT[i], wT[i] + 6, (x) => x), display: 'inline-block', transform: `translateY(${(1 - pr(f, wT[i], wT[i] + 8, eo)) * 20}px)`, marginRight: 24}}>{i === 0 ? '“' : ''}{w}{i === words.length - 1 ? '”' : ''}</span>)}
      </div>
    </Fade>
  );
};

// ================= SC5: New York 1988 =================
const Windows: React.FC<{w: number; h: number; seed: string; color: string}> = ({w, h, seed, color}) => (
  <svg width={w} height={h} style={{display: 'block'}}>
    <rect width={w} height={h} fill={color} />
    {Array.from({length: Math.floor((h - 60) / 90)}).map((_, r) =>
      Array.from({length: Math.floor((w - 30) / 70)}).map((__, c) => (
        <rect key={r + '-' + c} x={30 + c * 70} y={50 + r * 90} width={40} height={56} fill={rnd(seed + r + c) > 0.7 ? '#ffd98a' : '#3a4a62'} stroke={OLC} strokeWidth={3} />
      )),
    )}
  </svg>
);
const BLD = [
  {x: -900, z: -300, w: 520, h: 1300, c: '#8a4a3a'}, {x: -950, z: -1000, w: 600, h: 1700, c: '#6e5a4a'}, {x: -900, z: -1800, w: 520, h: 1500, c: '#9a5a3e'}, {x: -950, z: -2600, w: 600, h: 2100, c: '#5a5a6e'},
  {x: 900, z: -400, w: 520, h: 1500, c: '#7a4a5a'}, {x: 950, z: -1200, w: 600, h: 1300, c: '#9a6a4a'}, {x: 900, z: -2000, w: 520, h: 1900, c: '#6a4a3e'}, {x: 950, z: -2800, w: 600, h: 1600, c: '#4e5a72'},
];
const SceneNY: React.FC = () => {
  const f = useCurrentFrame();
  const fly = pr(f, 0, 70, eo);
  const cam: Cam = {dolly: lerp(-600, 900, fly), y: lerp(-120, 40, fly), rx: lerp(-8, -2, fly), ry: lerp(-10, 0, fly)};
  const GROUND = 520;
  const walk = f * 0.32;
  const ninoZ = lerp(-700, -380, pr(f, 0, 90, (x) => x));
  const cab = lerp(-2400, 1400, pr(f, 10, 80, (x) => x));
  const card = pr(f, 8, 26, eo);
  return (
    <Fade dur={90} inF={8} outF={8}>
      <Stage cam={cam} bg="linear-gradient(#ff9e62,#ffd08a 55%,#f4c08a)">
        <Plane z={-3400} y={-200} w={7000} h={2600}>
          <svg viewBox="0 0 7000 2600" width={7000} height={2600}>
            {Array.from({length: 30}).map((_, i) => { const w = 180 + rnd('sk' + i) * 220, h = 500 + rnd('sh' + i) * 1100, x = i * 240; return <rect key={i} x={x} y={2000 - h} width={w} height={h + 600} fill="#c27a6e" opacity={0.55} />; })}
          </svg>
        </Plane>
        <Plane y={GROUND} z={-1400} w={1300} h={4200} rx={90} style={{background: 'linear-gradient(90deg,#4a4a52 0 45%, #f0c040 45% 46%, #4a4a52 46% 54%, #f0c040 54% 55%, #4a4a52 55%)'}} />
        <Plane x={-950} y={GROUND} z={-1400} w={600} h={4200} rx={90} style={{background: 'repeating-linear-gradient(0deg,#a89a8a 0 120px,#968878 120px 126px)'}} />
        <Plane x={950} y={GROUND} z={-1400} w={600} h={4200} rx={90} style={{background: 'repeating-linear-gradient(0deg,#a89a8a 0 120px,#968878 120px 126px)'}} />
        {BLD.map((b, i) => (
          <Box key={i} x={b.x} y={GROUND - b.h / 2} z={b.z} w={b.w} h={b.h} d={700} front={<Windows w={b.w} h={b.h} seed={'b' + i} color={b.c} />} side={b.c} top="#3a3040" ry={b.x < 0 ? 90 : -90} />
        ))}
        {[-640, 640].map((x) => [0, -900, -1800].map((z) => (
          <Plane key={x + '' + z} x={x} y={GROUND - 300} z={z - 200} w={360} h={600}>
            <svg viewBox="0 0 360 600" width={360} height={600}><rect x="164" y="300" width="32" height="300" fill="#5a3a24" stroke={OLC} strokeWidth="6" /><circle cx="180" cy="210" r="150" fill="#e07a2a" stroke={OLC} strokeWidth="8" /><circle cx="130" cy="170" r="60" fill="#f0a040" /></svg>
          </Plane>
        )))}
        <Plane x={-230} y={GROUND - 95} z={cab * -1 - 200} w={420} h={190}>
          <svg viewBox="0 0 420 190" width={420} height={190}><rect x="10" y="60" width="400" height="90" rx="20" fill="#f2c230" stroke={OLC} strokeWidth="7" /><path d="M90 60 L130 10 L290 10 L330 60 Z" fill="#f2c230" stroke={OLC} strokeWidth="7" /><rect x="140" y="20" width="140" height="36" fill="#8ab4d8" stroke={OLC} strokeWidth="5" /><circle cx="95" cy="155" r="30" fill="#222" stroke={OLC} strokeWidth="6" /><circle cx="325" cy="155" r="30" fill="#222" stroke={OLC} strokeWidth="6" /><rect x="180" y="0" width="60" height="16" fill="#fff" stroke={OLC} strokeWidth="4" /></svg>
        </Plane>
        <Plane x={0} y={GROUND - 330} z={ninoZ} w={400} h={680}>
          <div style={{position: 'absolute', left: 40, bottom: 0, transform: `translateY(${-Math.abs(Math.sin(walk)) * 10}px)`}}>
            <Nino uid="n_ny" height={660} pose={{armL: 6 + Math.sin(walk) * 8, armR: 6 - Math.sin(walk) * 8, foreL: -8, foreR: -8, liftL: Math.max(0, Math.sin(walk)) * 0.12, liftR: Math.max(0, -Math.sin(walk)) * 0.12, mouth: 'smirk', look: [0.3, 0]}} />
          </div>
        </Plane>
      </Stage>
      {/* kartu nama */}
      <div style={{position: 'absolute', left: 110, top: 620, transform: `translateX(${(1 - card) * -700}px)`, opacity: card}}>
        <div style={{fontFamily: FONT.title, fontSize: 96, color: '#fff3dc', WebkitTextStroke: `4px ${OLC}`, textShadow: `6px 6px 0 ${OLC}`, lineHeight: 1}}>NICHOLAS NOLAN</div>
        <div style={{display: 'inline-block', marginTop: 12, fontFamily: FONT.ui, fontWeight: 700, fontSize: 36, letterSpacing: 3, background: R.coat[2], color: '#fff3dc', padding: '8px 20px', border: `4px solid ${OLC}`, borderRadius: 10}}>19 · NEW YORK · 1988</div>
      </div>
    </Fade>
  );
};

// ================= SC6: musim gugur, kartu & THE JOKER =================
const Leaves: React.FC<{f: number; n?: number}> = ({f, n = 26}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: n}).map((_, i) => {
      const sp = 1.2 + rnd('ls' + i) * 2.2, x0 = rnd('lx' + i) * 2100 - 100;
      const y = ((rnd('ly' + i) * 1300 + f * sp * 2.2) % 1300) - 120;
      const x = x0 + Math.sin(f * 0.05 + i) * 60;
      const c = ['#e0702a', '#f0a040', '#c84a2a', '#e8b84a'][i % 4];
      return (
        <svg key={i} viewBox="-20 -14 40 28" width={46} height={32} style={{position: 'absolute', left: x, top: y, transform: `rotate(${f * sp * 3 + i * 40}deg)`}}>
          <path d="M-18 0 Q0 -14 18 0 Q0 14 -18 0 Z" fill={c} stroke={OLC} strokeWidth="2.5" /><path d="M-14 0 L14 0" stroke={OLC} strokeWidth="1.5" />
        </svg>
      );
    })}
  </AbsoluteFill>
);
const Brownstone: React.FC = () => (
  <svg viewBox="0 0 3000 1800" width={3000} height={1800} style={{display: 'block'}}>
    <rect width="3000" height="1800" fill="#8a4a36" />
    {Array.from({length: 40}).map((_, r) => <rect key={r} x="0" y={r * 46} width="3000" height="3" fill="#6e3828" opacity="0.6" />)}
    {[300, 900, 2100, 2700].map((x) => [300, 900].map((y) => (
      <g key={x + '-' + y}><rect x={x - 130} y={y - 40} width="260" height="380" fill="#3a2e3e" stroke={OLC} strokeWidth="10" /><rect x={x - 150} y={y - 70} width="300" height="40" fill="#c9a27a" stroke={OLC} strokeWidth="8" /><rect x={x - 6} y={y - 40} width="12" height="380" fill={OLC} /><rect x={x - 130} y={y + 140} width="260" height="10" fill={OLC} /></g>
    )))}
    <rect x="1340" y="700" width="320" height="700" fill="#3a1e18" stroke={OLC} strokeWidth="10" />
    <rect x="1300" y="650" width="400" height="60" fill="#c9a27a" stroke={OLC} strokeWidth="8" />
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={1250 - i * 30} y={1400 + i * 66} width={500 + i * 60} height="66" fill="#a8806a" stroke={OLC} strokeWidth="6" />)}
  </svg>
);
const SceneAutumn: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const cardT = 133; // "luck" ~22.4s
  const jokT = 162; // "has nothing to do..." ~23.4s
  const flick = pr(f, cardT - 8, cardT + 4, eo) * (1 - pr(f, cardT + 22, cardT + 40, io));
  const cardFly = pr(f, cardT, cardT + 30, eo);
  const jok = pr(f, jokT, jokT + 26, eo);
  const pull = pr(f, jokT, jokT + 40, io);
  const cam: Cam = {ry: lerp(9, -5, pr(f, 0, dur, (x) => x)), rx: lerp(-2, 4, pull), dolly: lerp(120, 300, pr(f, 0, jokT, io)) - 420 * pull, y: lerp(-40, -110, pull)};
  const title = pr(f, 4, 22, eo) * (1 - pr(f, 80, 96, (x) => x));
  const shake = f >= jokT && f < jokT + 10 ? (rnd('sh' + f) - 0.5) * 16 : 0;
  return (
    <Fade dur={dur} inF={10}>
      <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px)`}}>
        <Stage cam={cam} bg="#e8a868">
          <Plane z={-900} y={-150} w={3000} h={1800}><Brownstone /></Plane>
          <Plane z={-500} y={560} w={4200} h={900} rx={90} style={{background: 'repeating-linear-gradient(90deg,#b8a898 0 160px,#a89888 160px 166px)'}} />
          <Plane x={-1050} z={-560} y={-60} w={700} h={1400}>
            <svg viewBox="0 0 700 1400" width={700} height={1400}><rect x="320" y="600" width="60" height="800" fill="#5a3a24" stroke={OLC} strokeWidth="8" /><circle cx="350" cy="450" r="320" fill="#d8641e" stroke={OLC} strokeWidth="10" /><circle cx="250" cy="360" r="140" fill="#f09a3a" /></svg>
          </Plane>
          <Plane x={980} z={-420} y={40} w={200} h={1200}>
            <svg viewBox="0 0 200 1200" width={200} height={1200}><rect x="88" y="200" width="24" height="1000" fill="#2a2a32" stroke={OLC} strokeWidth="6" /><rect x="50" y="120" width="100" height="110" rx="14" fill="#ffe7a0" stroke={OLC} strokeWidth="8" /></svg>
          </Plane>
          {/* THE JOKER di belakang */}
          <Plane x={230} y={-60 - 30 * (1 - jok)} z={-260} w={900} h={1500} style={{opacity: jok}}>
            <Glow x={450} y={620} r={640} color={`rgba(190,110,255,${0.55})`} />
            <div style={{position: 'absolute', left: 110, bottom: 60, transform: `scale(${0.85 + 0.15 * jok}) translateY(${Math.sin(f * 0.08) * 10}px)`, transformOrigin: '50% 100%'}}>
              <Joker uid="j_a" height={1180} pose={{armL: 14, armR: 30, foreR: 24, head: 4}} />
            </div>
          </Plane>
          {/* Nicholas */}
          <Plane x={-180} y={170} z={0} w={760} h={1300}>
            <div style={{position: 'absolute', left: 80, bottom: 0}}>
              <Nino uid="n_a" height={1240} pose={{armR: 28 + 80 * flick, foreR: -10 + 95 * flick, armL: 4, foreL: -6, head: f > jokT ? -3 : 2, look: f > jokT ? [0, 0] : [0.6, -0.2 - flick * 0.6], mouth: f > jokT + 6 ? 'smirk' : 'neutral', brow: f > jokT ? 1 : 0, blink: f % 70 > 66 ? 0.9 : 0}} />
            </div>
          </Plane>
          {/* kartu joker yang dilempar */}
          {f > cardT - 4 && (
            <Plane x={lerp(260, 120, cardFly)} y={lerp(-200, -620, cardFly)} z={lerp(20, 120, cardFly)} w={170} h={240} ry={cardFly * 720} rz={lerp(-10, 8, cardFly)} style={{opacity: 1 - pr(f, jokT + 10, jokT + 22, (x) => x)}}>
              <svg viewBox="0 0 170 240" width={170} height={240}><rect x="4" y="4" width="162" height="232" rx="14" fill="#fff7e0" stroke={OLC} strokeWidth="7" /><text x="18" y="46" fontFamily="Luckiest Guy" fontSize="34" fill={R.coat[2]}>J</text><circle cx="85" cy="128" r="40" fill="#f1eee8" stroke={OLC} strokeWidth="5" /><path d="M50 98 L85 70 L120 98 Z" fill={R.coat[2]} stroke={OLC} strokeWidth="5" /><path d="M66 140 Q85 158 104 140" stroke={OLC} strokeWidth="5" fill="none" /><circle cx="72" cy="124" r="5" fill="#3fdc7a" /><circle cx="98" cy="124" r="5" fill="#3fdc7a" /></svg>
            </Plane>
          )}
        </Stage>
        <Leaves f={f} />
        {/* ledakan kartu saat Joker muncul */}
        {f >= jokT && f < jokT + 40 && Array.from({length: 14}).map((_, i) => {
          const a = (i / 14) * Math.PI * 2, d = pr(f, jokT, jokT + 34, eo) * 900;
          return <div key={i} style={{position: 'absolute', left: 1180 + Math.cos(a) * d, top: 420 + Math.sin(a) * d * 0.6, width: 70, height: 100, background: '#fff7e0', border: `4px solid ${OLC}`, borderRadius: 8, transform: `rotate(${a * 57 + f * 12}deg)`, opacity: 1 - pr(f, jokT + 20, jokT + 40, (x) => x)}} />;
        })}
        {f >= jokT && f < jokT + 6 && <AbsoluteFill style={{background: '#e9c8ff', opacity: 0.6 * (1 - (f - jokT) / 6)}} />}
      </AbsoluteFill>
      <div style={{position: 'absolute', right: 120, top: 110, textAlign: 'right', opacity: title, transform: `translateY(${(1 - title) * -40}px) rotate(-3deg)`}}>
        <div style={{fontFamily: FONT.title, fontSize: 130, color: '#ffcf5a', WebkitTextStroke: `5px ${OLC}`, textShadow: `7px 7px 0 ${OLC}`, lineHeight: 0.95}}>AUTUMN</div>
        <div style={{fontFamily: FONT.title, fontSize: 130, color: '#fff3dc', WebkitTextStroke: `5px ${OLC}`, textShadow: `7px 7px 0 ${OLC}`, lineHeight: 0.95}}>1988</div>
      </div>
      {/* logo penutup */}
      <AbsoluteFill style={{background: 'rgba(20,10,24,0.88)', opacity: pr(f, AUDIO_END - 540 + 2, AUDIO_END - 540 + 14, (x) => x), alignItems: 'center', justifyContent: 'center'}}>
        <div style={{textAlign: 'center', transform: `scale(${0.9 + 0.1 * pr(f, AUDIO_END - 540, AUDIO_END - 540 + 20, eo)})`}}>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, letterSpacing: 10, color: '#c9b6e8'}}>JOJO LIFE</div>
          <div style={{fontFamily: FONT.title, fontSize: 150, color: '#ffcf5a', WebkitTextStroke: `5px ${OLC}`, textShadow: `8px 8px 0 #6e1634`, lineHeight: 1}}>THE NOLAN LEGACY</div>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 38, letterSpacing: 6, color: '#fff3dc', marginTop: 10}}>PART III · STARDUST CRUSADERS · ALTERNATE TIMELINE</div>
        </div>
      </AbsoluteFill>
    </Fade>
  );
};

// ================= subtitle sinkron per kata =================
type W = {w: string; s: number; e: number};
const PHRASES: W[][] = (() => {
  const ws = WORDS as W[], out: W[][] = [];
  let cur: W[] = [];
  ws.forEach((w, i) => {
    cur.push(w);
    const next = ws[i + 1];
    const brk = /[.,?!]$/.test(w.w) || !next || next.s - w.e > 0.45 || cur.length >= 8;
    if (brk) { out.push(cur); cur = []; }
  });
  return out;
})();
const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  // adegan bulan sudah menampilkan kutipan besar -> subtitle disembunyikan di sana
  if (t > 12.5 && t < 15.2) return null;
  const ph = PHRASES.find((p, i) => t >= p[0].s - 0.05 && t < Math.min(p[p.length - 1].e + 0.35, PHRASES[i + 1] ? PHRASES[i + 1][0].s - 0.05 : 99));
  if (!ph) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 64, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 1500, padding: '12px 30px 14px', borderRadius: 16, background: 'rgba(30,20,34,0.82)', border: '3px solid rgba(255,243,220,0.25)', fontFamily: FONT.ui, fontWeight: 600, fontSize: 50, lineHeight: 1.25, color: '#fff3dc', textAlign: 'center'}}>
        {ph.map((w, i) => (
          <span key={i} style={{color: t >= w.s ? (/luck|Nolan|Nicholas|moon/i.test(w.w) ? '#ffcf5a' : '#fff3dc') : 'rgba(255,243,220,0.55)'}}>{w.w}{i < ph.length - 1 ? ' ' : ''}</span>
        ))}
      </div>
    </div>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 3);
  return (
    <>
      <AbsoluteFill style={{backgroundImage: `url(${staticFile('noise.png')})`, backgroundSize: '256px', backgroundPosition: `${Math.floor(rnd('gx' + k) * 256)}px ${Math.floor(rnd('gy' + k) * 256)}px`, opacity: 0.05, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(20,8,16,0.45) 100%)'}} />
    </>
  );
};

export const Intro: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: '#140c10'}}>
      <Sequence from={0} durationInFrames={150}><SceneTent /></Sequence>
      <Sequence from={130} durationInFrames={95}><SceneLetter /></Sequence>
      <Sequence from={212} durationInFrames={160}><SceneDoor /></Sequence>
      <Sequence from={368} durationInFrames={100}><SceneMoon /></Sequence>
      <Sequence from={458} durationInFrames={90}><SceneNY /></Sequence>
      <Sequence from={540} durationInFrames={TOTAL - 540}><SceneAutumn dur={TOTAL - 540} /></Sequence>
      <Grain />
      <Subtitles />
      <Audio src={staticFile('vo.wav')} />
    </AbsoluteFill>
  );
};
