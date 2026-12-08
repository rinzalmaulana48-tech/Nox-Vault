// Lingkungan & properti gaya 1: bentuk datar, garis tepi tipis-gelap, bayangan cel dari kiri atas.
import React from 'react';
import {OL, rnd, wob} from './kit';
import {shade} from './chars';

const LW = 4;
type G = React.SVGProps<SVGGElement>;
export const P = (d: string, fill: string, w = LW, extra: React.SVGProps<SVGPathElement> = {}) => <path d={d} fill={fill} stroke={w ? OL : 'none'} strokeWidth={w} strokeLinejoin="round" {...extra} />;
export const R = (x: number, y: number, w: number, h: number, fill: string, lw = LW, rx = 0, extra: React.SVGProps<SVGRectElement> = {}) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={lw ? OL : 'none'} strokeWidth={lw} {...extra} />;
export const Ln = (d: string, c = OL, w = 3, op = 1) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op} />;

// kotak dengan sisi bayangan (cel) kanan
export const CelBox: React.FC<{x: number; y: number; w: number; h: number; c: string; s?: string; side?: number; rx?: number}> = ({x, y, w, h, c, s, side = 0.18, rx = 0}) => (
  <g>
    {R(x, y, w, h, s || shade(c, 0.78), 0, rx)}
    {R(x, y, w * (1 - side), h, c, 0, rx)}
    {R(x, y, w, h, 'none', LW, rx)}
  </g>
);

// ---------------- langit & cahaya ----------------
export const Sky: React.FC<{top: string; bot: string; id: string; stars?: boolean; moon?: [number, number, number]}> = ({top, bot, id, stars, moon}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-700} y={-700} width={3320} height={2480} fill={`url(#${id})`} />
    {stars ? Array.from({length: 60}).map((_, i) => <circle key={i} cx={-600 + rnd('sx' + i) * 3100} cy={-600 + rnd('sy' + i) * 1300} r={1.5 + rnd('sr' + i) * 2.5} fill="#fff3dc" opacity={0.3 + rnd('so' + i) * 0.5} />) : null}
    {moon ? <g><circle cx={moon[0]} cy={moon[1]} r={moon[2] * 1.9} fill="#fff3dc" opacity={0.08} /><circle cx={moon[0]} cy={moon[1]} r={moon[2]} fill="#f6e6c4" stroke={OL} strokeWidth={LW} /><circle cx={moon[0] + moon[2] * 0.3} cy={moon[1] - moon[2] * 0.2} r={moon[2] * 0.18} fill="#e6d2a8" /></g> : null}
  </g>
);
export const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; id: string}> = ({x, y, r, c, o = 0.5, id}) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

// gedung dengan jendela
export const Building: React.FC<{x: number; y: number; w: number; h: number; c: string; win?: string; seed: string; lit?: number; top?: 'flat' | 'spire' | 'step' | 'water'; cols?: number}> = ({x, y, w, h, c, win = '#f0b25a', seed, lit = 0.35, top = 'flat', cols}) => {
  const n = cols || Math.max(2, Math.floor(w / 46));
  const rows = Math.floor(h / 70);
  return (
    <g>
      {top === 'spire' ? P(`M${x + w * 0.3} ${y} L${x + w * 0.5} ${y - h * 0.35} L${x + w * 0.7} ${y} Z`, c) : null}
      {top === 'step' ? <>{R(x + w * 0.15, y - 50, w * 0.7, 52, c)}{R(x + w * 0.32, y - 100, w * 0.36, 52, c)}</> : null}
      {top === 'water' ? <>{P(`M${x + w * 0.6} ${y} L${x + w * 0.6} ${y - 50} L${x + w * 0.85} ${y - 50} L${x + w * 0.85} ${y} Z`, shade(c, 0.85))}{P(`M${x + w * 0.56} ${y - 50} L${x + w * 0.725} ${y - 80} L${x + w * 0.89} ${y - 50} Z`, shade(c, 0.85))}</> : null}
      <CelBox x={x} y={y} w={w} h={h} c={c} />
      {Array.from({length: rows * n}).map((_, i) => {
        const cx = i % n, cy = Math.floor(i / n);
        const on = rnd(seed + i) < lit;
        return <rect key={i} x={x + 14 + cx * ((w - 28) / n)} y={y + 22 + cy * 70} width={(w - 28) / n - 14} height={36} fill={on ? win : shade(c, 0.7)} opacity={on ? 0.9 : 0.7} />;
      })}
    </g>
  );
};

// cakrawala Chicago 1929 (3 lapis jarak)
export const Skyline: React.FC<{y?: number; c?: string; far?: boolean; seed?: string; lit?: number}> = ({y = 760, c = '#3a2440', far, seed = 'sk', lit = 0.4}) => {
  const items = far ? [[-500, 220, 300, 'step'], [-220, 150, 420, 'spire'], [-40, 200, 260], [180, 120, 520, 'spire'], [330, 240, 320, 'water'], [600, 160, 380, 'step'], [790, 230, 300], [1040, 140, 560, 'spire'], [1200, 260, 340, 'water'], [1480, 180, 420, 'step'], [1680, 220, 300], [1920, 160, 460, 'spire'], [2100, 260, 320]] :
    [[-560, 260, 360, 'water'], [-280, 220, 300], [-40, 240, 420, 'step'], [220, 200, 260, 'water'], [440, 260, 340], [720, 180, 300, 'water'], [920, 240, 380, 'step'], [1180, 200, 280], [1400, 260, 360, 'water'], [1680, 220, 300], [1920, 260, 400, 'step'], [2200, 220, 280]];
  return <g>{items.map(([x, w, h, t], i) => <Building key={i} x={x as number} y={y - (h as number)} w={w as number} h={(h as number) + 800} c={far ? shade(c, 0.8) : c} seed={seed + i} lit={lit} top={(t as 'flat') || 'flat'} win={far ? '#d89a5a' : '#f0b25a'} />)}</g>;
};

// dinding bata
export const Bricks: React.FC<{x: number; y: number; w: number; h: number; c: string; id: string; bw?: number; bh?: number}> = ({x, y, w, h, c, id, bw = 64, bh = 30}) => (
  <g>
    <defs>
      <pattern id={id} width={bw} height={bh * 2} patternUnits="userSpaceOnUse">
        <rect width={bw} height={bh * 2} fill={c} />
        <path d={`M0 ${bh} L${bw} ${bh} M0 ${bh * 2} L${bw} ${bh * 2} M${bw / 2} 0 L${bw / 2} ${bh} M0 ${bh} L0 ${bh * 2}`} stroke={shade(c, 0.72)} strokeWidth={3} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
  </g>
);
export const Floor: React.FC<{y: number; c: string; plank?: boolean; tile?: boolean; id?: string}> = ({y, c, plank, tile}) => (
  <g>
    {R(-700, y, 3320, 1400, c, 0)}
    {Ln(`M-700 ${y} L2620 ${y}`, OL, LW)}
    {plank ? Array.from({length: 9}).map((_, i) => Ln(`M-700 ${y + 16 + i * i * 9} L2620 ${y + 16 + i * i * 9}`, shade(c, 0.82), 3)) : null}
    {tile ? Array.from({length: 28}).map((_, i) => Ln(`M${-500 + i * 130} ${y} L${-500 + (i - 14) * 260 + 960} ${y + 700}`, shade(c, 0.85), 3)) : null}
  </g>
);
export const Window: React.FC<{x: number; y: number; w: number; h: number; sky?: string; frame?: string; bars?: boolean; glow?: string; children?: React.ReactNode; id: string}> = ({x, y, w, h, sky = '#2a2450', frame = '#5a3a2a', bars, glow, children, id}) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    {R(x - 16, y - 16, w + 32, h + 32, frame)}
    <rect x={x} y={y} width={w} height={h} fill={sky} />
    <g clipPath={`url(#${id})`}>{children}</g>
    {glow ? <rect x={x} y={y} width={w} height={h} fill={glow} opacity={0.25} /> : null}
    {bars ? Array.from({length: Math.floor(w / 40)}).map((_, i) => R(x + 20 + i * 40, y, 8, h, '#3a3a40', 2)) : <>{R(x + w / 2 - 6, y, 12, h, frame, 2)}{R(x, y + h / 2 - 6, w, 12, frame, 2)}</>}
    {R(x, y, w, h, 'none')}
  </g>
);
export const StreetLamp: React.FC<{x: number; y: number; id: string; on?: boolean; h?: number}> = ({x, y, id, on = true, h = 520}) => (
  <g>
    {on ? <Glow id={id} x={x} y={y - h + 40} r={220} c="#ffd27a" o={0.55} /> : null}
    {R(x - 9, y - h + 60, 18, h - 60, '#2a2428', 3)}
    {P(`M${x - 40} ${y} L${x + 40} ${y} L${x + 24} ${y - 40} L${x - 24} ${y - 40} Z`, '#2a2428', 3)}
    {P(`M${x - 34} ${y - h + 60} L${x + 34} ${y - h + 60} L${x + 26} ${y - h + 4} L${x - 26} ${y - h + 4} Z`, on ? '#ffe2a0' : '#8a8a90', 3)}
    {P(`M${x - 40} ${y - h + 6} L${x + 40} ${y - h + 6} L${x} ${y - h - 30} Z`, '#2a2428', 3)}
  </g>
);

// mobil 1920-an (tampak samping). armor = Cadillac berlapis baja
export const Car: React.FC<{x: number; y: number; s?: number; c?: string; armor?: boolean; f?: number; spin?: boolean; flip?: boolean; truck?: boolean; police?: boolean}> = ({x, y, s = 1, c = '#1d1d26', armor, f = 0, spin, flip, truck, police}) => {
  const wheel = (cx: number) => (
    <g transform={`rotate(${spin ? f * 12 : 0} ${cx} 0)`}>
      <circle cx={cx} cy={0} r={62} fill="#16121a" stroke={OL} strokeWidth={LW} />
      <circle cx={cx} cy={0} r={44} fill="#e8e4dc" stroke={OL} strokeWidth={2.5} />
      <circle cx={cx} cy={0} r={36} fill="#7a2a24" stroke={OL} strokeWidth={2.5} />
      {[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d={`M${cx - 34} 0 L${cx + 34} 0`} transform={`rotate(${a} ${cx} 0)`} stroke="#e8d8b0" strokeWidth={4} />)}
      <circle cx={cx} cy={0} r={11} fill="#d8d0c0" stroke={OL} strokeWidth={2.5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={60} rx={420} ry={22} fill="#000" opacity={0.3} />
      {truck ? (
        <g>
          <CelBox x={-120} y={-290} w={480} h={250} c="#6a4a30" />
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-100 + i * 115} y={-270} width={95} height={210} rx={30} fill="#8a5a34" stroke={OL} strokeWidth={3} /><path d={`M${-100 + i * 115} -200 L${-5 + i * 115} -200 M${-100 + i * 115} -130 L${-5 + i * 115} -130`} stroke={OL} strokeWidth={3} /></g>)}
          {P('M-400 -40 L-400 -200 C-400 -240 -360 -250 -320 -250 L-150 -250 L-130 -40 Z', c)}
          {P('M-370 -130 L-370 -200 C-370 -224 -350 -230 -320 -230 L-190 -230 L-178 -130 Z', '#9ab8c8', 3)}
          {P('M-420 -40 L380 -40 L380 0 L-420 0 Z', shade(c, 0.8))}
          {wheel(-290)}{wheel(240)}
        </g>
      ) : (
        <g>
          {/* sedan akhir 1920-an: kap panjang, radiator tegak, spatbor terpisah, papan injakan */}
          {P('M-170 -40 L-170 -270 C-170 -292 -150 -300 -120 -300 L250 -300 C284 -300 300 -286 304 -256 L314 -150 L314 -40 Z', c)}
          {P('M250 -300 C284 -300 300 -286 304 -256 L314 -150 L314 -40 L262 -40 Z', shade(c, 0.75), 0)}
          {P('M314 -170 L388 -166 C400 -164 404 -156 404 -144 L404 -50 L314 -50 Z', shade(c, 0.85))}
          {P('M-400 -40 L-400 -150 C-400 -160 -394 -166 -384 -166 L-170 -172 L-170 -40 Z', c)}
          {Array.from({length: 9}).map((_, i) => Ln(`M${-350 + i * 18} -150 L${-350 + i * 18} -100`, shade(c, 0.6), 4))}
          {Ln('M-400 -166 L-170 -172 M-170 -150 L314 -150', shade(c, 0.6), 5)}
          {Ln('M-398 -158 L-170 -160 L312 -160', '#b8b0a4', 3)}
          {P('M-150 -296 L246 -296 C270 -296 286 -288 292 -270 L-160 -270 C-160 -286 -156 -294 -150 -296 Z', shade(c, 1.35), 0)}
          {P('M-150 -280 L-150 -164 L-20 -164 L-20 -280 Z', armor ? '#5a6a74' : '#9ab8c8', 3)}
          {P('M0 -280 L0 -164 L140 -164 L140 -280 Z', armor ? '#5a6a74' : '#9ab8c8', 3)}
          {P('M160 -280 L250 -280 C272 -280 282 -270 284 -250 L288 -164 L160 -164 Z', armor ? '#5a6a74' : '#9ab8c8', 3)}
          {armor ? <>{Ln('M-140 -230 L-30 -230 M10 -230 L130 -230 M170 -230 L276 -230', '#2a3036', 8)}{[-150, -60, 30, 120, 210, 290].map((xx) => <circle key={xx} cx={xx} cy={-60} r={6} fill="#8a8a90" stroke={OL} strokeWidth={2} />)}</> : null}
          {Ln('M-10 -290 L-10 -44 M150 -290 L150 -44', OL, 3)}
          {R(-48, -140, 26, 8, '#d8d0c0', 2, 3)}{R(112, -140, 26, 8, '#d8d0c0', 2, 3)}
          {/* radiator krom + tutup */}
          {P('M-424 -40 L-424 -176 C-424 -190 -412 -196 -400 -196 C-388 -196 -380 -190 -380 -176 L-380 -40 Z', '#d8d0c0', 4)}
          {P('M-416 -48 L-416 -172 L-388 -172 L-388 -48 Z', '#5a5650', 2)}
          {Array.from({length: 8}).map((_, i) => Ln(`M-416 ${-160 + i * 14} L-388 ${-160 + i * 14}`, '#a8a098', 2))}
          {R(-410, -216, 20, 22, '#d8d0c0', 3, 4)}
          {/* lampu depan bulat + tiang */}
          {Ln('M-440 -110 L-380 -110', '#a8a098', 6)}
          <circle cx={-452} cy={-130} r={30} fill="#d8d0c0" stroke={OL} strokeWidth={4} /><circle cx={-458} cy={-130} r={20} fill="#ffe6a0" stroke={OL} strokeWidth={2.5} />
          {/* spatbor + papan injakan */}
          {P('M-470 -30 C-470 -70 -440 -112 -380 -118 C-320 -122 -250 -110 -220 -60 L-200 -30 L200 -30 L220 -60 C250 -110 320 -122 370 -112 C410 -104 430 -70 434 -30 L434 -16 L-470 -16 Z', shade(c, 0.85))}
          {Ln('M-200 -26 L200 -26', '#3a3434', 6)}
          {/* ban serep di spatbor */}
          <circle cx={-196} cy={-110} r={56} fill="#16121a" stroke={OL} strokeWidth={LW} /><circle cx={-196} cy={-110} r={30} fill={shade(c, 0.85)} stroke={OL} strokeWidth={3} /><circle cx={-196} cy={-110} r={8} fill="#d8d0c0" stroke={OL} strokeWidth={2} />
          {/* bemper */}
          {R(-496, -40, 60, 14, '#d8d0c0', 3, 6)}{R(420, -56, 40, 14, '#d8d0c0', 3, 6)}
          {police ? <>{R(-120, -326, 60, 26, '#c8283c', 3, 8)}<circle cx={-90} cy={-336} r={12} fill="#ff6a5a" stroke={OL} strokeWidth={2.5} />{R(-6, -144, 150, 90, '#e8e4dc', 3, 6)}<text x={69} y={-90} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#1d1d26">POLICE</text>{R(-470, -60, 40, 20, '#c8283c', 2, 6)}</> : null}
          {wheel(-300)}{wheel(300)}
        </g>
      )}
    </g>
  );
};

export const Palm: React.FC<{x: number; y: number; s?: number; f?: number; c?: string; sil?: boolean}> = ({x, y, s = 1, f = 0, c = '#2e6a4a', sil}) => {
  const trunk = sil ? '#1d1220' : '#7a5a3a', leaf = sil ? '#1d1220' : c;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {P('M-14 0 C-6 -200 10 -400 40 -560 L62 -556 C36 -400 22 -200 16 0 Z', trunk, sil ? 0 : LW)}
      {Array.from({length: 7}).map((_, i) => {
        const a = -170 + i * 50 + wob(f, i, 4, 70);
        return <g key={i} transform={`translate(50 -560) rotate(${a})`}>{P('M0 0 C80 -40 180 -30 260 30 C170 6 90 14 0 20 Z', leaf, sil ? 0 : 3)}</g>;
      })}
    </g>
  );
};

// ---------------- properti ----------------
export const Barrel: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-80 -200 C-100 -140 -100 -60 -80 0 L80 0 C100 -60 100 -140 80 -200 Z', '#9a6234')}
    {P('M30 -200 C50 -140 50 -60 30 0 L80 0 C100 -60 100 -140 80 -200 Z', '#7a4a24', 0)}
    {P('M-80 -200 C-100 -140 -100 -60 -80 0 L80 0 C100 -60 100 -140 80 -200 Z', 'none')}
    {[-170, -40].map((yy) => P(`M-92 ${yy} L92 ${yy} L94 ${yy + 22} L-94 ${yy + 22} Z`, '#4a4a52', 3))}
    {label ? <text x={0} y={-90} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={38} fill="#2a1a10">{label}</text> : null}
  </g>
);
export const Bottle: React.FC<{x: number; y: number; s?: number; c?: string; r?: number}> = ({x, y, s = 1, c = '#3a7a4a', r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M-26 0 L-26 -110 C-26 -130 -12 -140 -10 -160 L-10 -200 L10 -200 L10 -160 C12 -140 26 -130 26 -110 L26 0 Z', c)}
    {R(-22, -100, 44, 50, '#efe6cf', 3)}
    {Ln('M-14 -120 L-14 -20', '#fff', 5, 0.4)}
  </g>
);
export const Envelope: React.FC<{x: number; y: number; s?: number; r?: number; cash?: boolean}> = ({x, y, s = 1, r = 0, cash = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {cash ? R(-70, -70, 120, 60, '#7aa86a', 3, 4) : null}
    {R(-90, -50, 180, 110, '#e8dcc0', LW, 6)}
    {Ln('M-90 -50 L0 20 L90 -50', OL, 3)}
  </g>
);
export const Money: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: n}).map((_, i) => (
      <g key={i} transform={`translate(0 ${-i * 34})`}>
        {R(-120, -30, 240, 34, '#7aa86a', 3, 4)}
        {R(-24, -30, 48, 34, '#e8dcc0', 2)}
        <text x={-100} y={-6} fontFamily="Fredoka" fontWeight={700} fontSize={22} fill="#2a4a2a">$100</text>
      </g>
    ))}
  </g>
);
export const Bill: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {R(-110, -50, 220, 100, '#9ac48a', LW, 6)}
    {R(-94, -36, 188, 72, 'none', 2, 4)}
    <circle cx={0} cy={0} r={26} fill="#e8f0d8" stroke={OL} strokeWidth={2} />
    <text x={-84} y={-8} fontFamily="Fredoka" fontWeight={700} fontSize={26} fill="#2a4a2a">100</text>
    <text x={50} y={30} fontFamily="Fredoka" fontWeight={700} fontSize={26} fill="#2a4a2a">100</text>
  </g>
);
export const Phone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-60 0 C-60 -26 60 -26 60 0 Z', '#1d1820')}
    {R(-10, -200, 20, 180, '#1d1820', 3)}
    {P('M-30 -200 C-30 -240 30 -240 30 -200 Z', '#1d1820')}
    {P('M40 -150 C60 -150 70 -130 70 -110 L50 -110 C50 -124 44 -130 40 -130 Z', '#1d1820')}
  </g>
);
export const TommyGun: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M-200 -20 L60 -20 L60 10 L-200 10 Z', '#3a3a40')}
    {P('M60 -14 L200 -14 L200 4 L60 4 Z', '#2a2a30')}
    {[80, 110, 140, 170].map((xx) => Ln(`M${xx} -14 L${xx} 4`, '#5a5a60', 2))}
    <circle cx={-60} cy={50} r={56} fill="#2a2a30" stroke={OL} strokeWidth={LW} />
    {P('M-200 -20 L-320 -30 L-330 30 L-200 10 Z', '#7a4a24')}
    {P('M-120 10 L-100 70 L-80 70 L-90 10 Z', '#7a4a24')}
    {P('M20 10 L30 60 L50 60 L44 10 Z', '#7a4a24')}
  </g>
);
export const Knife: React.FC<{x: number; y: number; s?: number; r?: number; glint?: number}> = ({x, y, s = 1, r = 0, glint = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M0 0 L-100 0 L-100 -26 L0 -26 Z', '#5a3a2a')}
    {P('M0 -24 L150 -14 C170 -12 170 0 150 0 L0 0 Z', '#d8dce4')}
    {glint ? <g opacity={glint}><path d="M140 -40 L146 -12 L174 -6 L146 0 L140 28 L134 0 L106 -6 L134 -12 Z" fill="#fff" /></g> : null}
  </g>
);
export const Desk: React.FC<{x: number; y: number; w?: number; c?: string}> = ({x, y, w = 760, c = '#6a4026'}) => (
  <g>
    <CelBox x={x - w / 2} y={y} w={w} h={60} c={shade(c, 1.15)} side={0.1} />
    <CelBox x={x - w / 2 + 30} y={y + 60} w={w - 60} h={300} c={c} />
    {R(x - w / 2 + 70, y + 100, 200, 60, shade(c, 0.85), 3)}{R(x + w / 2 - 270, y + 100, 200, 60, shade(c, 0.85), 3)}
    <circle cx={x - w / 2 + 170} cy={y + 130} r={8} fill="#d8b860" stroke={OL} strokeWidth={2} /><circle cx={x + w / 2 - 170} cy={y + 130} r={8} fill="#d8b860" stroke={OL} strokeWidth={2} />
  </g>
);
export const DeskLamp: React.FC<{x: number; y: number; id: string; s?: number; on?: boolean}> = ({x, y, id, s = 1, on = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on ? <Glow id={id} x={0} y={-120} r={320} c="#ffd27a" o={0.45} /> : null}
    {P('M-50 0 C-50 -20 50 -20 50 0 Z', '#2e5a3a')}
    {R(-6, -150, 12, 140, '#c8a040', 3)}
    {P('M-80 -150 C-70 -200 70 -200 80 -150 Z', '#2e7a4a')}
    {on ? P('M-74 -150 L74 -150 L60 -142 L-60 -142 Z', '#ffe6a0', 2) : null}
  </g>
);
export const Ledger: React.FC<{x: number; y: number; s?: number; r?: number; open?: boolean; c?: string}> = ({x, y, s = 1, r = 0, open, c = '#6a2a2a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {open ? (
      <g>
        {P('M-200 0 L0 20 L200 0 L200 -130 L0 -110 L-200 -130 Z', '#f4ecd8')}
        {Ln('M0 20 L0 -110', OL, 3)}
        {Array.from({length: 6}).map((_, i) => <g key={i}>{Ln(`M-180 ${-110 + i * 18} L-20 ${-94 + i * 18}`, '#8a8070', 2)}{Ln(`M20 ${-94 + i * 18} L180 ${-110 + i * 18}`, '#8a8070', 2)}</g>)}
      </g>
    ) : <CelBox x={-150} y={-40} w={300} h={40} c={c} />}
  </g>
);
export const PaperStack: React.FC<{x: number; y: number; n?: number; s?: number}> = ({x, y, n = 8, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: n}).map((_, i) => R(-130 + (rnd('ps' + i) - 0.5) * 16, -14 - i * 14, 260, 14, i % 3 === 0 ? '#e8dcc0' : '#f4ecd8', 2))}
  </g>
);
export const Receipt: React.FC<{x: number; y: number; s?: number; r?: number; amt?: string}> = ({x, y, s = 1, r = 0, amt = '$'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M-60 -90 L60 -90 L60 80 L48 90 L36 80 L24 90 L12 80 L0 90 L-12 80 L-24 90 L-36 80 L-48 90 L-60 80 Z', '#f6f0e0')}
    {[-60, -40, -20, 0, 20].map((yy) => Ln(`M-44 ${yy} L44 ${yy}`, '#a89c88', 3))}
    <text x={0} y={60} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#7a2a2a">{amt}</text>
  </g>
);
export const Calendar: React.FC<{x: number; y: number; s?: number; month: string; day: string; year: string; heart?: boolean; r?: number}> = ({x, y, s = 1, month, day, year, heart, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {R(-170, -200, 340, 400, '#f6f0e0', LW + 1, 14)}
    {R(-170, -200, 340, 96, '#c8283c', LW + 1, 14)}
    {[-110, -40, 40, 110].map((xx) => R(xx - 8, -224, 16, 50, '#5a5a60', 3, 6))}
    <text x={0} y={-130} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={56} fill="#fff3dc">{month}</text>
    <text x={0} y={70} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={190} fill={OL}>{day}</text>
    <text x={0} y={160} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={52} fill="#5a4a40">{year}</text>
    {heart ? <path d="M120 -60 C120 -90 160 -96 166 -66 C172 -96 212 -90 212 -60 C212 -30 166 -6 166 6 C166 -6 120 -30 120 -60 Z" fill="#c8283c" stroke={OL} strokeWidth={3} transform="translate(-40 -20)" /> : null}
  </g>
);
export const Chalkboard: React.FC<{x: number; y: number; w?: number; h?: number; lines?: string[]; f?: number; at?: number; crack?: number; gap?: number; spf?: number}> = ({x, y, w = 760, h = 460, lines = [], f = 0, at = 0, crack = 0, gap = 24, spf = 1.2}) => (
  <g>
    {R(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, '#7a4a2a', LW, 8)}
    {R(x - w / 2, y - h / 2, w, h, '#2e4a3e', LW)}
    {lines.map((t, i) => {
      const show = Math.max(0, Math.min(t.length, Math.floor((f - at - i * gap) / spf)));
      return <text key={i} x={x} y={y - h / 2 + 110 + i * 120} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={i === 0 ? 74 : 86} fill="#f0f0e6">{t.slice(0, show)}</text>;
    })}
    {crack ? <path d={`M${x - 60} ${y - h / 2} L${x - 20} ${y - 80} L${x - 70} ${y - 10} L${x + 10} ${y + 70} L${x - 30} ${y + h / 2}`} fill="none" stroke="#111" strokeWidth={8} pathLength={1} strokeDasharray={`${crack} 1`} /> : null}
  </g>
);
export const Bars: React.FC<{x: number; y: number; w: number; h: number; n?: number; c?: string}> = ({x, y, w, h, n = 9, c = '#3a3a42'}) => (
  <g>
    {Array.from({length: n}).map((_, i) => <g key={i}>{R(x + (i * w) / (n - 1) - 11, y, 22, h, c, 3)}{R(x + (i * w) / (n - 1) - 11, y, 7, h, shade(c, 1.35), 0)}</g>)}
    {R(x - 20, y + 40, w + 40, 26, c, 3)}{R(x - 20, y + h - 90, w + 40, 26, c, 3)}
  </g>
);
export const Cot: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 520}) => (
  <g>
    {R(x - w / 2, y - 80, w, 60, '#d8d2c4', LW, 8)}
    {R(x - w / 2 - 10, y - 30, w + 20, 24, '#4a4a52', 3)}
    {R(x - w / 2, y - 10, 16, 80, '#4a4a52', 3)}{R(x + w / 2 - 16, y - 10, 16, 80, '#4a4a52', 3)}
    {R(x - w / 2 + 10, y - 100, 130, 40, '#f0ece4', 3, 14)}
  </g>
);
export const Broom: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {R(-6, -420, 12, 380, '#9a6a3a', 3)}
    {P('M-50 -40 L50 -40 L70 40 L-70 40 Z', '#d8b860')}
    {[-50, -25, 0, 25, 50].map((xx) => Ln(`M${xx} -30 L${xx * 1.3} 38`, '#a8883a', 2))}
  </g>
);
export const BarberChair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-60 0 L60 0 L40 -30 L-40 -30 Z', '#8a8a90')}
    {R(-12, -140, 24, 110, '#b8b8c0', 3)}
    {P('M-120 -160 L120 -160 L110 -220 L-110 -220 Z', '#7a2a2a')}
    {P('M-110 -220 L-100 -420 C-100 -440 100 -440 100 -420 L110 -220 Z', '#8a3030')}
    {R(-140, -260, 40, 100, '#c8c0b0', 3, 8)}{R(100, -260, 40, 100, '#c8c0b0', 3, 8)}
    {P('M-60 -160 L60 -160 L40 -60 L-40 -60 Z', '#6a6a70')}
  </g>
);
export const BarberPole: React.FC<{x: number; y: number; f?: number; s?: number}> = ({x, y, f = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={'bp' + x}><rect x={-26} y={-300} width={52} height={260} rx={20} /></clipPath></defs>
    <rect x={-26} y={-300} width={52} height={260} rx={20} fill="#f4f0e8" />
    <g clipPath={`url(#bp${x})`}>{Array.from({length: 8}).map((_, i) => <path key={i} d={`M-40 ${-340 + i * 60 + (f * 2) % 60} L40 ${-300 + i * 60 + (f * 2) % 60} L40 ${-280 + i * 60 + (f * 2) % 60} L-40 ${-320 + i * 60 + (f * 2) % 60} Z`} fill={i % 2 ? '#c8283c' : '#2a4a8a'} />)}</g>
    {R(-26, -300, 52, 260, 'none', LW, 20)}
    {R(-34, -320, 68, 26, '#c8b070', 3, 8)}{R(-34, -50, 68, 26, '#c8b070', 3, 8)}
  </g>
);
export const Crib: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-220 0 C-220 -120 220 -120 220 0 Z', '#9a6a3a')}
    {R(-200, -100, 400, 60, '#f0ece4', 3, 30)}
    <g transform={`translate(0 ${wob(f, 2, 2, 50)})`}>
      {P('M-110 -110 C-110 -170 90 -170 90 -110 C90 -80 -110 -80 -110 -110 Z', '#e8dcc4')}
      <circle cx={110} cy={-130} r={50} fill="#f0c4a4" stroke={OL} strokeWidth={LW} />
      {Ln('M90 -136 Q100 -130 110 -136 M120 -136 Q130 -130 140 -136', OL, 3)}
      {Ln('M108 -112 Q116 -106 124 -112', OL, 3)}
      {P('M70 -150 C80 -190 150 -190 158 -150 C140 -170 100 -170 70 -150 Z', '#3a2a24', 2)}
    </g>
    {Array.from({length: 9}).map((_, i) => R(-200 + i * 50, -180, 10, 120, '#7a4a24', 2))}
    {R(-210, -190, 420, 16, '#7a4a24', 3, 6)}
  </g>
);
export const SewingMachine: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {R(-160, -30, 320, 30, '#6a4026', 3)}
    {P('M-120 -30 L-120 -170 C-120 -190 -100 -200 -80 -200 L120 -200 C140 -200 150 -190 150 -170 L150 -130 L60 -130 L60 -30 Z', '#1d1820')}
    {R(80, -130, 14, 60 + Math.abs(Math.sin(f / 2)) * 20, '#c8c8d0', 2)}
    <text x={-60} y={-150} fontFamily="Fredoka" fontWeight={700} fontSize={22} fill="#d8b860">SINGER</text>
    <circle cx={-120} cy={-130} r={34} fill="#3a3a40" stroke={OL} strokeWidth={3} transform={`rotate(${f * 20} -120 -130)`} />
  </g>
);
export const Flowers: React.FC<{x: number; y: number; s?: number; c?: string[]; f?: number}> = ({x, y, s = 1, c = ['#c8283c', '#f0f0e6', '#e8b040', '#c84a8a'], f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {P('M-60 0 L60 0 L80 -120 L-80 -120 Z', '#7a8a9a')}
    {Array.from({length: 9}).map((_, i) => {
      const a = -70 + i * 17, l = 140 + (i % 3) * 30;
      const ex = Math.sin((a * Math.PI) / 180) * l, ey = -120 - Math.cos((a * Math.PI) / 180) * l + wob(f, i, 3, 80);
      return <g key={i}>{Ln(`M0 -120 Q${ex * 0.3} ${-160} ${ex} ${ey}`, '#3e6a3a', 5)}<circle cx={ex} cy={ey} r={26} fill={c[i % c.length]} stroke={OL} strokeWidth={3} /><circle cx={ex} cy={ey} r={9} fill={shade(c[i % c.length], 0.7)} /></g>;
    })}
  </g>
);
export const Wreath: React.FC<{x: number; y: number; s?: number; card?: string}> = ({x, y, s = 1, card}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 18}).map((_, i) => {
      const a = (i / 18) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 150} cy={Math.sin(a) * 150} r={44} fill={i % 3 === 0 ? '#c8283c' : i % 3 === 1 ? '#f0f0e6' : '#3e7a4a'} stroke={OL} strokeWidth={3} />;
    })}
    {card ? <g transform="rotate(-8)">{R(-160, 120, 320, 110, '#f6f0e0', LW, 6)}<text x={0} y={190} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={48} fill={OL}>{card}</text></g> : null}
  </g>
);
export const Ship: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y + wob(f, 1, 6, 60)}) rotate(${wob(f, 2, 1.5, 70)}) scale(${s})`}>
    {P('M-420 -60 L420 -60 L340 60 L-360 60 Z', '#2a2a34')}
    {R(-420, -78, 840, 22, '#c8283c', 3)}
    <CelBox x={-260} y={-200} w={420} h={122} c="#f0ece4" />
    {Array.from({length: 6}).map((_, i) => <circle key={i} cx={-220 + i * 66} cy={-140} r={14} fill="#9ab8c8" stroke={OL} strokeWidth={2} />)}
    <CelBox x={-100} y={-320} w={90} h={120} c="#c8283c" />
    <CelBox x={60} y={-320} w={90} h={120} c="#c8283c" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 30 + ((f * 2 + i * 40) % 120)} cy={-360 - ((f * 2 + i * 40) % 120)} r={30 + ((f * 2 + i * 40) % 120) / 4} fill="#d8d2c8" opacity={0.6 - ((f * 2 + i * 40) % 120) / 240} />)}
  </g>
);
export const Train: React.FC<{x: number; y: number; s?: number; f?: number; cars?: number; flip?: boolean}> = ({x, y, s = 1, f = 0, cars = 4, flip}) => {
  const ang = f * 20;
  const wh = (cx: number, r: number, cy = -r) => (
    <g key={cx + '-' + r}>
      <circle cx={cx} cy={cy} r={r} fill="#2a2228" stroke={OL} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={r * 0.78} fill="#b8283a" stroke={OL} strokeWidth={2.5} />
      {[0, 45, 90, 135].map((a) => <path key={a} d={`M${cx - r * 0.74} ${cy} L${cx + r * 0.74} ${cy}`} transform={`rotate(${a + ang} ${cx} ${cy})`} stroke="#2a2228" strokeWidth={4} />)}
      <circle cx={cx} cy={cy} r={r * 0.2} fill="#d8d0c0" stroke={OL} strokeWidth={2} />
    </g>
  );
  const ox = Math.cos((ang * Math.PI) / 180) * 18, oy = Math.sin((ang * Math.PI) / 180) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* rel */}
      {R(-3400, 0, 4000, 14, '#5a5048', 3)}
      {Array.from({length: cars}).map((_, i) => (
        <g key={i} transform={`translate(${-880 - i * 570} 0)`}>
          {R(-262, -50, 524, 20, '#2a2228', 3)}
          {P('M-270 -300 C-200 -330 200 -330 270 -300 L270 -280 L-270 -280 Z', '#3a2a2a')}
          {R(-150, -338, 300, 22, '#4a3434', 3, 6)}
          {R(-260, -280, 520, 230, '#5a2a2a', 5)}
          {R(-260, -120, 520, 14, '#c8a050', 2)}
          {R(-250, -258, 50, 200, '#4a2222', 3)}{R(200, -258, 50, 200, '#4a2222', 3)}
          {Array.from({length: 6}).map((_, j) => R(-180 + j * 62, -250, 44, 70, '#ffd27a', 3, 6))}
          <text x={0} y={-140} textAnchor="middle" fontFamily="Playfair Display" fontWeight={700} fontSize={22} fill="#c8a050" transform={flip ? 'scale(-1 1)' : undefined}>PULLMAN</text>
          {[-180, -100, 100, 180].map((xx) => wh(xx, 34))}
          {R(-270, -40, 20, 30, '#2a2228', 2)}
        </g>
      ))}
      {/* tender */}
      {R(-580, -250, 290, 200, '#1d1d26', 5)}{P('M-570 -250 C-540 -290 -490 -280 -470 -296 C-440 -280 -400 -300 -360 -282 C-330 -290 -310 -268 -300 -250 Z', '#0e0c10')}
      {R(-580, -150, 290, 10, '#c8a050', 0)}
      {[-540, -460, -400, -330].map((xx) => wh(xx, 30))}
      {/* kabin */}
      {R(-300, -340, 240, 30, '#2a2a34', 4, 6)}{R(-290, -320, 220, 270, '#1d1d26', 5)}{R(-260, -290, 90, 80, '#ffd27a', 3, 6)}{R(-150, -290, 60, 80, '#ffd27a', 3, 6)}
      {/* ketel + cerobong + kubah */}
      {R(-80, -250, 320, 150, '#26262e', 5, 20)}
      {[0, 80, 160].map((xx) => Ln(`M${xx} -250 L${xx} -100`, '#3a3a44', 4))}
      <ellipse cx={240} cy={-175} rx={30} ry={75} fill="#3a3a44" stroke={OL} strokeWidth={4} />
      {P('M170 -250 L176 -330 L160 -350 L226 -350 L210 -330 L216 -250 Z', '#1d1d26')}
      {P('M40 -250 C40 -290 100 -290 100 -250 Z', '#c8a050')}
      {R(-80, -100, 330, 14, '#3a3a44', 3)}
      {/* lampu depan */}
      {R(226, -290, 44, 40, '#2a2a34', 3, 6)}<circle cx={268} cy={-270} r={14} fill="#ffe6a0" stroke={OL} strokeWidth={3} />
      {/* bajak sapi */}
      {P('M250 -86 L330 0 L250 0 Z', '#5a5a62')}{Ln('M262 -70 L262 0 M282 -50 L282 0 M302 -28 L302 0', '#3a3a42', 3)}
      {/* roda penggerak + batang penghubung */}
      {[-30, 70, 170].map((xx) => wh(xx, 50))}
      {Ln(`M${-30 + ox} ${-50 + oy} L${170 + ox} ${-50 + oy}`, '#d8d0c0', 8)}
      {Ln(`M${170 + ox} ${-50 + oy} L250 -110`, '#a8a098', 6)}
      {/* uap */}
      {[0, 1, 2, 3, 4].map((i) => { const t = ((f * 3 + i * 24) % 120) / 120; return <circle key={i} cx={193 - t * 420} cy={-370 - t * 180} r={40 + t * 70} fill="#e8e2d8" stroke={OL} strokeWidth={2} opacity={0.75 * (1 - t)} />; })}
    </g>
  );
};
export const Gavel: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {R(-12, -20, 24, 260, '#7a4a24', 3, 8)}
    {R(-90, -70, 180, 70, '#6a3a1a', LW, 14)}
    {R(-90, -46, 180, 20, '#d8b860', 3)}
  </g>
);
export const Crown: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M-150 0 L-170 -150 L-90 -80 L0 -190 L90 -80 L170 -150 L150 0 Z', '#e8b040')}
    {P('M40 -120 L90 -80 L170 -150 L150 0 L60 0 Z', '#c08a20', 0)}
    {P('M-150 0 L-170 -150 L-90 -80 L0 -190 L90 -80 L170 -150 L150 0 Z', 'none')}
    {R(-160, -20, 320, 40, '#d89a30', LW, 6)}
    {[-90, 0, 90].map((xx) => <circle key={xx} cx={xx} cy={0} r={14} fill={xx ? '#3a7ac8' : '#c8283c'} stroke={OL} strokeWidth={3} />)}
  </g>
);
export const Keys: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle cx={0} cy={0} r={50} fill="none" stroke="#c8a040" strokeWidth={12} />
    {[-30, 20].map((a, i) => (
      <g key={i} transform={`rotate(${a})`}>
        <circle cx={0} cy={110} r={34} fill="#e0b84a" stroke={OL} strokeWidth={3} />
        {R(-9, 140, 18, 140, '#e0b84a', 3)}
        {P('M9 230 L36 230 L36 250 L9 250 Z M9 262 L28 262 L28 278 L9 278 Z', '#e0b84a', 3)}
      </g>
    ))}
  </g>
);
export const PressCamera: React.FC<{x: number; y: number; s?: number; flash?: number; flip?: boolean}> = ({x, y, s = 1, flash = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {flash ? <circle cx={-10} cy={-150} r={120 * flash + 40} fill="#fff6d0" opacity={flash} /> : null}
    <CelBox x={-70} y={-60} w={140} h={120} c="#2a2a30" />
    <circle cx={0} cy={0} r={38} fill="#5a6a7a" stroke={OL} strokeWidth={3} />
    <circle cx={0} cy={0} r={18} fill="#1d1820" />
    {R(-14, -150, 10, 90, '#8a8a90', 2)}
    {P('M-60 -150 C-60 -210 40 -210 40 -150 Z', '#d8dce4')}
  </g>
);
export const BallotBox: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <CelBox x={-130} y={-200} w={260} h={200} c="#9a6a3a" />
    {R(-60, -200, 120, 14, OL, 0)}
    <text x={0} y={-90} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={46} fill="#f6f0e0">VOTE</text>
  </g>
);
export const SoupPot: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => { const t = ((f + i * 30) % 90) / 90; return <circle key={i} cx={-40 + i * 40 + Math.sin(f / 10 + i) * 10} cy={-140 - t * 140} r={20 + t * 30} fill="#f0ece4" opacity={0.5 * (1 - t)} />; })}
    {P('M-130 -130 L130 -130 L110 0 L-110 0 Z', '#5a5a62')}
    {R(-150, -150, 300, 26, '#6a6a72', 3, 8)}
  </g>
);
export const Mirror: React.FC<{x: number; y: number; w?: number; h?: number; id: string; children?: React.ReactNode}> = ({x, y, w = 520, h = 680, id, children}) => (
  <g>
    <defs><clipPath id={id}><ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} /></clipPath></defs>
    <ellipse cx={x} cy={y} rx={w / 2 + 34} ry={h / 2 + 34} fill="#c8a040" stroke={OL} strokeWidth={LW} />
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="#bcd0d8" stroke={OL} strokeWidth={LW} />
    <g clipPath={`url(#${id})`}>{children}<path d={`M${x - w / 2} ${y - h / 4} L${x - w / 4} ${y - h / 2} L${x - w / 8} ${y - h / 2} L${x - w / 2} ${y - h / 8} Z`} fill="#fff" opacity={0.25} /></g>
  </g>
);
export const Clock: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={140} fill="#f6f0e0" stroke={OL} strokeWidth={LW + 2} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d="M0 -118 L0 -100" transform={`rotate(${i * 30})`} stroke={OL} strokeWidth={6} />)}
    <path d="M0 0 L0 -70" transform={`rotate(${t * 30})`} stroke={OL} strokeWidth={10} strokeLinecap="round" />
    <path d="M0 0 L0 -105" transform={`rotate(${t * 360})`} stroke="#c8283c" strokeWidth={6} strokeLinecap="round" />
    <circle cx={0} cy={0} r={10} fill={OL} />
  </g>
);
export const Ticket: React.FC<{x: number; y: number; s?: number; r?: number; text?: string}> = ({x, y, s = 1, r = 0, text = 'NAPLES'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {P('M-220 -100 L220 -100 L220 -30 C196 -30 196 30 220 30 L220 100 L-220 100 L-220 30 C-196 30 -196 -30 -220 -30 Z', '#e8d8a8')}
    {Ln('M120 -90 L120 90', '#a89060', 3)}
    <text x={-40} y={-30} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={28} fill="#5a4030">ONE WAY · STEAMSHIP</text>
    <text x={-40} y={40} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={66} fill="#7a2a2a">{text}</text>
    <text x={170} y={10} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={26} fill="#5a4030" transform="rotate(-90 170 10)">1925</text>
  </g>
);
export const Cards: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`rotate(${i * 12} 0 120)`}>{R(-45, -70, 90, 130, '#f6f0e0', 3, 8)}<text x={-30} y={-36} fontFamily="Fredoka" fontWeight={700} fontSize={28} fill={i % 2 ? '#c8283c' : OL}>{['A', 'K', 'Q', 'J', '10'][i + 2]}</text></g>)}
  </g>
);
export const Magazine: React.FC<{x: number; y: number; s?: number; r?: number; title?: string; children?: React.ReactNode; id: string; foot?: string}> = ({x, y, s = 1, r = 0, title = 'THE WEEKLY', children, id, foot = '15 CENTS · 1930'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <defs><clipPath id={id}><rect x={-300} y={-400} width={600} height={800} /></clipPath></defs>
    {R(-300, -400, 600, 800, '#c8283c', 0)}
    <g clipPath={`url(#${id})`}>{children}</g>
    {R(-300, -400, 600, 120, '#c8283c', 0)}
    <text x={0} y={-310} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={86} fill="#fff3dc">{title}</text>
    {R(-300, -400, 600, 800, 'none', LW + 6)}
    <text x={-270} y={370} fontFamily="Fredoka" fontWeight={700} fontSize={30} fill="#fff3dc">{foot}</text>
  </g>
);
export const Silhouette: React.FC<{x: number; y: number; s?: number; c?: string; hat?: boolean; arms?: 'up' | 'down'; o?: number}> = ({x, y, s = 1, c = '#1d1220', hat = true, arms = 'down', o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-470} r={58} fill={c} />
    {hat ? <>{P('M-90 -500 L90 -500 L76 -486 L-76 -486 Z', c, 0)}{P('M-56 -500 C-56 -570 56 -570 56 -500 Z', c, 0)}</> : null}
    {P('M-110 -380 C-90 -410 90 -410 110 -380 L120 -150 L60 -150 L54 0 L10 0 L0 -140 L-10 0 L-54 0 L-60 -150 L-120 -150 Z', c, 0)}
    {arms === 'up' ? <>{P('M-110 -380 L-170 -560 L-136 -570 L-80 -400 Z', c, 0)}{P('M110 -380 L170 -560 L136 -570 L80 -400 Z', c, 0)}</> : null}
  </g>
);
export const Bulb: React.FC<{x: number; y: number; on?: boolean; id: string; len?: number}> = ({x, y, on = true, id, len = 200}) => (
  <g>
    {on ? <Glow id={id} x={x} y={y + len + 30} r={360} c="#ffd27a" o={0.4} /> : null}
    {Ln(`M${x} ${y} L${x} ${y + len}`, OL, 4)}
    {P(`M${x - 50} ${y + len + 30} C${x - 50} ${y + len - 10} ${x + 50} ${y + len - 10} ${x + 50} ${y + len + 30} Z`, '#2a2a30', 3)}
    <circle cx={x} cy={y + len + 40} r={18} fill={on ? '#ffe6a0' : '#8a8a90'} stroke={OL} strokeWidth={2} />
  </g>
);
export const Spot: React.FC<{x: number; w?: number; o?: number; id: string}> = ({x, w = 520, o = 0.35, id}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d0" stopOpacity={o} /><stop offset="1" stopColor="#fff6d0" stopOpacity={o * 0.4} /></linearGradient></defs>
    <path d={`M${x - 80} -100 L${x + 80} -100 L${x + w / 2} 1100 L${x - w / 2} 1100 Z`} fill={`url(#${id})`} />
    <ellipse cx={x} cy={1000} rx={w / 2} ry={50} fill="#fff6d0" opacity={o * 0.8} />
  </g>
);

// panggung latar berwarna datar + motif (untuk adegan grafis)
export const Backdrop: React.FC<{c1: string; c2: string; id: string; rays?: boolean; f?: number; dots?: boolean}> = ({c1, c2, id, rays, f = 0, dots}) => (
  <g>
    <defs><radialGradient id={id} cx="50%" cy="45%" r="75%"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient></defs>
    <rect x={-700} y={-700} width={3320} height={2480} fill={`url(#${id})`} />
    {rays ? <g transform={`rotate(${f * 0.2} 960 540)`}>{Array.from({length: 16}).map((_, i) => <path key={i} d="M960 540 L960 -900 L1260 -900 Z" transform={`rotate(${i * 22.5} 960 540)`} fill="#ffffff" opacity={0.05} />)}</g> : null}
    {dots ? Array.from({length: 120}).map((_, i) => <circle key={i} cx={(i % 15) * 140 - 20} cy={Math.floor(i / 15) * 140 + 20} r={8} fill="#fff" opacity={0.06} />) : null}
  </g>
);

// kertas foto berbingkai (polaroid / kilas balik)
export const Photo: React.FC<{x: number; y: number; w: number; h: number; r?: number; id: string; children?: React.ReactNode; caption?: string; sepia?: boolean}> = ({x, y, w, h, r = 0, id, children, caption, sepia}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
    {R(-w / 2 - 26, -h / 2 - 26, w + 52, h + (caption ? 110 : 52), '#f6f0e0', LW)}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3a2a2a" />
    <g clipPath={`url(#${id})`}>{children}{sepia ? <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a87a40" opacity={0.35} style={{mixBlendMode: 'multiply'}} /> : null}</g>
    {R(-w / 2, -h / 2, w, h, 'none', 3)}
    {caption ? <text x={0} y={h / 2 + 64} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={56} fill={OL}>{caption}</text> : null}
  </g>
);
