// Properti & efek untuk video Moriarty (versi anime).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {OL, rnd} from '../cap/kit';
import {ArmIn} from '../cap/chars';
import {P, R, Ln} from '../cap/world';
import {pr, eo, io, lerp, clamp} from '../v2/core';

const PALE = {skin: '#f3e2d8', skinS: '#d6b6ac'};
type AP = Omit<React.ComponentProps<typeof ArmIn>, 'uid'> & {uid: string};
// lengan insert per tokoh (warna lengan baju sesuai preview)
export const ARMS = {
  wil: (p: AP) => <ArmIn sleeve="#4e3628" sleeveS="#38261c" cuff="#f6f3ee" {...PALE} {...p} />,
  wilY: (p: AP) => <ArmIn sleeve="#2c3244" sleeveS="#1e2230" cuff="#f6f3ee" {...PALE} {...p} />,
  boy: (p: AP) => <ArmIn sleeve="#f4f1ea" sleeveS="#d4cec2" cuff={null} {...PALE} {...p} />,
  hol: (p: AP) => <ArmIn sleeve="#f6f3ee" sleeveS="#d8d2c8" cuff={null} skin="#f2dccb" skinS="#d2b09c" {...p} />,
  holS: (p: AP) => <ArmIn sleeve="#2a2e3e" sleeveS="#1c1f2b" cuff="#f6f3ee" skin="#f2dccb" skinS="#d2b09c" {...p} />,
  holR: (p: AP) => <ArmIn sleeve="#8a6a5a" sleeveS="#6a4e42" cuff="#f6f3ee" skin="#f2dccb" skinS="#d2b09c" {...p} />,
  moran: (p: AP) => <ArmIn sleeve="#30302e" sleeveS="#20201e" cuff="#e8e2d6" skin="#e6c6ac" skinS="#c4a086" {...p} />,
  louis: (p: AP) => <ArmIn sleeve="#26262e" sleeveS="#18181e" cuff="#f6f3ee" {...PALE} {...p} />,
  por: (p: AP) => <ArmIn sleeve="#3e4a44" sleeveS="#2c3631" cuff="#ece6da" skin="#f2dccb" skinS="#d2b09c" {...p} />,
  doyle: (p: AP) => <ArmIn sleeve="#7a6a52" sleeveS="#5c4f3c" stripe="#8a7a60" cuff="#f3efe6" skin="#f0d0b6" skinS="#cea88e" {...p} />,
  les: (p: AP) => <ArmIn sleeve="#6a5238" sleeveS="#4e3c28" cuff="#f1ede4" skin="#eccfb6" skinS="#caa68c" {...p} />,
  forger: (p: AP) => <ArmIn sleeve="#e8e0cc" sleeveS="#c6bca6" cuff={null} skin="#eed2c0" skinS="#ccac9a" {...p} />,
  thief: (p: AP) => <ArmIn sleeve="#8a7a5a" sleeveS="#6a5c42" cuff={null} skin="#ecc8ac" skinS="#c8a28a" {...p} />,
  dean: (p: AP) => <ArmIn sleeve="#1e1c22" sleeveS="#141218" cuff="#f3efe6" skin="#eed2c0" skinS="#ccac9a" {...p} />,
  bobby: (p: AP) => <ArmIn sleeve="#232a3e" sleeveS="#181d2c" cuff={null} skin="#f0d0b6" skinS="#cea88e" {...p} />,
};

export const Magnifier: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {R(-14, 0, 28, 170, '#5a3420', 3, 8)}
    <circle cx={0} cy={-80} r={84} fill="rgba(200,230,245,0.25)" stroke="#c8a040" strokeWidth={16} />
    <circle cx={0} cy={-80} r={84} fill="none" stroke={OL} strokeWidth={3} />
    {Ln('M-40 -120 Q-20 -140 10 -142', '#fff', 6, 0.8)}
  </g>
);
export const BookCover: React.FC<{x: number; y: number; t1: string; t2?: string; by?: string; c?: string; s?: number; r?: number; art?: 'formula' | 'asteroid'}> = ({x, y, t1, t2, by = 'J. MORIARTY', c = '#2a3a5a', s = 1, r = 0, art}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {R(-250, -340, 520, 700, 'rgba(0,0,0,0.35)', 0, 10)}
    {R(-270, -350, 540, 700, c, 5, 10)}
    {R(-240, -320, 480, 640, 'none', 4, 6, {stroke: '#d8b860'})}
    <text x={0} y={-200} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#f2e2b0">{t1}</text>
    {t2 ? <text x={0} y={-146} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={44} fill="#f2e2b0">{t2}</text> : null}
    {art === 'asteroid' ? <g transform="translate(0 30)"><circle r={90} fill="#8a7a6a" stroke="#d8b860" strokeWidth={4} />{[[-30, -20, 18], [30, 20, 24], [10, -40, 12]].map(([a, b, rr], i) => <circle key={i} cx={a} cy={b} r={rr} fill="#6a5a4a" />)}{Ln('M-200 160 L-80 60', '#d8b860', 4)}{Ln('M-230 120 L-110 40', '#d8b860', 3)}</g>
      : <text x={0} y={60} textAnchor="middle" fontFamily="Playfair Display" fontSize={52} fill="#d8b860">(a + b)ⁿ</text>}
    <text x={0} y={280} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={32} fill="#d8b860" letterSpacing={4}>{by}</text>
  </g>
);
// koin (penny) bertumpuk / tersebar
export const Coins: React.FC<{x: number; y: number; n?: number; s?: number; spread?: number; seed?: string}> = ({x, y, n = 5, s = 1, spread = 120, seed = 'c'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: n}).map((_, i) => { const cx = (rnd(seed + i) - 0.5) * spread * 2, cy = (rnd(seed + 'y' + i) - 0.5) * spread * 0.6; return <g key={i}><ellipse cx={cx} cy={cy + 8} rx={46} ry={20} fill="#6a4a2a" stroke={OL} strokeWidth={3} /><ellipse cx={cx} cy={cy} rx={46} ry={20} fill="#c88a4a" stroke={OL} strokeWidth={3} /><ellipse cx={cx} cy={cy} rx={30} ry={12} fill="none" stroke="#9a6a3a" strokeWidth={3} /></g>; })}
  </g>
);
// papan catur tampak atas-miring; pieces: [col,row,'w'|'b', type]
export type Piece = [number, number, 'w' | 'b', 'K' | 'Q' | 'N' | 'P' | 'B' | 'R'];
const PieceG: React.FC<{c: 'w' | 'b'; t: Piece[3]; s?: number; knife?: number}> = ({c, t, s = 1, knife = 0}) => {
  const fill = c === 'w' ? '#f2ead6' : '#2a2228';
  return (
    <g transform={`scale(${s})`}>
      {P('M-46 0 L46 0 L40 -26 L-40 -26 Z', fill, 3)}
      {P('M-26 -26 L26 -26 L18 -110 L-18 -110 Z', fill, 3)}
      {t === 'K' ? <>{P('M-30 -110 L30 -110 L24 -150 L-24 -150 Z', fill, 3)}{Ln('M0 -150 L0 -190 M-16 -172 L16 -172', fill === '#f2ead6' ? OL : '#f2ead6', 6)}</> : null}
      {t === 'Q' ? <>{P('M-30 -110 L30 -110 L36 -160 L18 -140 L0 -168 L-18 -140 L-36 -160 Z', fill, 3)}</> : null}
      {t === 'N' ? P('M-24 -110 L24 -110 L20 -150 C10 -190 -30 -190 -40 -150 L-14 -146 Z', fill, 3) : null}
      {t === 'P' || t === 'B' || t === 'R' ? <circle cx={0} cy={-126} r={24} fill={fill} stroke={OL} strokeWidth={3} /> : null}
      {knife > 0 ? <g transform={`translate(30 -90) rotate(-30) scale(${knife})`}>{P('M0 0 L60 -8 L120 0 L60 8 Z', '#d8e0e6', 3)}{R(-30, -6, 30, 12, '#3a2a1a', 3)}</g> : null}
    </g>
  );
};
export const Chess: React.FC<{x?: number; y?: number; s?: number; pieces?: Piece[]; move?: {from: [number, number]; to: [number, number] | null; t: number}; knives?: number; grab?: (x: number, y: number) => React.ReactNode}> = ({x = 960, y = 700, s = 1, pieces = [], move, knives = 0, grab}) => {
  let gp: [number, number] | null = null;
  const cell = 110;
  const pt = (c: number, r: number) => [(c - 3.5) * cell * (0.78 + r * 0.04), (r - 3.5) * cell * 0.55] as const;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {P(`M${pt(-0.5, -0.5)[0] - 20} ${pt(-0.5, -0.5)[1] - 20} L${pt(7.5, -0.5)[0] + 20} ${pt(7.5, -0.5)[1] - 20} L${pt(7.5, 7.5)[0] + 30} ${pt(7.5, 7.5)[1] + 30} L${pt(-0.5, 7.5)[0] - 30} ${pt(-0.5, 7.5)[1] + 30} Z`, '#5a3420', 4)}
      {Array.from({length: 64}).map((_, i) => { const c = i % 8, r = Math.floor(i / 8); const a = pt(c - 0.5, r - 0.5), b = pt(c + 0.5, r - 0.5), cc = pt(c + 0.5, r + 0.5), d = pt(c - 0.5, r + 0.5); return <path key={i} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${cc[0]} ${cc[1]} L${d[0]} ${d[1]} Z`} fill={(c + r) % 2 ? '#6a4a30' : '#e2cfa8'} />; })}
      {pieces.slice().sort((p1, p2) => p1[1] - p2[1]).map(([c, r, col, t], i) => {
        let [px, py] = pt(c, r);
        let lift = 0, op = 1;
        if (move && move.from[0] === c && move.from[1] === r) {
          const k = io(clamp(move.t));
          if (move.to) { const [tx, ty] = pt(move.to[0], move.to[1]); px = lerp(px, tx, k); py = lerp(py, ty, k); lift = Math.sin(k * Math.PI) * 80; }
          else { lift = k * 300; px += k * 400; op = grab ? 1 : 1 - k; }
        }
        if (move && move.from[0] === c && move.from[1] === r) gp = [px, py - lift];
        return <g key={i} transform={`translate(${px} ${py - lift})`} opacity={op}><PieceG c={col} t={t} s={0.8 + r * 0.04} knife={knives} /></g>;
      })}
      {grab && gp ? grab(gp[0], gp[1]) : null}
    </g>
  );
};
// batu jatuh dengan lintasan parabola (garis putus-putus opsional)
export const StoneArc: React.FC<{t: number; x0?: number; y0?: number; x1?: number; y1?: number; path?: number; math?: boolean}> = ({t, x0 = 300, y0 = 380, x1 = 1300, y1 = 930, path = 0, math}) => {
  const p = (k: number) => [lerp(x0, x1, k), y0 + (y1 - y0) * k * k - 160 * Math.sin(k * Math.PI) * 0.6] as const;
  const [sx, sy] = p(clamp(t));
  return (
    <g>
      {path > 0 ? <path d={Array.from({length: 41}).map((_, i) => { const [a, b] = p((i / 40) * path); return `${i ? 'L' : 'M'}${a} ${b}`; }).join(' ')} fill="none" stroke="#f2f2e6" strokeWidth={6} strokeDasharray="18 14" opacity={0.9} /> : null}
      {math ? <>{[0.25, 0.5, 0.75].map((k, i) => { const [a, b] = p(k); return k < path ? <g key={i}><circle cx={a} cy={b} r={8} fill="#ffcf5a" /><text x={a + 16} y={b - 14} fontFamily="Caveat" fontWeight={700} fontSize={44} fill="#fff3dc">{`t=${(k * 1.43).toFixed(2)}`}</text></g> : null; })}
        <text x={x1 - 260} y={y0 + 40} fontFamily="Caveat" fontWeight={700} fontSize={60} fill="#fff3dc" opacity={path}>y = ½gt²</text></> : null}
      <g transform={`translate(${sx} ${sy}) rotate(${t * 400})`}>{P('M-34 -20 L-6 -36 L30 -24 L38 6 L14 32 L-24 28 L-40 4 Z', '#8a8478', 4)}{Ln('M-10 -10 L10 4', '#6a645a', 4)}</g>
      {t >= 1 ? Array.from({length: 6}).map((_, i) => <circle key={i} cx={x1 + (i - 2.5) * 30} cy={y1 + 20 - (i % 2) * 14} r={14 + (i % 3) * 6} fill="#c8b898" opacity={0.7} />) : null}
    </g>
  );
};
// angka-angka yang mengorbit (overlay layar)
export const Digits: React.FC<{f: number; x?: number; y?: number; r?: number; o?: number}> = ({f, x = 960, y = 540, r = 300, o = 1}) => (
  <AbsoluteFill style={{opacity: o}}>
    <svg width={1920} height={1080}>
      {['π', '7', '3', 'Σ', '√2', '∞', '9', '1', '+', '÷', 'x²', '0'].map((t, i) => { const a = (i / 12) * Math.PI * 2 + f * 0.03; const rr = r * (1 + 0.15 * Math.sin(f * 0.05 + i)); return <text key={i} x={x + Math.cos(a) * rr} y={y + Math.sin(a) * rr * 0.6} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={70 + (i % 3) * 16} fill="#ffcf5a" stroke="#1d1820" strokeWidth={5} paintOrder="stroke" opacity={0.9}>{t}</text>; })}
    </svg>
  </AbsoluteFill>
);
export const Snow: React.FC<{f: number; o?: number}> = ({f, o = 0.8}) => (
  <AbsoluteFill style={{opacity: o, pointerEvents: 'none'}}>
    <svg width={1920} height={1080}>{Array.from({length: 70}).map((_, i) => { const x = (rnd('sx' + i) * 1920 + Math.sin(f / 20 + i) * 30) % 1920; const y = (rnd('sy' + i) * 1080 + f * (1.5 + rnd('sv' + i) * 2)) % 1120 - 20; return <circle key={i} cx={x} cy={y} r={3 + rnd('sr' + i) * 5} fill="#fff" opacity={0.85} />; })}</svg>
  </AbsoluteFill>
);
// benang merah dari satu titik (dunia), digambar bertahap t 0..1, bergetar
export const Threads: React.FC<{x: number; y: number; t: number; f?: number; n?: number; len?: number; c?: string; w?: number; hot?: number; seed?: string; spread?: [number, number]}> = ({x, y, t, f = 0, n = 14, len = 1600, c = '#c8283c', w = 4, hot = -1, seed = 'th', spread = [0, Math.PI * 2]}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const a = spread[0] + (spread[1] - spread[0]) * ((i + 0.5) / n) + (rnd(seed + i) - 0.5) * 0.2;
      const L = len * clamp(t * 1.3 - rnd(seed + 'd' + i) * 0.3);
      const q = (i === hot ? 14 : 3) * Math.sin(f * (i === hot ? 1.6 : 0.4) + i);
      const mx = x + Math.cos(a) * L * 0.5 - Math.sin(a) * q, my = y + Math.sin(a) * L * 0.5 + Math.cos(a) * q;
      return <path key={i} d={`M${x} ${y} Q${mx} ${my} ${x + Math.cos(a) * L} ${y + Math.sin(a) * L}`} stroke={i === hot ? '#ff4a5a' : c} strokeWidth={i === hot ? w * 1.6 : w} fill="none" opacity={0.9} />;
    })}
  </g>
);
// peta Eropa sederhana (perkamen) dengan buku "terbang" dari London
const CITIES: [string, number, number][] = [['LONDON', 600, 420], ['PARIS', 700, 600], ['BERLIN', 1120, 400], ['VIENNA', 1200, 620], ['ROME', 1080, 880], ['MADRID', 380, 860], ['ST PETERSBURG', 1500, 180], ['AMSTERDAM', 820, 380], ['GÖTTINGEN', 980, 420]];
export const EuropeMap: React.FC<{t: number; uid: string}> = ({t, uid}) => (
  <g>
    {R(-700, -700, 3320, 2480, '#2a1a12', 0)}
    {R(-40, -40, 2000, 1160, '#e6d6b0', 0)}
    {P('M520 300 C480 360 560 420 540 500 C600 520 660 480 640 400 C620 340 600 280 520 300 Z M760 520 C820 460 980 380 1160 340 C1320 300 1520 200 1700 160 L1900 200 L1900 900 C1700 860 1500 900 1300 820 C1200 900 1120 1000 1060 960 C1000 880 1040 800 980 760 C900 760 820 820 760 900 C600 980 400 980 300 880 C260 760 380 700 520 700 C620 690 700 640 760 520 Z', '#cdb88e', 4)}
    {CITIES.map(([n, x, y], i) => <g key={n}><circle cx={x} cy={y} r={12} fill="#8a2a2a" stroke={OL} strokeWidth={3} /><text x={x + 20} y={y - 14} fontFamily="Playfair Display" fontWeight={700} fontSize={30} fill="#4a3624">{n}</text>
      {i > 0 ? (() => { const k = clamp(t * 1.6 - i * 0.08); const bx = lerp(600, x, eo(k)), by = lerp(420, y, eo(k)) - Math.sin(k * Math.PI) * 80; return k > 0 ? <g><path d={`M600 420 Q${(600 + x) / 2} ${(420 + y) / 2 - 100} ${x} ${y}`} fill="none" stroke="#8a2a2a" strokeWidth={3} strokeDasharray="10 10" opacity={k} /><g transform={`translate(${bx} ${by}) scale(0.18)`}><BookCover x={0} y={0} t1="BINOMIAL" t2="THEOREM" /></g></g> : null; })() : null}</g>)}
    <rect x={-40} y={-40} width={2000} height={1160} fill="none" stroke="#8a6a40" strokeWidth={60} opacity={0.35} />
    <text x={1840} y={1030} textAnchor="end" fontFamily="Playfair Display" fontWeight={700} fontSize={40} fill="#5a4630">EUROPA</text>
    {uid ? null : null}
  </g>
);
// pintu kayu berengsel (tampak depan); open 0..1 (berayun ke dalam)
export const SwingDoor: React.FC<{x: number; y: number; w?: number; h?: number; open: number; c?: string; light?: string; hinge?: 'L' | 'R'}> = ({x, y, w = 360, h = 760, open, c = '#5a3420', light = '#ffe2a0', hinge = 'L'}) => {
  const k = Math.cos(clamp(open) * Math.PI * 0.45);
  const dw = w * k;
  const x0 = hinge === 'L' ? x - w / 2 : x + w / 2 - dw;
  return (
    <g>
      {R(x - w / 2 - 24, y - h - 24, w + 48, h + 24, '#3a2216', 4)}
      {R(x - w / 2, y - h, w, h, light, 3)}
      {R(x0, y - h, dw, h, c, 4)}
      {dw > 60 ? <>{R(x0 + dw * 0.12, y - h + 60, dw * 0.76, h * 0.36, 'none', 3)}{R(x0 + dw * 0.12, y - h * 0.5, dw * 0.76, h * 0.36, 'none', 3)}<circle cx={hinge === 'L' ? x0 + dw * 0.86 : x0 + dw * 0.14} cy={y - h * 0.48} r={10} fill="#d8b860" stroke={OL} strokeWidth={3} /></> : null}
      {[0.15, 0.85].map((q, i) => R(hinge === 'L' ? x - w / 2 - 8 : x + w / 2 - 8, y - h + h * q - 20, 16, 40, '#8a7a5a', 3))}
    </g>
  );
};
// rantai lima orang antara Anda dan pisau
export const Chain5: React.FC<{f: number; children: (i: number) => React.ReactNode; t?: number}> = ({f, children, t = 1}) => (
  <g>{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={clamp(t * 6 - i)}>{children(i)}</g>)}{f < -1 ? null : null}</g>
);
// asteroid melintas
export const Comet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(25)`}>
    <path d="M0 -40 L-700 -10 L-700 10 L0 40 Z" fill="#ffd27a" opacity={0.35} />
    <path d="M0 -24 L-420 -4 L-420 4 L0 24 Z" fill="#fff2c0" opacity={0.6} />
    <circle r={48} fill="#8a7a6a" stroke={OL} strokeWidth={4} /><circle cx={-12} cy={-10} r={12} fill="#6a5a4a" /><circle cx={16} cy={14} r={9} fill="#6a5a4a" />
  </g>
);
export {pr, eo, io, lerp, clamp};
