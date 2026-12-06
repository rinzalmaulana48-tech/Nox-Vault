// Wajah gaya ANIME (bishōnen) untuk versi anime "Born as Professor Moriarty".
// Desain ORISINAL: tidak meniru desain karakter anime mana pun. Dasarnya ciri Moriarty versi Conan Doyle
// (domain publik): tinggi-kurus, dahi tinggi berkubah (rambut disisir ke belakang), mata cekung (bayangan
// di bawah mata), pucat. Koordinat sama dengan Face di cap/chars.tsx (cx 337, dipasang ke Figure via `head`).
import React from 'react';
import {Figure, HatG, isBlink, shade, type Outfit, type Hat, type Mouth, type Brow, type Eyes, type Pose} from '../cap/chars';

const OL = '#1d1820';
const LW = 6.2, FW = 3.4;

export type AHair = 'swept' | 'messy' | 'kid' | 'neat' | 'bald' | 'none' | 'fringe';
export type AFaceP = {
  f?: number; uid: string; seed?: number; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number;
  skin?: string; skinSh?: string; blush?: number;
  w?: number; jaw?: number; chin?: number; top?: number;
  hair?: AHair; hairC?: string; hairHi?: string; streak?: string | null; strands?: number; back?: 'nape' | 'short' | 'tail';
  bang?: 1 | -1; sideLen?: number; scar?: boolean; stubble?: boolean; female?: boolean;   // fringe: poni panjang menutup satu mata (sisi bang), helai samping sepanjang sideLen
  iris?: string; irisD?: string; lid?: number; tsuri?: number; eyeS?: number; bags?: number; ey?: number;
  glasses?: boolean; hat?: Hat; hatC?: string; band?: string;
  beard?: 'none' | 'full' | 'mutton'; must?: 'none' | 'thick' | 'walrus'; age?: number; browW?: number; nose?: number;
};

const P = (d: string, fill: string, w = LW, extra: React.SVGProps<SVGPathElement> = {}) => (
  <path d={d} fill={fill} stroke={OL} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" {...extra} />
);
const L = (d: string, c: string, w: number, op = 1) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op} />;
type Pt = [number, number];
// jumbai rambut: titik bergantian lembah/ujung, sisi helai melengkung ke dalam
const locks = (pts: Pt[]) => {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const tip = i % 2 === 0 ? [bx, by] : [ax, ay], val = i % 2 === 0 ? [ax, ay] : [bx, by];
    const c = [val[0] + (tip[0] - val[0]) * 0.25, val[1] + (tip[1] - val[1]) * 0.72];
    d += ` Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${bx} ${by}`;
  }
  return d;
};

const talkOpen = (f: number, seed = 1) => Math.sin(f * 0.9 + seed) + Math.sin(f * 0.37 + seed * 2) > 0.2;

export const AFace: React.FC<AFaceP> = (p) => {
  const {f = 0, uid, seed = 3, mouth = 'neutral', brow = 'neutral', eyes = 'auto', look = 0, skin = '#f1dccf', skinSh = '#d2b0a4', blush = 0,
    w = 148, jaw = 90, chin = 532, top = 74, hair = 'messy', hairC = '#2a2430', hairHi, streak = null, strands = 0, back = 'short',
    iris = '#6f8696', irisD = '#26323c', lid = 0.2, tsuri = 0.4, eyeS = 1.12, bags = 0, ey = 316, glasses = false, hat = 'none', hatC = '#26242c', band = '#3a3440',
    beard = 'none', must = 'none', age = 0, browW = 7, nose = 1, bang = 1, sideLen = 560, scar = false, stubble = false, female = false} = p;
  const id = (k: string) => uid + k;
  const cx = 337;
  const hi = hairHi || shade(hairC, 1.9);
  const hs = shade(hairC, 0.72);
  const head = `M${cx} ${top} C${cx - w * 0.6} ${top} ${cx - w} ${top + 64} ${cx - w} ${top + 180} C${cx - w} ${top + 250} ${cx - w + 4} 330 ${cx - w + 18} 372 C${cx - jaw} 448 ${cx - jaw * 0.4} ${chin - 6} ${cx} ${chin} C${cx + jaw * 0.4} ${chin - 6} ${cx + jaw} 448 ${cx + w - 18} 372 C${cx + w - 4} 330 ${cx + w} ${top + 250} ${cx + w} ${top + 180} C${cx + w} ${top + 64} ${cx + w * 0.6} ${top} ${cx} ${top} Z`;
  const ear = (s: number) => `M${cx + s * (w - 6)} 300 C${cx + s * (w + 28)} 282 ${cx + s * (w + 32)} 352 ${cx + s * (w - 2)} 388 Z`;
  const closed = eyes === 'closed' || (eyes === 'auto' && isBlink(f, seed));
  const m: Mouth = mouth === 'talk' ? (talkOpen(f, seed) ? 'o' : 'neutral') : mouth;
  const lidE = eyes === 'wide' ? -0.2 : eyes === 'half' ? Math.max(lid, 0.6) : lid;
  const ex = [cx - 64, cx + 64];
  const my = chin - 88, ny = chin - 146 + (nose - 1) * 10;

  // ---------- mata ----------
  const Eye = ({i}: {i: number}) => {
    const s = i === 0 ? -1 : 1, x = ex[i], y = ey, E = eyeS;
    const O: Pt = [x + s * 46 * E, y - 12 * tsuri * E], I: Pt = [x - s * 34 * E, y + 4 * E];
    const Hu = (48 - lidE * 24) * E;
    const upper = `M${I[0]} ${I[1]} C${x - s * 18 * E} ${y - Hu} ${x + s * 30 * E} ${y - Hu - 2 * tsuri} ${O[0]} ${O[1]}`;
    const lower = `C${x + s * 28 * E} ${y + 20 * E} ${x - s * 14 * E} ${y + 24 * E} ${I[0]} ${I[1]}`;
    if (closed) return <g>{L(`M${O[0]} ${O[1] + 6} Q${x} ${y + 14 * E} ${I[0]} ${I[1]}`, OL, LW * 1.2)}{L(`M${O[0]} ${O[1] + 6} l${s * 10} -4`, OL, LW)}</g>;
    const ix = x + look * 11 * E, iy = y - 2 * E, rx = (eyes === 'wide' ? 18 : 24) * E, ry = (eyes === 'wide' ? 22 : 30) * E;
    return (
      <g>
        <defs>
          <clipPath id={id('ec' + i)}><path d={upper + ' ' + lower + ' Z'} /></clipPath>
          <linearGradient id={id('ig' + i)} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={irisD} /><stop offset="0.55" stopColor={iris} /><stop offset="1" stopColor={shade(iris, 1.35)} /></linearGradient>
        </defs>
        <path d={upper + ' ' + lower + ' Z'} fill="#fbf7f2" />
        <g clipPath={`url(#${id('ec' + i)})`}>
          <ellipse cx={ix} cy={iy} rx={rx} ry={ry} fill={`url(#${id('ig' + i)})`} stroke={irisD} strokeWidth={FW} />
          <ellipse cx={ix} cy={iy + 2} rx={rx * 0.42} ry={ry * 0.5} fill={irisD} />
          <ellipse cx={ix} cy={iy + ry * 0.55} rx={rx * 0.62} ry={ry * 0.28} fill="#fff" opacity={0.18} />
          <path d={`M${x - 70} ${y - 80} L${x + 70} ${y - 80} L${x + 70} ${y - Hu * 0.72 + 10 * E} Q${x} ${y - Hu * 0.72 + 18 * E} ${x - 70} ${y - Hu * 0.72 + 10 * E} Z`} fill="#4a3a5a" opacity={0.28} />
          <ellipse cx={ix - 8 * E} cy={iy - 10 * E} rx={6.5 * E} ry={7.5 * E} fill="#fff" />
          <circle cx={ix + 9 * E} cy={iy + 11 * E} r={3 * E} fill="#fff" opacity={0.9} />
        </g>
        {/* bulu mata atas tebal + ekor di sudut luar */}
        {L(upper, OL, LW * 1.55)}
        {P(`M${O[0] - s * 8} ${O[1] + 2} L${O[0] + s * 14 * E} ${O[1] - 7 * E} L${O[0] + s * 2} ${O[1] + 8} Z`, OL, FW)}
        {/* lipatan kelopak */}
        {L(`M${x - s * 20 * E} ${y - Hu * 0.78 - 12 * E} Q${x + s * 12 * E} ${y - Hu - 14 * E} ${x + s * 40 * E} ${O[1] - 18 * E}`, shade(skinSh, 0.7), FW * 0.9, 0.9)}
        {/* bulu mata bawah (setengah luar) */}
        {L(`M${O[0] - s * 2} ${O[1] + 8} Q${x + s * 30 * E} ${y + 18 * E} ${x + s * 8 * E} ${y + 21 * E}`, OL, FW * 0.9)}
      </g>
    );
  };
  const browD = (i: number) => {
    const s = i === 0 ? -1 : 1, x = ex[i], y = ey;
    const [di, dout] = brow === 'angry' ? [18, -8] : brow === 'sad' ? [-14, 10] : brow === 'up' ? [-16, -14] : [0, 0];
    const a: Pt = [x - s * 34, y - 64 + di], b: Pt = [x + s * 50, y - 72 + dout];
    return `M${a[0]} ${a[1]} Q${x + s * 6} ${y - 84 + (di + dout) / 2} ${b[0]} ${b[1]} Q${x + s * 4} ${y - 76 + (di + dout) / 2} ${a[0]} ${a[1] + browW} Z`;
  };

  // ---------- rambut ----------
  const outer = (lift = 0) => `C${cx - w - 26} ${top + 90} ${cx - w * 0.62} ${top - 38 - lift} ${cx} ${top - 40 - lift} C${cx + w * 0.62} ${top - 38 - lift} ${cx + w + 26} ${top + 90}`;
  let front: React.ReactNode = null, backH: React.ReactNode = null, sides: React.ReactNode = null;
  const capFrom = (edge: Pt[], lift = 0, smooth = false) => {
    const R = edge[0], Lt = edge[edge.length - 1];
    const e = smooth ? edge.slice(1).map((q) => ` L${q[0]} ${q[1]}`).join('') : locks(edge);
    return `M${Lt[0]} ${Lt[1]} ${outer(lift)} ${R[0]} ${R[1]}${e} Z`;
  };
  const shine = (y0: number) => {
    const n = 9, x0 = cx - w * 0.78, x1 = cx + w * 0.74;
    let d = `M${x0} ${y0 + 44} Q${cx} ${y0 - 14} ${x1} ${y0 + 40}`;
    for (let j = n; j >= 0; j--) { const t = j / n, x = x0 + (x1 - x0) * t, arc = y0 + 42 - Math.sin(t * Math.PI) * 44; d += ` L${x.toFixed(1)} ${(arc + (j % 2 ? 22 : 8)).toFixed(1)}`; }
    return <path d={d + ' Z'} fill={hi} opacity={0.42} />;
  };
  const backPath = (len: number) => {
    const fl = hair === 'fringe' ? 0.4 : 1;
    const pts = (k: number): Pt[] => [[cx + k * (w + 6), top + 40], [cx + k * (w + 10 + 50 * fl), top + 164], [cx + k * (w + 16), top + 184], [cx + k * (w + 10 + 46 * fl), top + 288], [cx + k * (w + 14), top + 292], [cx + k * (w + 10 + 28 * fl), len], [cx + k * (w - 20), len - 50]];
    const Lp = pts(-1), R = pts(1).reverse();
    return 'M' + [...Lp, [cx, len - 70] as Pt, ...R].map((q) => `${q[0]} ${q[1]}`).join(' L') + ` C${cx + w * 0.7} ${top - 30} ${cx - w * 0.7} ${top - 30} ${Lp[0][0]} ${Lp[0][1]} Z`;
  };
  if (hair !== 'bald' && hair !== 'none') backH = <>
    {female ? <circle cx={cx} cy={top - 30} r={74} fill={hs} stroke={OL} strokeWidth={LW} /> : null}
    {back === 'tail' ? P(`M${cx + w * 0.3} 430 C${cx + w + 40} 440 ${cx + w + 70} 520 ${cx + w + 60} 640 L${cx + w + 36} 600 L${cx + w + 30} 660 C${cx + w + 10} 560 ${cx + w - 10} 500 ${cx + w * 0.2} 470 Z`, hs, LW) : null}
    {back === 'tail' ? <ellipse cx={cx + w * 0.72} cy={448} rx={18} ry={14} fill="#8a2a30" stroke={OL} strokeWidth={FW} /> : null}
    {P(backPath(back === 'nape' ? 430 : back === 'tail' ? 420 : 380), hs, LW)}
  </>;
  const sideLock = (s: number, len: number, c: string) => P(`M${cx + s * (w + 8)} ${top + 140} C${cx + s * (w + 22)} ${top + 230} ${cx + s * (w + 12)} ${len - 70} ${cx + s * (w - 12)} ${len} C${cx + s * (w - 10)} ${len - 76} ${cx + s * (w - 18)} ${top + 230} ${cx + s * (w - 24)} ${top + 170} Z`, c, LW * 0.8);
  if (hair === 'swept') {
    // belah tengah, poni tirai ke dua sisi: dahi tinggi berkubah terlihat di celah tengah (ciri Doyle)
    const edge: Pt[] = [[cx + w + 18, top + 150], [cx + w + 4, 432], [cx + w - 14, top + 206], [cx + w - 30, 356], [cx + w * 0.58, top + 150], [cx + 62, 254], [cx + 6, top + 44],
      [cx - 58, 258], [cx - w * 0.58, top + 150], [cx - w + 30, 356], [cx - w + 14, top + 206], [cx - w - 4, 432], [cx - w - 18, top + 150]];
    const d = capFrom(edge, 34);
    front = (
      <g>
        <defs><clipPath id={id('hc')}><path d={d} /></clipPath></defs>
        {P(d, hairC)}
        <g clipPath={`url(#${id('hc')})`}>
          {shine(top - 4)}
          {[1, -1].map((k) => <React.Fragment key={k}>{L(`M${cx + k * 10} ${top + 40} Q${cx + k * w * 0.5} ${top + 70} ${cx + k * (w - 4)} ${top + 230}`, hs, FW * 0.9, 0.9)}{L(`M${cx + k * 14} ${top + 30} Q${cx + k * w * 0.3} ${top + 90} ${cx + k * w * 0.42} ${top + 170}`, hs, FW * 0.8, 0.8)}</React.Fragment>)}
        </g>
        {hat === 'none' ? <>{P(`M${cx - w * 0.5} ${top - 30} Q${cx - w * 0.2} ${top - 96} ${cx + w * 0.22} ${top - 92} Q${cx - w * 0.06} ${top - 64} ${cx + w * 0.02} ${top - 40} Z`, hairC, LW * 0.8)}{P(`M${cx + w * 0.4} ${top - 34} Q${cx + w * 0.8} ${top - 70} ${cx + w + 26} ${top - 30} Q${cx + w * 0.86} ${top - 20} ${cx + w * 0.92} ${top + 10} Z`, hairC, LW * 0.8)}</> : null}
        {strands > 0 ? P(`M${cx - 4} ${top + 46} C${cx - 14} ${top + 96} ${cx - 30} ${top + 140} ${cx - 20} ${top + 196} C${cx - 18} ${top + 140} ${cx - 2} ${top + 100} ${cx + 8} ${top + 48} Z`, hairC, LW * 0.7) : null}
        {streak ? [1, -1].map((k) => <React.Fragment key={k}>{P(`M${cx + k * (w - 6)} ${top + 110} C${cx + k * (w + 10)} ${top + 200} ${cx + k * (w + 8)} 380 ${cx + k * (w + 2)} 426 C${cx + k * (w - 10)} 380 ${cx + k * (w - 14)} ${top + 220} ${cx + k * (w - 26)} ${top + 150} Z`, streak, LW * 0.6)}</React.Fragment>) : null}
      </g>
    );
  } else if (hair === 'messy' || hair === 'kid') {
    const k = hair === 'kid' ? 0.82 : 1;
    const edge: Pt[] = [[cx + w + 16, top + 250], [cx + w - 8, top + 140], [cx + w - 30, top + 236 * k], [cx + w * 0.52, top + 108], [cx + w * 0.4, top + 206 * k], [cx + w * 0.12, top + 100], [cx - w * 0.02, top + 196 * k],
      [cx - w * 0.2, top + 96], [cx - w * 0.4, top + 214 * k], [cx - w * 0.6, top + 110], [cx - w + 22, top + 232 * k], [cx - w + 2, top + 140], [cx - w - 16, top + 250]];
    const d = capFrom(edge, hat !== 'none' ? 0 : hair === 'kid' ? 4 : 14);
    front = (
      <g>
        <defs><clipPath id={id('hc')}><path d={d} /></clipPath></defs>
        {P(d, hairC)}
        <g clipPath={`url(#${id('hc')})`}>{shine(top + 6)}{[-0.4, 0.05, 0.45].map((q, j) => L(`M${cx + w * q} ${top + 150} Q${cx + w * q - 6} ${top + 90} ${cx + w * q + 10} ${top + 30}`, hs, FW * 0.8, 0.8))}</g>
        {hair === 'messy' && hat === 'none' ? <>{P(`M${cx - 30} ${top - 34} Q${cx - 10} ${top - 92} ${cx + 34} ${top - 104} Q${cx + 8} ${top - 66} ${cx + 30} ${top - 38} Z`, hairC, LW * 0.8)}{P(`M${cx + w * 0.5} ${top - 20} Q${cx + w * 0.8} ${top - 50} ${cx + w + 20} ${top - 30} Q${cx + w * 0.8} ${top - 10} ${cx + w * 0.85} ${top + 20} Z`, hairC, LW * 0.8)}</> : null}
      </g>
    );
    sides = <>{sideLock(-1, hair === 'kid' ? 400 : 430, hairC)}{sideLock(1, hair === 'kid' ? 400 : 430, hairC)}</>;
  } else if (hair === 'fringe') {
    // belah di satu sisi, poni panjang menyapu ke sisi `bang` menutup sebagian mata; helai panjang tipis di kedua sisi
    const b = bang, X = (dx: number) => cx + b * dx;
    const edge: Pt[] = [[X(w + 18), top + 150], [X(w + 6), sideLen - 70], [X(w - 14), top + 200], [X(118), 378], [X(80), 296], [X(32), 346], [X(18), 254], [X(-4), 306], [X(-34), top + 70],
      [X(-62), 250], [X(-w * 0.62), top + 120], [X(-w + 22), 334], [X(-w + 6), top + 200], [X(-w - 6), sideLen - 90], [X(-w - 18), top + 150]];
    const d = capFrom(b === 1 ? edge : edge.slice().reverse(), hat !== 'none' ? 0 : 20);
    front = (
      <g>
        <defs><clipPath id={id('hc')}><path d={d} /></clipPath></defs>
        {P(d, hairC)}
        <g clipPath={`url(#${id('hc')})`}>
          {shine(top - 2)}
          {[0.1, 0.35, 0.6, 0.85].map((k, j) => L(`M${X(-34)} ${top + 70} Q${X(w * k)} ${top + 90 + k * 40} ${X(w * k + 20)} ${top + 260 + k * 60}`, hs, FW * 0.8, 0.85))}
          {L(`M${X(-34)} ${top + 70} Q${X(-w * 0.5)} ${top + 100} ${X(-w + 20)} ${top + 230}`, hs, FW * 0.8, 0.85)}
        </g>
        {hat === 'none' ? P(`M${X(-40)} ${top - 30} Q${X(-30)} ${top - 74} ${X(4)} ${top - 80} Q${X(-18)} ${top - 56} ${X(-12)} ${top - 34} Z`, hairC, LW * 0.7) : null}
      </g>
    );
    sides = <>{[1, -1].map((k) => <React.Fragment key={k}>{P(`M${cx + k * (w - 8)} ${top + 160} C${cx + k * (w + 14)} ${top + 260} ${cx + k * (w + 16)} ${sideLen - 120} ${cx + k * (w + 4)} ${sideLen + (k === b ? 20 : 0)} C${cx + k * (w - 6)} ${sideLen - 100} ${cx + k * (w - 10)} ${top + 280} ${cx + k * (w - 30)} ${top + 200} Z`, hairC, LW * 0.6)}{L(`M${cx + k * (w + 2)} ${top + 240} Q${cx + k * (w + 8)} ${sideLen - 140} ${cx + k * (w + 2)} ${sideLen - 40}`, hs, FW * 0.7, 0.8)}</React.Fragment>)}</>;
  } else if (hair === 'neat') {
    const edge: Pt[] = [[cx + w + 10, top + 236], [cx + w - 10, top + 120], [cx + w * 0.62, top + 150], [cx + w * 0.3, top + 64], [cx - w * 0.36, top + 54], [cx - w * 0.5, top + 176], [cx - w * 0.62, top + 92], [cx - w + 14, top + 220], [cx - w - 12, top + 236]];
    const d = capFrom(edge, hat !== 'none' ? 0 : 8);
    front = (
      <g>
        <defs><clipPath id={id('hc')}><path d={d} /></clipPath></defs>
        {P(d, hairC)}
        <g clipPath={`url(#${id('hc')})`}>{shine(top + 6)}{L(`M${cx - w * 0.36} ${top + 54} Q${cx - w * 0.3} ${top + 10} ${cx - w * 0.38} ${top - 36}`, hs, FW, 0.9)}</g>
      </g>
    );
    sides = <>{sideLock(-1, 400, hairC)}{sideLock(1, 400, hairC)}</>;
  } else if (hair === 'bald') {
    sides = <>{[1, -1].map((s) => <React.Fragment key={s}>{P(`M${cx + s * (w + 8)} ${top + 120} C${cx + s * (w + 30)} ${top + 200} ${cx + s * (w + 20)} 360 ${cx + s * (w - 4)} 400 C${cx + s * (w - 8)} 340 ${cx + s * (w - 10)} ${top + 200} ${cx + s * (w - 26)} ${top + 120} Z`, hairC, LW * 0.8)}</React.Fragment>)}</>;
  }

  return (
    <g>
      <defs><clipPath id={id('hh')}><rect x={-400} y={hat !== 'none' ? top + 112 : -2000} width={1400} height={4000} /></clipPath></defs>
      <g clipPath={`url(#${id('hh')})`}>{backH}</g>
      {P(ear(-1), skin)}{P(ear(1), skin)}
      {L(`M${cx - w - 2} 318 C${cx - w - 18} 324 ${cx - w - 18} 350 ${cx - w - 6} 366`, shade(skinSh, 0.8), FW)}
      {L(`M${cx + w + 2} 318 C${cx + w + 18} 324 ${cx + w + 18} 350 ${cx + w + 6} 366`, shade(skinSh, 0.8), FW)}
      <defs><clipPath id={id('h')}><path d={head} /></clipPath></defs>
      <path d={head} fill={skinSh} />
      <g clipPath={`url(#${id('h')})`}>
        <path d={head} fill={skin} transform="translate(-24 -10)" />
        {/* bayangan rambut di dahi */}
        {hair !== 'bald' && hair !== 'none' ? <path d={`M${cx - w} ${top + 150} Q${cx} ${hair === 'swept' ? top + 150 : top + 220} ${cx + w} ${top + 150} L${cx + w} ${top - 60} L${cx - w} ${top - 60} Z`} fill={skinSh} opacity={0.7} /> : null}
        {hat !== 'none' ? <path d={`M${cx - 200} 182 C${cx - 100} 222 ${cx + 100} 222 ${cx + 200} 182 L${cx + 200} 226 C${cx + 100} 254 ${cx - 100} 254 ${cx - 200} 226 Z`} fill={skinSh} opacity={0.8} /> : null}
        {/* mata cekung: bayangan ungu di bawah mata */}
        {bags > 0 ? [0, 1].map((i) => <ellipse key={i} cx={ex[i]} cy={ey + 30} rx={46} ry={16} fill="#8a6a86" opacity={0.12 * bags} />) : null}
        {blush > 0 ? [0, 1].map((i) => <ellipse key={i} cx={ex[i] + (i ? 10 : -10)} cy={ey + 58} rx={34} ry={14} fill="#f08a8a" opacity={0.35 * blush} />) : null}
        {stubble ? <path d={`M${cx - w} ${chin - 170} C${cx - 60} ${chin - 110} ${cx + 60} ${chin - 110} ${cx + w} ${chin - 170} L${cx + w} ${chin + 20} L${cx - w} ${chin + 20} Z`} fill="#6a5a5a" opacity={0.16} /> : null}
        {scar ? <path d={`M${cx - 120} 344 C${cx - 96} 330 ${cx - 70} 338 ${cx - 62} 362 C${cx - 56} 392 ${cx - 78} 414 ${cx - 104} 410 C${cx - 128} 404 ${cx - 136} 372 ${cx - 120} 344 Z`} fill="#d99a90" stroke={shade(skinSh, 0.7)} strokeWidth={FW} /> : null}
      </g>
      <path d={head} fill="none" stroke={OL} strokeWidth={LW} />
      {bags > 0 ? [0, 1].map((i) => <React.Fragment key={i}>{L(`M${ex[i] + (i ? 30 : -30)} ${ey + 30} Q${ex[i]} ${ey + 40} ${ex[i] + (i ? -22 : 22)} ${ey + 32}`, shade(skinSh, 0.72), FW * 0.9, 0.5 + bags * 0.4)}</React.Fragment>) : null}
      {age > 0.4 ? [0, 1].map((i) => <React.Fragment key={i}>{L(`M${cx + (i ? 56 : -56)} 402 Q${cx + (i ? 72 : -72)} 430 ${cx + (i ? 64 : -64)} 452`, shade(skinSh, 0.8), FW, 0.8)}</React.Fragment>) : null}
      {/* hidung: garis bayangan tipis + ujung */}
      {L(`M${cx + 8} ${ny - 50} Q${cx + 14} ${ny - 22} ${cx + 10} ${ny}`, shade(skinSh, 0.85), FW * 0.9)}
      {L(`M${cx - 8} ${ny + 2} Q${cx + 2} ${ny + 8} ${cx + 12} ${ny}`, OL, FW)}
      {/* mulut */}
      {female ? <ellipse cx={cx} cy={my + 10} rx={16} ry={6} fill="#d0707a" opacity={0.7} /> : null}
      {m === 'neutral' ? <>{L(`M${cx - 22} ${my} Q${cx} ${my + 3} ${cx + 22} ${my - 1}`, OL, FW * 1.1)}{L(`M${cx - 8} ${my + 16} L${cx + 8} ${my + 16}`, skinSh, FW)}</> : null}
      {m === 'smile' ? <>{L(`M${cx - 24} ${my + 1} Q${cx + 2} ${my + 6} ${cx + 28} ${my - 10}`, OL, FW * 1.1)}{L(`M${cx + 24} ${my - 14} l8 6`, OL, FW * 0.8)}</> : null}
      {m === 'frown' ? L(`M${cx - 22} ${my + 6} Q${cx} ${my - 6} ${cx + 22} ${my + 6}`, OL, FW * 1.1) : null}
      {m === 'o' ? <><ellipse cx={cx} cy={my + 4} rx={12} ry={15} fill="#5a2232" stroke={OL} strokeWidth={FW} /><ellipse cx={cx} cy={my + 12} rx={7} ry={5} fill="#c8606a" /></> : null}
      {m === 'grin' || m === 'open' ? <>{P(`M${cx - 32} ${my - 6} Q${cx} ${my + 4} ${cx + 32} ${my - 6} Q${cx} ${my + (m === 'open' ? 44 : 30)} ${cx - 32} ${my - 6} Z`, '#5a2232', FW)}<path d={`M${cx - 28} ${my - 4} Q${cx} ${my + 4} ${cx + 28} ${my - 4} L${cx + 24} ${my + 4} Q${cx} ${my + 10} ${cx - 24} ${my + 4} Z`} fill="#fff" /></> : null}
      {/* janggut / kumis */}
      {beard === 'full' ? P(`M${cx - w + 10} 360 C${cx - w + 20} 470 ${cx - 70} ${chin + 70} ${cx - 30} ${chin + 120} L${cx - 10} ${chin + 80} L${cx} ${chin + 136} L${cx + 12} ${chin + 80} L${cx + 32} ${chin + 120} C${cx + 70} ${chin + 70} ${cx + w - 20} 470 ${cx + w - 10} 360 C${cx + w - 40} 430 ${cx + 60} ${my + 10} ${cx + 40} ${my + 30} Q${cx} ${my + 48} ${cx - 40} ${my + 30} C${cx - 60} ${my + 10} ${cx - w + 40} 430 ${cx - w + 10} 360 Z`, hairC, LW * 0.8) : null}
      {beard === 'mutton' ? [1, -1].map((s) => <React.Fragment key={s}>{P(`M${cx + s * (w - 2)} 316 C${cx + s * (w - 2)} 400 ${cx + s * (jaw + 14)} 450 ${cx + s * (jaw * 0.6)} 478 C${cx + s * (jaw * 0.7)} 430 ${cx + s * (w - 30)} 390 ${cx + s * (w - 26)} 316 Z`, hairC, LW * 0.7)}</React.Fragment>) : null}
      {must === 'thick' || beard === 'full' ? P(`M${cx - 54} ${my - 6} C${cx - 36} ${my - 30} ${cx - 8} ${my - 28} ${cx} ${my - 20} C${cx + 8} ${my - 28} ${cx + 36} ${my - 30} ${cx + 56} ${my - 6} C${cx + 30} ${my - 8} ${cx + 10} ${my - 10} ${cx} ${my - 6} C${cx - 10} ${my - 10} ${cx - 30} ${my - 8} ${cx - 54} ${my - 6} Z`, hairC, LW * 0.6) : null}
      {must === 'walrus' ? P(`M${cx - 76} ${my + 12} C${cx - 66} ${my - 34} ${cx - 18} ${my - 42} ${cx} ${my - 30} C${cx + 18} ${my - 42} ${cx + 66} ${my - 34} ${cx + 76} ${my + 12} C${cx + 56} ${my} ${cx + 30} ${my - 4} ${cx} ${my - 2} C${cx - 30} ${my - 4} ${cx - 56} ${my} ${cx - 76} ${my + 12} Z`, hairC, LW * 0.6) : null}
      {/* mata + alis */}
      <Eye i={0} /><Eye i={1} />
      {[0, 1].map((i) => <React.Fragment key={i}>{P(browD(i), hairC === '#eeeae4' ? '#a8a29c' : shade(hairC, 0.9), FW * 0.6)}</React.Fragment>)}
      {/* rambut depan */}
      <g clipPath={`url(#${id('hh')})`}>{sides}{front}</g>
      {glasses ? (
        <g fill="rgba(220,235,245,0.16)" stroke="#2a2428" strokeWidth={LW * 0.7}>
          <circle cx={ex[0]} cy={ey} r={44} /><circle cx={ex[1]} cy={ey} r={44} />
          <path d={`M${ex[0] + 44} ${ey - 6} Q${cx} ${ey - 20} ${ex[1] - 44} ${ey - 6}`} fill="none" />
          {L(`M${ex[0] - 26} ${ey - 26} L${ex[0] - 10} ${ey - 36}`, '#fff', FW * 1.2, 0.8)}{L(`M${ex[1] - 26} ${ey - 26} L${ex[1] - 10} ${ey - 36}`, '#fff', FW * 1.2, 0.8)}
        </g>
      ) : null}
      <g transform={`translate(${cx} ${top - 92}) scale(1.12) translate(${-cx} 0)`}><HatG hat={hat} c={hatC} cs={shade(hatC)} band={band} cx={cx} uid={uid} /></g>
    </g>
  );
};

/** kepala tampak belakang (anime): rambut menutup tengkorak + helai tengkuk */
export const ABack: React.FC<{uid: string; hairC?: string; skin?: string; w?: number; chin?: number; top?: number; hat?: Hat; hatC?: string; band?: string; long?: number}> = ({uid, hairC = '#2a2430', skin = '#f1dccf', w = 146, chin = 536, top = 70, hat = 'none', hatC = '#26242c', band = '#3a3440', long = 0}) => {
  const cx = 337, hs = shade(hairC, 0.8);
  const len = 420 + long;
  return (
    <g>
      {P(`M${cx - w + 10} 300 C${cx - w - 26} 282 ${cx - w - 30} 352 ${cx - w + 2} 388 Z`, skin)}{P(`M${cx + w - 10} 300 C${cx + w + 26} 282 ${cx + w + 30} 352 ${cx + w - 2} 388 Z`, skin)}
      {P(`M${cx - 50} ${chin - 40} L${cx + 50} ${chin - 40} L${cx + 46} ${chin + 40} L${cx - 46} ${chin + 40} Z`, skin, LW * 0.8)}
      {P(`M${cx} ${top - 40} C${cx - w * 0.62} ${top - 38} ${cx - w - 26} ${top + 90} ${cx - w - 10} ${top + 230} C${cx - w} 360 ${cx - w + 20} ${len} ${cx - w + 40} ${len + 20} L${cx - 60} ${len - 10} L${cx - 20} ${len + 40} L${cx + 20} ${len - 10} L${cx + 60} ${len + 40} L${cx + w - 40} ${len + 20} C${cx + w - 20} ${len} ${cx + w} 360 ${cx + w + 10} ${top + 230} C${cx + w + 26} ${top + 90} ${cx + w * 0.62} ${top - 38} ${cx} ${top - 40} Z`, hairC)}
      {[-0.5, -0.15, 0.2, 0.5].map((k, j) => <React.Fragment key={j}>{L(`M${cx + w * k} ${top - 20} Q${cx + w * k * 1.2} ${top + 160} ${cx + w * k * 0.9} ${len - 20}`, hs, FW, 0.9)}</React.Fragment>)}
      <g transform={`translate(${cx} ${top - 92}) scale(1.12) translate(${-cx} 0)`}><HatG hat={hat} c={hatC} cs={shade(hatC)} band={band} cx={cx} uid={uid} /></g>
    </g>
  );
};

export type ACastP = {back?: boolean; f: number; x: number; y: number; h: number; pose?: Pose; uid: string; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number; flip?: boolean; seed?: number; tilt?: number; opacity?: number; outfit?: Outfit; face?: Partial<AFaceP>; hs?: number; bw?: number; shadow?: boolean; only?: 'arms' | 'body'};
/** pembuat tokoh anime: badan rig yang sama, kepala AFace */
export const mkA = (defOut: Outfit, defFace: Partial<AFaceP>, defHs = 0.92, defBw = 0.8) => (p: ACastP) => {
  const F = Object.fromEntries(Object.entries({...defFace, ...p.face}).filter(([, v]) => v !== undefined)) as Partial<AFaceP>;
  return (
    <Figure f={p.f} uid={p.uid} x={p.x} y={p.y} h={p.h} outfit={p.outfit || defOut} pose={p.pose} flip={p.flip} tilt={p.tilt} opacity={p.opacity} hs={p.hs ?? defHs} bw={p.bw ?? defBw} shadow={p.shadow} neckW={0.48} neckX={322}
      skin={F.skin || '#f1dccf'} skinS={F.skinSh || '#d2b0a4'}
      back={p.back} only={p.only}
      head={p.back ? <ABack uid={p.uid + 'ab'} hairC={F.hairC} skin={F.skin} w={F.w} chin={F.chin} top={F.top} hat={F.hat} hatC={F.hatC} band={F.band} long={F.hair === 'fringe' ? 60 : 0} /> : <AFace f={p.f} uid={p.uid + 'af'} seed={p.seed} mouth={p.mouth} brow={p.brow} eyes={p.eyes} look={p.look} {...F} />} />
  );
};
