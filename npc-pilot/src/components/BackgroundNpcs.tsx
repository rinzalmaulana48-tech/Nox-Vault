import React from 'react';

// Background NPCs. They never improvise.
const INK = '#22180f';

// Villager: walks a fixed rectangular loop around the well. Linear, instant 90° turns, 2-frame legs.
// Loop corners (local to the well): back-left -> back-right -> front-right -> front-left.
export const villagerOnLoop = (f: number, cx: number, cy: number, w: number, d: number, period = 240) => {
  const corners: [number, number][] = [
    [cx - w, cy - d],
    [cx + w, cy - d],
    [cx + w, cy + d],
    [cx - w, cy + d],
  ];
  const lens = corners.map((c, i) => {
    const n = corners[(i + 1) % 4];
    return Math.hypot(n[0] - c[0], n[1] - c[1]);
  });
  const total = lens.reduce((a, b) => a + b, 0);
  let dist = ((f % period) / period) * total;
  for (let i = 0; i < 4; i++) {
    if (dist <= lens[i]) {
      const c = corners[i];
      const n = corners[(i + 1) % 4];
      const t = dist / lens[i];
      return {x: c[0] + (n[0] - c[0]) * t, y: c[1] + (n[1] - c[1]) * t, dir: (n[0] > c[0] ? 1 : n[0] < c[0] ? -1 : i === 1 ? 1 : -1) as 1 | -1, behind: i === 0};
    }
    dist -= lens[i];
  }
  return {x: cx, y: cy, dir: 1 as const, behind: false};
};

export const Villager: React.FC<{x: number; y: number; s: number; dir: 1 | -1; f: number}> = ({x, y, s, dir, f}) => {
  const st = Math.floor(f / 7) % 2; // 2-frame walk
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      {/* legs */}
      <rect x={st ? -22 : -14} y={-110} width={20} height={110} rx={8} fill="#5a4a36" stroke={INK} strokeWidth={6} />
      <rect x={st ? 4 : -6} y={-110} width={20} height={110} rx={8} fill="#4a3c2c" stroke={INK} strokeWidth={6} />
      {/* tunic */}
      <path d="M -46 -110 Q -50 -230 0 -240 Q 50 -230 46 -110 Z" fill="#5f7a3a" stroke={INK} strokeWidth={6} />
      <rect x={-48} y={-130} width={96} height={14} fill="#3e2a1a" />
      {/* basket */}
      <rect x={30} y={-150} width={40} height={34} rx={6} fill="#b08550" stroke={INK} strokeWidth={6} />
      {/* head + hood */}
      <circle cx={6} cy={-272} r={36} fill="#e6b08a" stroke={INK} strokeWidth={6} />
      <path d="M -36 -262 Q -40 -320 6 -318 Q 46 -316 40 -276 Q 20 -300 -10 -290 Z" fill="#7a5a3a" stroke={INK} strokeWidth={6} />
      <circle cx={22} cy={-272} r={4} fill={INK} />
    </g>
  );
};

// Guard: stands perfectly still for the entire scene. No idle animation at all.
export const Guard: React.FC<{x: number; y: number; s: number; dir?: 1 | -1}> = ({x, y, s, dir = -1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {/* spear */}
    <rect x={52} y={-420} width={10} height={420} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
    <path d="M 57 -470 L 72 -420 L 42 -420 Z" fill="#c9d1da" stroke={INK} strokeWidth={5} />
    {/* legs */}
    <rect x={-30} y={-120} width={26} height={120} rx={8} fill="#5b616b" stroke={INK} strokeWidth={6} />
    <rect x={4} y={-120} width={26} height={120} rx={8} fill="#4b5059" stroke={INK} strokeWidth={6} />
    {/* chainmail + tabard */}
    <path d="M -52 -110 Q -56 -250 0 -262 Q 56 -250 52 -110 Z" fill="#8a929c" stroke={INK} strokeWidth={6} />
    <path d="M -30 -100 L -30 -240 L 30 -240 L 30 -100 L 0 -84 Z" fill="#a3332c" stroke={INK} strokeWidth={6} />
    <path d="M 0 -210 l 14 22 l -14 22 l -14 -22 z" fill="#e2b34a" stroke={INK} strokeWidth={4} />
    {/* arm holding the spear */}
    <rect x={30} y={-240} width={26} height={100} rx={12} fill="#8a929c" stroke={INK} strokeWidth={6} />
    <circle cx={56} cy={-150} r={14} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
    {/* head + helmet */}
    <circle cx={4} cy={-296} r={38} fill="#e2a87e" stroke={INK} strokeWidth={6} />
    <path d="M -40 -300 Q -40 -352 4 -352 Q 48 -352 46 -300 L 52 -296 L -44 -296 Z" fill="#9aa3ad" stroke={INK} strokeWidth={6} />
    <rect x={0} y={-300} width={8} height={30} fill="#9aa3ad" stroke={INK} strokeWidth={4} />
    <path d="M 18 -284 h 14" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path d="M 14 -258 h 16" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>
);
