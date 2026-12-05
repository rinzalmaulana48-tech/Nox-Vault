// Template shot v2: komponen kecil yang dipakai ulang oleh semua bab.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Layer, W, camKeys, rnd} from '../cap/kit';
import type {Cam} from '../cap/kit';
import {ArmIn} from '../cap/chars';
import {R, P, Ln} from '../cap/world';
import {OL, CREAM, RED, FONT, pr, eo, io, lerp, clamp} from './core';

// Props tiap shot: f = frame lokal, d = durasi shot (frame), s = detik mulai di film, a(detik film) = frame lokal.
export type SP = {f: number; d: number; a: (sec: number) => number; s: number};

// prop tegak di tangan (membatalkan rotasi lengan): up('R', armR, elbR, <Benda/>)
export const up = (side: 'L' | 'R', a: number, e: number, node: React.ReactNode, dx = 0, dy = 40) =>
  <g transform={`rotate(${-e}) rotate(${-a})${side === 'R' ? ' scale(-1 1)' : ''} translate(${dx} ${dy})`}>{node}</g>;

// gerak kamera pelan sepanjang shot (dorong/geser)
export const drift = (f: number, d: number, a: Partial<Cam>, b: Partial<Cam>): Cam =>
  camKeys(f, [[0, {x: 960, y: 540, z: 1, ...a}], [d, {x: 960, y: 540, z: 1, ...b}]], (t) => t * (2 - t) * 0.5 + t * 0.5);
export const push = (f: number, d: number, z0 = 1, z1 = 1.08, x = 960, y = 540, dx = 0, dy = 0) => drift(f, d, {x, y, z: z0}, {x: x + dx, y: y + dy, z: z1});

export const blurS = (px: number): React.CSSProperties => ({filter: `blur(${px}px)`});
// Sc: kamera + lapisan. bg = latar (diblur bila blur>0), mid = karakter, fg = depan (blur opsional)
export const Sc: React.FC<{cam: Cam; bg?: React.ReactNode; blur?: number; mid?: React.ReactNode; fg?: React.ReactNode; fgBlur?: number; base?: string; shake?: number; pbg?: number; children?: React.ReactNode}> =
  ({cam, bg, blur = 0, mid, fg, fgBlur = 0, base = '#140c14', shake, pbg = 1, children}) => (
  <>
    <Camera cam={cam} bg={base} shake={shake}>
      {bg ? <Layer p={pbg} style={blur ? blurS(blur) : undefined}><W>{bg}</W></Layer> : null}
      {mid ? <Layer p={1}><W>{mid}</W></Layer> : null}
      {fg ? <Layer p={1.15} style={fgBlur ? blurS(fgBlur) : undefined}><W>{fg}</W></Layer> : null}
    </Camera>
    {children}
  </>
);

// permukaan meja untuk insert (kayu + kolam cahaya)
export const Table: React.FC<{uid: string; c?: string; dark?: string; light?: boolean; cloth?: string}> = ({uid, c = '#6a3c24', dark = '#4e2a18', light = true, cloth}) => (
  <g>
    <rect x={-700} y={-700} width={3320} height={2480} fill={cloth || c} />
    {!cloth ? Array.from({length: 16}).map((_, i) => <path key={i} d={`M-700 ${-300 + i * 130 + rnd(uid + i) * 30} C200 ${-280 + i * 130} 1200 ${-330 + i * 130} 2620 ${-300 + i * 130}`} stroke={dark} strokeWidth={4 + rnd(uid + 'w' + i) * 4} fill="none" opacity={0.7} />)
      : Array.from({length: 30}).map((_, i) => <path key={i} d={`M${-700 + i * 120} -700 L${-700 + i * 120} 1780 M-700 ${-700 + i * 120} L2620 ${-700 + i * 120}`} stroke="rgba(0,0,0,0.12)" strokeWidth={30} />)}
    {light ? <>
      <defs><radialGradient id={uid + 'lp'} cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#fff0c8" stopOpacity={0.35} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient></defs>
      <rect x={-700} y={-700} width={3320} height={2480} fill={`url(#${uid}lp)`} />
    </> : null}
  </g>
);

// lengan siap pakai per karakter
type AP = Omit<React.ComponentProps<typeof ArmIn>, 'uid'> & {uid: string};
export const ARM = {
  capone: (p: AP) => <ArmIn sleeve="#2b3557" sleeveS="#1f2742" stripe="#4a5478" cuff="#f4f0e6" ring {...p} />,
  silk: (p: AP) => <ArmIn sleeve="#8a8fa6" sleeveS="#686d84" cuff="#f4f0e6" ring {...p} />,
  prison: (p: AP) => <ArmIn sleeve="#8a8e94" sleeveS="#6c7076" cuff={null} {...p} />,
  robe: (p: AP) => <ArmIn sleeve="#7a2a3a" sleeveS="#5a1c2a" cuff="#cfe0ec" skin="#dfb49a" skinS="#bd927a" {...p} />,
  torrio: (p: AP) => <ArmIn sleeve="#2e2c30" sleeveS="#1e1c20" cuff="#f4f0e6" {...p} />,
  cop: (p: AP) => <ArmIn sleeve="#2a3450" sleeveS="#1c2438" cuff={null} {...p} />,
  dark: (p: AP) => <ArmIn sleeve="#3a3a44" sleeveS="#28282f" cuff="#d8d2c8" {...p} />,
  wilson: (p: AP) => <ArmIn sleeve="#6e6a62" sleeveS="#54504a" cuff="#f4f0e6" {...p} />,
  kid: (p: AP) => <ArmIn sleeve="#8a3a32" sleeveS="#682a24" cuff={null} {...p} />,
  teen: (p: AP) => <ArmIn sleeve="#e8dcc4" sleeveS="#c6b89c" cuff={null} {...p} />,
  green: (p: AP) => <ArmIn sleeve="#5a4a3a" sleeveS="#40342a" cuff="#f4f0e6" {...p} />,
  worker: (p: AP) => <ArmIn sleeve="#7a8a9a" sleeveS="#5e6c7a" cuff={null} {...p} />,
  mother: (p: AP) => <ArmIn sleeve="#4a3a4a" sleeveS="#342834" cuff={null} {...p} />,
  father: (p: AP) => <ArmIn sleeve="#f1ede4" sleeveS="#cfc8ba" cuff={null} {...p} />,
  guard: (p: AP) => <ArmIn sleeve="#4a5058" sleeveS="#363a42" cuff={null} {...p} />,
};

// kertas di meja (catatan/dokumen) dengan teks
export const Doc: React.FC<{x: number; y: number; w?: number; h?: number; r?: number; title?: string; lines?: number; c?: string; children?: React.ReactNode; font?: string; size?: number; seed?: string}> =
  ({x, y, w = 520, h = 680, r = -3, title, lines = 10, c = '#f2ead6', children, font = 'Playfair Display', size = 40, seed = 'doc'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2 + 14} y={-h / 2 + 16} width={w} height={h} fill="rgba(0,0,0,0.3)" />
    {R(-w / 2, -h / 2, w, h, c, 4, 4)}
    {title ? <text x={0} y={-h / 2 + 30 + size} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={size} fill="#2a2024">{title}</text> : null}
    {Array.from({length: lines}).map((_, i) => <rect key={i} x={-w / 2 + 40} y={-h / 2 + (title ? 70 + size : 50) + i * ((h - (title ? 120 + size : 90)) / lines)} width={(w - 80) * (0.55 + 0.45 * rnd(seed + i))} height={8} fill="#b8ad98" />)}
    {children}
  </g>
);

// teks tulisan tangan/papan di dunia
export const Txt: React.FC<{x: number; y: number; t: string; s?: number; c?: string; font?: string; w?: number; r?: number; anchor?: 'start' | 'middle' | 'end'; o?: number}> = ({x, y, t, s = 60, c = OL, font = 'Luckiest Guy', w = 400, r = 0, anchor = 'middle', o = 1}) => (
  <text x={x} y={y} fontFamily={font} fontWeight={w} fontSize={s} fill={c} textAnchor={anchor} transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={o}>{t}</text>
);

// teks "ditulis" huruf demi huruf (di dunia)
export const typeOn = (t: string, f: number, at: number, cps = 1.2) => t.slice(0, Math.max(0, Math.floor((f - at) / cps)));

// garis kecepatan / lingkar fokus untuk aksen
export const SpeedLines: React.FC<{f: number; o?: number; c?: string}> = ({f, o = 0.35, c = '#fff'}) => (
  <AbsoluteFill style={{opacity: o}}>
    <svg width={1920} height={1080}>{Array.from({length: 40}).map((_, i) => { const a = (i / 40) * Math.PI * 2 + rnd('sl' + i) * 0.1; const r0 = 420 + rnd('r' + i + Math.floor(f / 2)) * 140; return <path key={i} d={`M${960 + Math.cos(a) * r0} ${540 + Math.sin(a) * r0} L${960 + Math.cos(a) * 1300} ${540 + Math.sin(a) * 1300}`} stroke={c} strokeWidth={3 + rnd('w' + i) * 6} />; })}</svg>
  </AbsoluteFill>
);

// bingkai sepia/abu untuk kilas balik (di layar)
export const Memory: React.FC<{children: React.ReactNode; sepia?: boolean; o?: number; purple?: boolean}> = ({children, sepia = true, o = 1, purple}) => (
  <AbsoluteFill style={{filter: sepia ? 'sepia(0.85) contrast(0.95) brightness(0.95)' : 'grayscale(1) contrast(1.05)', opacity: o}}>
    {children}
    {purple ? <AbsoluteFill style={{boxShadow: 'inset 0 0 160px 60px rgba(90,30,110,0.85)'}} /> : <AbsoluteFill style={{boxShadow: 'inset 0 0 180px 40px rgba(40,24,10,0.7)'}} />}
  </AbsoluteFill>
);

// figur bayangan di dinding (siluet panjang)
export const WallShadow: React.FC<{x: number; y: number; s?: number; o?: number; skew?: number; hat?: boolean; gun?: boolean}> = ({x, y, s = 1, o = 0.55, skew = -14, hat = true, gun}) => (
  <g transform={`translate(${x} ${y}) skewX(${skew}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-560} rx={70} ry={80} fill="#0a0610" />
    {hat ? <>{P('M-120 -600 L120 -600 L100 -584 L-100 -584 Z', '#0a0610', 0)}{P('M-70 -600 C-70 -690 70 -690 70 -600 Z', '#0a0610', 0)}</> : null}
    {P('M-140 -470 C-110 -510 110 -510 140 -470 L160 0 L-160 0 Z', '#0a0610', 0)}
    {gun ? P('M120 -400 L380 -430 L380 -380 L130 -360 Z', '#0a0610', 0) : null}
  </g>
);

// tirai hitam di awal/akhir shot (potongan halus)
export const Blk: React.FC<{o: number}> = ({o}) => (o > 0 ? <AbsoluteFill style={{background: '#000', opacity: clamp(o)}} /> : null);

// label teks di layar sederhana (angka besar / kata)
export const Word: React.FC<{f: number; at: number; t: string; x?: number; y?: number; s?: number; c?: string; sh?: string; rot?: number; font?: string; until?: number}> = ({f, at, t, x = 960, y = 540, s = 120, c = CREAM, sh = RED, rot = -4, font = FONT.title, until}) => {
  if (f < at || (until !== undefined && f > until)) return null;
  const k = pr(f, at, at + 8, eo);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${lerp(1.4, 1, k)})`, opacity: k, fontFamily: font, fontSize: s, color: c, textShadow: `5px 5px 0 ${sh}, -2px -2px 0 ${OL}, 2px -2px 0 ${OL}, -2px 2px 0 ${OL}, 2px 2px 0 ${OL}`, whiteSpace: 'nowrap', lineHeight: 1}}>{t}</div>;
};

export {Ln, R, P, io, eo, pr, lerp, clamp};

// serah-terima amplop: pemberi dari kanan, penerima (telapak terbuka) dari kiri; t 0..1
import {inHand, EnvelopeH} from './hands';
export const EnvPass: React.FC<{t: number; giver: keyof typeof ARM; taker: keyof typeof ARM; uid: string; y?: number}> = ({t, giver, taker, uid, y = 560}) => {
  const got = t > 0.82;
  const gx = got ? lerp(1180, 1500, (t - 0.82) / 0.18) : lerp(1700, 1180, t / 0.82);
  const tx = got ? lerp(560, 400, (t - 0.82) / 0.18) : lerp(300, 560, Math.min(1, t / 0.6));
  return (
    <>
      {ARM[taker]({uid: uid + 'r', x: tx, y: y + 40, ang: -96, s: 1.9, hand: got ? 'hold' : 'open', prop: got ? inHand(-96, <g transform="translate(110 -30)"><EnvelopeH s={1.4} /></g>) : undefined})}
      {ARM[giver]({uid: uid + 'g', x: gx, y, ang: 96, s: 1.9, hand: got ? 'open' : 'hold', prop: got ? undefined : inHand(96, <g transform="translate(-110 -30)"><EnvelopeH s={1.4} /></g>)})}
    </>
  );
};
