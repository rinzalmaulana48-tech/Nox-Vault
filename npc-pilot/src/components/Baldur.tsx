import React from 'react';
import type {BMode} from '../data/pilot';

// Baldur the Shopkeeper — reusable NPC rig (front / 3/4 view).
// Origin = between the feet. Height ≈ 456 px at s = 1.
// NPC animation budget: stepped (2–4 frame) loops, no easing.

const C = {
  ink: '#24160c',
  skin: '#f0b98d',
  skinSh: '#d9976a',
  blush: '#e88a78',
  tunic: '#9a5f2e',
  tunicSh: '#7a4620',
  apron: '#5e3a1e',
  apronHi: '#7a4e2a',
  pants: '#4b3526',
  boot: '#2e1f17',
  belt: '#2b1a10',
  gold: '#e8b84a',
  hair: '#6b3f22',
  pouch: '#8c6a3c',
};
const SW = 6; // outline width

export type BaldurPose = {
  mode: BMode;
  f: number; // absolute frame (blink, loops)
  local: number; // frames since mode began
  dir: 1 | -1;
  face: -1 | 0 | 1;
  talking?: boolean;
};

const step = (f: number, period: number, n: number) => Math.floor(f / period) % n;

// arm: shoulder at (sx, -305). a = degrees outward from hanging down; e = elbow bend
const Arm: React.FC<{side: 1 | -1; a: number; e: number}> = ({side, a, e}) => {
  const sx = side * 92;
  const rot = side === -1 ? a : -a;
  const erot = side === -1 ? e : -e;
  return (
    <g transform={`rotate(${rot} ${sx} -305)`}>
      {/* upper arm (sleeve) */}
      <rect x={sx - 25} y={-322} width={50} height={110} rx={24} fill={C.tunic} stroke={C.ink} strokeWidth={SW} />
      <g transform={`rotate(${erot} ${sx} -222)`}>
        <rect x={sx - 21} y={-236} width={42} height={92} rx={20} fill={C.skin} stroke={C.ink} strokeWidth={SW} />
        {/* rolled cuff */}
        <rect x={sx - 26} y={-238} width={52} height={24} rx={10} fill={C.tunicSh} stroke={C.ink} strokeWidth={SW} />
        {/* hand */}
        <circle cx={sx} cy={-140} r={25} fill={C.skin} stroke={C.ink} strokeWidth={SW} />
      </g>
    </g>
  );
};

const Leg: React.FC<{side: 1 | -1; a: number; dir: 1 | -1}> = ({side, a, dir}) => {
  const hx = side * 34;
  return (
    <g transform={`rotate(${a} ${hx} -150)`}>
      <rect x={hx - 25} y={-168} width={50} height={140} rx={16} fill={C.pants} stroke={C.ink} strokeWidth={SW} />
      <path d={`M ${hx - 26 * dir} -40 L ${hx + 22 * dir} -40 Q ${hx + 48 * dir} -32 ${hx + 48 * dir} -12 L ${hx + 48 * dir} 0 L ${hx - 26 * dir} 0 Z`} fill={C.boot} stroke={C.ink} strokeWidth={SW} strokeLinejoin="round" />
    </g>
  );
};

const Head: React.FC<{face: -1 | 0 | 1; blink: boolean; mouth: 'smile' | 'open' | 'sleep'; ny: number}> = ({face, blink, mouth, ny}) => {
  const fx = face * 16;
  const cy = -392 + ny;
  return (
    <g>
      {/* ears (the far one hides on a 45° turn) */}
      {face !== -1 && <ellipse cx={-62} cy={cy + 6} rx={15} ry={19} fill={C.skin} stroke={C.ink} strokeWidth={SW} />}
      {face !== 1 && <ellipse cx={62} cy={cy + 6} rx={15} ry={19} fill={C.skin} stroke={C.ink} strokeWidth={SW} />}
      {/* head + jowls */}
      <path d={`M -64 ${cy - 6} C -64 ${cy - 70} 64 ${cy - 70} 64 ${cy - 6} C 66 ${cy + 40} 40 ${cy + 64} 0 ${cy + 64} C -40 ${cy + 64} -66 ${cy + 40} -64 ${cy - 6} Z`} fill={C.skin} stroke={C.ink} strokeWidth={SW} />
      {/* side hair fringe (bald on top) */}
      <path d={`M -62 ${cy - 4} q -6 -34 12 -46 q -8 22 -2 50 z`} fill={C.hair} stroke={C.ink} strokeWidth={4} />
      <path d={`M 62 ${cy - 4} q 6 -34 -12 -46 q 8 22 2 50 z`} fill={C.hair} stroke={C.ink} strokeWidth={4} />
      {/* head shine */}
      <path d={`M -26 ${cy - 52} q 18 -8 34 -4`} stroke="#fff" strokeOpacity={0.5} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* brows */}
      <path d={`M ${fx - 40} ${cy - 22} q 14 -10 28 -2`} stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M ${fx + 12} ${cy - 24} q 14 -8 28 2`} stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* eyes */}
      {blink || mouth === 'sleep' ? (
        <>
          <path d={`M ${fx - 34} ${cy - 6} q 8 6 16 0`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d={`M ${fx + 18} ${cy - 6} q 8 6 16 0`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx={fx - 26} cy={cy - 6} rx={7} ry={10} fill={C.ink} />
          <ellipse cx={fx + 26} cy={cy - 6} rx={7} ry={10} fill={C.ink} />
          <circle cx={fx - 24} cy={cy - 10} r={2.5} fill="#fff" />
          <circle cx={fx + 28} cy={cy - 10} r={2.5} fill="#fff" />
        </>
      )}
      {/* cheeks */}
      <ellipse cx={fx - 42} cy={cy + 18} rx={13} ry={8} fill={C.blush} opacity={0.55} />
      <ellipse cx={fx + 42} cy={cy + 18} rx={13} ry={8} fill={C.blush} opacity={0.55} />
      {/* nose */}
      <ellipse cx={fx * 1.4} cy={cy + 12} rx={14} ry={12} fill={C.skinSh} stroke={C.ink} strokeWidth={4} />
      {/* mouth (fixed friendly smile) */}
      {mouth === 'open' ? (
        <path d={`M ${fx * 1.3 - 20} ${cy + 38} q 20 4 40 0 q -4 22 -20 22 q -16 0 -20 -22 z`} fill="#7a2a22" stroke={C.ink} strokeWidth={4} />
      ) : mouth === 'sleep' ? (
        <ellipse cx={fx * 1.3} cy={cy + 44} rx={7} ry={6} fill="#7a2a22" stroke={C.ink} strokeWidth={3} />
      ) : (
        <path d={`M ${fx * 1.3 - 24} ${cy + 36} q 24 22 48 0`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
      {/* big mustache */}
      <path d={`M ${fx * 1.3} ${cy + 26} c -14 -10 -40 -8 -46 4 c 10 2 14 12 26 10 c 10 -2 16 -6 20 -10 c 4 4 10 8 20 10 c 12 2 16 -8 26 -10 c -6 -12 -32 -14 -46 -4 z`} fill={C.hair} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

// Body only (no positioning). Used by the world and by the character-creation portrait.
export const BaldurBody: React.FC<BaldurPose> = ({mode, f, local, dir, face, talking}) => {
  let legL = 0, legR = 0, armL = 7, armR = 7, elbL = 6, elbR = 6, bob = 0, ny = 0;
  let mouth: 'smile' | 'open' | 'sleep' = 'smile';
  const blink = f % 120 < 5; // blink every ~4 s, no easing

  if (mode === 'idle' || mode === 'nod' || mode === 'slide') {
    bob = step(f, 15, 2) * 3; // 2-frame idle bob
  }
  if (mode === 'walk' || mode === 'stuck') {
    const s = step(local, 6, 4);
    const a = [-14, 0, 14, 0][s];
    legL = a;
    legR = -a;
    armL = 7 + a * 0.9 * dir;
    armR = 7 - a * 0.9 * dir;
    bob = s % 2 === 1 ? -5 : 0;
  }
  if (mode === 'wave') {
    const up = step(local, 6, 2);
    if (dir === 1) {
      armR = 150 + (up ? 14 : -10);
      elbR = up ? -20 : 10;
    } else {
      armL = 150 + (up ? 14 : -10);
      elbL = up ? -20 : 10;
    }
  }
  if (mode === 'nod') ny = step(local, 10, 2) * 6;
  if (talking) {
    ny = step(f, 8, 2) * 5; // dialogue nod loop
    mouth = step(f, 4, 2) ? 'open' : 'smile';
  }
  if (mode === 'sleep') {
    mouth = 'sleep';
    // arms folded on the belly (hidden under the blanket)
    armL = -24;
    armR = -24;
    elbL = -70;
    elbR = -70;
  }

  return (
    <g transform={`translate(0 ${bob})`}>
      <Leg side={-1} a={legL} dir={dir} />
      <Leg side={1} a={legR} dir={dir} />
      {/* torso: outline pass then fill pass, so the shapes merge */}
      <g stroke={C.ink} strokeWidth={SW * 2} fill={C.ink}>
        <rect x={-94} y={-334} width={188} height={110} rx={46} />
        <ellipse cx={0} cy={-228} rx={106} ry={108} />
      </g>
      <g fill={C.tunic}>
        <rect x={-94} y={-334} width={188} height={110} rx={46} />
        <ellipse cx={0} cy={-228} rx={106} ry={108} />
      </g>
      <ellipse cx={-56} cy={-210} rx={34} ry={70} fill={C.tunicSh} opacity={0.5} />
      {/* belt (visible at the sides) */}
      <rect x={-104} y={-216} width={208} height={22} fill={C.belt} />
      {/* coin pouch he can never spend */}
      <path d="M 78 -200 q -10 26 4 44 q 22 8 34 -6 q 8 -20 -6 -38 z" fill={C.pouch} stroke={C.ink} strokeWidth={5} />
      <path d="M 82 -202 l 26 -2" stroke={C.ink} strokeWidth={5} />
      <circle cx={96} cy={-176} r={7} fill={C.gold} stroke={C.ink} strokeWidth={3} />
      {/* leather apron */}
      <path d="M -60 -330 L 60 -330 L 74 -150 Q 0 -128 -74 -150 Z" fill={C.apron} stroke={C.ink} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -50 -318 L 50 -318 L 62 -160 Q 0 -142 -62 -160 Z" fill="none" stroke={C.apronHi} strokeWidth={3} strokeDasharray="8 7" />
      <rect x={-34} y={-262} width={68} height={44} rx={6} fill={C.apronHi} stroke={C.ink} strokeWidth={4} />
      <rect x={-12} y={-212} width={24} height={16} rx={3} fill={C.gold} stroke={C.ink} strokeWidth={3} />
      {/* collar */}
      <path d="M -40 -334 Q 0 -300 40 -334" fill={C.tunicSh} stroke={C.ink} strokeWidth={SW} />
      <Arm side={-1} a={armL} e={elbL} />
      <Arm side={1} a={armR} e={elbR} />
      <Head face={face} blink={blink} mouth={mouth} ny={ny} />
    </g>
  );
};

export const BALDUR_HEAD_TOP = 456;
export const BALDUR_HEAD_Y = 392;
