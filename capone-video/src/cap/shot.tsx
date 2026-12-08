// Kerangka adegan: tiap adegan menerima f (frame lokal), d (durasi frame), a(detik absolut) -> frame lokal.
import React from 'react';
import WORDS from '../vo_words.json';
import {OL, wob} from './kit';
import {R, P} from './world';
import {shade} from './chars';

export type SP = {f: number; d: number; a: (sec: number) => number; s: number};
export type ShotC = React.FC<SP>;
export const T = (s: number) => Math.round(s * 30);

const ws = WORDS as {w: string; s: number; e: number}[];
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, '');
// waktu mulai kata `w` yang paling dekat dengan detik `near`
export const wd = (w: string, near: number) => {
  const k = norm(w);
  let best = near, bd = 1e9;
  for (const x of ws) if (norm(x.w) === k && Math.abs(x.s - near) < bd) { bd = Math.abs(x.s - near); best = x.s; }
  return best;
};

// ruangan sederhana: dinding + lis + lantai
export const Room: React.FC<{wall: string; floor: string; y?: number; wains?: string; plank?: boolean; stripe?: boolean; uid: string}> = ({wall, floor, y = 860, wains, plank = true, stripe}) => (
  <g>
    {R(-700, -700, 3320, y + 700, wall, 0)}
    {stripe ? Array.from({length: 40}).map((_, i) => R(-700 + i * 90, -700, 36, y + 700, shade(wall, 0.94), 0)) : null}
    {wains ? <>{R(-700, y - 260, 3320, 260, wains, 0)}{R(-700, y - 268, 3320, 18, shade(wains, 0.8), 3)}</> : null}
    {R(-700, y, 3320, 1400, floor, 0)}
    {plank ? Array.from({length: 8}).map((_, i) => <path key={i} d={`M-700 ${y + 18 + i * i * 10} L2620 ${y + 18 + i * i * 10}`} stroke={shade(floor, 0.84)} strokeWidth={3} />) : null}
    <path d={`M-700 ${y} L2620 ${y}`} stroke={OL} strokeWidth={4} />
  </g>
);

// bingkai foto dinding
export const Frame: React.FC<{x: number; y: number; w: number; h: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h, c = '#8a5a2a', children}) => (
  <g>{R(x - 14, y - 14, w + 28, h + 28, c)}{R(x, y, w, h, '#d8c8a8', 3)}{children}</g>
);

// gerakan napas / goyang kecil supaya karakter tak pernah beku
export const breathe = (f: number, seed = 1) => wob(f, seed, 6, 110);

// bayangan pekat (siluet hitam) di dinding
export const ShadowMan: React.FC<{x: number; y: number; s?: number; o?: number; gun?: boolean}> = ({x, y, s = 1, o = 0.85, gun}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-470} r={58} fill="#0a0610" />
    {P('M-90 -500 L90 -500 L76 -486 L-76 -486 Z', '#0a0610', 0)}{P('M-56 -500 C-56 -570 56 -570 56 -500 Z', '#0a0610', 0)}
    {P('M-110 -380 C-90 -410 90 -410 110 -380 L130 -40 L-130 -40 Z', '#0a0610', 0)}
    {gun ? P('M100 -330 L300 -350 L300 -310 L110 -300 Z', '#0a0610', 0) : null}
  </g>
);

// titik dunia -> titik layar untuk kamera tertentu (lapisan p=1, tanpa rotasi)
export const scr = (cam: {x: number; y: number; z: number}, x: number, y: number): [number, number] => [(x - cam.x) * cam.z + 960, (y - cam.y) * cam.z + 540];
