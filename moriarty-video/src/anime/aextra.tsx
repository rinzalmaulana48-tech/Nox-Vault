// Figuran VERSI ANIME: pakaian/ukuran dari genExtra (bervariasi per indeks), wajah AFace acak per indeks.
import React from 'react';
import {genExtra, idlePose, walkPose, type Kind} from '../v2/extras';
import {mkA, type AFaceP, type ACastP} from './aface';
import {type Outfit, type Hat} from '../cap/chars';

const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const pick = <T,>(a: readonly T[], i: number, k: number): T => a[Math.floor(rnd(i, k) * a.length) % a.length];
const IRIS = [['#6a5a40', '#2a2218'], ['#4a6a8a', '#1a2838'], ['#5a7a4a', '#1e2c18'], ['#7a6a5a', '#2e2620'], ['#4a4a5a', '#18181e']] as const;
export type AKind = Kind | 'student' | 'officer' | 'prof' | 'bobby';
const HATMAP: Partial<Record<Hat, Hat>> = {fedora: 'bowler', police: 'bobby', cap: 'newsboy'};

export const AExtra: React.FC<Omit<ACastP, 'outfit' | 'face'> & {i: number; kind?: AKind; face?: Partial<AFaceP>; outfit?: Partial<Outfit>; walk?: number}> = ({i, kind = 'man', face, outfit, h, pose, walk, look, mouth, ...p}) => {
  const base: Kind = kind === 'student' || kind === 'prof' ? 'man' : kind === 'officer' ? 'worker' : kind === 'bobby' ? 'cop' : kind;
  const g = genExtra(i, base);
  const fc = g.fc;
  const female = kind === 'woman';
  const [ir, ird] = pick(IRIS, i, 50);
  let hat = (fc.hat as Hat) || 'none';
  hat = HATMAP[hat] || hat;
  let o: Outfit = g.o;
  if (kind === 'cop' || kind === 'bobby') { o = {top: 'uniform', c1: '#232a3e', c1s: '#181d2c', shirt: '#232a3e', shirtS: '#181d2c', tie: null, pants: '#232a3e', pantsS: '#181d2c', shoe: '#141014', shoeS: '#0a080a', toe: '#141014', belt: '#141014', buttons: true}; hat = 'bobby'; }
  if (kind === 'officer') { o = {top: 'uniform', c1: '#b8202e', c1s: '#86141e', shirt: '#b8202e', shirtS: '#86141e', tie: null, pants: '#1e2230', pantsS: '#141620', shoe: '#141014', shoeS: '#0a080a', toe: '#141014', belt: '#f2f2f2', buttons: true}; hat = 'none'; }
  if (kind === 'student') { o = {...o, bow: true, square: false}; hat = 'none'; }
  if (kind === 'prof') { o = {top: 'judge', c1: '#1e1c22', c1s: '#141218', shirt: '#f3efe6', shirtS: '#d2cbbd', tie: null, collar: 'shirt', pants: '#2a2830', pantsS: '#1c1a20', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'} as Outfit; hat = 'none'; }
  const old = (fc.age as number) > 0.6 || kind === 'prof';
  const hair: AFaceP['hair'] = fc.hair === 'bald' || (kind === 'prof' && rnd(i, 51) < 0.5) ? 'bald' : kind === 'kid' ? 'kid' : female ? 'neat' : pick(['messy', 'neat', 'neat', 'messy'] as const, i, 52);
  const af: Partial<AFaceP> = {
    skin: fc.skin as string, skinSh: fc.skinSh as string, hairC: old ? pick(['#a8a29c', '#d8d4ce', '#8a8078'], i, 53) : fc.hairC as string, hair, female,
    iris: ir, irisD: ird, lid: 0.1 + rnd(i, 54) * 0.4, tsuri: -0.2 + rnd(i, 55) * 0.8, eyeS: kind === 'kid' ? 1.3 : female ? 1.15 : 1.05,
    w: female ? 140 : 142 + rnd(i, 56) * 18, jaw: female ? 86 : 90 + rnd(i, 57) * 22, chin: female ? 528 : 536 + rnd(i, 58) * 16,
    glasses: !!fc.glasses, hat, hatC: fc.hatC as string, band: (fc.band as string) || '#1d1820', stubble: !!fc.stubble,
    must: fc.must === 'thick' ? 'thick' : 'none', age: old ? 0.6 : 0, blush: kind === 'kid' ? 0.5 : female ? 0.3 : 0, brow: fc.brow as AFaceP['brow'],
    back: female ? 'short' : 'short',
  };
  const M = mkA({...o, ...outfit} as Outfit, {...af, ...face}, kind === 'kid' ? 1.5 : g.hs * 0.92, g.bw * 0.92);
  const ps = pose ?? (walk ? walkPose(p.f, walk, i) : idlePose(i, p.f));
  return M({...p, h: h * g.hm, pose: ps, seed: p.seed ?? i + 3, look: look ?? (rnd(i, 40) - 0.5), mouth: mouth ?? (rnd(i, 41) < 0.3 ? 'talk' : 'neutral')});
};
