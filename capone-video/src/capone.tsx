// Al Capone – rig karakter gaya "kartun tebal" (koordinat desain sama dengan rig.tsx).
// Satu fungsi gambar, empat era: young (1917), boss (1929), prison (1934), old (1946).
import React from 'react';
import {R, Rig, P0, Pose, OL} from './rig';

// ---- palet tambahan (ramp 4 tingkat: gelap, bayangan, dasar, terang) ----
Object.assign(R, {
  skinC: ['#6e3b2c', '#b8775a', '#e3a983', '#f6cba8'], // kulit Italia, sedikit zaitun
  hairC: ['#0a0808', '#1c1614', '#2e2420', '#4a3a32'], // hitam-cokelat licin
  hairG: ['#4a4650', '#7e7a84', '#b3afb8', '#dcd9de'], // uban
  pearl: ['#5e5a58', '#9c9792', '#cdc8c0', '#efebe4'], // fedora abu mutiara
  suit: ['#120f1c', '#232036', '#36324f', '#56507a'], // jas biru tua arang
  tieC: ['#3e0a16', '#701828', '#9e2a3a', '#c85464'], // dasi sutra merah anggur
  vest: ['#0e0c10', '#1e1b24', '#302c38', '#4c4656'],
  denim: ['#22344c', '#3c5878', '#5f80a4', '#8eaccc'], // seragam Alcatraz
  slate: ['#2c3036', '#4a5058', '#6c737c', '#949ba4'], // celana penjara
  robe: ['#2c0c14', '#521826', '#7a2836', '#a0444e'], // jubah mandi marun
  pj: ['#5a6478', '#9aa4b8', '#d6dce8', '#f4f6fa'], // piyama
});

export type Era = 'young' | 'boss' | 'prison' | 'old';
const SCAR_FRESH = '#c63c34', SCAR_OLD = '#a5604e';

function face(r: Rig, era: Era) {
  const skin = 'skinC';
  const slim = era === 'young' ? 1 : era === 'prison' ? 0.4 : 0; // muda = wajah lebih ramping
  const jw = 17.2 - slim * 1.4; // lebar rahang
  // telinga
  for (const sx of [-1, 1]) r.circ('h', sx * 16.6, 31, 3.6, skin, 2);
  // wajah lebar, pipi tebal, dagu berlipat
  r.poly('h', [[-15, 11], [15, 11], [16.6, 26], [jw, 36], [14, 44], [7, 48.6], [0, 49.6], [-7, 48.6], [-14, 44], [-jw, 36], [-16.6, 26]], skin, 2, true);
  r.shade('h', [[9, 26], [16.6, 27], [jw, 36], [14, 44], [7, 48.6], [2, 49.4], [8, 44], [11, 36]], skin, 1, true); // bayangan kanan
  r.shade('h', [[-14, 32], [-10.5, 30.5], [-9.5, 38], [-13, 39]], skin, 3, true); // highlight pipi kiri
  if (era === 'boss') r.shade('h', [[-16, 11], [16, 11], [16.4, 21.5], [0, 23], [-16.4, 21.5]], skin, 1, true); // bayangan topi
  if (era === 'old') r.shade('h', [[-15, 38], [-9, 41], [-7, 47], [-12, 45]], skin, 1, true);
}

function hair(r: Rig, era: Era) {
  if (era === 'boss') {
    // hanya pelipis yang terlihat di bawah topi
    for (const sx of [-1, 1]) r.poly('h', [[sx * 16.6, 30], [sx * 16.9, 20], [sx * 13.5, 18], [sx * 13.8, 26]], 'hairC', 2);
    return;
  }
  const ramp = era === 'old' ? 'hairG' : 'hairC';
  if (era === 'prison') {
    // potongan pendek penjara, garis rambut mundur
    r.poly('h', [[-16.5, 27], [-16.6, 16], [-12, 8.5], [0, 6.4], [12, 8.5], [16.6, 16], [16.5, 27], [14.6, 20], [11, 14.6], [4, 13.4], [0, 14.6], [-4, 13.4], [-11, 14.6], [-14.6, 20]], ramp, 2, true);
    r.shade('h', [[8, 8], [16.6, 16], [16.5, 27], [14.6, 20], [12, 13]], ramp, 1);
    return;
  }
  // licin ke belakang, garis rambut berbentuk M (mundur di pelipis)
  r.poly('h', [[-16.8, 29], [-17.4, 17], [-12.6, 7.4], [-3, 4], [4, 4], [12.6, 7.4], [17.4, 17], [16.8, 29], [14.6, 21.5], [11.6, 15.6], [6.5, 14.2], [2.5, 15.6], [0, 14.4], [-2.5, 15.6], [-6.5, 14.2], [-11.6, 15.6], [-14.6, 21.5]], ramp, era === 'old' ? 1 : 2, true);
  r.shade('h', [[9, 6], [17.4, 17], [16.8, 29], [14.6, 21.5], [12, 12]], ramp, 1);
  r.shade('h', [[-11, 8], [-3, 6], [3, 6.2], [-2, 8.2], [-9.6, 10.6]], ramp, 3); // kilap minyak rambut
  if (era === 'young') r.shade('h', [[-7.4, 5.2], [-6.6, 5.0], [-8.6, 14.2], [-9.4, 14.4]], ramp, 1); // belahan samping
}

function hat(r: Rig) {
  // fedora abu mutiara, mahkota dengan lekukan tengah
  r.poly('h', [[-14.6, 16], [-14.2, 4], [-10, -2.2], [-3, -0.4], [0, 1.4], [3, -0.4], [10, -2.2], [14.2, 4], [14.6, 16]], 'pearl', 2, true);
  r.shade('h', [[6, -1.6], [10, -2.2], [14.2, 4], [14.6, 16], [8.5, 16], [9, 4]], 'pearl', 1, true);
  r.shade('h', [[-11, 1], [-7.5, -1.2], [-6.5, 7], [-10.5, 8.5]], 'pearl', 3, true);
  r.poly('h', [[-14.7, 10.6], [14.7, 10.6], [14.9, 16.2], [-14.9, 16.2]], 'vest', 2);
  r.poly('h', [[-27, 18.4], [-21, 14.6], [-8, 13.4], [8, 13.4], [21, 14.6], [27, 18.4], [21, 20.6], [8, 19.8], [-8, 19.8], [-21, 20.6]], 'pearl', 2, true);
  r.shade('h', [[10, 16.6], [21, 16.4], [27, 18.4], [21, 20.6], [10, 19.8]], 'pearl', 1, true);
}

function features(r: Rig, era: Era) {
  const sc = r.hs;
  const P = (x: number, y: number) => r.P('h', x, y);
  const out: React.ReactNode[] = [];
  const skinD = R.skinC[0], skinS = R.skinC[1];
  // hidung lebar dengan cuping
  const n1 = P(-0.6, 30.5), n2 = P(2.2, 36.4), n3 = P(-0.2, 37.6);
  out.push(<path key="nb" d={`M${n1[0]} ${n1[1]} Q${n2[0]} ${n2[1] - 1.4 * sc} ${n2[0]} ${n2[1]} Q${n2[0]} ${n3[1] + 0.4 * sc} ${n3[0]} ${n3[1]}`} stroke={OL} strokeWidth={0.85} fill="none" strokeLinecap="round" />);
  for (const sx of [-1, 1]) {
    const a = P(sx * 3.4, 36.2), b = P(sx * 1.4, 37.8);
    out.push(<path key={'nn' + sx} d={`M${a[0]} ${a[1]} Q${a[0]} ${b[1]} ${b[0]} ${b[1]}`} stroke={skinD} strokeWidth={0.8} fill="none" strokeLinecap="round" />);
    // lipatan pipi (nasolabial)
    const c = P(sx * 5.6, 37.6), d = P(sx * 7.4, 41), e = P(sx * 6.6, 44);
    out.push(<path key={'nl' + sx} d={`M${c[0]} ${c[1]} Q${d[0]} ${d[1]} ${e[0]} ${e[1]}`} stroke={skinS} strokeWidth={0.75} fill="none" strokeLinecap="round" />);
  }
  // bibir bawah penuh
  const lb = P(0, 43.4);
  out.push(<ellipse key="lip" cx={lb[0]} cy={lb[1]} rx={3.3 * sc} ry={1.15 * sc} fill={skinS} />);
  // dagu berlipat
  const ch1 = P(-5.2, 46.2), ch2 = P(0, 47.4), ch3 = P(5.2, 46.2);
  out.push(<path key="chin" d={`M${ch1[0]} ${ch1[1]} Q${ch2[0]} ${ch2[1] + 0.6} ${ch3[0]} ${ch3[1]}`} stroke={skinS} strokeWidth={0.75} fill="none" strokeLinecap="round" />);
  // BEKAS LUKA – pipi kiri tokoh (sisi kanan layar), tiga sayatan
  const col = era === 'young' ? SCAR_FRESH : SCAR_OLD;
  const cuts: [number, number, number, number][] = [[13.4, 28.4, 9.6, 39.6], [15.2, 32.2, 12, 42.6], [12.6, 44.6, 8.8, 48.4]];
  cuts.forEach(([x1, y1, x2, y2], i) => {
    const a = P(x1, y1), b = P(x2, y2);
    out.push(<path key={'sc' + i} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={col} strokeWidth={era === 'young' ? 1.15 : 0.95} strokeLinecap="round" />);
    out.push(<path key={'sh' + i} d={`M${a[0] - 0.55} ${a[1] + 0.2} L${b[0] - 0.55} ${b[1] + 0.2}`} stroke={R.skinC[3]} strokeWidth={0.45} strokeLinecap="round" opacity={0.8} />);
  });
  // kantung mata untuk era tua
  if (era === 'old' || era === 'prison')
    for (const sx of [-1, 1]) {
      const a = P(sx * 9.6, 34.4), b = P(sx * 6.8, 35.6), c = P(sx * 3.8, 34.4);
      out.push(<path key={'bag' + sx} d={`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`} stroke={skinS} strokeWidth={0.6} fill="none" />);
    }
  return out;
}

// mata kelopak berat + alis tebal (versi Capone dari sleepyEyes di rig.tsx)
function eyes(r: Rig, era: Era) {
  const p = r.pose, sc = r.hs, lw = 1.05, eyeY = 30.4, gap = 6.8, out: React.ReactNode[] = [];
  const browRamp = era === 'old' ? 'hairG' : 'hairC';
  for (const sx of [-1, 1]) {
    const [ex, ey] = r.P('h', sx * gap, eyeY);
    const rr = 4.0 * sc;
    const lid = Math.min(1, (era === 'old' ? 0.6 : 0.5) + 0.5 * p.blink);
    // bentuk almond tanpa garis lingkar (supaya tidak terbaca sebagai kacamata)
    const top = ey - rr * 0.95, bot = ey + rr * 0.72;
    out.push(<path key={'w' + sx} d={`M${ex - rr} ${ey} Q${ex} ${top - rr * 0.35} ${ex + rr} ${ey} Q${ex} ${bot + rr * 0.3} ${ex - rr} ${ey} Z`} fill="#fbf7f0" />);
    if (p.blink < 0.95) out.push(<circle key={'p' + sx} cx={ex + p.look[0] * 1.3 * sc - sx * 0.3 * sc} cy={ey + 0.35 * sc + p.look[1] * 0.6 * sc} r={1.75 * sc} fill="#1a120c" />);
    const lidY = top + (bot - top) * lid;
    out.push(<path key={'l' + sx} d={`M${ex - rr - 0.4} ${top - 2.2 * sc} L${ex + rr + 0.4} ${top - 2.2 * sc} L${ex + rr + 0.4} ${ey} Q${ex} ${lidY - 0.6 * sc} ${ex - rr - 0.4} ${ey} Z`} fill={R.skinC[2]} />);
    out.push(<path key={'ll' + sx} d={`M${ex - rr - 0.2} ${ey + 0.2} Q${ex} ${lidY - 0.6 * sc} ${ex + rr + 0.2} ${ey + 0.2}`} stroke={OL} strokeWidth={lw * 1.5} fill="none" strokeLinecap="round" />);
    out.push(<path key={'lo' + sx} d={`M${ex - rr * 0.7} ${bot - 0.2 * sc} Q${ex} ${bot + 0.6 * sc} ${ex + rr * 0.7} ${bot - 0.2 * sc}`} stroke={R.skinC[1]} strokeWidth={0.6} fill="none" strokeLinecap="round" />);
    // alis tebal, sedikit menurun ke luar
    const [bx, by] = r.P('h', sx * gap, eyeY - 6.2);
    const tilt = p.brow * 1.2;
    out.push(<path key={'b' + sx} d={`M${bx - sx * 4.8 * sc} ${by - 0.4 * sc - tilt * 0.3} Q${bx} ${by - 1.6 * sc} ${bx + sx * 4.6 * sc} ${by + 1.0 * sc + tilt}`} stroke={R[browRamp][0]} strokeWidth={2.8 * sc} strokeLinecap="round" fill="none" />);
  }
  return out;
}

function mouthLine(r: Rig) {
  const p = r.pose, sc = r.hs;
  const [mx, my] = r.P('h', 0, 41.6);
  const c = R.skinC[0];
  if (p.mouth === 'smile' || p.mouth === 'grin') return <path d={`M${mx - 3.6 * sc} ${my - 0.6 * sc} Q${mx} ${my + 1.6 * sc} ${mx + 3.6 * sc} ${my - 0.8 * sc}`} stroke={c} strokeWidth={1.1 * sc} fill="none" strokeLinecap="round" />;
  if (p.mouth === 'smirk') return <path d={`M${mx - 3.4 * sc} ${my + 0.2 * sc} Q${mx + 0.4 * sc} ${my + 0.9 * sc} ${mx + 3.8 * sc} ${my - 1.3 * sc}`} stroke={c} strokeWidth={1.1 * sc} fill="none" strokeLinecap="round" />;
  if (p.mouth === 'open') return <path d={`M${mx - 3 * sc} ${my - 0.4 * sc} Q${mx} ${my + 4 * sc} ${mx + 3 * sc} ${my - 0.6 * sc} Q${mx} ${my + 0.6 * sc} ${mx - 3 * sc} ${my - 0.4 * sc} Z`} fill="#4a1a22" stroke={OL} strokeWidth={0.9} />;
  return <path d={`M${mx - 3.4 * sc} ${my} Q${mx} ${my + 0.5 * sc} ${mx + 3.4 * sc} ${my - 0.2 * sc}`} stroke={c} strokeWidth={1.0 * sc} fill="none" strokeLinecap="round" />;
}

function legs(r: Rig, era: Era) {
  const pant = era === 'prison' ? 'slate' : era === 'old' ? 'pj' : era === 'young' ? 'vest' : 'suit';
  for (const sx of [-1, 1]) {
    const g = sx < 0 ? 'lL' : 'lR';
    r.limb(g, [[sx * 8, 104], [sx * 9.5, 145], [sx * 10.5, 183]], [18, 15.5, 14], pant);
    if (era === 'old') {
      // sandal rumah cokelat
      r.poly(g, [[sx * 18, 186], [sx * 3, 186], [sx * 2.6, 194], [sx * 3.4, 197], [sx * 21, 197], [sx * 22, 192]], 'brown', 2);
      r.shade(g, [[sx * 22, 193], [sx * 2.6, 193], [sx * 3, 197], [sx * 21, 197]], 'brown', 1);
      continue;
    }
    r.poly(g, [[sx * 19, 181], [sx * 2.5, 181], [sx * 1.8, 193], [sx * 3, 197], [sx * 22, 197], [sx * 23, 190]], 'shoe', 2);
    r.shade(g, [[sx * 23, 191], [sx * 2, 191], [sx * 2, 197], [sx * 23, 197]], 'shoe', 1);
    if (era === 'boss') {
      // spats putih – gaya flamboyan
      r.poly(g, [[sx * 15, 178], [sx * 4, 178], [sx * 3.4, 188], [sx * 17, 188], [sx * 18.5, 184]], 'shirt', 2);
      r.shade(g, [[sx * 18.5, 184], [sx * 12, 186], [sx * 17, 188]], 'shirt', 1);
    } else r.shade(g, [[sx * 17, 183], [sx * 9, 183], [sx * 13, 186]], 'shoe', 3);
  }
}

function torso(r: Rig, era: Era) {
  // leher tebal
  r.poly('t', [[-7.5, 40], [7.5, 40], [8, 56], [-8, 56]], 'skinC', 2);
  r.shade('t', [[-7.5, 40], [7.5, 40], [8, 46], [-8, 48]], 'skinC', 1);
  if (era === 'boss') {
    // jas double-breasted, badan kekar
    r.poly('t', [[-22, 54], [22, 54], [24, 80], [23.5, 114], [-23.5, 114], [-24, 80]], 'suit', 2);
    r.shade('t', [[12, 55], [22, 54], [24, 80], [23.5, 114], [13, 114]], 'suit', 1);
    for (let x = -21; x <= 21; x += 4.2) r.shade('t', [[x, 54], [x + 0.5, 54], [x + 0.5, 114], [x, 114]], 'suit', 3); // garis pinstripe
    r.poly('t', [[-7.5, 54], [7.5, 54], [0, 76]], 'shirt', 2);
    r.poly('t', [[-2.4, 55.5], [2.4, 55.5], [1.9, 59], [-1.9, 59]], 'tieC', 1);
    r.poly('t', [[-1.9, 58.6], [1.9, 58.6], [3.2, 72], [0, 76], [-3.2, 72]], 'tieC', 2);
    r.shade('t', [[0.5, 58.6], [1.9, 58.6], [3.2, 72], [0, 76]], 'tieC', 1);
    for (const sx of [-1, 1]) {
      // kerah lancip (peak lapel)
      r.poly('t', [[sx * 7.6, 53.6], [sx * 15, 54], [sx * 18.5, 60], [sx * 13, 63], [sx * 15.5, 66.5], [sx * 4, 84], [sx * 0.4, 76.5]], 'suit', sx < 0 ? 3 : 1);
      for (const y of [86, 96]) r.circ('t', sx * 6.2, y, 1.35, 'vest', 1, true);
    }
    // saputangan saku dada (kiri tokoh = kanan layar)
    r.poly('t', [[11.5, 70], [18.5, 70], [18.5, 72], [11.5, 72]], 'suit', 1);
    r.poly('t', [[12.5, 70.4], [14.2, 66.4], [15.6, 69], [17, 66.2], [18, 70.4]], 'white', 2);
    // bunga carnation di lubang kerah
    r.circ('t', -14.6, 62.6, 1.9, 'tieC', 3);
  } else if (era === 'young') {
    // kemeja putih lengan tergulung + rompi hitam (penjaga pintu bar)
    r.poly('t', [[-20, 54], [20, 54], [21, 80], [20, 106], [-20, 106], [-21, 80]], 'shirt', 2);
    r.shade('t', [[10, 55], [20, 54], [21, 80], [20, 106], [11, 106]], 'shirt', 1);
    r.poly('t', [[-6.5, 53.6], [0, 60], [6.5, 53.6], [4, 52], [-4, 52]], 'shirt', 3);
    for (const sx of [-1, 1]) {
      r.poly('t', [[sx * 20, 58], [sx * 6, 64], [sx * 2, 92], [sx * 1.4, 104], [sx * 20, 106], [sx * 21, 80]], 'vest', 2);
      if (sx > 0) r.shade('t', [[13, 60], [20, 58], [21, 80], [20, 106], [13, 105]], 'vest', 1);
      for (const y of [72, 82, 92]) r.circ('t', sx * 3.6, y, 1.1, 'gold', 2, true);
    }
    r.poly('t', [[-2.6, 53.6], [2.6, 53.6], [2.6, 57.4], [-2.6, 57.4]], 'vest', 1); // dasi kupu-kupu kecil
    r.poly('t', [[-6.6, 53.2], [-2.6, 55.5], [-6.6, 57.8]], 'vest', 1, false, true);
    r.poly('t', [[6.6, 53.2], [2.6, 55.5], [6.6, 57.8]], 'vest', 1, false, true);
  } else if (era === 'prison') {
    // kemeja chambray biru Alcatraz, nomor 85
    r.poly('t', [[-21, 54], [21, 54], [22.5, 80], [22, 106], [-22, 106], [-22.5, 80]], 'denim', 2);
    r.shade('t', [[11, 55], [21, 54], [22.5, 80], [22, 106], [12, 106]], 'denim', 1);
    r.poly('t', [[-7, 53.6], [0, 63], [7, 53.6], [10, 57], [0, 66], [-10, 57]], 'denim', 3);
    for (const y of [70, 80, 90, 100]) r.circ('t', 0, y, 0.95, 'white', 1, true);
    r.poly('t', [[-14.5, 66], [-5.5, 66], [-5.5, 74], [-14.5, 74]], 'white', 2);
    const [tx, ty] = r.P('t', -10, 72.6);
    r.detail(<text x={tx} y={ty} fontSize={6.6} fontFamily="Fredoka, sans-serif" fontWeight={700} textAnchor="middle" fill={OL}>85</text>);
  } else {
    // jubah mandi marun di atas piyama bergaris
    r.poly('t', [[-21, 54], [21, 54], [22.5, 80], [22, 106], [-22, 106], [-22.5, 80]], 'pj', 2);
    for (let x = -19; x <= 19; x += 4) r.shade('t', [[x, 54], [x + 1.3, 54], [x + 1.3, 106], [x, 106]], 'pj', 1);
    for (const sx of [-1, 1]) {
      r.poly('t', [[sx * 22, 54], [sx * 7, 54], [sx * 2, 90], [sx * 3, 132], [sx * 25, 132], [sx * 24.5, 80]], 'robe', 2);
      if (sx > 0) r.shade('t', [[15, 55], [22, 54], [24.5, 80], [25, 132], [17, 132]], 'robe', 1);
      r.poly('t', [[sx * 8.5, 54], [sx * 5, 54], [sx * 1, 90], [sx * 4.4, 90]], 'robe', 3);
    }
    r.poly('t', [[-22.5, 92], [22.5, 92], [22.5, 97], [-22.5, 97]], 'robe', 0);
    r.poly('t', [[-4, 95], [-10, 112], [-6.6, 113], [-1.6, 97]], 'robe', 0);
  }
}

function arms(r: Rig, era: Era) {
  const sleeve = era === 'boss' ? 'suit' : era === 'young' ? 'shirt' : era === 'prison' ? 'denim' : 'robe';
  for (const sx of [-1, 1]) {
    const a = sx < 0 ? 'aL' : 'aR', f = sx < 0 ? 'faL' : 'faR';
    r.limb(a, [[sx * 22, 58], [sx * 26, 82], [sx * 26.5, 86]], [14, 13, 12.5], sleeve);
    if (era === 'young') {
      // lengan digulung: siku kain, lengan bawah kulit
      r.limb(f, [[sx * 26.4, 84.5], [sx * 26.6, 89]], [14.5, 14.5], 'shirt');
      r.limb(f, [[sx * 26.6, 89], [sx * 27, 99]], [10, 9], 'skinC');
    } else {
      r.limb(f, [[sx * 26.4, 85], [sx * 26.8, 98]], [13, 12], sleeve);
      if (era === 'boss') r.limb(f, [[sx * 26.8, 97.5], [sx * 27, 100]], [10, 10], 'shirt');
    }
    r.circ(f, sx * 27, 103.4, 5.6, 'skinC', 2);
    r.shade(f, [[sx * 27 + 1, 100], [sx * 27 + 6, 103], [sx * 27 + 2, 109]], 'skinC', 1);
  }
  if (era === 'boss') {
    // cerutu di tangan kanan tokoh (kiri layar), cincin berlian di tangan kiri tokoh
    r.poly('faL', [[-29, 101.6], [-39.5, 99.6], [-40, 102.6], [-29.4, 104.6]], 'brown', 2);
    r.poly('faL', [[-38.2, 99.8], [-40.4, 99.4], [-40.8, 102.8], [-38.6, 103]], 'pearl', 2);
    r.circ('faL', -41.4, 101.2, 1.1, 'red', 3);
    r.circ('faR', 24.4, 106.2, 1.6, 'gold', 2);
    r.circ('faR', 24.4, 105.4, 1.15, 'white', 3, true);
  }
}

export function drawCapone(era: Era) {
  return (r: Rig) => {
    legs(r, era);
    torso(r, era);
    arms(r, era);
    face(r, era);
    hair(r, era);
    r.detail(<g>{eyes(r, era)}{features(r, era)}{mouthLine(r)}</g>);
    if (era === 'boss') hat(r);
  };
}

type CharProps = {era: Era; pose?: Partial<Pose>; uid: string; height?: number; hs?: number; ts?: number; ls?: number; style?: React.CSSProperties};
export const Capone: React.FC<CharProps> = ({era, pose = {}, uid, height = 600, hs = 1.0, ts = 0.86, ls = 0.72, style}) => {
  const r = new Rig({...P0, ...pose}, hs, ts, ls);
  drawCapone(era)(r);
  const vb = [-48, -6, 96, 206];
  return (
    <svg viewBox={vb.join(' ')} height={height} width={(height * vb[2]) / vb[3]} style={{overflow: 'visible', display: 'block', ...style}}>
      {r.render(uid)}
    </svg>
  );
};
