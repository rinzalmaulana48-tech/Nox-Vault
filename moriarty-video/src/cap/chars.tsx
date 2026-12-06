// Karakter gaya 1 (semi-realis garis tipis). Kepala di koordinat bust 600x800, badan di kanvas 1000x1780.
import React from 'react';
import {B, FB, FBN, SEMI} from './geo';
import {OL} from './kit';

const S = SEMI;
const HOW = 7.8, HFINE = 4.6;   // garis kepala (kepala diperkecil 0.56 di badan)
const OW = 4.4, FINE = 2.6;     // garis badan

export type Mouth = 'neutral' | 'smile' | 'grin' | 'open' | 'frown' | 'talk' | 'o';
export type Brow = 'neutral' | 'angry' | 'sad' | 'up';
export type Eyes = 'auto' | 'open' | 'closed' | 'half' | 'wide';

export const isBlink = (f: number, seed = 1) => {
  const per = 84 + ((seed * 29) % 40);
  return (f + seed * 37) % per < 4;
};
const talkOpen = (f: number, seed = 1) => Math.sin(f * 0.9 + seed) + Math.sin(f * 0.37 + seed * 2) > 0.2;
const resolveMouth = (m: Mouth, f: number, seed: number): Mouth => (m === 'talk' ? (talkOpen(f, seed) ? 'o' : 'neutral') : m);

const Cl: React.FC<{id: string; d: string}> = ({id, d}) => <clipPath id={id}><path d={d} /></clipPath>;
const ln = (d: string, c: string, w: number, op = 1, k?: string) => (
  <path key={k} d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
);
const sh = (d: string, fill: string, w = HOW, extra: React.SVGProps<SVGPathElement> = {}) => (
  <path d={d} fill={fill} stroke={OL} strokeWidth={w} strokeLinejoin="round" {...extra} />
);

// ---------- mulut umum (pusat mx, garis y my) ----------
const MouthG: React.FC<{m: Mouth; mx: number; my: number; hw: number; lip: string; skinSh: string; fine: number; female?: boolean}> = ({m, mx, my, hw, lip, skinSh, fine, female}) => {
  const a = mx - hw, b = mx + hw;
  if (m === 'smile') return (
    <g>
      <path d={`M${a + 4} ${my - 4} C${mx - hw * 0.4} ${my - 16} ${mx + hw * 0.3} ${my - 16} ${b - 2} ${my - 6} C${mx + hw * 0.4} ${my + 6} ${mx - hw * 0.4} ${my + 6} ${a + 4} ${my - 4} Z`} fill={lip} />
      {ln(`M${a - 2} ${my - 8} C${mx - hw * 0.4} ${my + 16} ${mx + hw * 0.4} ${my + 16} ${b + 4} ${my - 12}`, OL, fine * 1.3)}
      {ln(`M${mx - hw * 0.5} ${my + 24} C${mx - hw * 0.2} ${my + 34} ${mx + hw * 0.3} ${my + 34} ${mx + hw * 0.55} ${my + 22}`, skinSh, fine)}
    </g>
  );
  if (m === 'grin') return (
    <g>
      <path d={`M${a} ${my - 8} C${mx - hw * 0.4} ${my + 22} ${mx + hw * 0.4} ${my + 22} ${b + 4} ${my - 12} C${mx + hw * 0.6} ${my + 44} ${mx - hw * 0.6} ${my + 46} ${a} ${my - 8} Z`} fill="#5a2028" stroke={OL} strokeWidth={fine * 1.2} strokeLinejoin="round" />
      <path d={`M${a + 8} ${my - 3} C${mx - hw * 0.4} ${my + 18} ${mx + hw * 0.4} ${my + 18} ${b - 4} ${my - 7} L${b - 8} ${my + 4} C${mx + hw * 0.4} ${my + 26} ${mx - hw * 0.4} ${my + 26} ${a + 10} ${my + 6} Z`} fill="#fbf4e8" />
    </g>
  );
  if (m === 'open' || m === 'o') {
    const r = m === 'o' ? 0.55 : 1;
    return (
      <g>
        <path d={`M${mx - hw * 0.62 * r - 6} ${my - 4} C${mx - hw * 0.3} ${my - 12} ${mx + hw * 0.3} ${my - 12} ${mx + hw * 0.62 * r + 6} ${my - 4} C${mx + hw * 0.6 * r} ${my + 44 * r + 6} ${mx - hw * 0.6 * r} ${my + 44 * r + 6} ${mx - hw * 0.62 * r - 6} ${my - 4} Z`} fill="#5a2028" stroke={OL} strokeWidth={fine * 1.2} strokeLinejoin="round" />
        <ellipse cx={mx} cy={my + 30 * r + 2} rx={hw * 0.32 * r + 4} ry={8 * r + 2} fill="#b0505a" />
        <path d={`M${mx - hw * 0.5 * r} ${my - 3} L${mx + hw * 0.5 * r} ${my - 3} L${mx + hw * 0.44 * r} ${my + 6} L${mx - hw * 0.44 * r} ${my + 6} Z`} fill="#fbf4e8" />
      </g>
    );
  }
  if (m === 'frown') return (
    <g>
      {ln(`M${a} ${my + 10} C${mx - hw * 0.4} ${my - 8} ${mx + hw * 0.4} ${my - 8} ${b} ${my + 10}`, OL, fine * 1.3)}
      {ln(`M${mx - hw * 0.4} ${my + 28} C${mx} ${my + 22} ${mx + hw * 0.3} ${my + 24} ${mx + hw * 0.45} ${my + 30}`, skinSh, fine)}
    </g>
  );
  // neutral
  return (
    <g>
      <path d={`M${a} ${my} C${mx - hw * 0.5} ${my - 16} ${mx - hw * 0.1} ${my - 8} ${mx + hw * 0.1} ${my - 10} C${mx + hw * 0.4} ${my - 10} ${mx + hw * 0.7} ${my - 16} ${b} ${my} C${mx + hw * 0.4} ${my + 6} ${mx - hw * 0.4} ${my + 6} ${a} ${my} Z`} fill={lip} />
      <path d={`M${a + hw * 0.18} ${my + 6} C${mx - hw * 0.3} ${my + (female ? 40 : 36)} ${mx + hw * 0.4} ${my + (female ? 40 : 38)} ${b - hw * 0.12} ${my + 6} C${mx + hw * 0.4} ${my + 14} ${mx - hw * 0.4} ${my + 14} ${a + hw * 0.18} ${my + 6} Z`} fill={female ? lip : 'none'} />
      {ln(`M${a} ${my} C${mx - hw * 0.4} ${my + 8} ${mx + hw * 0.4} ${my + 8} ${b} ${my}`, OL, fine * 1.3)}
      {!female && ln(`M${mx - hw * 0.4} ${my + 30} C${mx - hw * 0.1} ${my + 38} ${mx + hw * 0.25} ${my + 38} ${mx + hw * 0.45} ${my + 28}`, skinSh, fine)}
    </g>
  );
};

// asap cerutu
export const Smoke: React.FC<{f: number; x: number; y: number; s?: number; color?: string}> = ({f, x, y, s = 1, color = S.smoke}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const t = ((f + i * 22) % 88) / 88;
      return <circle key={i} cx={x + Math.sin((f + i * 30) / 14) * 14 * s * t + 10 * s * t} cy={y - 150 * s * t} r={(8 + 22 * t) * s} fill={color} opacity={0.5 * (1 - t) * Math.min(1, t * 6)} />;
    })}
  </g>
);

// ================= KEPALA CAPONE (diukur dari foto 1930) =================
export type CaponeAge = 'teen' | 'young' | 'boss' | 'prison' | 'old';
export type CaponeHeadP = {f?: number; uid: string; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number; hat?: boolean; cigar?: boolean; scars?: boolean;
  age?: CaponeAge; seed?: number; bandage?: boolean; hatColor?: string; hatSh?: string; smoke?: boolean; blood?: boolean; ghost?: number};
export const CaponeHead: React.FC<CaponeHeadP> = ({f = 0, uid, mouth = 'neutral', brow = 'neutral', eyes = 'auto', look = 0, hat = true, cigar = true, scars = true,
  age = 'boss', seed = 1, bandage = false, hatColor = S.hat, hatSh = S.hat_sh, smoke = true}) => {
  const old = age === 'old', youngish = age === 'teen' || age === 'young';
  const skin = old ? '#dfb49a' : S.skin, skinSh = old ? '#bd927a' : S.skin_sh;
  const hair = old ? '#9d9894' : S.hair;
  const id = (k: string) => uid + k;
  const closed = eyes === 'closed' || (eyes === 'auto' && isBlink(f, seed));
  const half = eyes === 'half';
  const m = resolveMouth(mouth, f, seed);
  const showCigar = cigar && m !== 'open' && m !== 'o';
  const browT = (side: 'L' | 'R') => {
    const s = side === 'L' ? 1 : -1, cx = side === 'L' ? 272 : 446, cy = side === 'L' ? 230 : 222;
    if (brow === 'angry') return `rotate(${10 * s} ${cx} ${cy}) translate(0 8)`;
    if (brow === 'sad') return `rotate(${-12 * s} ${cx} ${cy}) translate(0 -4)`;
    if (brow === 'up') return 'translate(0 -16)';
    return '';
  };
  const eyeC: [string, string, string, number, number][] = [[B.EYE_L, B.LID_L, B.LIDLINE_L, 296, 274], [B.EYE_R, B.LID_R, B.LIDLINE_R, 433, 272]];
  return (
    <g>
      <defs>
        <Cl id={id('er')} d={B.EAR_R} /><Cl id={id('h')} d={B.HEAD} /><Cl id={id('el')} d={B.EYE_L} /><Cl id={id('eR')} d={B.EYE_R} />
        <Cl id={id('ll')} d={B.LIP_L} /><Cl id={id('hb')} d={B.HAT_BRIM} /><Cl id={id('hc')} d={B.HAT_CROWN} />
      </defs>
      {sh(B.EAR_L, skin)}
      {ln(B.EAR_L_IN, OL, HFINE)}
      {sh(B.EAR_R, skinSh)}
      {sh(B.HEAD, skin)}
      <g clipPath={`url(#${id('h')})`}>
        <path d={B.FACE_SH} fill={skinSh} />
        <path d={B.NOSE_SH} fill={skinSh} />
        {hat ? <path d={B.HAT_SH} fill={skinSh} opacity={0.85} /> : null}
        <path d="M300 562 C352 588 420 582 456 552 L470 600 L220 600 Z" fill={skinSh} />
      </g>
      {sh(B.HEAD, 'none')}
      {/* rambut */}
      {!hat ? (
        <g>
          <path d={age === 'prison' ? 'M134 262 C118 160 170 48 306 44 C440 40 510 140 496 252 L484 254 C484 214 468 186 444 170 C410 150 372 146 336 152 C300 144 262 150 226 164 C190 180 162 206 150 262 Z'
            : 'M132 262 C112 150 168 30 306 26 C446 22 516 130 498 250 L486 252 C486 210 470 178 444 162 C410 140 370 134 334 142 C300 130 260 138 222 154 C184 170 156 200 148 262 Z'} fill={hair} stroke={OL} strokeWidth={HOW * 0.7} strokeLinejoin="round" />
          {ln('M190 112 C250 66 352 56 430 92', old ? '#c8c2be' : '#4a3a3c', HFINE * 1.4, 0.8)}
          {ln('M170 160 C236 100 350 90 452 128', old ? '#c8c2be' : '#4a3a3c', HFINE * 1.1, 0.6)}
        </g>
      ) : null}
      {sh(B.HAIR_L, hair, HOW * 0.6)}
      {sh(B.HAIR_R, hair, HOW * 0.6)}
      {/* alis */}
      <g transform={browT('L')}>{sh(B.BROW_L, hair, HOW * 0.5)}</g>
      <g transform={browT('R')}>{sh(B.BROW_R, hair, HOW * 0.5)}</g>
      {/* mata */}
      {eyeC.map(([eye, lid, lidline, cx, cy], i) => closed ? (
        <g key={i}>{ln(`M${cx - 42} ${cy} Q${cx} ${cy + 14} ${cx + 44} ${cy - 2}`, OL, HFINE * 1.6)}</g>
      ) : (
        <g key={i}>
          <path d={eye} fill={S.eye} />
          <g clipPath={`url(#${i ? id('eR') : id('el')})`}>
            <circle cx={cx + look * 9} cy={cy} r={eyes === 'wide' ? 9 : 11} fill={S.iris} />
            <circle cx={cx - 3 + look * 9} cy={cy - 3} r={2.8} fill="#fff" />
            {half ? <path d={`M${cx - 50} ${cy - 30} L${cx + 50} ${cy - 30} L${cx + 50} ${cy + 1} L${cx - 50} ${cy + 1} Z`} fill={skinSh} /> : null}
          </g>
          {eyes === 'wide' ? null : <path d={lid} fill={skinSh} />}
          {ln(half ? `M${cx - 42} ${cy} L${cx + 44} ${cy - 1}` : lidline, OL, HFINE * 1.6)}
        </g>
      ))}
      {ln(B.BAG_L, OL, HFINE * 0.7)}
      {ln(B.BAG_R, OL, HFINE * 0.7)}
      {old ? <g>{ln('M262 306 Q300 322 336 306', skinSh, HFINE)}{ln('M402 304 Q436 318 466 302', skinSh, HFINE)}{ln('M220 150 C280 136 360 136 430 150', skinSh, HFINE)}{ln('M230 176 C290 164 360 164 424 176', skinSh, HFINE)}</g> : null}
      {/* hidung */}
      {ln(B.NOSE_LINE, OL, HFINE)}
      {ln(B.NOSE_TIP, OL, HFINE)}
      <ellipse cx={B.NOSTRIL_L[0]} cy={B.NOSTRIL_L[1]} rx={B.NOSTRIL_L[2]} ry={B.NOSTRIL_L[3]} fill="#6a3a2c" />
      <ellipse cx={B.NOSTRIL_R[0]} cy={B.NOSTRIL_R[1]} rx={B.NOSTRIL_R[2]} ry={B.NOSTRIL_R[3]} fill="#6a3a2c" />
      {/* mulut */}
      {m === 'neutral' ? (
        <g>
          <path d={B.LIP_U} fill={S.lip} />
          <path d={B.LIP_L} fill={skin} />
          <path d={B.LIP_L_SH} fill={skinSh} clipPath={`url(#${id('ll')})`} />
          {ln(B.LIP_L, OL, HFINE * 0.8)}
          {ln(B.MOUTH, OL, HFINE * 1.3)}
        </g>
      ) : <MouthG m={m} mx={373} my={430} hw={76} lip={S.lip} skinSh={skinSh} fine={HFINE} />}
      {[B.NASO_L, B.NASO_R, B.CHIN].map((d, i) => <React.Fragment key={i}>{ln(d, skinSh, HFINE * 0.9)}</React.Fragment>)}
      {!youngish ? <>{ln(B.JOWL_L, skinSh, HFINE * 0.9)}{ln(B.DCHIN, skinSh, HFINE * 0.9)}</> : null}
      {/* bekas luka */}
      {scars && !bandage ? B.SCARS.map(([d, w], i) => (
        <g key={i}>{ln(d as string, S.scar, (w as number) * 1.9)}{ln(d as string, '#f6d6c0', (w as number) * 0.6)}</g>
      )) : null}
      {bandage ? (
        <g transform="rotate(-10 500 430)">
          <rect x={448} y={356} width={104} height={132} rx={12} fill="#f4efe6" stroke={OL} strokeWidth={HOW * 0.7} />
          <path d="M470 380 L494 470" stroke="#c23a3a" strokeWidth={HFINE * 2.4} opacity={0.55} strokeLinecap="round" />
          <rect x={430} y={384} width={140} height={22} rx={4} fill="#e8d8bc" stroke={OL} strokeWidth={HFINE} transform="rotate(-24 500 395)" />
          <rect x={430} y={440} width={140} height={22} rx={4} fill="#e8d8bc" stroke={OL} strokeWidth={HFINE} transform="rotate(20 500 451)" />
        </g>
      ) : null}
      {/* cerutu */}
      {showCigar ? (
        <g>
          {sh(B.CIGAR, S.cigar, HOW * 0.8)}
          <path d={B.CIGAR_BAND} fill={S.tie} />
          {sh(B.ASH, S.ash, HOW * 0.8)}
          <path d={B.EMBER} fill={S.ember} opacity={0.75 + 0.25 * Math.sin(f / 5)} />
          {smoke ? <Smoke f={f} x={572} y={470} s={1.1} /> : null}
        </g>
      ) : null}
      {/* fedora */}
      {hat ? (
        <g>
          {sh(B.HAT_BRIM, hatColor)}
          <path d={B.HAT_BRIM_SH} fill={hatSh} clipPath={`url(#${id('hb')})`} />
          {sh(B.HAT_CROWN, hatColor)}
          <g clipPath={`url(#${id('hc')})`}><path d={B.HAT_CROWN_SH} fill={hatSh} /><path d={B.HAT_DENT} fill={hatSh} /></g>
          {sh(B.HAT_BAND, S.band, HOW * 0.7)}
        </g>
      ) : null}
    </g>
  );
};

// ================= WAJAH UMUM (pemeran lain), koordinat bust yang sama =================
export type Hat = 'none' | 'fedora' | 'bowler' | 'cap' | 'police' | 'boater' | 'newsboy' | 'top' | 'deerstalker' | 'bobby';
export type FaceP = {
  f?: number; uid: string; seed?: number; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number;
  skin?: string; skinSh?: string; w?: number; jaw?: number; chin?: number; top?: number;
  hair?: 'slick' | 'part' | 'bald' | 'curly' | 'bob' | 'bun' | 'kid' | 'none' | 'wavy' | 'fringe';
  hairC?: string; must?: 'none' | 'thick' | 'thin' | 'walrus'; glasses?: boolean; hat?: Hat; hatC?: string; hatSh?: string; band?: string;
  female?: boolean; eye?: 'heavy' | 'round'; nose?: number; age?: number; lips?: string; browW?: number; cigar?: boolean; stubble?: boolean;
  scars?: boolean;
  sunken?: number;   // 0..1 rongga mata cekung + pipi kempot (wajah kurus/pucat)
  beard?: 'none' | 'full' | 'mutton' | 'goatee';
};
export const Face: React.FC<FaceP> = (p) => {
  const {f = 0, uid, seed = 3, mouth = 'neutral', brow = 'neutral', eyes = 'auto', look = 0, skin = '#e8b996', skinSh = '#c9957a', w = 168, jaw = 112, chin = 556, top = 68,
    hair = 'slick', hairC = '#2e2224', must = 'none', glasses = false, hat = 'none', hatC = '#5a5560', hatSh, band = S.band, female = false, eye = 'round', nose = 0.85, age = 0.2,
    lips, browW = 11, cigar = false, stubble = false, scars = false, sunken = 0, beard = 'none'} = p;
  const id = (k: string) => uid + k;
  const cx = 337;   // = pusat leher; wajah pemeran menghadap lurus ke depan (simetris)
  const head = `M${cx} ${top} C${cx - w * 0.62} ${top} ${cx - w} ${top + 62} ${cx - w} ${top + 172} C${cx - w} ${top + 292} ${cx - jaw - 18} ${chin - 112} ${cx - jaw * 0.6} ${chin - 36} C${cx - jaw * 0.28} ${chin} ${cx + jaw * 0.28} ${chin} ${cx + jaw * 0.6} ${chin - 36} C${cx + jaw + 18} ${chin - 112} ${cx + w} ${top + 292} ${cx + w} ${top + 172} C${cx + w} ${top + 62} ${cx + w * 0.62} ${top} ${cx} ${top} Z`;
  const earL = `M${cx - w + 10} 262 C${cx - w - 38} 238 ${cx - w - 52} 296 ${cx - w - 42} 336 C${cx - w - 34} 372 ${cx - w - 18} 400 ${cx - w + 8} 404 Z`;
  const earR = `M${cx + w - 10} 262 C${cx + w + 38} 238 ${cx + w + 52} 296 ${cx + w + 42} 336 C${cx + w + 34} 372 ${cx + w + 18} 400 ${cx + w - 8} 404 Z`;
  const closed = eyes === 'closed' || (eyes === 'auto' && isBlink(f, seed));
  const m = resolveMouth(mouth, f, seed);
  const ex = [cx - 68, cx + 68], ey = [282, 282];
  const ncx = cx;
  const n = nose;
  const mx = cx, my = 444, hw = female ? 44 : 54;
  const hc = hatSh || shade(hatC);
  const lipC = lips || (female ? '#b8374a' : '#c98479');
  const browT = (i: number) => {
    const s = i === 0 ? 1 : -1;
    if (brow === 'angry') return `rotate(${10 * s} ${ex[i]} ${ey[i] - 46}) translate(0 8)`;
    if (brow === 'sad') return `rotate(${-12 * s} ${ex[i]} ${ey[i] - 46}) translate(0 -4)`;
    if (brow === 'up') return 'translate(0 -14)';
    return '';
  };
  // rambut belakang (bob)
  const bobBack = `M${cx - w - 26} ${top + 340} C${cx - w - 50} ${top + 120} ${cx - w * 0.4} ${top - 34} ${cx + 18} ${top - 30} C${cx + w * 0.7} ${top - 28} ${cx + w + 50} ${top + 120} ${cx + w + 28} ${top + 340} C${cx + w} ${top + 350} ${cx - w} ${top + 350} ${cx - w - 26} ${top + 340} Z`;
  const cap = (lift: number) => `M${cx - w - 6} ${top + 250} C${cx - w - 22} ${top + 120} ${cx - w * 0.62} ${top - 32 - lift} ${cx + 10} ${top - 32 - lift} C${cx + w * 0.66} ${top - 32 - lift} ${cx + w + 24} ${top + 60} ${cx + w + 6} ${top + 232} L${cx + w - 8} ${top + 234} C${cx + w - 10} ${top + 150} ${cx + w * 0.6} ${top + 94} ${cx + w * 0.2} ${top + 86} C${cx} ${top + 74} ${cx - w * 0.3} ${top + 98} ${cx - w * 0.55} ${top + 100} C${cx - w + 30} ${top + 122} ${cx - w + 10} ${top + 172} ${cx - w + 10} ${top + 250} Z`;
  return (
    <g>
      <defs><Cl id={id('h')} d={head} /></defs>
      {hair === 'bob' ? sh(bobBack, hairC, HOW * 0.8) : null}
      {hair === 'bun' ? <circle cx={cx} cy={top + 6} r={70} fill={hairC} stroke={OL} strokeWidth={HOW * 0.8} /> : null}
      {hair === 'fringe' ? [1, -1].map((k) => (
        <g key={k}>
          {sh(`M${cx - k * (w - 30)} 150 C${cx - k * (w + 24)} 158 ${cx - k * (w + 50)} 236 ${cx - k * (w + 46)} 306 C${cx - k * (w + 42)} 360 ${cx - k * (w + 26)} 400 ${cx - k * (w - 16)} 418 Z`, hairC, HOW * 0.55)}
          {ln(`M${cx - k * (w + 14)} 190 C${cx - k * (w + 36)} 240 ${cx - k * (w + 38)} 300 ${cx - k * (w + 28)} 360`, 'rgba(255,255,255,0.22)', HFINE * 0.8)}
        </g>
      )) : null}
      {sh(earL, skin)}
      {ln(`M${cx - w - 6} 286 C${cx - w - 30} 290 ${cx - w - 32} 324 ${cx - w - 24} 352`, OL, HFINE)}
      {sh(earR, skin)}
      {ln(`M${cx + w + 6} 286 C${cx + w + 30} 290 ${cx + w + 32} 324 ${cx + w + 24} 352`, OL, HFINE)}
      {sh(head, skinSh)}
      <g clipPath={`url(#${id('h')})`}>
        <path d={head} fill={skin} transform="translate(-36 -8)" />
        <path d={`M${ncx + 6} 270 C${ncx + 14} 300 ${ncx + 20} 330 ${ncx + 34 * n} 354 C${ncx + 40 * n} 368 ${ncx + 32 * n} 380 ${ncx + 22 * n} 382 C${ncx + 24 * n} 360 ${ncx + 14} 330 ${ncx + 6} 270 Z`} fill={skinSh} opacity={0.8} />
        {hat !== 'none' ? <path d={`M${cx - 200} 186 C${cx - 100} 226 ${cx + 100} 226 ${cx + 200} 186 L${cx + 200} 226 C${cx + 100} 256 ${cx - 100} 256 ${cx - 200} 226 Z`} fill={skinSh} opacity={0.85} /> : null}
        {sunken > 0 ? <g opacity={0.55 + sunken * 0.35}>{[0, 1].map((i) => <ellipse key={i} cx={ex[i]} cy={ey[i] - 4} rx={62} ry={44} fill={shade(skinSh, 0.88)} />)}<path opacity={0.45} d={`M${cx - w + 8} ${chin - 200} C${cx - w + 30} ${chin - 140} ${cx - jaw - 4} ${chin - 90} ${cx - jaw + 14} ${chin - 60} L${cx - jaw + 40} ${chin - 120} C${cx - w + 60} ${chin - 160} ${cx - w + 40} ${chin - 200} ${cx - w + 8} ${chin - 200} Z`} fill={skinSh} /><path opacity={0.45} d={`M${cx + w - 8} ${chin - 200} C${cx + w - 30} ${chin - 140} ${cx + jaw + 4} ${chin - 90} ${cx + jaw - 14} ${chin - 60} L${cx + jaw - 40} ${chin - 120} C${cx + w - 60} ${chin - 160} ${cx + w - 40} ${chin - 200} ${cx + w - 8} ${chin - 200} Z`} fill={skinSh} /></g> : null}
        {stubble ? <path d={`M${cx - jaw - 20} ${chin - 160} C${cx - 40} ${chin - 100} ${cx + 100} ${chin - 100} ${cx + jaw + 30} ${chin - 160} L${cx + jaw + 30} ${chin + 20} L${cx - jaw - 20} ${chin + 20} Z`} fill="#6a5a5a" opacity={0.18} /> : null}
      </g>
      {sh(head, 'none')}
      {/* rambut */}
      {hair === 'slick' || hair === 'part' || hair === 'wavy' ? sh(cap(hair === 'wavy' ? 12 : 0), hairC, HOW * 0.7) : null}
      {hair === 'part' ? ln(`M${cx - w * 0.35} ${top - 8} C${cx - w * 0.3} ${top + 30} ${cx - w * 0.34} ${top + 60} ${cx - w * 0.4} ${top + 84}`, '#000', HFINE, 0.5) : null}
      {hair === 'slick' || hair === 'part' || hair === 'wavy' ? <>{ln(`M${cx - w * 0.6} ${top + 30} C${cx - w * 0.2} ${top - 6} ${cx + w * 0.3} ${top - 6} ${cx + w * 0.6} ${top + 24}`, 'rgba(255,255,255,0.22)', HFINE * 1.4)}{ln(`M${cx - w * 0.75} ${top + 80} C${cx - w * 0.3} ${top + 36} ${cx + w * 0.3} ${top + 34} ${cx + w * 0.8} ${top + 70}`, 'rgba(255,255,255,0.14)', HFINE)}</> : null}
      {hair === 'bald' ? <>{sh(`M${cx - w - 6} ${top + 150} C${cx - w - 12} ${top + 220} ${cx - w} ${top + 250} ${cx - w + 8} ${top + 268} C${cx - w + 22} ${top + 226} ${cx - w + 26} ${top + 186} ${cx - w + 32} ${top + 150} Z`, hairC, HOW * 0.6)}
        {sh(`M${cx + w + 6} ${top + 150} C${cx + w + 10} ${top + 210} ${cx + w} ${top + 240} ${cx + w - 6} ${top + 256} C${cx + w - 20} ${top + 216} ${cx + w - 24} ${top + 180} ${cx + w - 30} ${top + 150} Z`, hairC, HOW * 0.6)}</> : null}
      {hair === 'curly' || hair === 'kid' ? sh(`M${cx - w - 8} ${top + 190} C${cx - w - 40} ${top + 120} ${cx - w - 20} ${top + 40} ${cx - w * 0.6} ${top + 10} C${cx - w * 0.5} ${top - 40} ${cx - 40} ${top - 50} ${cx} ${top - 28} C${cx + 40} ${top - 58} ${cx + w * 0.6} ${top - 40} ${cx + w * 0.7} ${top} C${cx + w + 30} ${top + 20} ${cx + w + 34} ${top + 110} ${cx + w + 8} ${top + 180} C${cx + w - 20} ${top + 120} ${cx + w * 0.5} ${top + 84} ${cx + w * 0.2} ${top + 96} C${cx} ${top + 70} ${cx - w * 0.3} ${top + 104} ${cx - w * 0.5} ${top + 90} C${cx - w * 0.8} ${top + 110} ${cx - w + 10} ${top + 140} ${cx - w - 8} ${top + 190} Z`, hairC, HOW * 0.7) : null}
      {hair === 'bob' ? sh(`M${cx - w - 10} ${top + 200} C${cx - w - 20} ${top + 60} ${cx - w * 0.4} ${top - 22} ${cx + 14} ${top - 22} C${cx + w * 0.7} ${top - 20} ${cx + w + 20} ${top + 60} ${cx + w + 12} ${top + 200} C${cx + w * 0.6} ${top + 120} ${cx + 40} ${top + 96} ${cx - w * 0.3} ${top + 120} C${cx - w * 0.6} ${top + 130} ${cx - w + 10} ${top + 160} ${cx - w - 10} ${top + 200} Z`, hairC, HOW * 0.7) : null}
      {hair === 'bun' ? sh(cap(4), hairC, HOW * 0.7) : null}
      {/* alis */}
      {[0, 1].map((i) => <g key={i} transform={browT(i)}>{ln(i === 0 ? `M${ex[i] - 48} ${ey[i] - 46} C${ex[i] - 20} ${ey[i] - 64} ${ex[i] + 20} ${ey[i] - 62} ${ex[i] + 46} ${ey[i] - 42}` : `M${ex[i] - 46} ${ey[i] - 42} C${ex[i] - 20} ${ey[i] - 62} ${ex[i] + 20} ${ey[i] - 64} ${ex[i] + 48} ${ey[i] - 46}`, hairC === '#f0e8dc' ? '#9a908a' : hairC, female ? browW * 0.6 : browW)}</g>)}
      {/* mata */}
      {[0, 1].map((i) => {
        const x = ex[i], y = ey[i];
        if (closed) return <g key={i}>{ln(`M${x - 38} ${y} Q${x} ${y + 14} ${x + 40} ${y - 2}`, OL, HFINE * 1.6)}</g>;
        const ed = eye === 'heavy' ? `M${x - 42} ${y} Q${x - 1} ${y - 20} ${x + 42} ${y - 2} Q${x + 2} ${y + 16} ${x - 42} ${y} Z` : `M${x - 36} ${y} Q${x} ${y - 26} ${x + 36} ${y} Q${x} ${y + 20} ${x - 36} ${y} Z`;
        return (
          <g key={i}>
            <defs><Cl id={id('e' + i)} d={ed} /></defs>
            <path d={ed} fill={S.eye} />
            <g clipPath={`url(#${id('e' + i)})`}><circle cx={x + look * 9} cy={y} r={eyes === 'wide' ? 9 : 12} fill={female ? '#3a5a3a' : S.iris} /><circle cx={x - 3 + look * 9} cy={y - 4} r={3} fill="#fff" /></g>
            {eye === 'heavy' ? <path d={`M${x - 46} ${y - 8} Q${x} ${y - 32} ${x + 46} ${y - 10} L${x + 44} ${y - 2} Q${x} ${y - 16} ${x - 42} ${y + 1} Z`} fill={skinSh} /> : null}
            {ln(eye === 'heavy' ? `M${x - 42} ${y} Q${x} ${y - 16} ${x + 44} ${y - 2}` : `M${x - 36} ${y} Q${x} ${y - 26} ${x + 36} ${y}`, OL, HFINE * (female ? 2 : 1.6))}
            {female ? ln(i === 0 ? `M${x - 34} ${y - 6} l-14 -10 M${x - 26} ${y - 14} l-10 -12` : `M${x + 34} ${y - 6} l14 -10 M${x + 26} ${y - 14} l10 -12`, OL, HFINE) : null}
          </g>
        );
      })}
      {age > 0.45 ? <g>{[0, 1].map((i) => <React.Fragment key={i}>{ln(`M${ex[i] - 30} ${ey[i] + 22} Q${ex[i]} ${ey[i] + 34} ${ex[i] + 30} ${ey[i] + 22}`, skinSh, HFINE)}</React.Fragment>)}{ln(`M${cx - 104} ${top + 90} C${cx - 40} ${top + 76} ${cx + 40} ${top + 76} ${cx + 104} ${top + 90}`, skinSh, HFINE)}</g> : null}
      {sunken > 0.5 ? <>{ln(`M${cx - 14} 214 C${cx - 18} 232 ${cx - 18} 246 ${cx - 14} 258`, skinSh, HFINE)}{ln(`M${cx + 14} 214 C${cx + 18} 232 ${cx + 18} 246 ${cx + 14} 258`, skinSh, HFINE)}{ln(`M${cx - 90} ${top + 130} C${cx - 30} ${top + 118} ${cx + 30} ${top + 118} ${cx + 90} ${top + 130}`, skinSh, HFINE, 0.8)}</> : null}
      {/* hidung */}
      {ln(`M${ncx - 14} 300 C${ncx - 18} 320 ${ncx - 24} 336 ${ncx - 30 * n} 350`, OL, HFINE, 0.55)}
      {ln(`M${ncx - 40 * n} 352 C${ncx - 60 * n} 372 ${ncx - 32 * n} 392 ${ncx - 12 * n} 382 C${ncx - 5 * n} 390 ${ncx + 5 * n} 390 ${ncx + 12 * n} 382 C${ncx + 32 * n} 392 ${ncx + 60 * n} 372 ${ncx + 40 * n} 352`, OL, HFINE)}
      <ellipse cx={ncx - 20 * n} cy={378} rx={8 * n} ry={4} fill="#6a3a2c" />
      <ellipse cx={ncx + 20 * n} cy={378} rx={8 * n} ry={4} fill="#6a3a2c" />
      {/* jenggot */}
      {beard === 'full' ? sh(`M${cx - w + 6} ${top + 250} C${cx - w + 10} ${chin - 60} ${cx - jaw * 0.6} ${chin + 70} ${cx} ${chin + 84} C${cx + jaw * 0.6} ${chin + 70} ${cx + w - 10} ${chin - 60} ${cx + w - 6} ${top + 250} C${cx + w - 30} ${my - 30} ${cx + 80} ${my + 10} ${cx + 60} ${my + 40} C${cx + 30} ${my + 60} ${cx - 30} ${my + 60} ${cx - 60} ${my + 40} C${cx - 80} ${my + 10} ${cx - w + 30} ${my - 30} ${cx - w + 6} ${top + 250} Z`, hairC, HOW * 0.6) : null}
      {beard === 'mutton' ? [1, -1].map((k) => <React.Fragment key={k}>{sh(`M${cx - k * (w - 2)} 300 C${cx - k * (w - 4)} ${chin - 110} ${cx - k * (jaw + 6)} ${chin - 50} ${cx - k * jaw * 0.62} ${chin - 46} C${cx - k * jaw * 0.6} ${chin - 100} ${cx - k * (w - 34)} ${chin - 150} ${cx - k * (w - 26)} 300 Z`, hairC, HOW * 0.6)}</React.Fragment>) : null}
      {beard === 'goatee' ? sh(`M${cx - 40} ${chin - 50} C${cx - 30} ${chin + 10} ${cx - 10} ${chin + 40} ${cx} ${chin + 44} C${cx + 10} ${chin + 40} ${cx + 30} ${chin + 10} ${cx + 40} ${chin - 50} C${cx + 20} ${chin - 40} ${cx - 20} ${chin - 40} ${cx - 40} ${chin - 50} Z`, hairC, HOW * 0.5) : null}
      {/* kumis */}
      {must === 'thick' ? sh(`M${mx - 70} ${my - 14} C${mx - 44} ${my - 40} ${mx - 8} ${my - 34} ${mx} ${my - 26} C${mx + 8} ${my - 34} ${mx + 46} ${my - 40} ${mx + 74} ${my - 16} C${mx + 54} ${my - 2} ${mx + 22} ${my - 8} ${mx} ${my - 10} C${mx - 24} ${my - 6} ${mx - 50} ${my} ${mx - 70} ${my - 14} Z`, hairC, HOW * 0.5) : null}
      {must === 'walrus' ? sh(`M${mx - 92} ${my + 6} C${mx - 80} ${my - 40} ${mx - 20} ${my - 52} ${mx} ${my - 40} C${mx + 20} ${my - 52} ${mx + 80} ${my - 40} ${mx + 92} ${my + 6} C${mx + 70} ${my - 4} ${mx + 40} ${my - 10} ${mx} ${my - 6} C${mx - 40} ${my - 10} ${mx - 70} ${my - 4} ${mx - 92} ${my + 6} Z`, hairC, HOW * 0.55) : null}
      {must === 'thin' ? sh(`M${mx - 50} ${my - 12} C${mx - 30} ${my - 24} ${mx - 6} ${my - 22} ${mx} ${my - 18} C${mx + 6} ${my - 22} ${mx + 30} ${my - 24} ${mx + 52} ${my - 12} C${mx + 30} ${my - 12} ${mx + 10} ${my - 12} ${mx} ${my - 10} C${mx - 10} ${my - 12} ${mx - 30} ${my - 12} ${mx - 50} ${my - 12} Z`, hairC, HOW * 0.4) : null}
      <MouthG m={m} mx={mx} my={my} hw={hw} lip={lipC} skinSh={skinSh} fine={HFINE} female={female} />
      {ln(`M${cx - 62} 376 C${cx - 82} 400 ${cx - 86} 424 ${cx - 78} 446`, skinSh, HFINE * 0.9, age > 0.3 ? 0.9 : 0.35)}
      {ln(`M${cx + 62} 376 C${cx + 82} 400 ${cx + 86} 424 ${cx + 78} 446`, skinSh, HFINE * 0.9, age > 0.3 ? 0.9 : 0.35)}
      {scars ? B.SCARS.map(([d, wd], i) => <g key={i}>{ln(d as string, S.scar, (wd as number) * 1.9)}{ln(d as string, '#f6d6c0', (wd as number) * 0.6)}</g>) : null}
      {glasses ? (
        <g fill="none" stroke="#2a2428" strokeWidth={HOW * 0.9}>
          <circle cx={ex[0]} cy={ey[0] + 2} r={46} fill="rgba(220,235,245,0.18)" /><circle cx={ex[1]} cy={ey[1] + 2} r={46} fill="rgba(220,235,245,0.18)" />
          <path d={`M${ex[0] + 46} ${ey[0] - 4} Q${cx} ${ey[0] - 20} ${ex[1] - 46} ${ey[1] - 4}`} />
          <path d={`M${ex[0] - 46} ${ey[0]} L${cx - w + 4} ${ey[0] - 10}`} /><path d={`M${ex[1] + 46} ${ey[1]} L${cx + w - 4} ${ey[1] - 10}`} />
          {ln(`M${ex[0] - 28} ${ey[0] - 24} L${ex[0] - 12} ${ey[0] - 34}`, '#fff', HFINE * 1.2, 0.8)}
        </g>
      ) : null}
      {cigar ? <g transform={`translate(${mx - 373 + 10} ${my - 430})`}>{sh(B.CIGAR, S.cigar, HOW * 0.8)}{sh(B.ASH, S.ash, HOW * 0.8)}<path d={B.EMBER} fill={S.ember} /><Smoke f={f} x={572} y={470} /></g> : null}
      <g transform={`translate(0 ${top - 68})`}><HatG hat={hat} c={hatC} cs={hc} band={band} cx={cx} uid={uid} /></g>
    </g>
  );
};

function shade(hex: string, k = 0.8) {
  const n = parseInt(hex.slice(1), 16);
  const cl = (v: number) => Math.min(255, Math.round(v * k));
  const r = cl((n >> 16) & 255), g = cl((n >> 8) & 255), b = cl(n & 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
export {shade};

export const HatG: React.FC<{hat: Hat; c: string; cs: string; band: string; cx: number; uid: string}> = ({hat, c, cs, band, cx, uid}) => {
  const id = (k: string) => uid + k;
  const dx = cx - 308;
  if (hat === 'none') return null;
  if (hat === 'fedora') return (
    <g transform={`translate(${dx} 6)`}>
      <defs><Cl id={id('hb')} d={B.HAT_BRIM} /><Cl id={id('hc')} d={B.HAT_CROWN} /></defs>
      {sh(B.HAT_BRIM, c)}<path d={B.HAT_BRIM_SH} fill={cs} clipPath={`url(#${id('hb')})`} />
      {sh(B.HAT_CROWN, c)}<g clipPath={`url(#${id('hc')})`}><path d={B.HAT_CROWN_SH} fill={cs} /><path d={B.HAT_DENT} fill={cs} /></g>
      {sh(B.HAT_BAND, band, HOW * 0.7)}
    </g>
  );
  if (hat === 'bowler') return (
    <g>
      {sh(`M${cx - 196} 200 C${cx - 120} 172 ${cx + 120} 172 ${cx + 204} 196 C${cx + 160} 222 ${cx - 150} 226 ${cx - 196} 200 Z`, c)}
      {sh(`M${cx - 150} 192 C${cx - 160} 50 ${cx + 166} 46 ${cx + 162} 190 C${cx + 60} 206 ${cx - 60} 206 ${cx - 150} 192 Z`, c)}
      <path d={`M${cx + 70} 70 C${cx + 140} 90 ${cx + 166} 140 ${cx + 162} 190 C${cx + 140} 196 ${cx + 120} 198 ${cx + 100} 198 C${cx + 110} 140 ${cx + 100} 100 ${cx + 70} 70 Z`} fill={cs} />
      {sh(`M${cx - 152} 160 C${cx - 60} 176 ${cx + 70} 176 ${cx + 164} 158 L${cx + 162} 190 C${cx + 60} 206 ${cx - 60} 206 ${cx - 150} 192 Z`, band, HOW * 0.6)}
    </g>
  );
  if (hat === 'cap' || hat === 'newsboy') return (
    <g>
      {sh(`M${cx - 176} 196 C${cx - 186} 80 ${cx - 40} 40 ${cx + 60} 50 C${cx + 170} 60 ${cx + 196} 130 ${cx + 186} 186 C${cx + 80} 200 ${cx - 80} 204 ${cx - 176} 196 Z`, c)}
      <path d={`M${cx + 60} 52 C${cx + 170} 62 ${cx + 196} 130 ${cx + 186} 186 L${cx + 120} 190 C${cx + 130} 130 ${cx + 110} 80 ${cx + 60} 52 Z`} fill={cs} />
      {sh(`M${cx - 120} 188 C${cx} 180 ${cx + 160} 176 ${cx + 250} 204 C${cx + 200} 226 ${cx + 60} 226 ${cx - 110} 214 Z`, cs)}
      <circle cx={cx + 20} cy={56} r={12} fill={c} stroke={OL} strokeWidth={HOW * 0.5} />
    </g>
  );
  if (hat === 'police') return (
    <g>
      {sh(`M${cx - 170} 198 L${cx - 158} 92 C${cx - 50} 56 ${cx + 100} 56 ${cx + 196} 92 L${cx + 182} 198 Z`, c)}
      <path d={`M${cx + 100} 66 C${cx + 150} 74 ${cx + 180} 82 ${cx + 196} 92 L${cx + 182} 198 L${cx + 120} 198 Z`} fill={cs} />
      {sh(`M${cx - 170} 166 L${cx + 186} 166 L${cx + 182} 198 L${cx - 170} 198 Z`, '#1d1820', HOW * 0.5)}
      {sh(`M${cx - 176} 194 C${cx - 60} 236 ${cx + 100} 236 ${cx + 214} 192 L${cx + 204} 212 C${cx + 96} 258 ${cx - 60} 258 ${cx - 168} 214 Z`, '#1d1820')}
      {sh(`M${cx + 10} 96 L${cx + 22} 120 L${cx + 48} 122 L${cx + 28} 138 L${cx + 36} 162 L${cx + 10} 148 L${cx - 16} 162 L${cx - 8} 138 L${cx - 28} 122 L${cx - 2} 120 Z`, '#e0b04a', HOW * 0.4)}
    </g>
  );
  if (hat === 'top') return (
    <g>
      {sh(`M${cx - 150} 200 L${cx - 140} -120 C${cx - 50} -136 ${cx + 60} -136 ${cx + 150} -120 L${cx + 160} 200 C${cx + 60} 214 ${cx - 60} 214 ${cx - 150} 200 Z`, c)}
      <path d={`M${cx + 80} -128 C${cx + 120} -126 ${cx + 140} -124 ${cx + 150} -120 L${cx + 160} 200 C${cx + 140} 204 ${cx + 120} 206 ${cx + 100} 208 Z`} fill={cs} />
      {ln(`M${cx - 110} -100 C${cx - 112} 0 ${cx - 116} 100 ${cx - 120} 180`, 'rgba(255,255,255,0.16)', HFINE * 2)}
      {sh(`M${cx - 148} 150 C${cx - 50} 162 ${cx + 60} 162 ${cx + 158} 150 L${cx + 160} 196 C${cx + 60} 210 ${cx - 60} 210 ${cx - 150} 196 Z`, band, HOW * 0.6)}
      {sh(`M${cx - 236} 206 C${cx - 230} 186 ${cx - 150} 184 ${cx} 186 C${cx + 150} 184 ${cx + 236} 186 ${cx + 246} 204 C${cx + 200} 232 ${cx - 190} 234 ${cx - 236} 206 Z`, c)}
    </g>
  );
  if (hat === 'deerstalker') return (
    <g>
      {sh(`M${cx - 182} 200 C${cx - 196} 70 ${cx - 90} 20 ${cx + 6} 20 C${cx + 100} 20 ${cx + 204} 70 ${cx + 190} 200 C${cx + 80} 214 ${cx - 70} 214 ${cx - 182} 200 Z`, c)}
      {[-120, -60, 0, 60, 120].map((d, i) => <React.Fragment key={i}>{ln(`M${cx + d} ${30 + Math.abs(d) * 0.25} L${cx + d * 1.25} 204`, cs, HFINE * 0.8, 0.8)}</React.Fragment>)}
      {[70, 110, 150].map((y, i) => <React.Fragment key={'h' + i}>{ln(`M${cx - 170} ${y + 20} C${cx - 60} ${y} ${cx + 60} ${y} ${cx + 176} ${y + 20}`, cs, HFINE * 0.8, 0.8)}</React.Fragment>)}
      <path d={`M${cx + 70} 28 C${cx + 150} 50 ${cx + 204} 100 ${cx + 190} 200 L${cx + 130} 206 C${cx + 140} 120 ${cx + 120} 60 ${cx + 70} 28 Z`} fill={cs} opacity={0.7} />
      {sh(`M${cx - 182} 150 C${cx - 236} 160 ${cx - 250} 214 ${cx - 214} 250 C${cx - 196} 224 ${cx - 186} 196 ${cx - 182} 150 Z`, c, HOW * 0.6)}
      {sh(`M${cx + 190} 150 C${cx + 244} 160 ${cx + 258} 214 ${cx + 222} 250 C${cx + 204} 224 ${cx + 194} 196 ${cx + 190} 150 Z`, c, HOW * 0.6)}
      {sh(`M${cx - 120} 196 C${cx - 40} 186 ${cx + 50} 186 ${cx + 130} 196 C${cx + 90} 250 ${cx - 80} 250 ${cx - 120} 196 Z`, cs)}
      <circle cx={cx + 6} cy={22} r={13} fill={c} stroke={OL} strokeWidth={HOW * 0.5} />
      {sh(`M${cx - 26} 40 C${cx - 50} 26 ${cx - 54} 54 ${cx - 30} 52 C${cx - 10} 52 ${cx + 10} 52 ${cx + 30} 52 C${cx + 54} 54 ${cx + 50} 26 ${cx + 26} 40 Z`, band, HOW * 0.4)}
    </g>
  );
  if (hat === 'bobby') return (
    <g>
      {sh(`M${cx - 160} 204 C${cx - 176} 120 ${cx - 150} 0 ${cx - 70} -60 C${cx - 30} -84 ${cx + 40} -84 ${cx + 80} -60 C${cx + 160} 0 ${cx + 186} 120 ${cx + 170} 204 C${cx + 60} 220 ${cx - 50} 220 ${cx - 160} 204 Z`, c)}
      <path d={`M${cx + 80} -60 C${cx + 160} 0 ${cx + 186} 120 ${cx + 170} 204 L${cx + 110} 210 C${cx + 130} 120 ${cx + 120} 20 ${cx + 80} -60 Z`} fill={cs} />
      {ln(`M${cx - 60} -50 C${cx - 120} 0 ${cx - 140} 80 ${cx - 140} 170`, 'rgba(255,255,255,0.18)', HFINE * 2)}
      {sh(`M${cx - 14} -78 L${cx + 24} -78 L${cx + 20} -104 L${cx - 10} -104 Z`, c, HOW * 0.5)}
      {sh(`M${cx - 30} 60 L${cx + 5} 30 L${cx + 40} 60 L${cx + 34} 110 L${cx + 5} 128 L${cx - 24} 110 Z`, '#d8d8de', HOW * 0.4)}
      <circle cx={cx + 5} cy={78} r={12} fill="#2a3450" />
      {sh(`M${cx - 176} 198 C${cx - 60} 222 ${cx + 70} 222 ${cx + 186} 198 L${cx + 190} 224 C${cx + 70} 246 ${cx - 60} 246 ${cx - 180} 222 Z`, cs, HOW * 0.6)}
    </g>
  );
  if (hat === 'boater') return (
    <g>
      {sh(`M${cx - 220} 198 C${cx - 120} 178 ${cx + 140} 178 ${cx + 236} 196 C${cx + 160} 222 ${cx - 150} 224 ${cx - 220} 198 Z`, c)}
      {sh(`M${cx - 150} 196 L${cx - 142} 104 C${cx - 40} 90 ${cx + 80} 90 ${cx + 164} 104 L${cx + 170} 194 C${cx + 60} 206 ${cx - 60} 206 ${cx - 150} 196 Z`, c)}
      {sh(`M${cx - 146} 150 C${cx - 40} 160 ${cx + 80} 160 ${cx + 167} 150 L${cx + 169} 182 C${cx + 60} 194 ${cx - 60} 194 ${cx - 148} 182 Z`, band, HOW * 0.6)}
    </g>
  );
  return null;
};

// ================= BADAN (rig) =================
export type Hand = 'relax' | 'fist' | 'point' | 'open' | 'cigar' | 'hold' | 'none';
export type Pose = {armL?: number; armR?: number; elbL?: number; elbR?: number; handL?: Hand; handR?: Hand; foreFrontL?: boolean; foreFrontR?: boolean;
  legL?: number; legR?: number; kneeL?: number; kneeR?: number; head?: number; bob?: number; propL?: React.ReactNode; propR?: React.ReactNode; sit?: boolean;
  pbL?: boolean; pbR?: boolean; under?: React.ReactNode; over?: React.ReactNode; breathe?: number;
  fsL?: number; fsR?: number; ikL?: IKT; ikR?: IKT};
/** target IK yang diselesaikan Figure dengan lebar badan (bw) sebenarnya */
export type IKT = {x: number; y: number; bend?: 'out' | 'in'; prop?: React.ReactNode; r?: number; maxBend?: number};
export type Outfit = {
  top: 'suit' | 'vest' | 'shirt' | 'robe' | 'dress' | 'uniform' | 'judge' | 'sweater';
  c1: string; c1s: string; stripe?: string | null; shirt?: string; shirtS?: string; tie?: string | null; tieS?: string; pants?: string; pantsS?: string; pstripe?: string | null;
  shoe?: string; shoeS?: string; toe?: string; flower?: boolean; square?: boolean; badge?: string; apron?: string; vest?: string; vestS?: string; sleeve?: string; sleeveS?: string;
  belt?: string; skirt?: string; skirtS?: string; legs?: string; collar?: 'shirt' | 'none' | 'tabs'; buttons?: boolean; ring?: boolean; star?: boolean;
  frock?: boolean;      // jas panjang Victoria (frock coat) sampai lutut
  bow?: boolean;        // dasi kupu-kupu kecil, bukan dasi panjang
  waistcoat?: string;   // rompi di dalam jas (terlihat di belahan V)
};
export const OUT: Record<string, Outfit> = {
  boss: {top: 'suit', c1: S.suit, c1s: S.suit_sh, stripe: S.stripe, shirt: S.shirt, shirtS: S.shirt_sh, tie: S.tie, tieS: S.tie_sh, flower: true, square: true, shoe: '#ebe4d6', shoeS: '#c4baa8', toe: '#3c2418', ring: true},
  silk: {top: 'suit', c1: '#8a8fa6', c1s: '#686d84', stripe: '#a2a7bc', shirt: S.shirt, shirtS: S.shirt_sh, tie: '#d8a83a', tieS: '#a8782a', flower: true, square: true, pants: '#8a8fa6', pantsS: '#686d84', pstripe: '#a2a7bc', shoe: '#ebe4d6', shoeS: '#c4baa8', toe: '#3c2418', ring: true},
  brown: {top: 'suit', c1: '#6a4a36', c1s: '#4e3426', stripe: null, shirt: S.shirt, shirtS: S.shirt_sh, tie: '#2e4a6a', tieS: '#203450', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  young: {top: 'vest', c1: '#f1ede4', c1s: '#cfc8ba', vest: '#4a3a34', vestS: '#34261f', shirt: '#f1ede4', shirtS: '#cfc8ba', tie: '#2a2428', tieS: '#1a1418', pants: '#4a3a34', pantsS: '#34261f', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  teen: {top: 'shirt', c1: '#e8dcc4', c1s: '#c6b89c', shirt: '#e8dcc4', shirtS: '#c6b89c', tie: null, pants: '#5a4a3e', pantsS: '#3e3228', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14', belt: '#3a2418'},
  kid: {top: 'sweater', c1: '#8a3a32', c1s: '#682a24', shirt: '#e8dcc4', shirtS: '#c6b89c', tie: null, pants: '#4a4a5a', pantsS: '#34343e', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  prisonAtl: {top: 'shirt', c1: '#6f86a6', c1s: '#556a88', shirt: '#6f86a6', shirtS: '#556a88', tie: null, pants: '#6a6a72', pantsS: '#4e4e56', shoe: '#2a2428', shoeS: '#1a1418', toe: '#2a2428', badge: '40886'},
  prisonAlc: {top: 'shirt', c1: '#8a8e94', c1s: '#6c7076', shirt: '#8a8e94', shirtS: '#6c7076', tie: null, pants: '#5e6268', pantsS: '#44484e', shoe: '#2a2428', shoeS: '#1a1418', toe: '#2a2428', badge: '85'},
  robe: {top: 'robe', c1: '#7a2a3a', c1s: '#5a1c2a', shirt: '#cfe0ec', shirtS: '#a8bccb', tie: null, pants: '#cfe0ec', pantsS: '#a8bccb', pstripe: '#8aa6bc', shoe: '#6a4a36', shoeS: '#4e3426', toe: '#6a4a36', belt: '#7a2a3a'},
  torrio: {top: 'suit', c1: '#2e2c30', c1s: '#1e1c20', stripe: null, shirt: S.shirt, shirtS: S.shirt_sh, tie: '#5a5e6a', tieS: '#40444e', square: true, shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  dark: {top: 'suit', c1: '#3a3a44', c1s: '#28282f', stripe: null, shirt: '#d8d2c8', shirtS: '#b4ada2', tie: '#2a2428', tieS: '#1a1418', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  obanion: {top: 'suit', c1: '#5a4a3a', c1s: '#40342a', stripe: null, shirt: S.shirt, shirtS: S.shirt_sh, tie: '#3a6a3a', tieS: '#2a4a2a', flower: true, apron: '#3e7a4a', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  wilson: {top: 'suit', c1: '#6e6a62', c1s: '#54504a', stripe: null, shirt: S.shirt, shirtS: S.shirt_sh, tie: '#2a3a5a', tieS: '#1c2840', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  ness: {top: 'suit', c1: '#5a4a3e', c1s: '#42362c', stripe: null, shirt: S.shirt, shirtS: S.shirt_sh, tie: '#6a2a2a', tieS: '#4a1c1c', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  cop: {top: 'uniform', c1: '#2a3450', c1s: '#1c2438', shirt: '#2a3450', shirtS: '#1c2438', tie: null, pants: '#2a3450', pantsS: '#1c2438', shoe: '#141014', shoeS: '#0a080a', toe: '#141014', belt: '#3a2418', star: true, buttons: true},
  guard: {top: 'uniform', c1: '#4a5058', c1s: '#363a42', shirt: '#4a5058', shirtS: '#363a42', tie: null, pants: '#4a5058', pantsS: '#363a42', shoe: '#141014', shoeS: '#0a080a', toe: '#141014', belt: '#1d1820', star: true, buttons: true},
  judge: {top: 'judge', c1: '#1e1a22', c1s: '#120e14', shirt: S.shirt, shirtS: S.shirt_sh, tie: null, pants: '#1e1a22', pantsS: '#120e14', shoe: '#141014', shoeS: '#0a080a', toe: '#141014', collar: 'tabs'},
  mayor: {top: 'suit', c1: '#3e3a48', c1s: '#2c2834', stripe: null, shirt: S.shirt, shirtS: S.shirt_sh, tie: '#2a2a6a', tieS: '#1c1c4a', vest: '#3e3a48', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  father: {top: 'vest', c1: '#f1ede4', c1s: '#cfc8ba', vest: '#3a3a44', vestS: '#28282f', shirt: '#f1ede4', shirtS: '#cfc8ba', tie: null, pants: '#3a3a44', pantsS: '#28282f', apron: '#f4f2ee', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  worker: {top: 'shirt', c1: '#7a8a9a', c1s: '#5e6c7a', shirt: '#7a8a9a', shirtS: '#5e6c7a', tie: null, pants: '#4a4440', pantsS: '#34302c', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14', vest: '#4a4440', vestS: '#34302c'},
  waiter: {top: 'vest', c1: '#f4f2ee', c1s: '#d4d0c8', vest: '#1d1820', vestS: '#100c12', shirt: '#f4f2ee', shirtS: '#d4d0c8', tie: '#1d1820', tieS: '#100c12', pants: '#1d1820', pantsS: '#100c12', apron: '#f4f2ee', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'},
  mae: {top: 'dress', c1: '#3a5a6a', c1s: '#2a4250', skirt: '#3a5a6a', skirtS: '#2a4250', legs: '#e0b8a0', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14', shirt: '#f1ede4', shirtS: '#cfc8ba'},
  bride: {top: 'dress', c1: '#f6f2ea', c1s: '#d8d0c2', skirt: '#f6f2ea', skirtS: '#d8d0c2', legs: '#f6f2ea', shoe: '#e8e0d0', shoeS: '#c8c0b0', toe: '#e8e0d0', shirt: '#f6f2ea', shirtS: '#d8d0c2'},
  mother: {top: 'dress', c1: '#4a3a4a', c1s: '#342834', skirt: '#4a3a4a', skirtS: '#342834', legs: '#4a3a4a', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14', apron: '#e8dcc4', shirt: '#e8dcc4', shirtS: '#c6b89c'},
  sister: {top: 'dress', c1: '#8a3a5a', c1s: '#6a2a44', skirt: '#8a3a5a', skirtS: '#6a2a44', legs: '#e0b8a0', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14', shirt: '#f1ede4', shirtS: '#cfc8ba'},
  maeOld: {top: 'dress', c1: '#5a6a5a', c1s: '#424e42', skirt: '#5a6a5a', skirtS: '#424e42', legs: '#e0b8a0', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14', shirt: '#f1ede4', shirtS: '#cfc8ba'},
};

const SHP = {L: [296, 392] as const, R: [718, 392] as const};
const ARM_L = 292;
/** IK lengan realistis: tekukan siku di bidang layar dibatasi (maxBend); sisa jarak
 *  dicapai dengan memendekkan lengan (fs < 1) = lengan mengarah ke kamera, bukan 'nekuk'. */
export const solveArm = (side: 'L' | 'R', tx: number, ty: number, bw = 1, bend: 'out' | 'in' = 'out', maxBend = 125) => {
  const px = 507 + (SHP[side][0] - 507) * bw, py = SHP[side][1];
  let vx = tx - px; const vy = ty - py;
  if (side === 'R') vx = -vx;
  const d = Math.max(40, Math.hypot(vx, vy));
  const phi = Math.atan2(-vx, vy);
  // target di bawah bahu: lengan bawah lebih mengarah ke kamera (bukan menekuk lebar ke samping)
  const kb = Math.min(1, Math.max(0, vy / 260));
  const mb = ((maxBend - kb * Math.max(0, maxBend - 60)) * Math.PI) / 180;
  let fs = 1, dev = 0;
  if (d < 2 * ARM_L) {
    dev = 2 * Math.acos(d / (2 * ARM_L));
    if (dev > mb) {
      fs = d / (2 * ARM_L * Math.cos(mb / 2)); dev = mb;
      if (fs < 0.4) { fs = 0.4; dev = 2 * Math.acos(Math.min(1, d / (2 * ARM_L * fs))); }
    }
  }
  const D = 180 / Math.PI;
  // siku selalu ke luar badan (paling alami dari depan); 'bend' hanya dipakai bila keduanya sama
  const sol = (sg: number) => ({a: (phi + (sg * dev) / 2) * D, e: -sg * dev * D, fs});
  const A = sol(1), B = sol(-1);
  const wd = 0.35 + 1.4 * kb; // target rendah: siku menggantung ke bawah, lengan bawah menjulur ke depan
  const out = (r: {a: number}) => Math.sin(r.a / D) + wd * Math.cos(r.a / D);
  if (Math.abs(out(A) - out(B)) < 0.02) return bend === 'out' ? A : B;
  return out(A) >= out(B) ? A : B;
};
/** properti tegak dunia di kepalan (membatalkan rotasi lengan) */
export const heldNode = (side: 'L' | 'R', a: number, e: number, node: React.ReactNode, r = 0) =>
  <g transform={`translate(0 48) rotate(${-e}) rotate(${-a})${side === 'R' ? ' scale(-1 1)' : ''} rotate(${r})`}>{node}</g>;
const HIP = {L: [409, 960] as const, R: [605, 960] as const};
const ARM = {
  upper: 'M-48 12 C-50 -18 -24 -36 2 -36 C28 -36 50 -18 48 12 L44 286 C44 312 -42 312 -42 286 Z',
  fore: 'M-40 -6 C-40 -28 38 -28 38 -6 L34 226 L-34 230 Z',
  cuff: 'M-36 218 L36 214 L37 244 L-35 248 Z',
  hand: 'M-37 0 L31 4 C41 30 45 64 37 92 C31 112 11 120 -3 114 C-19 114 -31 102 -35 84 C-43 56 -45 26 -37 0 Z',
  thumb: 'M23 24 C43 30 53 52 47 74 C44 84 33 84 31 76 C33 60 29 46 17 38 Z',
  fingers: ['M-23 78 C-21 92 -17 102 -11 108', 'M-5 84 C-3 98 1 108 7 114', 'M13 82 C15 96 17 104 21 110'],
  knuckle: 'M-29 44 C-15 50 3 52 21 46',
  fist: 'M-36 0 L32 4 C44 28 46 58 36 78 C26 96 -22 96 -32 78 C-42 58 -44 26 -36 0 Z',
  index: 'M-8 70 L-8 158 C-8 172 12 172 12 158 L14 72 Z',
  open: 'M-36 0 L32 4 C40 26 46 48 42 66 L62 116 C66 128 52 134 46 124 L30 92 L32 138 C32 150 16 150 16 138 L14 94 L8 142 C8 154 -8 154 -8 142 L-4 94 L-16 134 C-18 146 -34 144 -30 132 L-22 88 C-36 76 -44 40 -36 0 Z',
};

// bentuk + bayangan cel sabit (cahaya kiri atas)
const Cel: React.FC<{id: string; d: string; c: string; s: string; dx?: number; dy?: number; w?: number; line?: boolean; children?: React.ReactNode}> = ({id, d, c, s, dx = -24, dy = -8, w = OW, line = true, children}) => (
  <g>
    <defs><Cl id={id} d={d} /></defs>
    <path d={d} fill={s} />
    <g clipPath={`url(#${id})`}><path d={d} fill={c} transform={`translate(${dx} ${dy})`} />{children}</g>
    {line ? <path d={d} fill="none" stroke={OL} strokeWidth={w} strokeLinejoin="round" /> : null}
  </g>
);
const stripes = (x0: number, x1: number, y0: number, y1: number, c: string, step = 24, slope = 0) =>
  Array.from({length: Math.ceil((x1 - x0) / step)}).map((_, i) => <path key={i} d={`M${x0 + i * step} ${y0} L${x0 + i * step + slope} ${y1}`} stroke={c} strokeWidth={2.2} opacity={0.85} />);

const HandG: React.FC<{t: Hand; uid: string; flip: boolean; skin: string; skinS: string; ring?: boolean; prop?: React.ReactNode; behind?: boolean}> = ({t, uid, flip, skin, skinS, ring, prop, behind}) => {
  const dx = flip ? 10 : -10;
  if (t === 'none') return null;
  if (t === 'point' || t === 'fist' || t === 'hold') return (
    <g>
      {t === 'hold' && prop && behind ? prop : null}
      {t === 'point' ? <Cel id={uid + 'ix'} d={ARM.index} c={skin} s={skinS} dx={dx * 0.6} dy={0} w={FINE * 1.3} /> : null}
      <Cel id={uid + 'fs'} d={ARM.fist} c={skin} s={skinS} dx={dx} dy={-4} w={FINE * 1.3} />
      {ln('M-24 58 C-8 64 10 64 26 58', OL, FINE * 0.8)}
      <Cel id={uid + 'th'} d={ARM.thumb} c={skin} s={skinS} dx={dx * 0.5} dy={-2} w={FINE * 1.3} />
      {t === 'hold' && prop && !behind ? prop : null}
      {t === 'hold' && ring ? <g><rect x={-38} y={52} width={14} height={9} rx={3} fill="#e0b04a" stroke={OL} strokeWidth={2} /><path d="M-31 40 L-25 48 L-31 56 L-37 48 Z" fill="#f4fbff" stroke={OL} strokeWidth={1.8} /></g> : null}
    </g>
  );
  if (t === 'open') return (
    <g>
      <Cel id={uid + 'op'} d={ARM.open} c={skin} s={skinS} dx={dx} dy={-4} w={FINE * 1.3} />
      <Cel id={uid + 'th'} d="M24 20 C50 18 66 34 70 52 C72 62 60 66 54 58 C48 46 40 40 26 40 Z" c={skin} s={skinS} dx={dx * 0.5} dy={-2} w={FINE * 1.3} />
    </g>
  );
  return (
    <g>
      <Cel id={uid + 'hd'} d={ARM.hand} c={skin} s={skinS} dx={dx * 1.4} dy={-4} w={FINE * 1.3} />
      <Cel id={uid + 'th'} d={ARM.thumb} c={skin} s={skinS} dx={dx * 0.6} dy={-2} w={FINE * 1.3} />
      {ARM.fingers.map((d, i) => <React.Fragment key={i}>{ln(d, OL, FINE * 0.8)}</React.Fragment>)}
      {ln(ARM.knuckle, skinS, 3)}
      {ring ? <g><rect x={-38} y={72} width={14} height={9} rx={3} fill="#e0b04a" stroke={OL} strokeWidth={2} /><path d="M-31 60 L-25 68 L-31 76 L-37 68 Z" fill="#f4fbff" stroke={OL} strokeWidth={1.8} /></g> : null}
      {t === 'cigar' ? (
        <g transform="rotate(-70 0 70)">
          <rect x={-6} y={40} width={16} height={92} rx={6} fill={S.cigar} stroke={OL} strokeWidth={3} />
          <rect x={-6} y={126} width={16} height={12} rx={4} fill={S.ash} stroke={OL} strokeWidth={2.4} />
          <rect x={-5} y={136} width={14} height={4} fill={S.ember} />
        </g>
      ) : null}
    </g>
  );
};

const ArmG: React.FC<{side: 'L' | 'R'; o: Outfit; a: number; e: number; hand: Hand; front?: boolean; uid: string; skin: string; skinS: string; prop?: React.ReactNode; behind?: boolean; fs?: number; bw?: number}> = ({side, o, a, e, hand, front, uid, skin, skinS, prop, behind, fs = 1, bw = 1}) => {
  const flip = side === 'R';
  const [px, py] = SHP[side];
  const c = o.sleeve || o.c1, cs = o.sleeveS || o.c1s;
  const dx = flip ? 22 : -22;
  const cuffC = o.top === 'shirt' || o.top === 'sweater' || o.top === 'vest' ? null : (o.shirt || '#f1ede4');
  const wk = 0.3 + 0.7 * bw;              // lebar lengan mengikuti badan, tanpa geser (shear)
  const U = ARM_L * fs, Fh = 244 * fs;
  const hk = 1 + (1 - fs) * 0.4;          // tangan sedikit membesar saat mengarah ke kamera
  const segT = `scale(${wk} ${fs})`;
  const foreT = `translate(0 ${U}) rotate(${e})`;
  // lintasan 1: siluet gabungan (garis luar tanpa sambungan di siku)
  const sil = (
    <g>
      <path d={ARM.upper} transform={segT} fill={OL} stroke={OL} strokeWidth={OW * 2} strokeLinejoin="round" />
      <circle cx={0} cy={U} r={42 * wk + OW} fill={OL} />
      <g transform={foreT}><g transform={segT}><path d={ARM.fore} fill={OL} stroke={OL} strokeWidth={OW * 2} strokeLinejoin="round" />{cuffC ? <path d={ARM.cuff} fill={OL} stroke={OL} strokeWidth={OW * 2} strokeLinejoin="round" /> : null}</g></g>
    </g>
  );
  const upper = (
    <g transform={segT}>
      <Cel id={uid + 'ua'} d={ARM.upper} c={c} s={cs} dx={dx} dy={-6} line={false}>
        {o.stripe ? stripes(-60, 60, -60, 320, o.stripe) : null}
      </Cel>
    </g>
  );
  const elbow = <g><circle cx={0} cy={U} r={42 * wk} fill={cs} /><circle cx={dx * 0.3} cy={U - 4} r={36 * wk} fill={c} /></g>;
  const fore = (
    <g transform={foreT}>
      <g transform={segT}>
        <Cel id={uid + 'fa'} d={ARM.fore} c={c} s={cs} dx={dx * 0.8} dy={-6} line={false}>
          {o.stripe ? stripes(-60, 60, -30, 240, o.stripe) : null}
        </Cel>
        {cuffC ? <Cel id={uid + 'cf'} d={ARM.cuff} c={cuffC} s={o.shirtS || '#cfc8ba'} dx={flip ? 8 : -8} dy={0} w={FINE} /> : null}
      </g>
      {Math.abs(e) > 25 ? ln(`M${-30 * wk} ${-10} C${-10 * wk} ${2} ${10 * wk} ${2} ${28 * wk} ${-8}`, cs, 3) : null}
      <g transform={`translate(0 ${Fh}) scale(${hk})`}><HandG t={hand} uid={uid} flip={flip} skin={skin} skinS={skinS} ring={o.ring && side === 'R'} prop={prop} behind={behind} /></g>
    </g>
  );
  return (
    <g transform={`translate(${px} ${py}) scale(${1 / bw} 1) scale(${flip ? -1 : 1} 1) rotate(${a})`}>
      {sil}
      {!front ? <>{fore}{elbow}{upper}</> : <>{upper}{elbow}{fore}</>}
    </g>
  );
};

const LegG: React.FC<{side: 'L' | 'R'; o: Outfit; a: number; uid: string; k?: number}> = ({side, o, a, uid, k = 0}) => {
  const [hx, hy] = HIP[side];
  const isL = side === 'L';
  const tr = isL ? FB.TROUSER_L : FB.TROUSER_R;
  const pc = o.pants || o.c1, ps = o.pantsS || o.c1s, pst = o.pstripe === undefined ? o.stripe : o.pstripe;
  const shoe = isL ? FB.SHOE_L : FB.SHOE_R, toe = isL ? FB.TOECAP_L : FB.TOECAP_R, sole = isL ? FB.SOLE_L : FB.SOLE_R;
  return (
    <g transform={`rotate(${a} ${hx} ${hy}) translate(${hx} ${hy}) scale(1 ${1 - 0.09 * k}) translate(${-hx} ${-hy})`}>
      <Cel id={uid + 'tr'} d={tr} c={pc} s={ps} dx={-30} dy={0}>
        {pst ? stripes(300, 724, 920, 1720, pst, 24, 2) : null}
      </Cel>
      {ln(isL ? FB.CREASE_L : FB.CREASE_R, ps, 3)}
      <path d={isL ? FB.TURNUP_L : FB.TURNUP_R} fill={ps} opacity={0.5} stroke={OL} strokeWidth={FINE} />
      <g transform={`translate(${isL ? FBN.FOOT_DX : -FBN.FOOT_DX} ${FBN.FOOT_DY}) rotate(${-k * 14} ${hx} 1730)`}>
        <path d={sole} fill="#1d1418" stroke={OL} strokeWidth={OW} strokeLinejoin="round" />
        <Cel id={uid + 'sh'} d={shoe} c={o.shoe || '#2a1a14'} s={o.shoeS || '#1a100c'} dx={-18} dy={-6}>
          {o.toe && o.toe !== o.shoe ? <><path d={toe} fill={o.toe} transform="translate(-16 -3)" /></> : null}
        </Cel>
        {ln(isL ? 'M352 1770 C368 1765 386 1765 402 1768' : 'M600 1770 C616 1765 634 1765 650 1768', '#8a6a52', 3.2, 0.8)}
      </g>
    </g>
  );
};

// kaki untuk rok (perempuan)
const LegsSkirt: React.FC<{o: Outfit; uid: string; a: number}> = ({o, uid, a}) => (
  <g>
    {[['L', 410, a], ['R', 604, -a]].map(([s, x, ang]) => (
      <g key={s as string} transform={`rotate(${ang} ${x} 1300)`}>
        <Cel id={uid + 'lg' + s} d={`M${(x as number) - 38} 1300 L${(x as number) + 38} 1300 L${(x as number) + 26} 1690 L${(x as number) - 22} 1690 Z`} c={o.legs || '#e0b8a0'} s={shade(o.legs || '#e0b8a0', 0.85)} dx={-10} dy={0} w={FINE * 1.2} />
        <Cel id={uid + 'ws' + s} d={`M${(x as number) - 28} 1680 L${(x as number) + 32} 1680 C${(x as number) + 44} 1700 ${(x as number) + 46} 1718 ${(x as number) + 40} 1730 L${(x as number) - 34} 1730 C${(x as number) - 40} 1716 ${(x as number) - 38} 1696 ${(x as number) - 28} 1680 Z`} c={o.shoe || '#2a1a14'} s={o.shoeS || '#1a100c'} dx={-8} dy={-3} w={FINE * 1.3} />
      </g>
    ))}
  </g>
);

const TorsoG: React.FC<{o: Outfit; uid: string; neck: React.ReactNode; back?: boolean}> = ({o, uid, neck, back}) => {
  const id = (k: string) => uid + k;
  if (back) {
    const c = o.top === 'dress' || o.top === 'judge' ? o.c1 : o.c1, cs = o.c1s;
    return (
      <g>
        {o.top === 'dress' ? <Cel id={id('skB')} d="M318 880 L696 880 C724 1080 748 1300 756 1420 C640 1450 374 1450 258 1420 C266 1300 290 1080 318 880 Z" c={o.skirt || o.c1} s={o.skirtS || o.c1s} dx={-34} dy={0} /> : null}
        {o.top === 'judge' ? <Cel id={id('jrB')} d="M296 358 C330 338 400 328 440 322 L574 322 C614 328 684 338 718 358 C740 380 746 420 744 460 L790 1700 C640 1730 380 1730 224 1700 L270 460 C268 420 274 380 296 358 Z" c={o.c1} s={o.c1s} dx={-34} dy={-10} /> : null}
        <defs><Cl id={id('jkB')} d={FB.JACKET} /></defs>
        <path d={FB.JACKET} fill={cs} />
        <g clipPath={`url(#${id('jkB')})`}>
          <path d={FB.JACKET} fill={o.top === 'vest' ? (o.vest || c) : c} transform="translate(-34 -10)" />
          {o.stripe ? stripes(262, 760, 320, 1000, o.stripe, 24, 4) : null}
          <path d="M300 380 C380 420 640 420 714 380 L714 470 C640 500 380 500 300 470 Z" fill={cs} opacity={0.35} />
        </g>
        <path d={FB.JACKET} fill="none" stroke={OL} strokeWidth={OW} strokeLinejoin="round" />
        {ln('M507 352 L507 990', OL, FINE)}
        {o.top === 'suit' || o.top === 'uniform' ? ln('M430 990 L430 900 M584 990 L584 900', OL, FINE * 0.8, 0.6) : null}
        {neck}
        {o.top !== 'dress' ? <path d="M430 318 C470 340 544 340 584 318 L590 352 C544 374 470 374 424 352 Z" fill={o.top === 'suit' || o.top === 'uniform' ? cs : (o.shirt || '#f1ede4')} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" /> : null}
        {o.belt && o.top === 'uniform' ? <path d="M290 760 L724 760 L724 800 L290 800 Z" fill={o.belt} stroke={OL} strokeWidth={FINE} /> : null}
      </g>
    );
  }
  const shirt = o.shirt || '#f1ede4', shirtS = o.shirtS || '#cfc8ba';
  const suitLike = o.top === 'suit';
  const tieEl = o.tie ? (
    <g>
      <Cel id={id('ti')} d={FB.TIE} c={o.tie} s={o.tieS || shade(o.tie)} dx={-8} dy={0} w={FINE}>
        {[380, 406, 432, 458, 484, 510, 536, 562, 588].map((y) => <path key={y} d={`M470 ${y + 14} L545 ${y - 14}`} stroke="rgba(255,255,255,0.18)" strokeWidth={3} />)}
      </Cel>
      <Cel id={id('tk')} d={FB.TIE_KNOT} c={o.tie} s={o.tieS || shade(o.tie)} dx={-6} dy={0} w={FINE} />
    </g>
  ) : null;
  const collars = (
    <g>
      <path d={FB.COLLAR_L} fill={shirt} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" />
      <path d={FB.COLLAR_R} fill={shirt} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" />
      <path d={FB.COLLAR_R} fill={shirtS} opacity={0.7} />
    </g>
  );
  const jacketBase = (c: string, cs: string, stripe?: string | null) => (
    <g>
      <defs><Cl id={id('jk')} d={FB.JACKET} /></defs>
      <path d={FB.JACKET} fill={cs} />
      <g clipPath={`url(#${id('jk')})`}>
        <path d={FB.JACKET} fill={c} transform="translate(-34 -10)" />
        {stripe ? stripes(262, 760, 320, 1000, stripe, 24, 4) : null}
        {suitLike ? <><path d={FB.LAPEL_L} fill={cs} transform="translate(8 10)" /><path d={FB.LAPEL_R} fill={cs} transform="translate(10 10)" /></> : null}
      </g>
      <path d={FB.JACKET} fill="none" stroke={OL} strokeWidth={OW} strokeLinejoin="round" />
    </g>
  );
  const frockEl = o.frock ? (
    <g>
      <Cel id={id('fkL')} d="M298 720 L482 720 L478 1330 C400 1342 320 1340 250 1326 Z" c={o.c1} s={o.c1s} dx={-24} dy={0} />
      <Cel id={id('fkR')} d="M532 720 L716 720 L764 1326 C694 1340 614 1342 536 1330 Z" c={o.c1} s={o.c1s} dx={-24} dy={0} />
      {ln('M380 760 C372 1000 366 1200 360 1330', o.c1s, 4)}{ln('M640 760 C648 1000 654 1200 660 1330', o.c1s, 4)}
    </g>
  ) : null;
  const bowEl = (
    <g>
      {sh('M507 352 L462 330 C450 346 450 372 462 388 Z M507 352 L552 330 C564 346 564 372 552 388 Z', o.tie || '#1d1820', FINE * 1.2)}
      <rect x={494} y={340} width={26} height={26} rx={6} fill={o.tieS || '#100c12'} stroke={OL} strokeWidth={FINE} />
    </g>
  );
  if (o.top === 'suit') return (
    <g>
      {frockEl}
      {jacketBase(o.c1, o.c1s, o.stripe)}
      <path d={FB.SHIRT_V} fill={shirt} />
      <path d="M434 314 L580 314 L576 352 C540 374 476 374 438 352 Z" fill={shirtS} />
      {o.waistcoat ? <path d="M412 420 L507 640 L602 420 L602 700 L412 700 Z" fill={o.waistcoat} clipPath={`url(#${id('sv')})`} /> : null}
      <defs><Cl id={id('sv')} d={FB.SHIRT_V} /></defs>
      {neck}
      {collars}
      {o.bow ? bowEl : tieEl}
      <Cel id={id('lL')} d={FB.LAPEL_L} c={o.c1} s={o.c1s} dx={-10} dy={-4}>{o.stripe ? stripes(358, 520, 320, 640, o.stripe, 24, 4) : null}</Cel>
      <Cel id={id('lR')} d={FB.LAPEL_R} c={o.c1} s={o.c1s} dx={-10} dy={-4}>{o.stripe ? stripes(502, 660, 320, 640, o.stripe, 24, 4) : null}</Cel>
      {ln('M404 404 L380 434', OL, FINE)}{ln('M610 404 L634 434', OL, FINE)}
      {ln(FB.CLOSURE, OL, FINE)}
      {(FB.BUTTONS as unknown as number[][]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8.5} fill={S.band} stroke={OL} strokeWidth={FINE * 0.8} />)}
      {[FB.FLAP_L, FB.FLAP_R].map((d, i) => <path key={i} d={d} fill={o.c1s} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" />)}
      {o.square ? <path d={FB.POCKET_SQ} fill={shirt} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" /> : null}
      <path d={FB.BREAST_WELT} fill={o.c1s} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" />
      {o.flower ? (
        <g>
          {ln('M416 462 L424 482', '#3e6a3a', 4)}
          {[[-9, -4, 10], [8, -6, 10], [0, 7, 10], [-4, -12, 8], [10, 6, 8]].map(([dx, dy, r], i) => <circle key={i} cx={414 + dx} cy={452 + dy} r={r} fill="#c8283c" stroke={OL} strokeWidth={FINE * 0.8} />)}
          <circle cx={418} cy={454} r={7} fill="#8a1626" />
        </g>
      ) : null}
      {o.apron ? <Apron c={o.apron} uid={uid} /> : null}
    </g>
  );
  if (o.top === 'vest') return (
    <g>
      {jacketBase(shirt, shirtS)}
      {neck}
      {collars}
      {tieEl}
      <Cel id={id('vs')} d="M430 330 L507 610 L584 330 C640 340 700 362 712 404 L702 960 C640 976 560 986 507 988 C454 986 374 976 312 960 L302 404 C314 362 374 340 430 330 Z" c={o.vest || '#3a3a44'} s={o.vestS || '#28282f'} dx={-26} dy={-8} />
      {[650, 730, 810, 890].map((y) => <circle key={y} cx={512} cy={y} r={7} fill="#c8b070" stroke={OL} strokeWidth={2} />)}
      {ln('M512 612 L512 986', OL, FINE)}
      {o.apron ? <Apron c={o.apron} uid={uid} /> : null}
    </g>
  );
  if (o.top === 'shirt' || o.top === 'sweater' || o.top === 'uniform') return (
    <g>
      {jacketBase(o.c1, o.c1s)}
      {neck}
      {o.top === 'uniform' ? (
        <g>
          <path d="M440 322 L574 322 L566 356 L448 356 Z" fill={o.c1} stroke={OL} strokeWidth={FINE} />
          {[440, 540, 640, 740, 840].map((y) => <circle key={y} cx={507} cy={y} r={8} fill="#d8b860" stroke={OL} strokeWidth={2} />)}
          <path d="M290 760 L724 760 L724 800 L290 800 Z" fill={o.belt || '#3a2418'} stroke={OL} strokeWidth={FINE} />
          <rect x={488} y={764} width={38} height={32} rx={4} fill="#d8b860" stroke={OL} strokeWidth={2} />
          {o.star ? <path d="M610 470 L620 492 L644 494 L626 510 L632 534 L610 522 L588 534 L594 510 L576 494 L600 492 Z" fill="#e0c060" stroke={OL} strokeWidth={2.4} /> : null}
          {ln('M507 356 L507 760', OL, FINE)}
        </g>
      ) : o.top === 'sweater' ? (
        <g>
          {collars}
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M300 ${880 + i * 14} L714 ${880 + i * 14}`} stroke={o.c1s} strokeWidth={4} />)}
        </g>
      ) : (
        <g>
          {collars}
          {ln('M507 372 L512 986', OL, FINE)}
          {[430, 520, 610, 700, 790].map((y) => <circle key={y} cx={509} cy={y} r={6} fill="#eee" stroke={OL} strokeWidth={2} />)}
          <path d="M578 470 L668 462 L672 540 L582 548 Z" fill={o.c1s} stroke={OL} strokeWidth={FINE} />
          {o.badge ? <g><rect x={330} y={470} width={140} height={62} rx={6} fill="#f1ede4" stroke={OL} strokeWidth={FINE} /><text x={400} y={516} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={o.badge.length > 3 ? 40 : 50} fill={OL}>{o.badge}</text></g> : null}
          {o.belt ? <path d="M296 900 L718 900 L716 930 L298 930 Z" fill={o.belt} stroke={OL} strokeWidth={FINE} /> : null}
          {o.vest ? <path d="M320 380 L420 330 L450 980 L310 960 Z M694 380 L594 330 L564 980 L704 960 Z" fill={o.vest} stroke={OL} strokeWidth={FINE} opacity={0.0} /> : null}
        </g>
      )}
    </g>
  );
  if (o.top === 'robe') return (
    <g>
      {frockEl}
      {jacketBase(o.c1, o.c1s)}
      <path d="M440 322 L574 322 L507 640 Z" fill={shirt} stroke={OL} strokeWidth={FINE} />
      {[350, 380, 410, 440, 470, 500, 530].map((y) => <path key={y} d={`M470 ${y} L544 ${y}`} stroke="#8aa6bc" strokeWidth={3} />)}
      {neck}
      <Cel id={id('sl')} d="M440 322 C420 340 400 420 420 520 C440 600 480 640 507 660 L520 646 C490 600 470 520 470 420 C470 380 478 344 492 330 Z" c={o.c1s} s={shade(o.c1s, 0.8)} dx={-6} dy={0} />
      <Cel id={id('sr')} d="M574 322 C594 340 614 420 594 520 C574 600 534 640 507 660 L494 646 C524 600 544 520 544 420 C544 380 536 344 522 330 Z" c={o.c1s} s={shade(o.c1s, 0.8)} dx={-6} dy={0} />
      <path d="M296 760 L718 760 L716 796 L298 796 Z" fill={o.belt || o.c1s} stroke={OL} strokeWidth={FINE} />
      <path d="M500 790 L470 900 L490 904 L512 800 L530 906 L552 900 L522 790 Z" fill={o.belt || o.c1s} stroke={OL} strokeWidth={FINE} />
    </g>
  );
  if (o.top === 'judge') return (
    <g>
      <Cel id={id('jr')} d="M296 358 C330 338 400 328 440 322 L574 322 C614 328 684 338 718 358 C740 380 746 420 744 460 L790 1700 C640 1730 380 1730 224 1700 L270 460 C268 420 274 380 296 358 Z" c={o.c1} s={o.c1s} dx={-34} dy={-10} />
      {[420, 480, 540, 600].map((x) => ln(`M${x} 700 C${x - 10} 1000 ${x - 20} 1400 ${x - 30} 1700`, o.c1s, 4))}
      {neck}
      <path d="M470 330 L544 330 L536 380 L478 380 Z" fill={shirt} stroke={OL} strokeWidth={FINE} />
      <path d="M486 372 L500 372 L498 420 L484 420 Z M514 372 L528 372 L530 420 L516 420 Z" fill={shirt} stroke={OL} strokeWidth={FINE} />
    </g>
  );
  // dress
  return (
    <g>
      <Cel id={id('sk')} d="M318 880 L696 880 C724 1080 748 1300 756 1420 C640 1450 374 1450 258 1420 C266 1300 290 1080 318 880 Z" c={o.skirt || o.c1} s={o.skirtS || o.c1s} dx={-34} dy={0}>
        {[380, 450, 520, 590, 660].map((x) => <path key={x} d={`M${x} 920 L${x + (x - 507) * 0.16} 1440`} stroke={o.skirtS || o.c1s} strokeWidth={4} />)}
      </Cel>
      {jacketBase(o.c1, o.c1s)}
      {neck}
      <path d="M440 322 L507 420 L574 322 Z" fill={shirt} stroke={OL} strokeWidth={FINE} />
      <path d="M440 322 L470 400 L420 380 Z M574 322 L544 400 L594 380 Z" fill={shirt} stroke={OL} strokeWidth={FINE} strokeLinejoin="round" />
      <path d="M300 860 L714 860 L712 896 L302 896 Z" fill={o.c1s} stroke={OL} strokeWidth={FINE} />
      {o.apron ? <Apron c={o.apron} uid={uid} y0={860} /> : null}
    </g>
  );
};

const Apron: React.FC<{c: string; uid: string; y0?: number}> = ({c, uid, y0 = 560}) => (
  <g>
    <Cel id={uid + 'ap'} d={`M390 ${y0} L624 ${y0} L652 1260 C560 1280 454 1280 362 1260 Z`} c={c} s={shade(c, 0.85)} dx={-16} dy={0} />
    {ln(`M400 ${y0} L456 330 M614 ${y0} L558 330`, OL, FINE * 1.4)}
    {ln(`M390 ${y0 + 160} L300 ${y0 + 150} M624 ${y0 + 160} L714 ${y0 + 150}`, shade(c, 0.85), 6)}
  </g>
);

// ================= FIGURE: badan + kepala =================
export type FigP = {
  f?: number; uid: string; x: number; y: number; h: number; outfit: Outfit; pose?: Pose; head: React.ReactNode; hs?: number; bw?: number; flip?: boolean;
  skin?: string; skinS?: string; neckSkin?: string; shadow?: boolean; opacity?: number; tilt?: number; neckW?: number; neckX?: number; back?: boolean;
  only?: 'arms' | 'body';
};
// (x,y) = titik tengah kaki di lantai; h = tinggi badan di layar (kepala sampai kaki)
export const Figure: React.FC<FigP> = ({f = 0, uid, x, y, h, outfit: o, pose = {}, head, hs = 1, bw = 1, flip = false, skin = S.skin, skinS = S.skin_sh, shadow = true, opacity = 1, tilt = 0, neckW = 1, neckX = 337, back = false, only}) => {
  const k = h / 1736;
  const {armL = 4, armR = 4, elbL = -6, elbR = -6, handL = 'relax', handR = 'relax', legL = 0, legR = 0, head: ht = 0, bob = 0} = pose;
  const HX = FBN.HX, HY = FBN.HY, HS = FBN.HS * hs;
  const hx = 507 - (507 - HX) * hs, hy = 340 - (340 - HY) * hs;
  const neck = (
    <g transform={`translate(${hx} ${hy}) scale(${HS}) translate(${neckX} 0) scale(${neckW} 1) translate(-337 0)`}>
      <path d={B.NECK} fill={skin} stroke={OL} strokeWidth={HOW} strokeLinejoin="round" />
      <path d={B.NECK_SH} fill={skinS} />
    </g>
  );
  const skirt = o.top === 'dress';
  const sit = !!pose.sit, SD = sit ? 330 : 0;
  const sv = (side: 'L' | 'R', a0: number, e0: number, fs0: number | undefined, prop0: React.ReactNode, t?: IKT) => {
    if (!t) return {a: a0, e: e0, fs: fs0 ?? 1, prop: prop0};
    const r = solveArm(side, t.x, t.y, bw, t.bend ?? 'out', t.maxBend ?? 125);
    return {...r, prop: t.prop ? heldNode(side, r.a, r.e, t.prop, t.r ?? 0) : undefined};
  };
  const AL = sv('L', armL, elbL, pose.fsL, pose.propL, pose.ikL), AR = sv('R', armR, elbR, pose.fsR, pose.propR, pose.ikR);
  const arms = (
    <>
      <ArmG side="L" o={o} a={AL.a} e={AL.e} fs={AL.fs} bw={bw} hand={handL} front={pose.foreFrontL} uid={uid + 'aL'} skin={skin} skinS={skinS} prop={AL.prop} behind={pose.pbL} />
      <ArmG side="R" o={o} a={AR.a} e={AR.e} fs={AR.fs} bw={bw} hand={handR} front={pose.foreFrontR} uid={uid + 'aR'} skin={skin} skinS={skinS} prop={AR.prop} behind={pose.pbR} />
    </>
  );
  // napas: dada naik-turun halus (selalu hidup walau pose diam)
  const br = (pose.breathe ?? 1) * Math.sin((f + (uid.length * 7) % 40) / 22);
  const T = `translate(${x} ${y}) scale(${flip ? -k : k} ${k}) translate(-507 ${-1736 + bob}) rotate(${tilt} 507 1736)`;
  if (only === 'arms') return (
    <g transform={T} opacity={opacity}>
      <g transform={`translate(507 0) scale(${bw} 1) translate(-507 0)`}><g transform={`translate(0 ${SD + br * 2})`}>{arms}{pose.over}</g></g>
    </g>
  );
  return (
    <g transform={T} opacity={opacity}>
      {shadow ? <ellipse cx={507} cy={1722 - bob} rx={300} ry={30} fill="#0c0610" opacity={0.35} /> : null}
      <g transform={`translate(507 0) scale(${bw} 1) translate(-507 0)`}>
        {sit ? <SitLegs o={o} uid={uid + 'sl'} back={back} /> : skirt ? <LegsSkirt o={o} uid={uid} a={legL} /> : o.top !== 'judge' ? <><LegG side="L" o={o} a={legL} k={pose.kneeL} uid={uid + 'l'} /><LegG side="R" o={o} a={legR} k={pose.kneeR} uid={uid + 'r'} /></> : null}
        <g transform={`translate(0 ${SD + br * 2})`}>
          {back ? arms : null}
          <g transform={`translate(507 ${1000}) scale(${1 + br * 0.006} ${1 + br * 0.004}) translate(-507 -1000)`}><TorsoG o={o} uid={uid + 't'} neck={neck} back={back} /></g>
          {pose.under}
          {!back && only !== 'body' ? arms : null}
          {only !== 'body' ? pose.over : null}
        </g>
      </g>
      <g transform={`translate(0 ${SD + br * 2.6}) rotate(${ht} 507 340) translate(${hx} ${hy}) scale(${HS})`}>{head}</g>
    </g>
  );
};

// kaki duduk (tampak depan): paha memendek ke arah kamera, betis turun ke lantai
const SitLegs: React.FC<{o: Outfit; uid: string; back?: boolean}> = ({o, uid, back}) => {
  const skirt = o.top === 'dress';
  const pc = skirt ? (o.skirt || o.c1) : (o.pants || o.c1), ps = skirt ? (o.skirtS || o.c1s) : (o.pantsS || o.c1s);
  const shin = skirt ? (o.legs || '#e0b8a0') : pc, shinS = skirt ? shade(o.legs || '#e0b8a0', 0.85) : ps;
  // paha mengarah ke kamera (pendek, melebar ke lutut), lutut terbuka, betis turun ke lantai
  const L = [{hip: [322, 505], k: 292, a: 300}, {hip: [509, 692], k: 722, a: 714}];
  return (
    <g>
      {L.map(({k, a}, i) => (
        <g key={i}>
          <Cel id={uid + 'sh' + i} d={`M${k - 88} 1450 L${k + 88} 1450 L${a + 70} 1690 L${a - 70} 1690 Z`} c={shin} s={shinS} dx={-14} dy={0} />
          <Cel id={uid + 'sw' + i} d={`M${a - 80} 1676 L${a + 80} 1676 C${a + 96} 1696 ${a + 100} 1720 ${a + 88} 1736 L${a - 88} 1736 C${a - 100} 1720 ${a - 96} 1696 ${a - 80} 1676 Z`} c={o.shoe || '#2a1a14'} s={o.shoeS || '#1a100c'} dx={-8} dy={-3} />
        </g>
      ))}
      {!back ? L.map(({hip: [h0, h1], k}, i) => (
        <g key={'t' + i}>
          <Cel id={uid + 'th' + i} d={`M${h0} 1262 L${h1} 1262 C${h1 + 10} 1320 ${k + 112} 1400 ${k + 100} 1452 C${k + 70} 1492 ${k - 70} 1492 ${k - 100} 1452 C${k - 112} 1400 ${h0 - 10} 1320 ${h0} 1262 Z`} c={pc} s={ps} dx={-20} dy={-16} />
          <ellipse cx={k} cy={1446} rx={70} ry={26} fill="rgba(255,255,255,0.14)" />
          {ln(`M${k - 60} 1300 C${k - 40} 1360 ${k - 30} 1400 ${k - 20} 1440`, ps, 3)}
        </g>
      )) : null}
    </g>
  );
};

// ================= KEPALA TAMPAK BELAKANG =================
export const BackHead: React.FC<{uid: string; hairC: string; skin?: string; skinSh?: string; hat?: Hat; hatC?: string; band?: string; w?: number; chin?: number; top?: number; hair?: FaceP['hair']; capone?: boolean}> = ({uid, hairC, skin = S.skin, skinSh = S.skin_sh, hat = 'none', hatC = '#5a5560', band = S.band, w = 168, chin = 556, top = 68, hair = 'slick', capone}) => {
  const cx = 316;
  const head = `M${cx} ${top} C${cx - w * 0.62} ${top} ${cx - w} ${top + 62} ${cx - w} ${top + 182} C${cx - w} ${top + 300} ${cx - w * 0.8} ${chin - 60} ${cx - w * 0.5} ${chin - 10} L${cx + w * 0.5} ${chin - 10} C${cx + w * 0.8} ${chin - 60} ${cx + w} ${top + 300} ${cx + w} ${top + 182} C${cx + w} ${top + 62} ${cx + w * 0.62} ${top} ${cx} ${top} Z`;
  const hairD = hair === 'bald' ? `M${cx - w - 4} ${top + 200} C${cx - w} ${top + 300} ${cx - w * 0.6} ${chin - 40} ${cx} ${chin - 30} C${cx + w * 0.6} ${chin - 40} ${cx + w} ${top + 300} ${cx + w + 4} ${top + 200} C${cx + w * 0.5} ${top + 250} ${cx - w * 0.5} ${top + 250} ${cx - w - 4} ${top + 200} Z`
    : hair === 'bob' ? `M${cx - w - 30} ${top + 360} C${cx - w - 50} ${top + 100} ${cx - w * 0.5} ${top - 30} ${cx} ${top - 30} C${cx + w * 0.5} ${top - 30} ${cx + w + 50} ${top + 100} ${cx + w + 30} ${top + 360} C${cx + w * 0.4} ${top + 390} ${cx - w * 0.4} ${top + 390} ${cx - w - 30} ${top + 360} Z`
    : `M${cx - w - 8} ${top + 300} C${cx - w - 24} ${top + 120} ${cx - w * 0.6} ${top - 26} ${cx} ${top - 26} C${cx + w * 0.6} ${top - 26} ${cx + w + 24} ${top + 120} ${cx + w + 8} ${top + 300} C${cx + w * 0.7} ${top + 390} ${cx + w * 0.4} ${chin - 70} ${cx} ${chin - 60} C${cx - w * 0.4} ${chin - 70} ${cx - w * 0.7} ${top + 390} ${cx - w - 8} ${top + 300} Z`;
  return (
    <g>
      {sh(`M${cx - w - 2} 262 C${cx - w - 44} 240 ${cx - w - 56} 300 ${cx - w - 44} 340 C${cx - w - 36} 372 ${cx - w - 18} 398 ${cx - w + 8} 400 Z`, skinSh)}
      {sh(`M${cx + w + 2} 262 C${cx + w + 44} 240 ${cx + w + 56} 300 ${cx + w + 44} 340 C${cx + w + 36} 372 ${cx + w + 18} 398 ${cx + w - 8} 400 Z`, skinSh)}
      {sh(head, skin)}
      {sh(hairD, hairC, HOW * 0.7)}
      {hair !== 'bald' && hair !== 'bob' ? <>{ln(`M${cx - w * 0.5} ${top + 40} C${cx - w * 0.2} ${top + 120} ${cx - w * 0.2} ${top + 260} ${cx - w * 0.3} ${chin - 90}`, 'rgba(255,255,255,0.16)', HFINE * 1.4)}{ln(`M${cx + w * 0.3} ${top + 30} C${cx + w * 0.4} ${top + 140} ${cx + w * 0.4} ${top + 260} ${cx + w * 0.3} ${chin - 90}`, 'rgba(0,0,0,0.18)', HFINE * 1.4)}</> : null}
      {capone ? (
        <g>
          {sh(B.HAT_BRIM, hatC)}
          {sh(B.HAT_CROWN, hatC)}
          {sh(B.HAT_BAND, band, HOW * 0.7)}
        </g>
      ) : <HatG hat={hat} c={hatC} cs={shade(hatC)} band={band} cx={cx} uid={uid} />}
    </g>
  );
};

// ================= LENGAN SISIPAN (insert tangan dari tepi layar) =================
// (x,y) = posisi pergelangan; ang = arah lengan datang (0 = dari atas, 90 = dari kanan, -90 = dari kiri, 180 = dari bawah)
export const ArmIn: React.FC<{x: number; y: number; ang?: number; s?: number; hand?: Hand; sleeve?: string; sleeveS?: string; cuff?: string | null; stripe?: string | null; skin?: string; skinS?: string; ring?: boolean; prop?: React.ReactNode; flip?: boolean; uid: string; len?: number; handRot?: number}> =
  ({x, y, ang = 0, s = 1, hand = 'relax', sleeve = S.suit, sleeveS = S.suit_sh, cuff = S.shirt, stripe = null, skin = S.skin, skinS = S.skin_sh, ring, prop, flip, uid, len = 1400, handRot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${flip ? -s : s} ${s})`}>
    <Cel id={uid + 'sl'} d={`M-44 ${-len} L44 ${-len} L42 -20 L-40 -16 Z`} c={sleeve} s={sleeveS} dx={flip ? 14 : -14} dy={0}>
      {stripe ? stripes(-60, 60, -len, 0, stripe) : null}
    </Cel>
    {cuff ? <Cel id={uid + 'cf'} d="M-38 -34 L38 -38 L39 -6 L-37 -2 Z" c={cuff} s={shade(cuff, 0.85)} dx={flip ? 6 : -6} dy={0} w={FINE} /> : null}
    <g transform={`rotate(${handRot}) translate(0 -6)`}><HandG t={hand} uid={uid + 'h'} flip={!!flip} skin={skin} skinS={skinS} ring={ring} prop={prop} /></g>
  </g>
);
export {HandG};

// ---------- pintasan karakter ----------
export type CapEra = 'kid' | 'teen' | 'young' | 'boss' | 'silk' | 'prisonAtl' | 'prisonAlc' | 'old' | 'brown' | 'groom';
export const Capone: React.FC<{f: number; x: number; y: number; h: number; era?: CapEra; pose?: Pose; uid?: string; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number;
  hat?: boolean; cigar?: boolean; scars?: boolean; flip?: boolean; bandage?: boolean; seed?: number; tilt?: number; opacity?: number; shadow?: boolean; back?: boolean; smoke?: boolean; only?: 'arms' | 'body'}> = (p) => {
  const {f, era = 'boss', uid = 'cap', seed = 1} = p;
  if (era === 'kid') {
    return <Figure f={f} uid={uid} x={p.x} y={p.y} h={p.h} outfit={OUT.kid} pose={p.pose} hs={1.55} bw={0.86} neckW={0.6} neckX={322} flip={p.flip} tilt={p.tilt} opacity={p.opacity} shadow={p.shadow} back={p.back} only={p.only}
      head={p.back ? <BackHead uid={uid + 'bh'} hairC={S.hair} w={180} chin={540} hair="curly" /> : <Face f={f} uid={uid + 'f'} seed={seed} mouth={p.mouth} brow={p.brow} eyes={p.eyes} look={p.look} hair="kid" hairC={S.hair} w={180} jaw={136} chin={540} eye="round" nose={0.7} skin={S.skin} skinSh={S.skin_sh} browW={12} hat={p.hat ? 'newsboy' : 'none'} hatC="#5a4a3e" />} />;
  }
  const outfit = era === 'teen' ? OUT.teen : era === 'young' ? OUT.young : era === 'silk' ? OUT.silk : era === 'prisonAtl' ? OUT.prisonAtl : era === 'prisonAlc' ? OUT.prisonAlc : era === 'old' ? OUT.robe : era === 'brown' || era === 'groom' ? OUT.brown : OUT.boss;
  const age: CaponeAge = era === 'teen' ? 'teen' : era === 'young' || era === 'groom' || era === 'brown' ? 'young' : era === 'old' ? 'old' : era.startsWith('prison') ? 'prison' : 'boss';
  const hatDefault = era === 'boss' || era === 'silk' || era === 'brown';
  const cigarDefault = era === 'boss' || era === 'silk';
  const scarDefault = !(era === 'teen');
  return (
    <Figure f={f} uid={uid} x={p.x} y={p.y} h={p.h} outfit={outfit} pose={p.pose} flip={p.flip} tilt={p.tilt} opacity={p.opacity} shadow={p.shadow} back={p.back} only={p.only}
      skin={age === 'old' ? '#dfb49a' : undefined} skinS={age === 'old' ? '#bd927a' : undefined} bw={era === 'teen' ? 0.86 : era === 'old' ? 0.92 : 1}
      head={p.back ? <BackHead uid={uid + 'bh'} capone={p.hat ?? hatDefault} hairC={age === 'old' ? '#9d9894' : S.hair} skin={age === 'old' ? '#dfb49a' : S.skin} skinSh={age === 'old' ? '#bd927a' : S.skin_sh} w={186} chin={570} top={52} hatC={era === 'brown' ? '#4a3a30' : S.hat} /> : <CaponeHead smoke={p.smoke} f={f} uid={uid + 'h'} seed={seed} age={age} mouth={p.mouth} brow={p.brow} eyes={p.eyes} look={p.look} bandage={p.bandage}
        hat={p.hat ?? hatDefault} cigar={p.cigar ?? cigarDefault} scars={p.scars ?? scarDefault} hatColor={era === 'brown' ? '#4a3a30' : undefined} hatSh={era === 'brown' ? '#34281f' : undefined} />} />
  );
};

// pemeran pendukung siap pakai
export type CastP = {f: number; x: number; y: number; h: number; pose?: Pose; uid: string; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number; flip?: boolean; seed?: number; tilt?: number; opacity?: number; outfit?: Outfit; face?: Partial<FaceP>; hs?: number; bw?: number; shadow?: boolean; back?: boolean; only?: 'arms' | 'body'};
export const mk = (defOut: Outfit, defFace: Partial<FaceP>, defHs = 1, defBw = 1) => (p: CastP) => (
  <Figure f={p.f} uid={p.uid} x={p.x} y={p.y} h={p.h} outfit={p.outfit || defOut} pose={p.pose} flip={p.flip} tilt={p.tilt} opacity={p.opacity} hs={p.hs ?? defHs} bw={p.bw ?? defBw} shadow={p.shadow} neckW={0.6} neckX={322} back={p.back} only={p.only}
    skin={(p.face?.skin || defFace.skin) as string | undefined} skinS={(p.face?.skinSh || defFace.skinSh) as string | undefined}
    head={p.back ? (() => { const F = {...defFace, ...p.face}; return <BackHead uid={p.uid + 'bh'} hairC={(F.hairC as string) || '#2e2224'} skin={(F.skin as string) || '#e8b996'} skinSh={(F.skinSh as string) || '#c9957a'} hat={(F.hat as Hat) || 'none'} hatC={(F.hatC as string) || '#5a5560'} band={F.band as string | undefined} w={(F.w as number) || 168} chin={(F.chin as number) || 556} hair={F.hair as FaceP['hair']} />; })() : <Face f={p.f} uid={p.uid + 'f'} seed={p.seed} mouth={p.mouth} brow={p.brow} eyes={p.eyes} look={p.look} {...defFace} {...p.face} />} />
);
export const Torrio = mk(OUT.torrio, {hair: 'part', hairC: '#2a2024', w: 160, jaw: 104, chin: 548, eye: 'heavy', nose: 0.8, hat: 'fedora', hatC: '#3a3a40', band: '#1d1820', age: 0.35}, 1.05, 0.86);
export const OBanion = mk(OUT.obanion, {hair: 'part', hairC: '#6a4a30', w: 176, jaw: 126, chin: 556, eye: 'round', nose: 0.8, skin: '#f0c4a4', skinSh: '#d4a084', age: 0.25}, 1, 0.95);
export const Wilson = mk(OUT.wilson, {hair: 'bald', hairC: '#5a4a40', w: 158, jaw: 100, chin: 560, eye: 'round', nose: 0.9, glasses: true, age: 0.5, must: 'thin'}, 1, 0.85);
export const Ness = mk(OUT.ness, {hair: 'part', hairC: '#4a3428', w: 160, jaw: 110, chin: 556, eye: 'round', nose: 0.85, hat: 'fedora', hatC: '#6a5a4a', band: '#2a2024', age: 0.15}, 1, 0.9);
export const Galluccio = mk(OUT.teen, {hair: 'slick', hairC: '#2a2024', w: 158, jaw: 104, chin: 548, eye: 'round', nose: 0.85, age: 0.1}, 1, 0.84);
export const Sister = mk(OUT.sister, {hair: 'bob', hairC: '#3a2a24', w: 150, jaw: 96, chin: 540, female: true, nose: 0.62, age: 0}, 1, 0.78);
export const Mae = mk(OUT.mae, {hair: 'bob', hairC: '#b88a4a', w: 150, jaw: 96, chin: 540, female: true, nose: 0.62, skin: '#f2cbb0', skinSh: '#d8a88e', age: 0}, 1, 0.78);
export const Mother = mk(OUT.mother, {hair: 'bun', hairC: '#2a2024', w: 160, jaw: 112, chin: 548, female: true, nose: 0.78, age: 0.5}, 1, 0.86);
export const Father = mk(OUT.father, {hair: 'slick', hairC: '#2a2024', w: 166, jaw: 116, chin: 556, nose: 1, must: 'thick', age: 0.55}, 1, 0.92);
export const Cop = mk(OUT.cop, {hair: 'none', w: 172, jaw: 124, chin: 560, nose: 1, must: 'thick', hat: 'police', hatC: '#2a3450', hairC: '#3a2a24', age: 0.4, skin: '#f0c0a0', skinSh: '#d49c80'}, 1, 0.98);
export const Guard = mk(OUT.guard, {hair: 'none', w: 168, jaw: 120, chin: 560, nose: 0.9, hat: 'police', hatC: '#4a5058', age: 0.35}, 1, 0.95);
export const Judge = mk(OUT.judge, {hair: 'bald', hairC: '#d8d2ce', w: 168, jaw: 114, chin: 556, nose: 1, glasses: false, age: 0.8, brow: 'angry'}, 1, 0.95);
export const Mayor = mk(OUT.mayor, {hair: 'bald', hairC: '#6a5a50', w: 188, jaw: 140, chin: 566, nose: 1.1, must: 'thick', age: 0.6, skin: '#f0c0a8', skinSh: '#d49c88'}, 1, 1.08);
export const Reporter = mk(OUT.dark, {hair: 'part', hairC: '#4a3428', w: 160, jaw: 110, chin: 552, nose: 0.9, hat: 'fedora', hatC: '#6a6258', band: '#2a2024', age: 0.3}, 1, 0.9);
export const Gangster = mk(OUT.dark, {hair: 'slick', hairC: '#2a2024', w: 166, jaw: 120, chin: 556, nose: 0.95, hat: 'fedora', hatC: '#2e2c34', band: '#1d1820', eye: 'heavy', age: 0.3, brow: 'angry'}, 1, 0.98);
export const Worker = mk(OUT.worker, {hair: 'slick', hairC: '#3a2a24', w: 164, jaw: 116, chin: 556, nose: 0.95, hat: 'cap', hatC: '#5a5048', age: 0.4, stubble: true}, 1, 0.92);
export const Waiter = mk(OUT.waiter, {hair: 'slick', hairC: '#2a2024', w: 156, jaw: 104, chin: 548, nose: 0.85, must: 'thin', age: 0.3}, 1, 0.86);
export const Teacher = mk(OUT.wilson, {hair: 'bald', hairC: '#8a7a70', w: 160, jaw: 104, chin: 556, nose: 1, glasses: true, must: 'thick', age: 0.7}, 1, 0.9);
export const SonnyKid = mk(OUT.kid, {hair: 'kid', hairC: '#3a2a24', w: 178, jaw: 132, chin: 540, nose: 0.65, age: 0}, 1.6, 0.84);
export const SonnyAdult = mk(OUT.dark, {hair: 'part', hairC: '#2a2024', w: 162, jaw: 112, chin: 552, nose: 0.9, eye: 'round', age: 0.15}, 1, 0.9);
export const MaeOld = mk(OUT.maeOld, {hair: 'bob', hairC: '#8a7a6a', w: 152, jaw: 100, chin: 544, female: true, nose: 0.66, age: 0.55}, 1, 0.8);
