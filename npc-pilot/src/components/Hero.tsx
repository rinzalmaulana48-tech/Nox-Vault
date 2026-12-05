import React from 'react';
import type {HPose} from '../data/pilot';

// The Hero (player character): shiny full plate armor, huge sword on his back.
// Profile rig facing right (dir = -1 mirrors). Origin = feet. Smooth, eased motion (sine cycles, blended poses).

const INK = '#1b2230';
const P = {
  plume: '#c8302c',
  plumeSh: '#8e1f1c',
  leather: '#5a3a22',
  gold: '#e2b34a',
  blade: '#e6ecf3',
  bladeSh: '#aab6c4',
  visor: '#0e131c',
};

type Angles = {hip: number; lean: number; tA: number; kA: number; tB: number; kB: number; aA: number; eA: number; aB: number; eB: number; head: number};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (p: Angles, q: Angles, t: number): Angles => {
  const o = {} as Angles;
  (Object.keys(p) as (keyof Angles)[]).forEach((k) => (o[k] = lerp(p[k], q[k], t)));
  return o;
};

// A = near limb, B = far limb. Angles in degrees: positive = forward (toward +x).
export const heroAngles = (pose: HPose, f: number): Angles => {
  const base: Angles = {hip: -205, lean: 0, tA: 4, kA: 4, tB: -4, kB: 4, aA: 10, eA: 14, aB: -8, eB: 10, head: 0};
  const breath = Math.sin(f / 14) * 1.5;
  switch (pose) {
    case 'run': {
      const p = f * 0.5;
      const s = Math.sin(p);
      return {...base, hip: -200 - Math.abs(Math.cos(p)) * 10, lean: 14, tA: 40 * s, kA: 20 + 50 * Math.max(0, -Math.cos(p)), tB: -40 * s, kB: 20 + 50 * Math.max(0, Math.cos(p)), aA: -42 * s, eA: 70, aB: 42 * s, eB: 70, head: -6};
    }
    case 'sprint': {
      const p = f * 0.68;
      const s = Math.sin(p);
      return {...base, hip: -198 - Math.abs(Math.cos(p)) * 14, lean: 26, tA: 58 * s, kA: 25 + 75 * Math.max(0, -Math.cos(p)), tB: -58 * s, kB: 25 + 75 * Math.max(0, Math.cos(p)), aA: -65 * s, eA: 95, aB: 65 * s, eB: 95, head: -16};
    }
    case 'jump':
      return {...base, hip: -205, lean: 10, tA: 62, kA: 96, tB: 28, kB: 80, aA: 140, eA: 20, aB: 110, eB: 30, head: -6};
    case 'land':
      return {...base, hip: -148, lean: 24, tA: 66, kA: 110, tB: 40, kB: 100, aA: 40, eA: 40, aB: -20, eB: 30, head: -4};
    case 'sneak': {
      const p = f * 0.3;
      const s = Math.sin(p);
      return {...base, hip: -142 - Math.abs(Math.cos(p)) * 6, lean: 30, tA: 58 + 18 * s, kA: 104 + 10 * s, tB: 34 - 18 * s, kB: 110 - 10 * s, aA: 44 + 10 * s, eA: 60, aB: 20 - 10 * s, eB: 70, head: -14};
    }
    case 'grab':
      return {...base, hip: -150, lean: 26, tA: 60, kA: 108, tB: 36, kB: 104, aA: 118, eA: -6, aB: 30, eB: 60, head: -24};
    case 'reach':
      return {...base, hip: -212, lean: -6, tA: 2, kA: 0, tB: -10, kB: 6, aA: 172, eA: 0, aB: 20, eB: 20, head: -28};
    default:
      return {...base, hip: -205 + breath};
  }
};

// two-bone limb: root at (0,0); a = upper angle (forward positive), k = bend
const LegG: React.FC<{a: number; k: number; shade?: boolean}> = ({a, k, shade}) => {
  const m = shade ? 'url(#heroSteelDk)' : 'url(#heroSteel)';
  return (
    <g transform={`rotate(${-a})`}>
      <rect x={-21} y={-10} width={42} height={112} rx={18} fill={m} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={100} r={19} fill={m} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 100) rotate(${k})`}>
        <rect x={-19} y={-6} width={38} height={104} rx={16} fill={m} stroke={INK} strokeWidth={5} />
        {/* sabaton (armored boot) */}
        <path d="M -20 86 L 18 86 Q 50 92 52 108 L -22 108 Z" fill={m} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

const ArmG: React.FC<{a: number; e: number; shade?: boolean}> = ({a, e, shade}) => {
  const m = shade ? 'url(#heroSteelDk)' : 'url(#heroSteel)';
  return (
    <g transform={`rotate(${-a})`}>
      <rect x={-17} y={-6} width={34} height={92} rx={15} fill={m} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 84) rotate(${-e})`}>
        <rect x={-15} y={-4} width={30} height={82} rx={13} fill={m} stroke={INK} strokeWidth={5} />
        {/* gauntlet */}
        <rect x={-19} y={70} width={38} height={36} rx={12} fill={m} stroke={INK} strokeWidth={5} />
      </g>
      {/* pauldron */}
      {!shade && <path d="M -34 6 Q -36 -40 4 -42 Q 40 -40 38 2 Q 0 18 -34 6 Z" fill="url(#heroSteel)" stroke={INK} strokeWidth={5} />}
    </g>
  );
};

export const HeroBody: React.FC<{pose: HPose; prevPose: HPose; blend: number; f: number}> = ({pose, prevPose, blend, f}) => {
  const A = mix(heroAngles(prevPose, f), heroAngles(pose, f), blend);
  return (
    <g>
      <defs>
        <linearGradient id="heroSteel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#d5dde7" />
          <stop offset="0.7" stopColor="#9aa7b7" />
          <stop offset="1" stopColor="#6c7888" />
        </linearGradient>
        <linearGradient id="heroSteelDk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9c3cf" />
          <stop offset="1" stopColor="#56606e" />
        </linearGradient>
        <linearGradient id="heroBlade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={P.blade} />
          <stop offset="1" stopColor={P.bladeSh} />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${A.hip})`}>
        {/* far leg + far arm (behind) */}
        <LegG a={A.tB} k={A.kB} shade />
        <g transform={`rotate(${A.lean})`}>
          <g transform="translate(4 -168)">
            <ArmG a={A.aB} e={A.eB} shade />
          </g>
        </g>
        {/* near leg */}
        <LegG a={A.tA} k={A.kA} />
        {/* torso (rotates around the hip) */}
        <g transform={`rotate(${A.lean})`}>
          {/* huge sword on the back */}
          <g transform="translate(-46 -96) rotate(-32)">
            <rect x={-15} y={-170} width={30} height={290} rx={6} fill="url(#heroBlade)" stroke={INK} strokeWidth={5} />
            <path d="M 0 -160 L 0 110" stroke="#ffffff" strokeWidth={4} opacity={0.7} />
            <rect x={-40} y={-186} width={80} height={18} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
            <rect x={-9} y={-246} width={18} height={62} rx={6} fill={P.leather} stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={-254} r={14} fill={P.gold} stroke={INK} strokeWidth={5} />
          </g>
          {/* faulds (armored skirt) */}
          <path d="M -40 -42 L 42 -42 L 50 8 Q 2 22 -46 8 Z" fill="url(#heroSteelDk)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -44 -14 Q 2 -2 48 -14" stroke={INK} strokeWidth={4} fill="none" />
          {/* breastplate */}
          <path d="M -44 -40 Q -52 -150 -20 -196 L 26 -196 Q 66 -150 54 -40 Z" fill="url(#heroSteel)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 30 -180 Q 52 -130 42 -60" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
          {/* sword strap */}
          <path d="M -40 -60 L 34 -186" stroke={P.leather} strokeWidth={14} />
          <path d="M -40 -60 L 34 -186" stroke={INK} strokeWidth={2} strokeDasharray="6 8" />
          <rect x={-46} y={-48} width={100} height={16} rx={4} fill={P.leather} stroke={INK} strokeWidth={4} />
          <rect x={-2} y={-50} width={20} height={20} rx={3} fill={P.gold} stroke={INK} strokeWidth={3} />
          {/* helmet */}
          <g transform={`translate(8 -200) rotate(${A.head})`}>
            {/* plume flowing back */}
            <path d={`M -4 -84 Q -60 ${-96 + Math.sin(f / 5) * 6} -96 ${-50 + Math.sin(f / 4) * 8} Q -56 -62 -18 -66 Z`} fill={P.plume} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M -14 -76 Q -50 -78 -78 -56" stroke={P.plumeSh} strokeWidth={5} fill="none" />
            <path d="M -40 -6 Q -48 -88 4 -92 Q 52 -90 50 -36 L 52 -6 Q 4 10 -40 -6 Z" fill="url(#heroSteel)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {/* visor slit + breaths */}
            <rect x={6} y={-54} width={46} height={10} rx={3} fill={P.visor} />
            <circle cx={36} cy={-24} r={3} fill={P.visor} />
            <circle cx={26} cy={-20} r={3} fill={P.visor} />
            <circle cx={38} cy={-14} r={3} fill={P.visor} />
            <path d="M 0 -88 Q 34 -84 44 -60" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
          </g>
          {/* near arm */}
          <g transform="translate(4 -168)">
            <ArmG a={A.aA} e={A.eA} />
          </g>
        </g>
      </g>
    </g>
  );
};

export const HERO_HEIGHT = 500;
