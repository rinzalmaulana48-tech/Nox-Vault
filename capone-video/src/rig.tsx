// Rig karakter 2D gaya "kartun tebal" (gaya 1) – port dari svgchars.py + sendi yang bisa dianimasikan.
import React from 'react';

type Ramp = [string, string, string, string];
export const R: Record<string, Ramp> = {
  skin: ['#7a3f3a', '#c97a62', '#f0b48e', '#ffd8b8'],
  skin2: ['#6e3a30', '#b8704f', '#e0a07a', '#f6c8a2'],
  hair: ['#08070f', '#1a1830', '#2d2a4e', '#4c4a80'],
  hairB: ['#1e120a', '#3a2414', '#5a3820', '#7c5232'],
  coat: ['#3a0c22', '#6e1634', '#9c2444', '#cf4a5c'],
  lining: ['#1c0612', '#320a1c', '#4a1028', '#621a34'],
  black: ['#0b0a10', '#1b1824', '#2c2838', '#463f58'],
  gold: ['#6b3a12', '#b8741e', '#eeb83c', '#fff0a6'],
  brown: ['#2e1a10', '#5a341e', '#83502c', '#a86c3c'],
  eye: ['#0e4a2c', '#1f8a4c', '#3fdc7a', '#b9ffd1'],
  white: ['#6a6278', '#bcb4c6', '#f1eee8', '#ffffff'],
  cream: ['#5e4838', '#b2926e', '#ead8b2', '#fff7e0'],
  red: ['#5a0c18', '#a61c2c', '#dc3440', '#ff7a6a'],
  shoe: ['#060509', '#14121b', '#262230', '#5c5672'],
  khaki: ['#4a3a22', '#8a7048', '#c2a56e', '#e6d3a0'],
  olive: ['#2a2a16', '#4e4a2a', '#706a3e', '#948c58'],
  shirt: ['#6e6a5e', '#bdb6a4', '#ece6d4', '#fffaf0'],
};

export const OL = '#2a1d2c';

const f2 = (n: number) => n.toFixed(2);
const catmull = (p: [number, number][]) => {
  const n = p.length;
  let d = `M${f2(p[0][0])} ${f2(p[0][1])} `;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p2[0])} ${f2(p2[1])} `;
  }
  return d + 'Z';
};
const polyd = (p: [number, number][]) => 'M' + p.map(([x, y]) => `${f2(x)} ${f2(y)}`).join(' L') + ' Z';
const circd = (x: number, y: number, r: number) => `M${f2(x - r)} ${f2(y)} a${f2(r)} ${f2(r)} 0 1 0 ${f2(2 * r)} 0 a${f2(r)} ${f2(r)} 0 1 0 ${f2(-2 * r)} 0 Z`;

export type Pose = {
  armL: number; armR: number; // + = ke luar
  foreL: number; foreR: number; // + = siku menekuk ke dalam/atas
  legL: number; legR: number; liftL: number; liftR: number;
  head: number; blink: number; look: [number, number];
  mouth: 'smirk' | 'neutral' | 'open' | 'smile' | 'grin';
  brow: number; // + = marah/serius
};
export const P0: Pose = {armL: 0, armR: 0, foreL: 0, foreR: 0, legL: 0, legR: 0, liftL: 0, liftR: 0, head: 0, blink: 0, look: [0, 0], mouth: 'neutral', brow: 0};

type Grp = {base: {d: string; fill: string}[]; shade: {d: string; fill: string; tone: number}[]; detail: React.ReactNode[]};

const rot = (x: number, y: number, px: number, py: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [px + (x - px) * c - (y - py) * s, py + (x - px) * s + (y - py) * c];
};

export class Rig {
  groups: Grp[] = [];
  g: Grp | null = null;
  key = 0;
  constructor(public pose: Pose, public hs = 1.0, public ts = 0.86, public ls = 0.72, public piv: Record<string, [number, number]> = {}) {}
  // ruang desain -> ruang gambar (pose + proporsi)
  P(grp: string, x: number, y: number): [number, number] {
    const p = this.pose, pv = this.piv;
    let base = grp;
    if (grp === 'faL' || grp === 'faR') {
      const L = grp === 'faL';
      [x, y] = rot(x, y, ...(pv[L ? 'eL' : 'eR'] || [L ? -26 : 26, 85]), L ? p.foreL : -p.foreR);
      grp = L ? 'aL' : 'aR';
    }
    if (grp === 'aL' || grp === 'aR') {
      const L = grp === 'aL';
      [x, y] = rot(x, y, ...(pv[L ? 'sL' : 'sR'] || [L ? -21 : 21, 58]), L ? p.armL : -p.armR);
      base = 't';
    }
    if (grp === 'lL' || grp === 'lR') {
      const L = grp === 'lL';
      const lift = L ? p.liftL : p.liftR;
      if (y > 104) y = 104 + (y - 104) * (1 - lift);
      [x, y] = rot(x, y, L ? -7 : 7, 104, L ? p.legL : -p.legR);
      base = 'l';
    }
    if (grp === 'h') [x, y] = rot(x, y, 0, 46, p.head);
    const hipY = 104, neckY = 46;
    if (base === 'l') return [x, hipY + (y - hipY) * this.ls];
    if (base === 't' || base === 'b') {
      if (y >= hipY) return [x, hipY + (y - hipY) * this.ls];
      return [x, hipY - (hipY - y) * this.ts];
    }
    const nY = hipY - (hipY - neckY) * this.ts;
    return [x * this.hs, nY + (y - neckY) * this.hs];
  }
  sc(grp: string) {
    return grp === 'h' ? this.hs : 1;
  }
  newg() {
    this.g = {base: [], shade: [], detail: []};
    this.groups.push(this.g);
    return this.g;
  }
  pts(grp: string, pts: [number, number][]) {
    return pts.map(([x, y]) => this.P(grp, x, y));
  }
  poly(grp: string, pts: [number, number][], ramp: string, tone = 2, smooth = false, same = false) {
    if (!same || !this.g) this.newg();
    const P = this.pts(grp, pts);
    this.g!.base.push({d: smooth ? catmull(P) : polyd(P), fill: R[ramp][tone]});
  }
  circ(grp: string, x: number, y: number, r: number, ramp: string, tone = 2, same = false) {
    if (!same || !this.g) this.newg();
    const [X, Y] = this.P(grp, x, y);
    this.g!.base.push({d: circd(X, Y, r * this.sc(grp)), fill: R[ramp][tone]});
  }
  shade(grp: string, pts: [number, number][], ramp: string, tone = 1, smooth = false) {
    const P = this.pts(grp, pts);
    this.g!.shade.push({d: smooth ? catmull(P) : polyd(P), fill: R[ramp][tone], tone});
  }
  detail(n: React.ReactNode) {
    this.g!.detail.push(<React.Fragment key={this.key++}>{n}</React.Fragment>);
  }
  limb(grp: string, pts: [number, number][], ws: number[], ramp: string) {
    this.newg();
    const L = [-1 / Math.SQRT2, -1 / Math.SQRT2];
    const n = pts.length, left: [number, number][] = [], right: [number, number][] = [], nrm: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      const tx = b[0] - a[0], ty = b[1] - a[1], ln = Math.hypot(tx, ty) || 1;
      const nv: [number, number] = [-ty / ln, tx / ln];
      nrm.push(nv);
      left.push([pts[i][0] + (nv[0] * ws[i]) / 2, pts[i][1] + (nv[1] * ws[i]) / 2]);
      right.push([pts[i][0] - (nv[0] * ws[i]) / 2, pts[i][1] - (nv[1] * ws[i]) / 2]);
    }
    this.g!.base.push({d: polyd(this.pts(grp, [...left, ...right.reverse()])), fill: R[ramp][2]});
    for (const i of [0, n - 1]) {
      const [X, Y] = this.P(grp, ...pts[i]);
      this.g!.base.push({d: circd(X, Y, (ws[i] / 2) * this.sc(grp)), fill: R[ramp][2]});
    }
    const sh: [number, number][] = [], shi: [number, number][] = [], hl: [number, number][] = [], hli: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const nv = nrm[i], side = nv[0] * L[0] + nv[1] * L[1] > 0 ? -1 : 1, p = pts[i];
      sh.push([p[0] + side * nv[0] * ws[i] * 0.65, p[1] + side * nv[1] * ws[i] * 0.65]);
      shi.push([p[0] + side * nv[0] * ws[i] * 0.05, p[1] + side * nv[1] * ws[i] * 0.05]);
      hl.push([p[0] - side * nv[0] * ws[i] * 0.65, p[1] - side * nv[1] * ws[i] * 0.65]);
      hli.push([p[0] - side * nv[0] * ws[i] * 0.28, p[1] - side * nv[1] * ws[i] * 0.28]);
    }
    this.shade(grp, [...sh, ...shi.reverse()], ramp, 1);
    this.shade(grp, [...hl, ...hli.reverse()], ramp, 3);
  }
  render(uid: string, ow = 1.35, olc = OL) {
    const defs: React.ReactNode[] = [], body: React.ReactNode[] = [];
    this.groups.forEach((g, gi) => {
      if (!g.base.length) {
        body.push(<g key={'d' + gi}>{g.detail}</g>);
        return;
      }
      const cid = `${uid}_c${gi}`;
      defs.push(
        <clipPath id={cid} key={cid}>
          {g.base.map((b, i) => <path key={i} d={b.d} />)}
        </clipPath>,
      );
      body.push(
        <g key={'g' + gi}>
          {ow > 0 && g.base.map((b, i) => <path key={'o' + i} d={b.d} fill={olc} stroke={olc} strokeWidth={2 * ow} strokeLinejoin="round" />)}
          {g.base.map((b, i) => <path key={'f' + i} d={b.d} fill={b.fill} />)}
          <g clipPath={`url(#${cid})`}>
            {g.shade.map((s, i) => <path key={'s' + i} d={s.d} fill={s.fill} opacity={s.tone < 2 ? 0.85 : 0.5} />)}
          </g>
          {g.detail}
        </g>,
      );
    });
    return (
      <>
        <defs>{defs}</defs>
        {body}
      </>
    );
  }
}

// ---------- wajah "sleepy" (gaya referensi) ----------
function sleepyEyes(r: Rig, eyeY: number, gap: number, skinRamp: string, browRamp: string, opts: {glasses?: boolean} = {}) {
  const p = r.pose, sc = r.hs, lw = 1.05;
  const out: React.ReactNode[] = [];
  for (const sx of [-1, 1]) {
    const [ex, ey] = r.P('h', sx * gap, eyeY);
    const rr = 4.3 * sc;
    const lid = Math.min(1, 0.5 + 0.5 * p.blink); // 0.5 = kelopak berat setengah
    out.push(<circle key={'w' + sx} cx={ex} cy={ey} r={rr} fill="#fff" stroke={OL} strokeWidth={lw} />);
    if (p.blink < 0.95) out.push(<circle key={'p' + sx} cx={ex + p.look[0] * 1.4 * sc - sx * 0.4 * sc} cy={ey + 0.6 * sc + p.look[1] * sc} r={1.7 * sc} fill="#14101c" />);
    const lidY = ey - rr + 2 * rr * lid;
    out.push(<path key={'l' + sx} d={`M${ex - rr - 0.3} ${ey - rr - 1} L${ex + rr + 0.3} ${ey - rr - 1} L${ex + rr + 0.3} ${lidY} Q${ex} ${lidY + 0.8 * sc} ${ex - rr - 0.3} ${lidY} Z`} fill={R[skinRamp][2]} clipPath="none" />);
    out.push(<path key={'ll' + sx} d={`M${ex - rr} ${lidY} Q${ex} ${lidY + 0.8 * sc} ${ex + rr} ${lidY}`} stroke={OL} strokeWidth={lw} fill="none" />);
    out.push(<circle key={'o' + sx} cx={ex} cy={ey} r={rr} fill="none" stroke={OL} strokeWidth={lw} />);
    const [bx, by] = r.P('h', sx * gap, eyeY - 6.4);
    const tilt = p.brow * 1.2;
    out.push(<path key={'b' + sx} d={`M${bx - sx * 4.4 * sc} ${by - 0.6 * sc - tilt * 0.3} L${bx + sx * 4.0 * sc} ${by + 0.4 * sc + tilt}`} stroke={R[browRamp][0]} strokeWidth={2.1 * sc} strokeLinecap="round" />);
    if (opts.glasses) out.push(<circle key={'g' + sx} cx={ex} cy={ey} r={rr + 1.6 * sc} fill="none" stroke="#3a2a20" strokeWidth={1.3} />);
  }
  if (opts.glasses) {
    const a = r.P('h', -gap + 5.9, eyeY), b = r.P('h', gap - 5.9, eyeY);
    out.push(<path key="br" d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${a[1] - 1.2} ${b[0]} ${b[1]}`} stroke="#3a2a20" strokeWidth={1.3} fill="none" />);
  }
  return out;
}

function mouth(r: Rig, y: number, skinRamp: string) {
  const p = r.pose, sc = r.hs;
  const [mx, my] = r.P('h', 0, y);
  const c = R[skinRamp][0];
  if (p.mouth === 'open')
    return <path d={`M${mx - 3 * sc} ${my - 0.4 * sc} Q${mx} ${my + 4 * sc} ${mx + 3 * sc} ${my - 0.6 * sc} Q${mx} ${my + 0.6 * sc} ${mx - 3 * sc} ${my - 0.4 * sc} Z`} fill="#4a1a22" stroke={OL} strokeWidth={0.9} />;
  if (p.mouth === 'grin')
    return <path d={`M${mx - 3.6 * sc} ${my - 0.8 * sc} Q${mx} ${my + 3.4 * sc} ${mx + 3.8 * sc} ${my - 1.4 * sc} Z`} fill="#fff" stroke={OL} strokeWidth={0.9} />;
  if (p.mouth === 'smile') return <path d={`M${mx - 3 * sc} ${my - 0.4 * sc} Q${mx} ${my + 1.8 * sc} ${mx + 3 * sc} ${my - 0.6 * sc}`} stroke={c} strokeWidth={1.1 * sc} fill="none" strokeLinecap="round" />;
  if (p.mouth === 'smirk') return <path d={`M${mx - 2.8 * sc} ${my + 0.2 * sc} Q${mx + 0.4 * sc} ${my + 0.8 * sc} ${mx + 3.2 * sc} ${my - 1.2 * sc}`} stroke={c} strokeWidth={1.1 * sc} fill="none" strokeLinecap="round" />;
  return <path d={`M${mx - 2.6 * sc} ${my} L${mx + 2.6 * sc} ${my - 0.2 * sc}`} stroke={c} strokeWidth={1.0 * sc} fill="none" strokeLinecap="round" />;
}

function nose(r: Rig, y: number) {
  const sc = r.hs;
  const [nx, ny] = r.P('h', 0, y);
  return <path d={`M${nx - 0.4 * sc} ${ny - 2.2 * sc} Q${nx + 1.8 * sc} ${ny + 0.2 * sc} ${nx - 0.8 * sc} ${ny + 0.8 * sc}`} stroke={OL} strokeWidth={0.85} fill="none" strokeLinecap="round" />;
}

// ================= NICHOLAS =================
export function drawNino(r: Rig) {
  r.poly('b', [[-14, 104], [14, 104], [20, 146], [-20, 146]], 'lining', 2);
  for (const sx of [-1, 1]) {
    const g = sx < 0 ? 'lL' : 'lR';
    r.limb(g, [[sx * 7, 104], [sx * 9, 145], [sx * 10, 184]], [16, 14, 12.5], 'black');
    r.poly(g, [[sx * 18, 181], [sx * 2.5, 181], [sx * 1.8, 193], [sx * 3, 197], [sx * 21, 197], [sx * 22, 190]], 'shoe', 2);
    r.shade(g, [[sx * 22, 191], [sx * 2, 191], [sx * 2, 197], [sx * 22, 197]], 'shoe', 1);
    r.shade(g, [[sx * 16, 183], [sx * 8, 183], [sx * 12, 186]], 'shoe', 3);
  }
  r.poly('t', [[-12, 54], [12, 54], [11, 102], [-11, 102]], 'black', 2);
  r.shade('t', [[5, 56], [12, 54], [11, 102], [5, 102]], 'black', 1);
  r.poly('t', [[-4.5, 40], [4.5, 40], [4.5, 56], [-4.5, 56]], 'skin', 2);
  r.shade('t', [[-4.5, 40], [4.5, 40], [4.5, 45], [-4.5, 47]], 'skin', 1);
  r.poly('t', [[-6, 53], [6, 53], [0, 67]], 'skin', 2);
  r.circ('t', 0, 63, 1.6, 'gold', 2);
  r.poly('t', [[-11, 97.5], [11, 97.5], [11, 104], [-11, 104]], 'brown', 2);
  r.poly('t', [[-3.2, 97], [3.2, 97], [3.2, 104.5], [-3.2, 104.5]], 'gold', 2);
  for (const sx of [-1, 1]) {
    r.poly('t', [[sx * 22, 54], [sx * 7, 54], [sx * 9, 80], [sx * 11, 104], [sx * 13, 146], [sx * 27, 148], [sx * 25, 110], [sx * 24, 80]], 'coat', 2);
    if (sx > 0) r.shade('t', [[17, 54], [22, 54], [24, 80], [25, 110], [27, 148], [19, 148], [18, 100]], 'coat', 1);
    else {
      r.shade('t', [[-20, 58], [-16, 57], [-18, 98], [-22, 102]], 'coat', 3);
      r.shade('t', [[-12, 122], [-13, 146], [-17, 147], [-16, 124]], 'coat', 1);
    }
    for (const y of [62, 72, 82]) r.circ('t', sx * (8 + (y - 62) * 0.05), y, 1.5, 'gold', 2, true);
  }
  for (const sx of [-1, 1]) {
    r.poly('t', [[sx * 22, 57], [sx * 23.5, 33], [sx * 10, 37.5], [sx * 7, 54]], 'coat', sx < 0 ? 3 : 2);
    if (sx > 0) r.shade('t', [[17, 35], [23.5, 33], [22, 57], [18, 57]], 'coat', 1);
  }
  for (const sx of [-1, 1]) {
    const a = sx < 0 ? 'aL' : 'aR', f = sx < 0 ? 'faL' : 'faR';
    r.limb(a, [[sx * 21, 58], [sx * 26, 82], [sx * 26.5, 86]], [12.5, 12, 12], 'coat');
    r.limb(f, [[sx * 26.4, 85.5], [sx * 26.6, 89.5]], [14, 14], 'coat');
    r.limb(f, [[sx * 26.6, 89], [sx * 27, 99]], [8, 7.5], 'skin');
    r.limb(f, [[sx * 27, 100], [sx * 27.2, 104.5]], [11.5, 11.5], 'black');
    r.circ(f, sx * 27.2, 101, 1.2, 'gold', 2, true);
  }
  for (const sx of [-1, 1]) r.circ('h', sx * 15.5, 32, 3.4, 'skin', 2);
  r.poly('h', [[-14, 21], [14, 21], [15.5, 33], [11, 43], [4, 47.5], [-4, 47.5], [-11, 43], [-15.5, 33]], 'skin', 2, true);
  r.shade('h', [[8, 28], [16, 33], [11, 44], [4, 48], [7, 40]], 'skin', 1, true);
  r.poly('h', [[-17, 35.5], [-15.2, 38.5], [-17, 41.5], [-18.8, 38.5]], 'gold', 2);
  r.poly('h', [[-18, 34], [-22, 22], [-27.5, 16], [-19, 13], [-22.5, 2.5], [-11, 7], [-8, -3.5], [0, 5], [8, -3.5], [11, 7], [22.5, 2.5], [19, 13], [27.5, 16], [22, 22], [18, 34], [15, 24], [11, 27.5], [8, 21], [4, 27], [0, 21], [-4, 27], [-8, 21], [-11, 27.5], [-15, 24]], 'hair', 2);
  r.shade('h', [[12, 10], [22.5, 2.5], [19, 13], [27.5, 16], [22, 22], [18, 34], [15, 24], [14, 16]], 'hair', 1);
  r.shade('h', [[-18, 14], [-8, 9], [2, 8], [10, 10], [9, 12.5], [2, 11.2], [-8, 12.2], [-17, 17]], 'hair', 3);
  r.detail(<g>{sleepyEyes(r, 31.5, 6.5, 'skin', 'hair')}{nose(r, 37)}{mouth(r, 41, 'skin')}</g>);
}

// ================= EDWARD (desain baru, arkeolog 1981) =================
export function drawEdward(r: Rig) {
  for (const sx of [-1, 1]) {
    const g = sx < 0 ? 'lL' : 'lR';
    r.limb(g, [[sx * 7, 104], [sx * 8.5, 145], [sx * 9.5, 182]], [16, 14, 13], 'khaki');
    r.poly(g, [[sx * 18, 178], [sx * 3, 178], [sx * 2.4, 193], [sx * 3, 197], [sx * 21, 197], [sx * 22, 189]], 'brown', 1);
    r.shade(g, [[sx * 22, 192], [sx * 2, 192], [sx * 2, 197], [sx * 22, 197]], 'brown', 0);
  }
  r.poly('t', [[-19, 54], [19, 54], [18, 104], [-18, 104]], 'shirt', 2);
  r.shade('t', [[8, 56], [19, 54], [18, 104], [9, 104]], 'shirt', 1);
  for (const sx of [-1, 1]) {
    r.poly('t', [[sx * 21, 54], [sx * 7, 56], [sx * 6, 104], [sx * 19, 104]], 'olive', 2);
    if (sx > 0) r.shade('t', [[14, 55], [21, 54], [19, 104], [13, 104]], 'olive', 1);
    r.poly('t', [[sx * 9, 70], [sx * 17, 70], [sx * 17, 80], [sx * 9, 80]], 'olive', 1);
    r.poly('t', [[sx * 9, 86], [sx * 17, 86], [sx * 17, 97], [sx * 9, 97]], 'olive', 1);
  }
  r.poly('t', [[-4.5, 40], [4.5, 40], [4.5, 56], [-4.5, 56]], 'skin2', 2);
  r.poly('t', [[-7, 52], [7, 52], [0, 62]], 'skin2', 2);
  r.poly('t', [[-9, 50], [-3, 49], [0, 58], [3, 49], [9, 50], [5, 56], [0, 60], [-5, 56]], 'red', 2);
  r.poly('t', [[-19, 101], [19, 101], [19, 106], [-19, 106]], 'brown', 2);
  r.poly('t', [[-17, 54], [-12, 53], [16, 100], [11, 103]], 'brown', 1);
  for (const sx of [-1, 1]) {
    const a = sx < 0 ? 'aL' : 'aR', f = sx < 0 ? 'faL' : 'faR';
    r.limb(a, [[sx * 21, 58], [sx * 25, 82], [sx * 25.5, 86]], [12.5, 12, 12], 'khaki');
    r.limb(f, [[sx * 25.4, 85], [sx * 25.6, 89]], [13.5, 13.5], 'khaki');
    r.limb(f, [[sx * 25.6, 89], [sx * 26, 100]], [8, 7.5], 'skin2');
    r.circ(f, sx * 26, 102.5, 5.2, 'skin2', 2);
  }
  for (const sx of [-1, 1]) r.circ('h', sx * 15.5, 32, 3.4, 'skin2', 2);
  r.poly('h', [[-14, 12], [14, 12], [15.5, 33], [11, 43], [4, 47.5], [-4, 47.5], [-11, 43], [-15.5, 33]], 'skin2', 2, true);
  r.shade('h', [[8, 28], [16, 33], [11, 44], [4, 48], [7, 40]], 'skin2', 1, true);
  // janggut pendek
  r.poly('h', [[-14.5, 34], [-11, 42], [-4, 47.8], [4, 47.8], [11, 42], [14.5, 34], [12, 41], [7, 44.5], [0, 45], [-7, 44.5], [-12, 41]], 'hairB', 1, true);
  r.poly('h', [[-5, 39.8], [0, 38.6], [5, 39.8], [4, 41.2], [0, 40.4], [-4, 41.2]], 'hairB', 1, true);
  // rambut rapi belah samping
  r.poly('h', [[-16, 30], [-17, 18], [-12, 9], [-2, 5], [10, 6], [16, 12], [17, 24], [15, 24], [13, 16], [4, 13], [-6, 15], [-12, 20], [-13, 30]], 'hairB', 2, true);
  r.shade('h', [[8, 7], [16, 12], [17, 24], [15, 24], [13, 15]], 'hairB', 1);
  r.shade('h', [[-12, 11], [-4, 7], [4, 7.2], [-2, 9.4], [-10, 13.4]], 'hairB', 3);
  r.detail(<g>{sleepyEyes(r, 31.5, 6.5, 'skin2', 'hairB', {glasses: true})}{nose(r, 37)}</g>);
}

// ================= THE JOKER =================
export function drawJoker(r: Rig) {
  const trim = (grp: string, pts: [number, number][], inset = 0.84) => {
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    r.poly(grp, pts, 'gold', 2);
    const inner = pts.map(([x, y]) => [cx + (x - cx) * inset, cy + (y - cy) * inset] as [number, number]);
    r.detail(<path d={polyd(r.pts(grp, inner))} fill={R.coat[2]} />);
  };
  trim('b', [[-24, 96], [24, 96], [34, 140], [24, 132], [20, 160], [10, 140], [0, 166], [-10, 140], [-20, 160], [-24, 132], [-34, 140]]);
  for (const sx of [-1, 1]) {
    const g = sx < 0 ? 'lL' : 'lR';
    r.limb(g, [[sx * 8, 104], [sx * 11, 140], [sx * 13, 168]], [16, 13, 11], 'cream');
    r.poly(g, [[sx * 11, 135], [sx * 15.5, 141], [sx * 11, 147], [sx * 6.5, 141]], 'gold', 2);
    r.poly(g, [[sx * 20, 163], [sx * 6, 163], [sx * 6, 180], [sx * 14, 190], [sx * 28, 195], [sx * 22, 183]], 'coat', 2);
    r.shade(g, [[sx * 20, 163], [sx * 6, 163], [sx * 6, 167.5], [sx * 20, 167.5]], 'gold', 2);
    r.circ(g, sx * 28.5, 195, 2.2, 'gold', 2);
  }
  r.poly('t', [[-20, 52], [20, 52], [15, 78], [10, 100], [-10, 100], [-15, 78]], 'black', 2);
  r.shade('t', [[8, 54], [20, 52], [15, 78], [10, 100], [5, 100], [9, 78]], 'black', 1);
  const gl: [[number, number], [number, number]][] = [[[0, 75], [0, 98]], [[-8, 81], [8, 81]], [[-8, 89], [8, 89]]];
  r.detail(<g>{gl.map(([a, b], i) => { const A = r.P('t', ...a), B = r.P('t', ...b); return <path key={i} d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`} stroke={R.gold[2]} strokeWidth={1.3} strokeLinecap="round" />; })}</g>);
  trim('t', [[-17, 52], [17, 52], [14, 65], [0, 73], [-14, 65]], 0.8);
  const [cx, cy] = r.P('t', 0, 61);
  r.detail(<g><circle cx={cx} cy={cy} r={3.8} fill={R.gold[2]} /><circle cx={cx + 1.4} cy={cy - 0.8} r={3.0} fill={R.coat[2]} /></g>);
  ([[-15, 'black'], [-7, 'red'], [1, 'red'], [9, 'black']] as [number, string][]).forEach(([x, c]) => {
    r.poly('t', [[x, 96], [x + 7, 96], [x + 7, 109.5], [x, 109.5]], 'cream', 2);
    const [X, Y] = r.P('t', x + 3.5, 102.7);
    r.detail(<path d={`M${X} ${Y - 2.2} L${X + 1.6} ${Y} L${X} ${Y + 2.2} L${X - 1.6} ${Y} Z`} fill={R[c][2]} />);
  });
  for (const sx of [-1, 1]) {
    const a = sx < 0 ? 'aL' : 'aR', f = sx < 0 ? 'faL' : 'faR';
    r.limb(a, [[sx * 22, 58], [sx * 29, 80]], [15, 13], 'black');
    r.limb(f, [[sx * 29, 80], [sx * 27, 97]], [12, 10], 'cream');
    r.limb(f, [[sx * 28, 91.5], [sx * 27.5, 97]], [13, 13], 'coat');
    r.circ(f, sx * 27, 102.5, 6.2, 'white', 2);
    const [X, Y] = r.P(f, sx * 27, 102.5);
    r.detail(<circle cx={X} cy={Y} r={1.6} fill={R.red[2]} />);
  }
  for (const sx of [-1, 1]) trim('t', [[sx * 30, 62], [sx * 32.5, 46.5], [sx * 19, 42.5], [sx * 8, 50], [sx * 17, 60]], 0.78);
  r.poly('h', [[-13, 20], [13, 20], [15, 30], [12, 41], [5, 47.5], [-5, 47.5], [-12, 41], [-15, 30]], 'white', 2, true);
  r.shade('h', [[8, 21], [14, 22], [15, 30], [12, 41], [6, 47], [9, 32]], 'white', 1, true);
  const sc = r.hs, out: React.ReactNode[] = [];
  for (const sx of [-1, 1]) {
    out.push(<path key={'s' + sx} d={catmull(r.pts('h', ([[11, 27], [3, 25.8], [3.8, 32.4], [10.2, 32.2]] as [number, number][]).map(([a, b]) => [sx * a, b] as [number, number])))} fill="#0c0a12" />);
    const [ex, ey] = r.P('h', sx * 7, 29.6);
    out.push(<ellipse key={'g' + sx} cx={ex} cy={ey} rx={3.6 * sc} ry={2.6 * sc} fill={R.eye[2]} opacity={0.35} />);
    out.push(<ellipse key={'e' + sx} cx={ex} cy={ey} rx={2.4 * sc} ry={1.5 * sc} fill={R.eye[3]} />);
  }
  const m = r.pts('h', [[-11.5, 35.4], [0, 36.4], [11.5, 35.4], [8, 43.2], [0, 44.4], [-8, 43.2]]);
  out.push(<path key="m" d={catmull(m)} fill="#0c0a12" />);
  const t1 = r.P('h', -9.2, 36.2), t2 = r.P('h', 9.2, 36.2), th = 2.8 * sc;
  out.push(<path key="t" d={`M${t1[0]} ${t1[1]} Q${(t1[0] + t2[0]) / 2} ${t1[1] + 1.2 * sc} ${t2[0]} ${t2[1]} L${t2[0] - 0.6} ${t2[1] + th} Q${(t1[0] + t2[0]) / 2} ${t1[1] + th + 1.4 * sc} ${t1[0] + 0.6} ${t1[1] + th} Z`} fill="#fff" />);
  [-5.4, -1.8, 1.8, 5.4].forEach((x, i) => { const a = r.P('h', x, 36.3); out.push(<path key={'tt' + i} d={`M${a[0]} ${a[1]} L${a[0]} ${a[1] + th + 0.6}`} stroke="#0c0a12" strokeWidth={0.7} />); });
  r.detail(<g>{out}</g>);
  r.poly('h', [[-15, 16.5], [15, 16.5], [15.5, 22.5], [-15.5, 22.5]], 'gold', 2);
  r.poly('h', [[-14, 18], [-9, 7], [0, 5], [9, 7], [14, 18]], 'coat', 2, true);
  r.shade('h', [[4, 6], [9, 7], [14, 18], [8, 18]], 'coat', 1);
  const lp: [number, number][] = [[-12, 12], [-22, 2], [-36, 0.5], [-43, 10.5], [-37, 14], [-30, 8], [-20, 16]];
  r.poly('h', lp, 'coat', 2, true);
  r.poly('h', lp.map(([x, y]) => [-x, y] as [number, number]), 'cream', 2, true);
  r.poly('h', [[-5, 8], [5, 8], [8.5, -6], [11.5, -16.5], [5, -14], [1, -8], [-3, -2]], 'cream', 2, true);
  for (const [bx, by] of [[-43.5, 12.5], [43.5, 12.5], [11.8, -18.5]]) r.circ('h', bx, by, 3.6, 'gold', 2);
}

// ---------- komponen React ----------
type CharProps = {pose?: Partial<Pose>; uid: string; height?: number; hs?: number; ts?: number; ls?: number; style?: React.CSSProperties};
const make = (draw: (r: Rig) => void, vb: [number, number, number, number]) =>
  ({pose = {}, uid, height = 600, hs = 1.0, ts = 0.86, ls = 0.72, style}: CharProps) => {
    const r = new Rig({...P0, ...pose}, hs, ts, ls);
    draw(r);
    const [x, y, w, h] = vb;
    return (
      <svg viewBox={`${x} ${y} ${w} ${h}`} height={height} width={(height * w) / h} style={{overflow: 'visible', display: 'block', ...style}}>
        {r.render(uid)}
      </svg>
    );
  };
export const Nino = make(drawNino, [-45, 2, 90, 172]);
export const Edward = make(drawEdward, [-45, 2, 90, 172]);
export const Joker = make(drawJoker, [-55, -18, 110, 192]);
