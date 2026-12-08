// IK lengan + properti yang benar-benar digenggam (koordinat badan 1000x1780, kepalan di (0,48) lokal tangan)
import React from 'react';
import {OL} from '../cap/kit';
import {Hand, Pose, shade} from '../cap/chars';

const L1 = 292, L2 = 292;
const SH = {L: [296, 392], R: [718, 392]} as const;
const D = 180 / Math.PI;

// koordinat layar -> koordinat badan (untuk figur di x,y,h; bob/tilt diabaikan)
export const toBody = (fig: {x: number; y: number; h: number; flip?: boolean}, X: number, Y: number, sit = false) => {
  const k = fig.h / 1736;
  return [507 + (fig.flip ? -1 : 1) * (X - fig.x) / k, 1736 + (Y - fig.y) / k - (sit ? 330 : 0)] as const;
};
// properti tegak dunia di tangan ArmIn (ang = sudut ArmIn)
export const inHand = (ang: number, node: React.ReactNode, r = 0) => <g transform={`translate(0 48) rotate(${-ang + r})`}>{node}</g>;

// sudut bahu (a) & siku (e) supaya pusat kepalan tepat di (tx,ty) koordinat badan
export const ik = (side: 'L' | 'R', tx: number, ty: number, bw = 1, bend: 'out' | 'in' = 'out') => {
  const [px, py] = SH[side];
  const bx = 507 + (tx - 507) / bw;
  let vx = bx - px; const vy = ty - py;
  if (side === 'R') vx = -vx;
  let d = Math.hypot(vx, vy);
  d = Math.min(L1 + L2 - 2, Math.max(80, d));
  const phi = Math.atan2(-vx, vy);
  const al = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const be = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2))));
  // dua solusi; 'out' = siku ke luar badan (komponen x lokal lengan atas paling negatif)
  const a1 = phi + al, a2 = phi - al;
  const outIs1 = Math.sin(a1) >= Math.sin(a2);
  const use1 = bend === 'out' ? outIs1 : !outIs1;
  return use1 ? {a: a1 * D, e: -(Math.PI - be) * D} : {a: a2 * D, e: (Math.PI - be) * D};
};

// properti tegak dunia di kepalan (membatalkan rotasi lengan); r = rotasi dunia properti
export const held = (side: 'L' | 'R', a: number, e: number, node: React.ReactNode, r = 0) =>
  <g transform={`translate(0 48) rotate(${-e}) rotate(${-a})${side === 'R' ? ' scale(-1 1)' : ''} rotate(${r})`}>{node}</g>;

// pose satu lengan menuju target dengan properti opsional
export const reach = (side: 'L' | 'R', tx: number, ty: number, o: {bw?: number; bend?: 'out' | 'in'; front?: boolean; hand?: Hand; prop?: React.ReactNode; r?: number; behind?: boolean} = {}): Pose => {
  const {a, e} = ik(side, tx, ty, o.bw ?? 1, o.bend ?? 'out');
  const hand = o.hand ?? (o.prop ? 'hold' : 'fist');
  const pr = o.prop ? held(side, a, e, o.prop, o.r ?? 0) : undefined;
  return side === 'L'
    ? {armL: a, elbL: e, handL: hand, foreFrontL: o.front ?? true, propL: pr, pbL: o.behind}
    : {armR: a, elbR: e, handR: hand, foreFrontR: o.front ?? true, propR: pr, pbR: o.behind};
};

const sk = (d: string, fill: string, w = 4) => <path d={d} fill={fill} stroke={OL} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />;
const ln = (d: string, c = OL, w = 3, o = 1) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;

// ---------- properti (origin = titik genggam) ----------
// gunting: o = bukaan (0..1), mengarah ke -x (ujung bilah)
export const Scissors: React.FC<{o?: number; s?: number}> = ({o = 0.5, s = 1}) => {
  const g = 6 + o * 16;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`rotate(${-g} -10 0)`}>{sk('M-10 -4 L-150 -14 L-150 -6 L-10 6 Z', '#d8dce4', 3)}<circle cx={22} cy={18} r={18} fill="none" stroke="#2a2a30" strokeWidth={9} /></g>
      <g transform={`rotate(${g} -10 0)`}>{sk('M-10 4 L-150 14 L-150 6 L-10 -6 Z', '#c4c8d2', 3)}<circle cx={22} cy={-18} r={18} fill="none" stroke="#2a2a30" strokeWidth={9} /></g>
      <circle cx={-10} cy={0} r={6} fill="#8a8a92" stroke={OL} strokeWidth={2} />
      {ln('M-40 -2 L-130 -10', '#fff', 2, 0.7)}
    </g>
  );
};
export const Comb: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {sk('M-20 -10 L120 -10 L120 8 L-20 8 Z', '#2a2428', 3)}
    {Array.from({length: 13}).map((_, i) => ln(`M${-14 + i * 10} 8 L${-14 + i * 10} 34`, '#2a2428', 4))}
  </g>
);
export const Pen: React.FC<{s?: number; ink?: boolean}> = ({s = 1}) => (
  <g transform={`scale(${s}) rotate(30)`}>
    {sk('M-8 -120 L8 -120 L8 40 L0 70 L-8 40 Z', '#1d1820', 3)}
    {sk('M-8 40 L8 40 L0 70 Z', '#d8b860', 2)}
    {ln('M-3 -110 L-3 20', '#fff', 2, 0.35)}
  </g>
);
// gagang telepon kuno (candlestick receiver): origin di genggaman, corong ke atas
export const Receiver: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {sk('M-12 -40 L12 -40 L12 60 L-12 60 Z', '#1d1820', 3)}
    {sk('M-30 -40 C-34 -86 34 -86 30 -40 Z', '#2a2428', 3)}
    <path d="M0 60 C10 120 -40 140 -30 200" fill="none" stroke="#1d1820" strokeWidth={6} />
  </g>
);
// sapu: genggaman atas di origin, gagang ke bawah sepanjang len
export const BroomH: React.FC<{len?: number; r?: number}> = ({len = 900, r = 0}) => (
  <g transform={`rotate(${r})`}>
    {sk(`M-11 -40 L11 -40 L11 ${len} L-11 ${len} Z`, '#a8743e', 4)}
    {sk(`M-70 ${len} L70 ${len} L110 ${len + 190} L-110 ${len + 190} Z`, '#d8b860', 4)}
    {Array.from({length: 8}).map((_, i) => ln(`M${-60 + i * 17} ${len + 20} L${(-60 + i * 17) * 1.5} ${len + 186}`, '#a8883a', 3))}
    {sk(`M-74 ${len - 10} L74 ${len - 10} L74 ${len + 26} L-74 ${len + 26} Z`, '#7a4a24', 3)}
  </g>
);
export const Axe: React.FC<{len?: number}> = ({len = 560}) => (
  <g>
    {sk(`M-12 ${-len + 60} L12 ${-len + 60} L14 120 L-14 120 Z`, '#a8743e', 4)}
    {sk(`M-16 ${-len + 40} L120 ${-len + 10} C150 ${-len + 60} 150 ${-len + 150} 120 ${-len + 190} L-16 ${-len + 150} Z`, '#8a8e96', 4)}
    {ln(`M118 ${-len + 20} C140 ${-len + 70} 140 ${-len + 140} 118 ${-len + 180}`, '#e8ecf0', 5)}
  </g>
);
export const GavelH: React.FC = () => (
  <g>
    {sk('M-10 -20 L10 -20 L10 -230 L-10 -230 Z', '#7a4a24', 3)}
    {sk('M-80 -230 L80 -230 L80 -300 L-80 -300 Z', '#6a3a1a', 4)}
    {sk('M-80 -278 L80 -278 L80 -256 L-80 -256 Z', '#d8b860', 3)}
  </g>
);
export const KeyRing: React.FC<{f?: number; s?: number}> = ({f = 0, s = 1}) => {
  const sw = Math.sin(f / 5) * 8;
  return (
    <g transform={`scale(${s})`}>
      <circle cx={0} cy={40} r={30} fill="none" stroke="#c8a040" strokeWidth={7} />
      {[-24, 0, 26].map((r, i) => (
        <g key={i} transform={`rotate(${r + sw} 0 70)`}>
          {sk('M-8 66 L8 66 L8 150 L22 150 L22 166 L8 166 L8 180 L18 180 L18 196 L-8 196 Z', i === 1 ? '#d8b860' : '#c4c8d0', 3)}
          <circle cx={0} cy={80} r={20} fill={i === 1 ? '#d8b860' : '#c4c8d0'} stroke={OL} strokeWidth={3} />
          <circle cx={0} cy={80} r={7} fill="#3a3030" />
        </g>
      ))}
    </g>
  );
};
export const Watch: React.FC<{f?: number; s?: number; open?: boolean}> = ({f = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M0 20 C-60 60 -100 140 -150 240" fill="none" stroke="#d8b860" strokeWidth={6} strokeDasharray="10 6" />
    <circle cx={0} cy={0} r={60} fill="#d8b860" stroke={OL} strokeWidth={5} />
    <circle cx={0} cy={0} r={48} fill="#f6f0e0" stroke={OL} strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <circle key={i} cx={Math.sin(i * 0.5236) * 38} cy={-Math.cos(i * 0.5236) * 38} r={3} fill={OL} />)}
    {ln(`M0 0 L${Math.sin(f / 10) * 30} ${-Math.cos(f / 10) * 30}`, OL, 4)}
    {ln('M0 0 L18 -14', OL, 5)}
    {sk('M-10 -60 L10 -60 L10 -76 L-10 -76 Z', '#d8b860', 3)}
  </g>
);
export const Tape: React.FC<{len?: number}> = ({len = 300}) => (
  <g>
    {sk(`M0 -14 L${len} -14 L${len} 14 L0 14 Z`, '#f0d860', 3)}
    {Array.from({length: Math.floor(len / 20)}).map((_, i) => ln(`M${10 + i * 20} -14 L${10 + i * 20} ${i % 5 ? -4 : 4}`, OL, 2))}
  </g>
);
export const Book: React.FC<{w?: number; h?: number; c?: string; open?: boolean}> = ({w = 300, h = 220, c = '#5a2a2a', open = true}) => open ? (
  <g>
    {sk(`M${-w} ${-h / 2} L0 ${-h / 2 + 14} L${w} ${-h / 2} L${w} ${h / 2} L0 ${h / 2 + 14} L${-w} ${h / 2} Z`, c, 4)}
    {sk(`M${-w + 14} ${-h / 2 + 8} L0 ${-h / 2 + 20} L${w - 14} ${-h / 2 + 8} L${w - 14} ${h / 2 - 8} L0 ${h / 2 + 4} L${-w + 14} ${h / 2 - 8} Z`, '#f4ecd8', 3)}
    {ln(`M0 ${-h / 2 + 20} L0 ${h / 2 + 4}`, OL, 3)}
    {Array.from({length: 7}).map((_, i) => <g key={i}>{ln(`M${-w + 40} ${-h / 2 + 46 + i * 24} L${-30} ${-h / 2 + 52 + i * 24}`, '#8a8070', 3)}{ln(`M30 ${-h / 2 + 52 + i * 24} L${w - 40 - (i % 3) * 30} ${-h / 2 + 46 + i * 24}`, '#8a8070', 3)}</g>)}
  </g>
) : sk(`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`, c, 4);
export const Newspaper2: React.FC<{w?: number; h?: number; head?: string; h1?: string; h2?: string}> = ({w = 520, h = 380, head = 'TRIBUNE', h1, h2}) => h1 ? (
  <g>
    {sk(`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`, '#ece4d0', 4)}
    <text x={0} y={-h / 2 + 40} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={30} fill={OL}>{head}</text>
    {ln(`M${-w / 2 + 20} ${-h / 2 + 54} L${w / 2 - 20} ${-h / 2 + 54}`, OL, 3)}
    <text x={0} y={-h / 2 + 118} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={62} fill={OL}>{h1}</text>
    {h2 ? <text x={0} y={-h / 2 + 184} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={62} fill={OL}>{h2}</text> : null}
    {Array.from({length: 4}).map((_, i) => <React.Fragment key={i}>{ln(`M${-w / 2 + 24} ${-h / 2 + 220 + i * 30} L${-16} ${-h / 2 + 220 + i * 30}`, '#8a8070', 6, 0.7)}{ln(`M16 ${-h / 2 + 220 + i * 30} L${w / 2 - 24} ${-h / 2 + 220 + i * 30}`, '#8a8070', 6, 0.7)}</React.Fragment>)}
  </g>
) : (
  <g>
    {sk(`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`, '#ece4d0', 4)}
    {ln(`M0 ${-h / 2} L0 ${h / 2}`, '#b8ac94', 3)}
    <text x={-w / 4} y={-h / 2 + 56} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill={OL}>{head}</text>
    {Array.from({length: 8}).map((_, i) => <React.Fragment key={i}>{ln(`M${-w / 2 + 24} ${-h / 2 + 96 + i * 30} L${-20} ${-h / 2 + 96 + i * 30}`, '#8a8070', 6, 0.7)}{ln(`M20 ${-h / 2 + 40 + i * 40} L${w / 2 - 24} ${-h / 2 + 40 + i * 40}`, '#8a8070', 6, 0.7)}</React.Fragment>)}
  </g>
);
// papan nomor napi (dipegang dua tangan di sisi bawah)
export const Board: React.FC<{t: string; sub?: string; w?: number}> = ({t, sub, w = 380}) => (
  <g>
    {sk(`M${-w / 2} -120 L${w / 2} -120 L${w / 2} 60 L${-w / 2} 60 Z`, '#1d1d22', 5)}
    <text x={0} y={-36} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={80} fill="#f0ece4">{t}</text>
    {sub ? <text x={0} y={30} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={34} fill="#c8c4bc">{sub}</text> : null}
  </g>
);
// kamera pers + lampu kilat; origin = genggaman kanan (badan kamera di kiri genggaman)
export const PressCam: React.FC<{flash?: number}> = ({flash = 0}) => (
  <g>
    {sk('M-200 -90 L-10 -90 L-10 70 L-200 70 Z', '#2a2a30', 5)}
    {sk('M-230 -70 L-200 -70 L-200 50 L-230 50 Z', '#1d1d22', 4)}
    <circle cx={-105} cy={-6} r={52} fill="#3a3a44" stroke={OL} strokeWidth={5} />
    <circle cx={-105} cy={-6} r={30} fill="#1a2a3a" stroke={OL} strokeWidth={4} />
    <circle cx={-114} cy={-16} r={9} fill="#9ac0e0" />
    {sk('M-180 -90 L-170 -126 L-130 -126 L-120 -90 Z', '#3a3a44', 3)}
  </g>
);
export const FlashGun: React.FC<{flash?: number}> = ({flash = 0}) => (
  <g>
    {sk('M-12 -10 L12 -10 L12 120 L-12 120 Z', '#8a8a92', 3)}
    {sk('M-80 -150 C-80 -40 80 -40 80 -150 Z', '#c8ccd4', 4)}
    <circle cx={0} cy={-110} r={22} fill={flash > 0 ? '#ffffff' : '#f0f0e0'} stroke={OL} strokeWidth={3} />
    {flash > 0 ? <circle cx={0} cy={-110} r={60 + flash * 160} fill="#fffbe8" opacity={0.85 * flash} /> : null}
  </g>
);
export const Stem: React.FC<{c?: string; r?: number}> = ({c = '#c8283c', r = 0}) => (
  <g transform={`rotate(${r})`}>
    {ln('M0 60 C10 0 -6 -80 4 -170', '#3e6a3a', 7)}
    <path d="M2 -60 C30 -80 50 -70 58 -56 C40 -50 20 -50 2 -60 Z" fill="#4e8a4a" stroke={OL} strokeWidth={3} />
    {[[0, -190, 26], [-18, -176, 20], [18, -176, 20], [0, -166, 18]].map(([x, y, rr], i) => <circle key={i} cx={x} cy={y} r={rr} fill={c} stroke={OL} strokeWidth={3} />)}
    <circle cx={0} cy={-182} r={9} fill={shade(c, 0.7)} />
  </g>
);
export const EnvelopeH: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {sk('M-60 -60 L60 -60 L60 -20 L-60 -20 Z', '#7aa86a', 3)}
    {sk('M-90 -40 L90 -40 L90 60 L-90 60 Z', '#e8dcc0', 4)}
    {ln('M-90 -40 L0 20 L90 -40', OL, 3)}
  </g>
);
export const Ladle: React.FC = () => (
  <g>
    {sk('M-8 -10 L8 -10 L30 220 L14 222 Z', '#9aa0a8', 3)}
    {sk('M-30 220 C-30 280 80 280 80 220 Z', '#9aa0a8', 4)}
  </g>
);
export const Bowl: React.FC<{steam?: number}> = ({steam = 0}) => (
  <g>
    {sk('M-90 -10 C-90 60 90 60 90 -10 Z', '#e8e4dc', 4)}
    <ellipse cx={0} cy={-10} rx={90} ry={18} fill="#b8743a" stroke={OL} strokeWidth={4} />
    {steam > 0 ? [-30, 10, 44].map((x, i) => ln(`M${x} -30 C${x - 16} -60 ${x + 16} -80 ${x} -110`, '#fff', 5, 0.35 * steam)) : null}
  </g>
);
export const Fabric: React.FC<{f?: number; w?: number; c?: string}> = ({f = 0, w = 360, c = '#c86a6a'}) => {
  const sh = (f * 3) % 40;
  return (
    <g>
      {sk(`M${-w / 2} -60 L${w / 2} -70 L${w / 2 + 20} 70 L${-w / 2 - 10} 60 Z`, c, 4)}
      {Array.from({length: Math.ceil(w / 40) + 1}).map((_, i) => ln(`M${-w / 2 + i * 40 - sh} -10 L${-w / 2 + i * 40 + 20 - sh} -10`, '#f4ece0', 3, 0.9))}
    </g>
  );
};
export const Bat: React.FC = () => (
  <g>{sk('M-10 40 L10 40 L24 -460 C24 -490 -24 -490 -24 -460 Z', '#b88a50', 4)}{sk('M-14 40 L14 40 L14 70 L-14 70 Z', '#7a5a30', 3)}</g>
);

// mesin jahit Singer detail. origin = titik jarum di permukaan alas. part: 'bed' (alas) / 'top' (lengan, kepala, jarum, roda)
export const Singer: React.FC<{f?: number; part?: 'bed' | 'top' | 'all'; children?: React.ReactNode}> = ({f = 0, part = 'all', children}) => {
  const nd = Math.abs(Math.sin(f * 0.9)) * 40;
  const bed = (
    <g>
      {sk('M-200 -46 L470 -46 L500 14 L-230 14 Z', '#2a2428', 5)}
      {sk('M-230 14 L500 14 L500 40 L-230 40 Z', '#1a1418', 4)}
      {sk('M-40 -30 L40 -30 L44 -4 L-44 -4 Z', '#b8bcc4', 3)}
      {ln('M-180 -40 L-150 6 M440 -40 L470 6', '#d8b860', 3, 0.7)}
      {children}
    </g>
  );
  const top = (
    <g>
      {sk('M300 -46 L300 -250 C300 -280 330 -290 360 -290 L390 -290 L400 -46 Z', '#1d1820', 5)}
      {sk('M-110 -330 C-110 -370 -80 -380 -40 -380 L380 -380 C410 -380 420 -360 420 -330 L420 -270 L-110 -270 Z', '#1d1820', 5)}
      {sk('M-130 -360 L30 -360 L30 -96 L-130 -96 Z', '#1d1820', 5)}
      {ln('M-20 -340 C60 -370 160 -300 240 -340 C280 -360 320 -340 360 -350', '#d8b860', 4)}
      {ln('M-110 -130 C-80 -170 -60 -150 -40 -190 M-110 -250 C-70 -230 -60 -280 -20 -270', '#d8b860', 3)}
      <text x={120} y={-300} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={40} fill="#d8b860">Singer</text>
      {sk(`M-12 -96 L12 -96 L12 ${-60 + nd * 0.6} L-12 ${-60 + nd * 0.6} Z`, '#c8ccd4', 3)}
      {ln(`M0 ${-60 + nd * 0.6} L0 ${-12 + nd * 0.3 - 30}`, '#e8ecf0', 4)}
      {sk('M-44 -40 L40 -40 L40 -26 L-44 -26 Z', '#b8bcc4', 3)}
      {ln('M-20 -96 L-20 -40', '#8a8e96', 6)}
      {sk('M170 -380 L186 -380 L186 -450 L170 -450 Z', '#8a8e96', 2)}
      {sk('M152 -440 L204 -440 L204 -400 L152 -400 Z', '#c84a4a', 3)}
      {ln('M178 -420 C100 -460 40 -420 10 -360 L-6 -96', '#c84a4a', 2)}
      <g transform={`translate(440 -300) rotate(${f * 24})`}>
        <circle r={74} fill="#2a2428" stroke={OL} strokeWidth={5} />
        <circle r={56} fill="none" stroke="#4a444c" strokeWidth={6} />
        {[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 0 L0 -54" stroke="#4a444c" strokeWidth={8} transform={`rotate(${r})`} />)}
        <circle r={14} fill="#c8ccd4" stroke={OL} strokeWidth={3} />
      </g>
    </g>
  );
  return part === 'bed' ? bed : part === 'top' ? top : <g>{bed}{top}</g>;
};

// bayi dibedong (koordinat bebas; kepala di kiri)
export const Baby: React.FC<{f?: number; s?: number; awake?: boolean}> = ({f = 0, s = 1, awake = true}) => (
  <g transform={`scale(${s})`}>
    {sk('M-200 -60 C-230 -120 -120 -150 -40 -120 L190 -80 C240 -70 250 40 190 60 L-60 90 C-170 100 -210 20 -200 -60 Z', '#f0ece4', 5)}
    {ln('M-40 -110 C20 -60 40 20 10 84 M60 -96 C110 -40 110 30 80 74', '#d0c8bc', 4)}
    <circle cx={-120} cy={-40} r={78} fill="#f6cdb0" stroke={OL} strokeWidth={5} />
    <path d="M-190 -60 C-180 -130 -80 -150 -46 -80 C-80 -110 -140 -110 -190 -60 Z" fill="#e8dcc4" stroke={OL} strokeWidth={4} />
    {awake ? <><circle cx={-148} cy={-38} r={7} fill={OL} /><circle cx={-98} cy={-38} r={7} fill={OL} /></> : ln('M-158 -38 Q-148 -32 -138 -38 M-108 -38 Q-98 -32 -88 -38', OL, 4)}
    {ln(`M-136 ${-6 + Math.sin(f / 8) * 2} Q-122 ${4 + Math.sin(f / 8) * 3} -108 -6`, OL, 4)}
    <circle cx={-160} cy={-14} r={12} fill="#f0a8a0" opacity={0.6} /><circle cx={-82} cy={-14} r={12} fill="#f0a8a0" opacity={0.6} />
  </g>
);

// telepon tempel di telinga (gagang) + tangan lain memegang tiang telepon di dada
export const phoneEar = (side: 'L' | 'R', o: {bw?: number; capone?: boolean; stand?: boolean} = {}): Pose => {
  const bw = o.bw ?? 1;
  const ear = side === 'R' ? [o.capone ? 640 : 640, 250] : [o.capone ? 380 : 372, 250];
  const p1 = reach(side, ear[0] + (side === 'R' ? 30 : -30), ear[1] + 20, {bw, bend: 'out', front: false, prop: <g transform="translate(0 -10)"><Receiver s={0.9} /></g>, r: side === 'R' ? -40 : 40});
  if (o.stand === false) return p1;
  const other = side === 'R' ? 'L' : 'R';
  const p2 = reach(other, other === 'L' ? 360 : 654, 700, {bw, bend: 'out', prop: <g transform="translate(0 90) scale(0.7)">{STAND}</g>});
  return {...p1, ...p2};
};
const STAND = (
  <g>
    {sk('M-70 0 C-70 -30 70 -30 70 0 Z', '#1d1820', 4)}
    {sk('M-10 -200 L10 -200 L10 -20 L-10 -20 Z', '#1d1820', 3)}
    {sk('M-34 -200 C-34 -250 34 -250 34 -200 Z', '#2a2428', 4)}
  </g>
);

// jabat tangan close-up (origin = pusat genggaman)
export const Handshake: React.FC<{sq?: number; sL?: string; sLs?: string; sR?: string; sRs?: string; skin?: string; skinS?: string}> = ({sq = 0, sL = '#3a3a44', sLs = '#28282f', sR = '#5a4a3a', sRs = '#40342a', skin = '#e8b996', skinS = '#c9957a'}) => (
  <g transform={`scale(${1 - sq * 0.03})`}>
    {sk('M-900 -70 L-150 -64 L-150 64 L-900 70 Z', sL, 5)}{sk('M-900 30 L-150 30 L-150 64 L-900 70 Z', sLs, 0)}
    {sk('M-170 -60 L-120 -58 L-120 58 L-170 60 Z', '#f0ece0', 4)}
    {sk('M900 -74 L170 -66 L170 66 L900 74 Z', sR, 5)}{sk('M900 34 L170 34 L170 66 L900 74 Z', sRs, 0)}
    {sk('M190 -62 L130 -60 L130 60 L190 62 Z', '#f0ece0', 4)}
    {/* tangan kiri (bawah): telapak menyamping */}
    {sk('M-122 -50 C-60 -60 40 -56 90 -30 C120 -14 118 20 90 34 C40 54 -60 56 -122 48 Z', skin, 5)}
    {/* tangan kanan membungkus dari atas: jari-jari melingkar di sisi depan */}
    {sk('M132 -56 C60 -76 -20 -72 -70 -50 C-96 -36 -92 -10 -70 -4 L-60 40 C-40 64 60 64 132 54 Z', skin, 5)}
    {[-66, -36, -6, 24].map((x, i) => <path key={i} d={`M${x} -30 C${x - 6} 0 ${x - 4} 30 ${x + 10} 54`} fill="none" stroke={OL} strokeWidth={4} strokeLinecap="round" />)}
    {sk('M-40 -58 C-10 -96 50 -92 80 -64 C60 -60 20 -62 -10 -44 Z', skinS, 4)}
    {ln('M-70 -4 C-60 10 -40 16 -20 14', skinS, 5, 0.7 + sq * 0.3)}
  </g>
);

// wartawan dari belakang: kamera di depan wajah (tangan kiri), lampu kilat diangkat tangan kanan
export const reporterPose = (v: number, f = 0): Pose => ({
  ...reach('L', 300, 250 + Math.sin(f / 7) * 4, {bend: 'in', prop: <g transform="translate(-10 -10) scale(-2.1 2.1)"><PressCam /></g>}),
  ...reach('R', 640, 60, {bend: 'in', prop: <g transform="translate(0 -20) scale(1.3)"><FlashGun flash={v} /></g>}),
});
// sapu dipegang dua tangan; ph = fase sapuan
export const broomPose = (ph: number): Pose => {
  const sw = Math.sin(ph);
  const r = 18 + sw * 10;
  const gx = 600 + sw * 40, gy = 700;
  const rr = (r * Math.PI) / 180, ux = -Math.sin(rr), uy = Math.cos(rr);
  const len = (1736 - 200 - gy) / uy;
  return {
    ...reach('R', gx, gy, {prop: <BroomH len={len} r={r} />, behind: true}),
    ...reach('L', gx + ux * 320, gy + uy * 320, {hand: 'fist'}),
  };
};

// duduk: tangan di lutut / bertaut di antara lutut (koordinat lengan; badan sudah turun SD)
export const sitHands = (mode: 'knees' | 'clasp' | 'lap' = 'knees', bw = 1): Pose => mode === 'clasp'
  ? {...reach('L', 480, 1150, {bw, hand: 'relax'}), ...reach('R', 534, 1150, {bw, hand: 'fist'})}
  : mode === 'lap'
    ? {...reach('L', 420, 1010, {bw, hand: 'relax'}), ...reach('R', 594, 1010, {bw, hand: 'relax'})}
    : {...reach('L', 300, 1090, {bw, hand: 'relax'}), ...reach('R', 714, 1090, {bw, hand: 'relax'})};

// sandaran kursi kayu di belakang figur duduk (x tengah, yTop puncak sandaran, lebar w, tinggi h)
export const ChairBack: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#6a4026'}) => (
  <g>
    {sk(`M${x - w / 2} ${y} L${x - w / 2 + w * 0.12} ${y} L${x - w / 2 + w * 0.12} ${y + h} L${x - w / 2} ${y + h} Z`, c, 4)}
    {sk(`M${x + w / 2 - w * 0.12} ${y} L${x + w / 2} ${y} L${x + w / 2} ${y + h} L${x + w / 2 - w * 0.12} ${y + h} Z`, c, 4)}
    {sk(`M${x - w / 2 - 8} ${y - 10} C${x - w / 4} ${y - 34} ${x + w / 4} ${y - 34} ${x + w / 2 + 8} ${y - 10} L${x + w / 2 + 8} ${y + h * 0.16} L${x - w / 2 - 8} ${y + h * 0.16} Z`, shade(c, 1.12), 4)}
    {[0.3, 0.5, 0.7].map((t) => <React.Fragment key={t}>{sk(`M${x - w / 2 + w * t - 8} ${y + h * 0.16} L${x - w / 2 + w * t + 8} ${y + h * 0.16} L${x - w / 2 + w * t + 8} ${y + h * 0.7} L${x - w / 2 + w * t - 8} ${y + h * 0.7} Z`, c, 3)}</React.Fragment>)}
  </g>
);

// tampak belakang: telapak menempel di dinding di atas bahu
export const wallPose = (i: number): Pose => ({
  ...reach('L', 230 - (i % 2) * 20, 200 + (i % 3) * 20, {hand: 'open', front: false}),
  ...reach('R', 784 + (i % 2) * 20, 210 + (i % 2) * 20, {hand: 'open', front: false}),
});

// pistol 1920-an; origin = genggaman, laras mengarah ke +x
export const Pistol: React.FC<{flash?: number; s?: number}> = ({flash = 0, s = 1}) => (
  <g transform={`scale(${s})`}>
    {flash > 0 ? <g opacity={flash}><circle cx={150} cy={-30} r={46} fill="#ffe080" opacity={0.6} />{sk('M126 -30 L210 -70 L186 -32 L230 -4 L170 -18 L196 30 L130 -18 Z', '#fff2a0', 3)}</g> : null}
    {sk('M-24 -46 L130 -46 L130 -18 L26 -18 L20 34 L-20 34 L-14 -18 L-24 -18 Z', '#2a2a30', 4)}
    {sk('M-20 -46 L126 -46 L126 -38 L-20 -38 Z', '#4a4a54', 2)}
    {sk('M8 -18 C10 4 36 6 40 -18', '#2a2a30', 3)}
    {sk('M-14 -10 L16 -10 L12 28 L-12 28 Z', '#5a3a24', 2)}
  </g>
);
