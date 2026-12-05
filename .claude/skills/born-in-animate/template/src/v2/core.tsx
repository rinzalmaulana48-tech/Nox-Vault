// Kit gaya Born In Animate: bahasa kamera & paket visual (label lokasi, judul nama, kartu bab, balon, stempel, panah).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, staticFile, delayRender, continueRender} from 'remotion';
import {OL, CREAM, RED, GOLD, FONT, pr, pop, clamp, lerp, eo, io} from '../cap/kit';
import {BRAND} from '../brand';

export {OL, CREAM, RED, GOLD, FONT};

export const useFonts2 = () => {
  const [h] = React.useState(() => delayRender('fonts2'));
  React.useEffect(() => {
    const defs: [string, string, string][] = [
      ['Luckiest Guy', 'fonts/luckiest-guy-latin-400-normal.woff2', '400'],
      ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600'],
      ['Fredoka', 'fonts/fredoka-latin-700-normal.woff2', '700'],
      ['Caveat', 'fonts/caveat-latin-700-normal.woff2', '700'],
      ['Pirata One', 'fonts/pirata-one-latin-400-normal.woff2', '400'],
      ['Playfair Display', 'fonts/playfair-display-latin-400-normal.woff2', '400'],
      ['Playfair Display', 'fonts/playfair-display-latin-700-normal.woff2', '700'],
    ];
    Promise.all(defs.map(async ([fa, file, w]) => {
      const ff = new FontFace(fa, `url(${staticFile(file)})`, {weight: w});
      await ff.load();
      document.fonts.add(ff);
    })).then(() => continueRender(h));
  }, [h]);
};

// ---------- framing (koordinat dunia 1920x1080) ----------
// Figure: (x,y) = kaki, h = tinggi. Wajah ~ y - 0.89h.
// MCU: dada ke atas, kepala di sepertiga atas.
export const MCU = (x: number, k = 1) => ({x, y: 100 + 2250 * k, h: 2250 * k});
// CU: kepala + bahu.
export const CU = (x: number, k = 1) => ({x, y: 40 + 3500 * k, h: 3500 * k});
// MED: pinggang ke atas.
export const MED = (x: number, k = 1) => ({x, y: 180 + 1500 * k, h: 1500 * k});
// WIDE: seluruh badan
export const FULL = (x: number, floor = 980, h = 640) => ({x, y: floor, h});

// ---------- teks/paket ----------
// label lokasi kiri bawah (seperti "LIBERTY CITY" di referensi)
export const LocTag: React.FC<{f: number; text: string; sub?: string; at?: number}> = ({f, text, sub, at = 4}) => {
  if (f < at) return null;
  const t = pr(f, at, at + 10, eo);
  return (
    <div style={{position: 'absolute', left: 56, bottom: 56, opacity: t, transform: `translateX(${(1 - t) * -30}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(20,14,24,0.86)', border: '2px solid rgba(255,243,220,0.35)', borderRadius: 6, padding: '8px 18px 8px 12px'}}>
        <div style={{width: 8, height: 30, background: RED, borderRadius: 2}} />
        <div>
          <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: CREAM, lineHeight: 1.05}}>{text}</div>
          {sub ? <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 17, letterSpacing: 2, color: 'rgba(255,243,220,0.7)'}}>{sub}</div> : null}
        </div>
      </div>
    </div>
  );
};

// judul nama karakter bergaya (seperti "TOMMY VERCETTI")
export const NameTitle: React.FC<{f: number; at: number; text: string; x?: number; y?: number; size?: number; color?: string; shadow?: string; rot?: number; sub?: string}> = ({f, at, text, x = 340, y = 860, size = 104, color = CREAM, shadow = RED, rot = -5, sub}) => {
  if (f < at) return null;
  const s = pop(f, at, 12);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, textAlign: 'center', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: FONT.title, fontSize: size, color, WebkitTextStroke: `${size / 16}px ${OL}`, paintOrder: 'stroke fill', textShadow: `${size / 14}px ${size / 14}px 0 ${shadow}, ${size / 14 + 4}px ${size / 14 + 4}px 0 ${OL}`, lineHeight: 1}}>{text}</div>
      {sub ? <div style={{fontFamily: FONT.ui, fontWeight: 700, fontSize: size * 0.24, letterSpacing: 5, color: CREAM, WebkitTextStroke: `5px ${OL}`, paintOrder: 'stroke fill', marginTop: 8}}>{sub}</div> : null}
    </div>
  );
};

// kartu bab: layar hitam, judul serif kecil (seperti referensi)
export const ChapterBlack: React.FC<{f: number; d: number; num: string; title: string}> = ({f, d, num, title}) => {
  const o = pr(f, 0, 8) * (1 - pr(f, d - 8, d));
  const s = 1 + f * 0.0012;
  return (
    <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: o, transform: `scale(${s})`, textAlign: 'center'}}>
        <svg width={92} height={92} viewBox="0 0 56 56" style={{display: 'block', margin: '0 auto 22px'}}>
          <circle cx={28} cy={28} r={25} fill="#2a1820" stroke="#c8a050" strokeWidth={2} />
          <path d="M14 36 L18 20 L24 30 L28 16 L32 30 L38 20 L42 36 Z" fill="#c8a050" />
        </svg>
        <div style={{fontFamily: '"Playfair Display", serif', fontSize: 34, letterSpacing: 12, color: '#bfb4a4'}}>CHAPTER {num}</div>
        <div style={{fontFamily: '"Pirata One", serif', fontSize: 138, color: '#f2ead8', marginTop: 4, lineHeight: 1.1, letterSpacing: 1}}>{title}</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 14}}>
          <div style={{width: 16, height: 16, borderRadius: 8, background: RED}} />
          <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: '#9a9088'}}>{BRAND.handle}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// balon ucapan
export const Bubble: React.FC<{f: number; at: number; text: string; x: number; y: number; w?: number; size?: number; tail?: 'l' | 'r' | 'b' | 'none'; until?: number}> = ({f, at, text, x, y, w = 420, size = 34, tail = 'b', until}) => {
  if (f < at || (until !== undefined && f > until)) return null;
  const s = pop(f, at, 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) scale(${s})`, transformOrigin: tail === 'l' ? '10% 100%' : tail === 'r' ? '90% 100%' : '50% 100%'}}>
      <div style={{position: 'relative', background: '#fbf6ea', border: `4px solid ${OL}`, borderRadius: 26, padding: '14px 26px', maxWidth: w, fontFamily: FONT.ui, fontWeight: 700, fontSize: size, color: OL, textAlign: 'center', lineHeight: 1.15, boxShadow: '6px 6px 0 rgba(0,0,0,0.25)'}}>
        {text}
        {tail !== 'none' ? (
          <svg width={50} height={40} style={{position: 'absolute', bottom: -34, left: tail === 'l' ? 30 : tail === 'r' ? undefined : '50%', right: tail === 'r' ? 30 : undefined, marginLeft: tail === 'b' ? -25 : 0, overflow: 'visible'}}>
            <path d={tail === 'r' ? 'M4 0 L40 36 L30 0' : 'M10 0 L4 36 L40 0'} fill="#fbf6ea" stroke={OL} strokeWidth={4} strokeLinejoin="round" />
            <path d={tail === 'r' ? 'M2 -3 L34 -3' : 'M6 -3 L42 -3'} stroke="#fbf6ea" strokeWidth={6} />
          </svg>
        ) : null}
      </div>
    </div>
  );
};

// stempel merah REMEMBER (seperti referensi)
export const Stamp: React.FC<{f: number; at: number; x?: number; y?: number; text?: string; rot?: number; size?: number}> = ({f, at, x = 1560, y = 210, text = 'REMEMBER', rot = -8, size = 64}) => {
  if (f < at) return null;
  const t = clamp((f - at) / 7);
  const s = lerp(1.9, 1, eo(t));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: Math.min(1, t * 2.5)}}>
      <div style={{border: `6px solid ${RED}`, borderRadius: 10, padding: '6px 20px', fontFamily: FONT.title, fontSize: size, color: RED, letterSpacing: 2, background: 'rgba(255,243,220,0.9)', lineHeight: 1.05}}>{text}</div>
    </div>
  );
};

// label nama dengan panah melengkung (seperti "SONNY FORELLI" + panah)
export const Arrow: React.FC<{f: number; at: number; name: string; x: number; y: number; tx: number; ty: number; size?: number; color?: string}> = ({f, at, name, x, y, tx, ty, size = 34, color = CREAM}) => {
  if (f < at) return null;
  const t = pr(f, at, at + 10, eo);
  const mx = (x + tx) / 2 + (ty - y) * 0.25, my = (y + ty) / 2 - Math.abs(tx - x) * 0.18;
  const ang = Math.atan2(ty - my, tx - mx);
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M${x} ${y + 18} Q${mx} ${my} ${tx} ${ty}`} fill="none" stroke={OL} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} />
        <path d={`M${x} ${y + 18} Q${mx} ${my} ${tx} ${ty}`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 1`} />
        {t > 0.95 ? <path d={`M${tx} ${ty} l${Math.cos(ang + 2.6) * 22} ${Math.sin(ang + 2.6) * 22} M${tx} ${ty} l${Math.cos(ang - 2.6) * 22} ${Math.sin(ang - 2.6) * 22}`} stroke={color} strokeWidth={4} strokeLinecap="round" /> : null}
      </svg>
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(f, at, 8)})`, fontFamily: FONT.title, fontSize: size, color, WebkitTextStroke: `6px ${OL}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap', letterSpacing: 1}}>{name}</div>
    </>
  );
};

// ---------- cahaya / suasana ----------
export const Tint: React.FC<{c: string; o: number; mode?: React.CSSProperties['mixBlendMode']}> = ({c, o, mode = 'multiply'}) => <AbsoluteFill style={{background: c, opacity: o, mixBlendMode: mode}} />;
export const Vig: React.FC<{o?: number; c?: string}> = ({o = 0.55, c = '14,6,14'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(${c},${o}) 100%)`}} />
);
export const Fade: React.FC<{f: number; d: number; i?: number; o?: number; c?: string}> = ({f, d, i = 0, o = 0, c = '#000'}) => {
  const v = Math.max(i ? 1 - clamp(f / i) : 0, o ? clamp((f - (d - o)) / o) : 0);
  return v > 0 ? <AbsoluteFill style={{background: c, opacity: v}} /> : null;
};
export const FlashW: React.FC<{f: number; at: number[]; d?: number; o?: number; c?: string}> = ({f, at, d = 6, o = 0.8, c = '#fff'}) => {
  const v = Math.max(0, ...at.map((a) => (f >= a && f < a + d ? 1 - (f - a) / d : 0)));
  return v ? <AbsoluteFill style={{background: c, opacity: v * o}} /> : null;
};
// bingkai foto kilas-balik (abu/sepia) di tengah
export const PhotoFrame: React.FC<{children: React.ReactNode; w?: number; h?: number; r?: number; sepia?: boolean; gray?: boolean; caption?: string; x?: number; y?: number; s?: number}> = ({children, w = 1100, h = 700, r = -2, sepia, gray, caption, x = 960, y = 520, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s})`, background: '#f6f0e2', padding: '22px 22px 70px', boxShadow: '14px 18px 0 rgba(0,0,0,0.35)', border: `4px solid ${OL}`}}>
    <div style={{width: w, height: h, overflow: 'hidden', position: 'relative', border: `3px solid ${OL}`, filter: sepia ? 'sepia(0.85) contrast(0.95)' : gray ? 'grayscale(1) contrast(1.05)' : undefined}}>{children}</div>
    {caption ? <div style={{position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.hand, fontSize: 46, color: OL}}>{caption}</div> : null}
  </div>
);
// layar terbagi (telepon) dengan garis miring
export const Split: React.FC<{left: React.ReactNode; right: React.ReactNode; f: number; slant?: number}> = ({left, right, f, slant = 80}) => {
  const t = pr(f, 0, 10, eo);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `polygon(0 0, ${50 + slant / 38.4}% 0, ${50 - slant / 38.4}% 100%, 0 100%)`, transform: `translateX(${(1 - t) * -200}px)`}}>{left}</AbsoluteFill>
      <AbsoluteFill style={{clipPath: `polygon(${50 + slant / 38.4}% 0, 100% 0, 100% 100%, ${50 - slant / 38.4}% 100%)`, transform: `translateX(${(1 - t) * 200}px)`}}>{right}</AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${960 + slant} 0 L${960 - slant} 1080`} stroke={OL} strokeWidth={14} /><path d={`M${960 + slant} 0 L${960 - slant} 1080`} stroke={CREAM} strokeWidth={5} /></svg>
    </AbsoluteFill>
  );
};
// watermark + grain sama seperti v1
export const Handle: React.FC = () => (
  <div style={{position: 'absolute', right: 40, top: 30, display: 'flex', alignItems: 'center', gap: 8, opacity: 0.75}}>
    <div style={{width: 12, height: 12, borderRadius: 6, background: RED}} />
    <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 20, letterSpacing: 2, color: CREAM, WebkitTextStroke: '3px rgba(20,14,24,0.6)', paintOrder: 'stroke fill'}}>{BRAND.handle}</div>
  </div>
);
export const useF = () => useCurrentFrame();
export {pr, pop, clamp, lerp, eo, io};
