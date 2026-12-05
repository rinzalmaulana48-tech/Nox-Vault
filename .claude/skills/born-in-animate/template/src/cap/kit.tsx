// Toolkit dasar gaya Born In Animate: waktu/easing, kamera parallax 2D, teks layar, subtitle karaoke (opsional), grain.
import React from 'react';
import {AbsoluteFill, Easing, continueRender, delayRender, random, staticFile, useCurrentFrame} from 'remotion';
import WORDS from '../vo_words.json';
import {BRAND} from '../brand';

export const FPS = 30;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const io = Easing.bezier(0.45, 0, 0.2, 1);
export const eo = Easing.bezier(0.16, 1, 0.3, 1);
export const lin = (t: number) => t;
export const pr = (f: number, a: number, b: number, e: (t: number) => number = io) => e(clamp((f - a) / Math.max(1, b - a)));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (s: string | number) => random(String(s));
// nilai bergoyang halus (idle), deterministik
export const wob = (f: number, seed: number, amp = 1, per = 90) => amp * Math.sin((f / per) * Math.PI * 2 + seed * 1.7);
// pegas kecil untuk "pop" masuk
export const pop = (f: number, at: number, d = 10) => {
  const t = clamp((f - at) / d);
  return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t);
};

export const OL = '#1d1820';
export const FONT = {title: '"Luckiest Guy", sans-serif', ui: 'Fredoka, sans-serif', hand: 'Caveat, cursive'};
export const CREAM = '#fff3dc';
export const RED = '#c8283c';
export const GOLD = '#ffcf5a';

export const useFonts = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const defs: [string, string, string][] = [
      ['Luckiest Guy', 'fonts/luckiest-guy-latin-400-normal.woff2', '400'],
      ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600'],
      ['Fredoka', 'fonts/fredoka-latin-700-normal.woff2', '700'],
      ['Caveat', 'fonts/caveat-latin-700-normal.woff2', '700'],
    ];
    Promise.all(defs.map(async ([fa, file, w]) => {
      const ff = new FontFace(fa, `url(${staticFile(file)})`, {weight: w});
      await ff.load();
      document.fonts.add(ff);
    })).then(() => continueRender(h));
  }, [h]);
};

// ---------------- kamera 2D + parallax ----------------
// Dunia = 1920x1080. cam: titik pusat (x,y), zoom z, rotasi r (derajat).
export type Cam = {x: number; y: number; z: number; r?: number};
export const CAM0: Cam = {x: 960, y: 540, z: 1, r: 0};
const CamCtx = React.createContext<Cam>(CAM0);
export const camLerp = (a: Partial<Cam>, b: Partial<Cam>, t: number): Cam => {
  const A = {...CAM0, ...a}, B = {...CAM0, ...b};
  return {x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t), z: A.z * Math.pow(B.z / A.z, t), r: lerp(A.r || 0, B.r || 0, t)};
};
// keyframe kamera: [[frame, cam], ...]
export const camKeys = (f: number, keys: [number, Partial<Cam>][], e = io): Cam => {
  if (f <= keys[0][0]) return {...CAM0, ...keys[0][1]};
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, ca] = keys[i], [b, cb] = keys[i + 1];
    if (f <= b) return camLerp(ca, cb, e(clamp((f - a) / Math.max(1, b - a))));
  }
  return {...CAM0, ...keys[keys.length - 1][1]};
};
export const Camera: React.FC<{cam: Cam; shake?: number; children: React.ReactNode; bg?: string}> = ({cam, shake = 0, children, bg}) => {
  const f = useCurrentFrame();
  const c = shake ? {...cam, x: cam.x + (rnd('sx' + f) - 0.5) * shake, y: cam.y + (rnd('sy' + f) - 0.5) * shake} : cam;
  return <CamCtx.Provider value={c}><AbsoluteFill style={{overflow: 'hidden', background: bg}}>{children}</AbsoluteFill></CamCtx.Provider>;
};
// Lapisan dengan faktor parallax p (0 = diam, 1 = ikut kamera penuh). Anak-anaknya pakai koordinat dunia 1920x1080.
export const Layer: React.FC<{p?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({p = 1, children, style}) => {
  const c = React.useContext(CamCtx);
  const cx = 960 + (c.x - 960) * p, cy = 540 + (c.y - 540) * p, z = Math.pow(c.z, p), r = (c.r || 0) * p;
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(960px,540px) rotate(${r}deg) scale(${z}) translate(${-cx}px,${-cy}px)`, ...style}}>
      {children}
    </AbsoluteFill>
  );
};
// SVG dunia dengan margin (boleh menggambar di luar 1920x1080 untuk pan/zoom)
export const W: React.FC<{children: React.ReactNode; m?: number}> = ({children, m = 700}) => (
  <svg viewBox={`${-m} ${-m} ${1920 + 2 * m} ${1080 + 2 * m}`} width={1920 + 2 * m} height={1080 + 2 * m}
    style={{position: 'absolute', left: -m, top: -m, overflow: 'visible'}}>{children}</svg>
);

// ---------------- efek ----------------
export const Flash: React.FC<{at: number[]; d?: number; color?: string; o?: number}> = ({at, d = 6, color = '#fff', o = 0.9}) => {
  const f = useCurrentFrame();
  const v = Math.max(0, ...at.map((a) => (f >= a && f < a + d ? 1 - (f - a) / d : 0)));
  return v ? <AbsoluteFill style={{background: color, opacity: v * o}} /> : null;
};
export const Dim: React.FC<{o: number; color?: string}> = ({o, color = '#0c0710'}) => <AbsoluteFill style={{background: color, opacity: o}} />;
export const Vignette: React.FC<{o?: number}> = ({o = 0.5}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(14,6,14,${o}) 100%)`}} />
);
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 3);
  return (
    <AbsoluteFill style={{backgroundImage: `url(${staticFile('noise.png')})`, backgroundSize: '256px',
      backgroundPosition: `${Math.floor(rnd('gx' + k) * 256)}px ${Math.floor(rnd('gy' + k) * 256)}px`, opacity: 0.05, mixBlendMode: 'multiply'}} />
  );
};
// garis-garis "rewind"
export const Rewind: React.FC<{o: number}> = ({o}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: o}}>
      {Array.from({length: 7}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: 0, right: 0, top: ((rnd('rw' + i + Math.floor(f / 2)) * 1080) | 0), height: 6 + 18 * rnd('rh' + i), background: 'rgba(255,243,220,0.35)'}} />
      ))}
      <div style={{position: 'absolute', right: 70, top: 60, fontFamily: FONT.ui, fontWeight: 700, fontSize: 64, color: CREAM}}>◀◀</div>
    </AbsoluteFill>
  );
};

// ---------------- teks layar ----------------
const stroke = (w: number, c = OL) => ({WebkitTextStroke: `${w}px ${c}`, paintOrder: 'stroke fill' as const});

// label lokasi / waktu (kiri atas, efek ketik)
export const Tag: React.FC<{text: string; at?: number; f: number; sub?: string}> = ({text, at = 6, f, sub}) => {
  const n = Math.round(clamp((f - at) / 20) * text.length);
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: 70, top: 62}}>
      <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: CREAM, background: 'rgba(29,24,32,0.85)', padding: '9px 20px', borderRadius: 10, borderLeft: `8px solid ${RED}`, display: 'inline-block'}}>
        {text.slice(0, n)}<span style={{opacity: n < text.length && Math.floor(f / 6) % 2 ? 1 : 0}}>▌</span>
      </div>
      {sub && f > at + 22 ? <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 26, color: CREAM, marginTop: 8, marginLeft: 4, opacity: pr(f, at + 22, at + 32), textShadow: '0 2px 6px #000'}}>{sub}</div> : null}
    </div>
  );
};

// judul besar
export const Big: React.FC<{text: string; f: number; at?: number; x?: number; y?: number; size?: number; color?: string; shadow?: string; rot?: number; sub?: string}> =
  ({text, f, at = 0, x = 960, y = 540, size = 150, color = GOLD, shadow = '#6e1634', rot = 0, sub}) => {
    if (f < at) return null;
    const s = pop(f, at, 12);
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, textAlign: 'center', whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: FONT.title, fontSize: size, color, ...stroke(size / 22), textShadow: `${size / 18}px ${size / 18}px 0 ${shadow}`, lineHeight: 1}}>{text}</div>
        {sub ? <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: size * 0.24, color: CREAM, letterSpacing: 4, marginTop: size * 0.08, ...stroke(4)}}>{sub}</div> : null}
      </div>
    );
  };

// stempel merah "REMEMBER"
export const Remember: React.FC<{f: number; at: number; x?: number; y?: number; text?: string; rot?: number; size?: number}> = ({f, at, x = 1480, y = 250, text = 'REMEMBER', rot = -12, size = 92}) => {
  if (f < at) return null;
  const t = clamp((f - at) / 7);
  const sc = lerp(2.4, 1, eo(t));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, opacity: t < 1 ? t : 1}}>
      <div style={{fontFamily: FONT.title, fontSize: size, color: RED, border: `${size / 11}px solid ${RED}`, borderRadius: size / 6, padding: `${size * 0.08}px ${size * 0.28}px 0`, lineHeight: 1.05, letterSpacing: 4,
        background: 'rgba(255,243,220,0.9)', boxShadow: '0 8px 0 rgba(0,0,0,0.25)'}}>{text}</div>
    </div>
  );
};

// label nama + panah ke target
export const NameLabel: React.FC<{f: number; at: number; x: number; y: number; tx?: number; ty?: number; name: string; sub?: string; side?: 'l' | 'r'}> = ({f, at, x, y, tx, ty, name, sub, side = 'l'}) => {
  if (f < at) return null;
  const t = pr(f, at, at + 10, eo);
  return (
    <>
      {tx !== undefined && ty !== undefined ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <defs><marker id={'ah' + name.length + at} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill={CREAM} /></marker></defs>
          <path d={`M${x} ${y + 40} Q ${(x + tx) / 2} ${Math.min(y, ty) - 60} ${lerp(x, tx, t)} ${lerp(y + 40, ty, t)}`} fill="none" stroke={CREAM} strokeWidth={6} strokeLinecap="round"
            markerEnd={`url(#ah${name.length}${at})`} style={{filter: 'none'}} opacity={t} />
        </svg>
      ) : null}
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(${side === 'l' ? '-50%' : '-50%'},-100%) scale(${0.6 + 0.4 * t})`, opacity: t, textAlign: 'center', whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: FONT.title, fontSize: 58, color: CREAM, ...stroke(7), lineHeight: 1}}>{name}</div>
        {sub ? <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 28, color: GOLD, ...stroke(5), marginTop: 4}}>{sub}</div> : null}
      </div>
    </>
  );
};

// kartu bab (overlay di awal bab)
export const ChapterCard: React.FC<{f: number; num: string; title: string; dur?: number}> = ({f, num, title, dur = 66}) => {
  if (f > dur) return null;
  const a = pr(f, 0, 10, eo), b = 1 - pr(f, dur - 10, dur, io);
  const o = Math.min(a, b);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <AbsoluteFill style={{background: 'rgba(16,8,18,0.72)'}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{transform: `scale(${0.92 + 0.08 * a})`, textAlign: 'center'}}>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 40, letterSpacing: 14, color: '#e8b9c8'}}>CHAPTER {num}</div>
          <div style={{width: 520 * a, height: 6, background: RED, margin: '14px auto 18px', borderRadius: 3}} />
          <div style={{fontFamily: FONT.title, fontSize: Math.min(132, 2400 / title.length), color: CREAM, ...stroke(6), textShadow: '7px 7px 0 #6e1634', lineHeight: 1, whiteSpace: 'nowrap'}}>{title}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// kutipan / balon teks
export const Quote: React.FC<{f: number; at: number; text: string; x?: number; y?: number; w?: number; size?: number; tail?: 'l' | 'r' | 'none'}> = ({f, at, text, x = 960, y = 200, w = 900, size = 54, tail = 'none'}) => {
  if (f < at) return null;
  const s = pop(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(-50%,-50%) scale(${s})`, background: CREAM, border: `6px solid ${OL}`, borderRadius: 34, padding: '20px 34px',
      fontFamily: FONT.ui, fontWeight: 700, fontSize: size, color: OL, textAlign: 'center', lineHeight: 1.15, boxShadow: '8px 8px 0 rgba(0,0,0,0.3)'}}>
      {text}
      {tail !== 'none' ? <div style={{position: 'absolute', bottom: -34, [tail === 'l' ? 'left' : 'right']: 90, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `36px solid ${OL}`}} /> : null}
    </div>
  );
};

// angka besar yang menghitung
export const Counter: React.FC<{f: number; at: number; from?: number; to: number; d?: number; x?: number; y?: number; size?: number; prefix?: string; suffix?: string; color?: string}> =
  ({f, at, from = 0, to, d = 30, x = 960, y = 540, size = 220, prefix = '', suffix = '', color = GOLD}) => {
    if (f < at) return null;
    const v = Math.round(lerp(from, to, pr(f, at, at + d, eo)));
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, at, 10)})`, fontFamily: FONT.title, fontSize: size, color, ...stroke(size / 20), textShadow: `${size / 20}px ${size / 20}px 0 #6e1634`, whiteSpace: 'nowrap'}}>
        {prefix}{v.toLocaleString('en-US')}{suffix}
      </div>
    );
  };

// koran berputar masuk
export const Newspaper: React.FC<{f: number; at: number; head: string; sub?: string; x?: number; y?: number; rot?: number; spin?: boolean; date?: string; w?: number; photo?: React.ReactNode}> =
  ({f, at, head, sub, x = 960, y = 540, rot = -4, spin = true, date = 'CHICAGO', w = 900, photo}) => {
    if (f < at) return null;
    const t = pr(f, at, at + 16, eo);
    const r = spin ? lerp(rot - 540, rot, t) : rot;
    const s = spin ? lerp(0.1, 1, t) : 1;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s})`, background: '#efe6cf', border: `5px solid ${OL}`, padding: '18px 30px 26px', boxShadow: '12px 12px 0 rgba(0,0,0,0.35)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT.ui, fontWeight: 700, fontSize: 20, color: '#4a3a30', borderBottom: '3px solid #4a3a30', paddingBottom: 4}}>
          <span>{date}</span><span>THE DAILY TRIBUNE*</span><span>2 CENTS</span>
        </div>
        <div style={{fontFamily: FONT.title, fontSize: w / 9.5, color: OL, lineHeight: 1.02, textAlign: 'center', margin: '12px 0 6px'}}>{head}</div>
        {sub ? <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: w / 28, color: '#4a3a30', textAlign: 'center'}}>{sub}</div> : null}
        <div style={{display: 'flex', gap: 18, marginTop: 12}}>
          {photo ? <div style={{width: w * 0.42, height: w * 0.27, border: `4px solid ${OL}`, overflow: 'hidden', background: '#b9ad94', flex: 'none'}}>{photo}</div> : null}
          <div style={{flex: 1}}>{Array.from({length: 7}).map((_, i) => <div key={i} style={{height: 9, background: '#b9ad94', margin: '9px 0', width: `${70 + 30 * rnd('np' + i + head)}%`}} />)}</div>
        </div>
      </div>
    );
  };

// tanda silang merah yang tergambar
export const Cross: React.FC<{f: number; at: number; x: number; y: number; s?: number}> = ({f, at, x, y, s = 160}) => {
  if (f < at) return null;
  const a = pr(f, at, at + 6, lin), b = pr(f, at + 5, at + 11, lin);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={`M${x - s} ${y - s} L${x + s} ${y + s}`} stroke={RED} strokeWidth={s / 6} strokeLinecap="round" pathLength={1} strokeDasharray={`${a} 1`} />
      <path d={`M${x + s} ${y - s} L${x - s} ${y + s}`} stroke={RED} strokeWidth={s / 6} strokeLinecap="round" pathLength={1} strokeDasharray={`${b} 1`} />
    </svg>
  );
};

// watermark kanal
export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', right: 46, top: 40, fontFamily: FONT.title, fontSize: 28, color: 'rgba(255,243,220,0.75)', letterSpacing: 2, ...stroke(4, 'rgba(29,24,32,0.6)')}}>{BRAND.name}</div>
);

// ---------------- subtitle karaoke ----------------
type Wd = {w: string; s: number; e: number};
const PHRASES: Wd[][] = (() => {
  const ws = WORDS as Wd[], out: Wd[][] = [];
  let cur: Wd[] = [];
  ws.forEach((w, i) => {
    cur.push(w);
    const next = ws[i + 1];
    const brk = /[.,?!]$/.test(w.w) || !next || next.s - w.e > 0.45 || cur.length >= 8;
    if (brk) { out.push(cur); cur = []; }
  });
  return out;
})();
const KEY = /^(Capone|Scarface|Torrio|O'Banion|Sonny|Mae|Wilson|Ness|Alcatraz|Chicago|Brooklyn|Florida|REMEMBER|Remember|seven|Seven|eleven|Eleven|85|40886)/;
export const Subtitles: React.FC<{hide?: [number, number][]}> = ({hide = []}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const idx = PHRASES.findIndex((p, i) => t >= p[0].s - 0.05 && t < Math.min(p[p.length - 1].e + 0.35, PHRASES[i + 1] ? PHRASES[i + 1][0].s - 0.05 : 9999));
  if (idx < 0) return null;
  const ph = PHRASES[idx];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 64, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 1500, padding: '10px 28px 12px', borderRadius: 16, background: 'rgba(29,24,32,0.82)', border: '3px solid rgba(255,243,220,0.22)', fontFamily: FONT.ui, fontWeight: 600, fontSize: 48, lineHeight: 1.25, color: CREAM, textAlign: 'center'}}>
        {ph.map((w, i) => (
          <React.Fragment key={i}>
            <span style={{whiteSpace: 'nowrap', color: t >= w.s ? (KEY.test(w.w) ? GOLD : CREAM) : 'rgba(255,243,220,0.55)'}}>{w.w}</span>{i < ph.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
