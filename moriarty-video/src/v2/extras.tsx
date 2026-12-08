import React from 'react';
import {mk, OUT, type Outfit, type FaceP, type CastP, type Hat, type Pose} from '../cap/chars';

// Figuran bervariasi: wajah, kulit, rambut, topi, pakaian, dan ukuran tubuh ditentukan dari indeks.
export type Kind = 'man' | 'worker' | 'gang' | 'woman' | 'kid' | 'mourner' | 'cop' | 'prisoner';

const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453;
  return x - Math.floor(x);
};
const pick = <T,>(a: readonly T[], i: number, k: number): T => a[Math.floor(rnd(i, k) * a.length) % a.length];
const rng = (i: number, k: number, lo: number, hi: number) => lo + rnd(i, k) * (hi - lo);

const SKIN = [['#e8b996', '#c9957a'], ['#f0c4a4', '#d4a084'], ['#d8a07a', '#b88060'], ['#c08860', '#9a6a48'], ['#f2cbb0', '#d8a88e'], ['#e2ae88', '#c08e6c']] as const;
const HAIRC = ['#2a2024', '#3a2a24', '#4a3428', '#6a4a30', '#1d1820', '#5a4030'];
const GREY = ['#8a7a6a', '#a8a098', '#d8d2ce'];
const SUIT = [['#3a3a44', '#28282f'], ['#5a4a3a', '#40342a'], ['#6e6a62', '#54504a'], ['#2e3a4e', '#202a3a'], ['#4a3a2e', '#342820'], ['#5a5a50', '#42423a'], ['#3a4438', '#2a3228'], ['#6a5a48', '#4e4234'], ['#7a6e5e', '#5c5244']] as const;
const DARK = [['#2e2c30', '#1e1c20'], ['#3a3a44', '#28282f'], ['#2a2e3a', '#1c2028'], ['#34302c', '#24201e']] as const;
const TIE = [['#6a2a2a', '#4a1c1c'], ['#2a3a5a', '#1c2840'], ['#3a6a3a', '#2a4a2a'], ['#8a6a2a', '#6a4e1c'], ['#5a2a4a', '#401c34'], ['#2a2428', '#1a1418']] as const;
const WORK = [['#7a8a9a', '#5e6c7a'], ['#a89a7a', '#86785a'], ['#8a6a5a', '#6a4e42'], ['#6a7a5a', '#4e5a42'], ['#c8bca4', '#a49880'], ['#5a6a8a', '#44506a'], ['#9a5a4a', '#7a4234']] as const;
const PANTS = [['#4a4440', '#34302c'], ['#3a3a44', '#28282f'], ['#5a4a3e', '#3e3228'], ['#4a4a3a', '#34342a']] as const;
const DRESS = [['#8a3a5a', '#6a2a44'], ['#3a5a6a', '#2a4250'], ['#6a5a3a', '#4e422a'], ['#4a6a4a', '#344e34'], ['#7a4a3a', '#5a3428'], ['#5a4a6a', '#42344e'], ['#9a7a5a', '#7a5e42']] as const;
const HATC = ['#2e2c34', '#5a5048', '#6a5a4a', '#3a3a40', '#7a6a58', '#4a4a52', '#8a8070'];

type Gen = {o: Outfit; fc: Partial<FaceP>; hs: number; bw: number; hm: number};
export const genExtra = (i: number, kind: Kind): Gen => {
  const [sk, skS] = pick(SKIN, i, 1);
  const age = rng(i, 2, 0, 0.85);
  const female = kind === 'woman';
  const hairC = age > 0.65 && !female ? pick(GREY, i, 3) : pick(HAIRC, i, 3);
  const fc: Partial<FaceP> = {
    skin: sk, skinSh: skS, hairC, age,
    w: rng(i, 4, female ? 142 : 150, female ? 160 : 186), jaw: rng(i, 5, female ? 90 : 98, female ? 106 : 136), chin: rng(i, 6, 538, 566),
    nose: rng(i, 7, female ? 0.58 : 0.72, female ? 0.72 : 1.12), eye: rnd(i, 8) < 0.45 ? 'heavy' : 'round',
    must: female ? 'none' : pick(['none', 'none', 'none', 'thin', 'thick'] as const, i, 9),
    glasses: rnd(i, 10) < (kind === 'man' ? 0.25 : 0.1), stubble: !female && rnd(i, 11) < 0.3, female,
    browW: rng(i, 12, 9, 13),
    hair: female ? pick(['bob', 'bun', 'wavy'] as const, i, 13) : age > 0.7 && rnd(i, 14) < 0.5 ? 'bald' : pick(['slick', 'part', 'curly', 'wavy'] as const, i, 13),
  };
  const hatC = pick(HATC, i, 15);
  const hatR = rnd(i, 16);
  const hat = (opts: Hat[], pNone: number): Hat => (hatR < pNone ? 'none' : pick(opts, i, 17));
  let o: Outfit;
  let hs = rng(i, 18, 0.95, 1.06), bw = rng(i, 19, 0.82, 1.04), hm = rng(i, 20, 0.93, 1.05);
  if (kind === 'woman') {
    const [c, s] = pick(DRESS, i, 21);
    o = {...OUT.sister, c1: c, c1s: s, skirt: c, skirtS: s};
    fc.hat = 'none'; bw = rng(i, 19, 0.74, 0.84); hm *= 0.95;
  } else if (kind === 'kid') {
    const [c, s] = pick(WORK, i, 21);
    o = {...OUT.kid, c1: c, c1s: s};
    Object.assign(fc, {hair: 'kid', hairC: pick(HAIRC, i, 3), age: 0, must: 'none', glasses: false, stubble: false, w: rng(i, 4, 170, 184), jaw: 128, chin: 540, nose: 0.65, hat: hat(['newsboy', 'cap'], 0.5)});
    hs = 1.55; bw = 0.82;
  } else if (kind === 'worker') {
    const [c, s] = pick(WORK, i, 21); const [p, ps] = pick(PANTS, i, 22);
    o = {...OUT.worker, c1: c, c1s: s, shirt: c, shirtS: s, pants: p, pantsS: ps, vest: rnd(i, 23) < 0.5 ? p : undefined, vestS: ps};
    fc.hat = hat(['newsboy', 'cap', 'newsboy', 'bowler'], 0.3); fc.hatC = hatC;
  } else if (kind === 'gang' || kind === 'mourner') {
    const [c, s] = pick(DARK, i, 21); const [t, ts] = kind === 'mourner' ? TIE[5] : pick(TIE, i, 22);
    o = {...OUT.dark, c1: c, c1s: s, tie: t, tieS: ts, square: rnd(i, 24) < 0.5, stripe: rnd(i, 25) < 0.3 ? '#4a4a56' : null};
    fc.hat = hat(['fedora', 'fedora', 'bowler'], kind === 'gang' ? 0.15 : 0.35); fc.hatC = pick(['#2e2c34', '#3a3a40', '#1d1820', '#4a4a52'], i, 15); fc.band = '#1d1820';
    if (kind === 'gang') fc.brow = rnd(i, 26) < 0.5 ? 'angry' : 'neutral';
  } else if (kind === 'cop') {
    o = OUT.cop;
    Object.assign(fc, {hat: 'police', hatC: '#2a3450', hair: 'none'});
  } else if (kind === 'prisoner') {
    o = OUT.prisonAlc;
    o = {...o, badge: String(100 + Math.floor(rnd(i, 27) * 400))};
    fc.hat = 'none'; fc.hair = pick(['slick', 'part', 'curly'] as const, i, 13);
  } else {
    const [c, s] = pick(SUIT, i, 21); const [t, ts] = pick(TIE, i, 22);
    o = {...OUT.dark, c1: c, c1s: s, tie: t, tieS: ts, shirt: '#ece6da', shirtS: '#c8c0b2', square: rnd(i, 24) < 0.4, flower: rnd(i, 28) < 0.12};
    fc.hat = hat(['fedora', 'bowler', 'boater', 'fedora'], 0.3); fc.hatC = hatC; fc.band = '#1d1820';
  }
  return {o, fc, hs, bw, hm};
};

// pose idle alami (tiap figuran beda) bila pose tidak diberikan
export const idlePose = (i: number, f: number): Pose => ({
  armL: rng(i, 30, 2, 14) + Math.sin(f / 30 + i) * 2, armR: rng(i, 31, 2, 14) - Math.sin(f / 33 + i) * 2,
  elbL: -rng(i, 32, 4, 30), elbR: -rng(i, 33, 4, 30), head: rng(i, 34, -5, 5),
});

// langkah jalan sederhana (lutut + ayun lengan berlawanan + naik-turun)
export const walkPose = (f: number, speed = 1, ph = 0): Pose => {
  const t = (f * speed) / 5 + ph;
  const s = Math.sin(t);
  const c = Math.cos(t);
  return {armL: 6 - s * 16, armR: 6 + s * 16, elbL: -14 - Math.max(0, -s) * 14, elbR: -14 - Math.max(0, s) * 14, legL: s * 14, legR: -s * 14, kneeL: Math.max(0, c), kneeR: Math.max(0, -c), bob: -Math.abs(c) * 12 + 6, head: Math.sin(2 * t) * 1.5};
};

export type ExtraP = Omit<CastP, 'outfit' | 'face'> & {i: number; kind?: Kind; face?: Partial<FaceP>; outfit?: Partial<Outfit>; walk?: number; fixH?: boolean};
export const Extra: React.FC<ExtraP> = ({i, kind = 'man', face, outfit, h, pose, walk, look, mouth, fixH, ...p}) => {
  const g = genExtra(i, kind);
  const M = mk({...g.o, ...outfit} as Outfit, {...g.fc, ...face}, g.hs, g.bw);
  const ps = pose ?? (walk ? walkPose(p.f, walk, i) : idlePose(i, p.f));
  return M({...p, h: fixH ? h : h * g.hm, pose: ps, seed: p.seed ?? i + 3, look: look ?? rng(i, 40, -0.5, 0.5), mouth: mouth ?? (rnd(i, 41) < 0.3 ? 'talk' : 'neutral'), brow: p.brow ?? (g.fc.brow as CastP['brow'])});
};
