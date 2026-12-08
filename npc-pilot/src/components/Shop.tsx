import React from 'react';
import {ITEMS, DOOR_OPEN, EVENTS} from '../data/pilot';
import {lin, flicker, rnd, inRange} from '../lib/anim';
import {ShopItem} from './Items';
import {Villager, Guard, villagerOnLoop} from './BackgroundNpcs';

// Reusable backgrounds: shop interior (day/night), village street through the window,
// shop exterior at night, back room + the "free camera" cutaway.
const INK = '#24160c';

// ---------- shared bits ----------
const Torch: React.FC<{x: number; y: number; f: number; seed: number; night?: boolean}> = ({x, y, f, seed, night}) => {
  const fl = flicker(f, seed);
  return (
    <g>
      <circle cx={x} cy={y - 40} r={(night ? 260 : 170) * fl} fill="url(#torchGlow)" opacity={night ? 0.9 : 0.55} />
      <rect x={x - 8} y={y - 10} width={16} height={60} rx={4} fill="#4a3020" stroke={INK} strokeWidth={4} />
      <rect x={x - 22} y={y - 18} width={44} height={14} rx={4} fill="#3a2a1e" stroke={INK} strokeWidth={4} />
      <path d={`M ${x - 16} ${y - 18} Q ${x - 22 + 6 * Math.sin(f * 0.7 + seed)} ${y - 60 * fl} ${x} ${y - 82 * fl} Q ${x + 22 + 5 * Math.sin(f * 0.9 + seed)} ${y - 56 * fl} ${x + 16} ${y - 18} Z`} fill="#ff9a2e" stroke="#7a3a10" strokeWidth={3} />
      <path d={`M ${x - 8} ${y - 18} Q ${x - 6} ${y - 44 * fl} ${x} ${y - 56 * fl} Q ${x + 8} ${y - 40 * fl} ${x + 8} ${y - 18} Z`} fill="#ffe27a" />
    </g>
  );
};

export const SharedDefs: React.FC = () => (
  <defs>
    <radialGradient id="torchGlow">
      <stop offset="0" stopColor="#ffb860" stopOpacity={0.75} />
      <stop offset="0.5" stopColor="#ff9a40" stopOpacity={0.25} />
      <stop offset="1" stopColor="#ff9a40" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#8ecdf2" />
      <stop offset="1" stopColor="#ffe6b8" />
    </linearGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0d1230" />
      <stop offset="0.7" stopColor="#2a2350" />
      <stop offset="1" stopColor="#6a3040" />
    </linearGradient>
    <radialGradient id="fireGlow" cx="0.5" cy="1" r="0.8">
      <stop offset="0" stopColor="#ff7a2a" stopOpacity={0.95} />
      <stop offset="0.5" stopColor="#ff4a1a" stopOpacity={0.35} />
      <stop offset="1" stopColor="#ff4a1a" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="warmSpill" cx="0.5" cy="0" r="1">
      <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.7} />
      <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
    </radialGradient>
  </defs>
);

const Stars: React.FC<{x0: number; y0: number; w: number; h: number; n: number; f: number; seed?: number}> = ({x0, y0, w, h, n, f, seed = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <circle key={i} cx={x0 + rnd(i * 3 + seed) * w} cy={y0 + rnd(i * 7 + seed) * h} r={1 + rnd(i * 11 + seed) * 2.2} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />
    ))}
  </g>
);

// Dragon silhouette (flying, wings flapping). (x, y) = body center. s = scale.
export const Dragon: React.FC<{x: number; y: number; s: number; f: number; fill?: string}> = ({x, y, s, f, fill = '#0a0a14'}) => {
  const w = Math.sin(f * 0.35) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke="#ff8a3a" strokeWidth={5} strokeLinejoin="round">
      <path d={`M -40 0 Q -10 ${-90 - w} 30 ${-150 - w} Q 20 ${-70 - w * 0.5} 60 -10 Z`} />
      <path d="M -120 6 Q -60 -20 0 -6 Q 60 -18 110 -36 Q 140 -40 150 -24 Q 130 -18 120 -6 Q 60 18 0 18 Q -60 24 -120 6 Z" />
      <path d="M -120 6 Q -170 10 -200 40 Q -160 22 -122 18 Z" />
      <path d="M 150 -24 L 172 -30 L 150 -14 Z" />
      <path d={`M -30 4 Q 0 ${70 + w} 60 ${110 + w} Q 40 ${50 + w * 0.5} 50 6 Z`} opacity={0.85} />
    </g>
  );
};

// ---------- street through the window ----------
export const StreetView: React.FC<{f: number; night: boolean}> = ({f, night}) => {
  const v = villagerOnLoop(f, 1300, 522, 64, 14, 240);
  const bellT = f - EVENTS.bell[0];
  const ringing = night && inRange(f, EVENTS.bell[0], EVENTS.bell[1]);
  const bellRot = ringing ? Math.sin(bellT * 0.32) * 26 * lin(bellT, 0, 94, 1, 0.3) : 0;
  const dr = EVENTS.dragon;
  const dragonOn = night && inRange(f, dr[0], dr[1]);
  return (
    <g clipPath="url(#winClip)">
      <rect x={1170} y={230} width={360} height={340} fill={night ? 'url(#nightSky)' : 'url(#daySky)'} />
      {night && <Stars x0={1180} y0={240} w={340} h={140} n={22} f={f} />}
      {night && <circle cx={1480} cy={280} r={22} fill="#f4f0d8" />}
      {night && <ellipse cx={1200} cy={470} rx={190} ry={90} fill="url(#fireGlow)" opacity={0.8 + 0.2 * Math.sin(f / 6)} />}
      {/* far hills */}
      <path d="M 1170 440 Q 1260 400 1340 430 Q 1420 395 1530 425 L 1530 480 L 1170 480 Z" fill={night ? '#1e2040' : '#8fb37a'} />
      {/* houses across the street */}
      {[[1180, 410, 70], [1250, 420, 60], [1330, 405, 80]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={490 - y} fill={night ? '#2a2640' : '#e8d6b0'} stroke={INK} strokeWidth={3} />
          <path d={`M ${x - 6} ${y} L ${x + w / 2} ${y - 34} L ${x + w + 6} ${y} Z`} fill={night ? '#3a1f2a' : '#a8483a'} stroke={INK} strokeWidth={3} />
          <rect x={x + w / 2 - 9} y={y + 16} width={18} height={18} fill={night ? '#ffcf6a' : '#5a7a9a'} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {/* bell tower */}
      <rect x={1430} y={310} width={64} height={180} fill={night ? '#34304a' : '#c9b89a'} stroke={INK} strokeWidth={3} />
      <path d="M 1422 310 L 1462 262 L 1502 310 Z" fill={night ? '#3a1f2a' : '#7a4a3a'} stroke={INK} strokeWidth={3} />
      <rect x={1444} y={322} width={36} height={40} fill={night ? '#120f1e' : '#3a3040'} stroke={INK} strokeWidth={3} />
      <g transform={`rotate(${bellRot} 1462 326)`}>
        <path d="M 1450 352 Q 1450 330 1462 328 Q 1474 330 1474 352 Z" fill="#d8a83a" stroke={INK} strokeWidth={3} />
      </g>
      {ringing &&
        [0, 1, 2].map((k) => {
          const t = (bellT - k * 10 + 300) % 30;
          return <circle key={k} cx={1462} cy={342} r={10 + t * 3} fill="none" stroke="#ffe08a" strokeWidth={lin(t, 0, 30, 5, 0)} opacity={lin(t, 0, 30, 0.9, 0)} />;
        })}
      {/* cobbled ground */}
      <rect x={1170} y={488} width={360} height={90} fill={night ? '#2c2a38' : '#b8a58a'} />
      {Array.from({length: 14}, (_, i) => (
        <path key={i} d={`M ${1170 + i * 28} ${500 + (i % 2) * 14} h 18`} stroke={night ? '#1e1c28' : '#9a876c'} strokeWidth={4} />
      ))}
      {/* villager loop around the well: back edge drawn behind the well */}
      {v.behind && <Villager x={v.x} y={v.y} s={0.2} dir={v.dir} f={f} />}
      <ellipse cx={1300} cy={520} rx={34} ry={9} fill={night ? '#4a4658' : '#8a8a8a'} stroke={INK} strokeWidth={3} />
      <rect x={1266} y={502} width={68} height={20} fill={night ? '#5a566a' : '#a3a09a'} stroke={INK} strokeWidth={3} />
      <path d="M 1272 502 V 462 M 1328 502 V 462 M 1264 462 L 1300 446 L 1336 462 Z" stroke={INK} strokeWidth={4} fill={night ? '#3a1f2a' : '#8a4a3a'} />
      {!v.behind && <Villager x={v.x} y={v.y} s={0.2} dir={v.dir} f={f} />}
      {/* the guard, perfectly still */}
      <Guard x={1405} y={548} s={0.2} dir={-1} />
      {dragonOn && <Dragon x={lin(f, dr[0], dr[1], 1060, 1680)} y={360 + Math.sin(f / 9) * 10} s={0.72} f={f} />}
    </g>
  );
};

// ---------- shop interior: back layer (behind characters) ----------
export const ShopBack: React.FC<{f: number; night: boolean}> = ({f, night}) => {
  const doorOpen = DOOR_OPEN.find(([a, b]) => f >= a && f < b);
  const doorAmt = doorOpen ? Math.min(lin(f, doorOpen[0], doorOpen[0] + 6, 0, 1), lin(f, doorOpen[1] - 6, doorOpen[1], 1, 0)) : 0;
  const roarFlash = night && inRange(f, EVENTS.roar[0], EVENTS.roar[1]) ? lin(f, EVENTS.roar[0], EVENTS.roar[1], 0.6, 0) : 0;
  return (
    <g>
      <defs>
        <clipPath id="winClip">
          <rect x={1180} y={240} width={340} height={320} />
        </clipPath>
      </defs>
      {/* wall: planks */}
      <rect x={0} y={0} width={1920} height={780} fill="#7a5238" />
      {Array.from({length: 33}, (_, i) => (
        <path key={i} d={`M ${i * 60} 60 V 650`} stroke="#5e3e28" strokeWidth={5} />
      ))}
      {Array.from({length: 33}, (_, i) => (
        <circle key={i} cx={i * 60 + 30} cy={110 + (i % 3) * 170} r={3} fill="#4a3020" />
      ))}
      {/* stone base */}
      <rect x={0} y={640} width={1920} height={140} fill="#8a8378" />
      {Array.from({length: 26}, (_, i) => (
        <g key={i}>
          <rect x={i * 80 - (i % 2) * 40} y={640} width={80} height={70} fill="none" stroke="#5f594f" strokeWidth={4} />
          <rect x={i * 80 + 40 - (i % 2) * 40} y={710} width={80} height={70} fill="none" stroke="#5f594f" strokeWidth={4} />
        </g>
      ))}
      <rect x={0} y={626} width={1920} height={18} fill="#4a3020" />
      {/* ceiling beams */}
      <rect x={0} y={0} width={1920} height={64} fill="#3a2616" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={i * 300 + 40} y={50} width={60} height={34} fill="#2e1e12" stroke={INK} strokeWidth={4} />
      ))}
      {/* shop sign */}
      <g>
        <path d="M 700 64 V 140 M 1000 64 V 140" stroke="#3a2a1e" strokeWidth={5} />
        <rect x={640} y={138} width={420} height={70} rx={10} fill="#b07a44" stroke={INK} strokeWidth={6} />
        <text x={850} y={186} textAnchor="middle" fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={34} fill="#3a2010" letterSpacing={2}>BALDUR'S BLADES &amp; GOODS</text>
      </g>
      {/* "no refunds" placard */}
      <rect x={1050} y={420} width={110} height={70} rx={6} fill="#efe0bc" stroke={INK} strokeWidth={5} transform="rotate(4 1105 455)" />
      <text x={1105} y={450} textAnchor="middle" fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={18} fill="#7a2a1a" transform="rotate(4 1105 455)">NO</text>
      <text x={1105} y={472} textAnchor="middle" fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={18} fill="#7a2a1a" transform="rotate(4 1105 455)">REFUNDS</text>
      {/* window */}
      <StreetView f={f} night={night} />
      {roarFlash > 0 && <rect x={1180} y={240} width={340} height={320} fill="#ff7a2a" opacity={roarFlash} />}
      <rect x={1170} y={230} width={360} height={340} fill="none" stroke="#4a3020" strokeWidth={22} />
      <rect x={1170} y={230} width={360} height={340} fill="none" stroke={INK} strokeWidth={5} />
      <path d="M 1350 240 V 560 M 1180 400 H 1520" stroke="#4a3020" strokeWidth={14} />
      <rect x={1156} y={566} width={388} height={22} rx={4} fill="#5e3e28" stroke={INK} strokeWidth={5} />
      {/* door (back wall) */}
      <g>
        <path d="M 1680 780 V 470 Q 1770 400 1860 470 V 780 Z" fill={night ? '#151a30' : '#ffe9b8'} stroke={INK} strokeWidth={6} />
        {doorAmt > 0 && night && <rect x={1690} y={560} width={160} height={220} fill="#2a2350" />}
        <g transform={`translate(1860 0) scale(${1 - 0.78 * doorAmt} 1) translate(-1860 0)`}>
          <path d="M 1688 780 V 474 Q 1770 410 1852 474 V 780 Z" fill="#6a4228" stroke={INK} strokeWidth={6} />
          {[1712, 1744, 1776, 1808].map((x) => (
            <path key={x} d={`M ${x} 470 V 780`} stroke="#4e2e1a" strokeWidth={4} />
          ))}
          <path d="M 1688 540 H 1852 M 1688 700 H 1852" stroke="#2a1a10" strokeWidth={10} />
          <circle cx={1708} cy={630} r={9} fill="#d6a640" stroke={INK} strokeWidth={4} />
        </g>
        <path d="M 1670 780 V 466 Q 1770 384 1870 466 V 780" fill="none" stroke="#4a3020" strokeWidth={16} />
      </g>
      {/* torches */}
      <Torch x={620} y={330} f={f} seed={1} night={night} />
      <Torch x={1110} y={330} f={f} seed={4} night={night} />
      <Torch x={1600} y={330} f={f} seed={7} night={night} />
      {/* shelves */}
      <rect x={170} y={250} width={380} height={420} fill="#5a3a24" stroke={INK} strokeWidth={6} />
      {[360, 500, 640].map((y) => (
        <rect key={y} x={160} y={y} width={400} height={18} rx={3} fill="#9a6a40" stroke={INK} strokeWidth={5} />
      ))}
      <rect x={160} y={240} width={400} height={18} rx={3} fill="#9a6a40" stroke={INK} strokeWidth={5} />
      <rect x={160} y={240} width={22} height={440} fill="#7a5030" stroke={INK} strokeWidth={5} />
      <rect x={538} y={240} width={22} height={440} fill="#7a5030" stroke={INK} strokeWidth={5} />
      {/* items (each vanishes the moment the Hero grabs it) */}
      {[...ITEMS.filter((it) => it.kind === 'plate'), ...ITEMS.filter((it) => it.kind !== 'plate')].map((it) =>
        f < it.at ? <ShopItem key={it.id} kind={it.kind} x={it.x} y={it.y} /> : null,
      )}
      {/* floor */}
      <rect x={0} y={780} width={1920} height={300} fill="#8a6040" />
      {Array.from({length: 25}, (_, i) => {
        const xb = -600 + i * 130;
        const xt = 960 + (xb - 960) * 0.62;
        return <path key={i} d={`M ${xt} 780 L ${xb} 1080`} stroke="#6e4a30" strokeWidth={4} />;
      })}
      {[840, 920, 1010].map((y) => (
        <path key={y} d={`M 0 ${y} H 1920`} stroke="#6e4a30" strokeWidth={3} opacity={0.6} />
      ))}
      <rect x={0} y={776} width={1920} height={8} fill="#4a3020" />
      {/* rug in front of the counter */}
      <ellipse cx={1250} cy={985} rx={260} ry={46} fill="#8a2e2a" stroke={INK} strokeWidth={5} />
      <ellipse cx={1250} cy={985} rx={220} ry={32} fill="none" stroke="#d6a640" strokeWidth={4} strokeDasharray="14 10" />
    </g>
  );
};

// Counter (in front of Baldur when he stands behind it)
export const ShopCounter: React.FC<{f: number}> = ({f}) => (
  <g>
    <path d="M 560 660 L 1120 660 L 1140 692 L 540 692 Z" fill="#a8743f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={540} y={690} width={600} height={214} fill="#7a4e2c" stroke={INK} strokeWidth={6} />
    {[600, 750, 900, 1050].map((x) => (
      <rect key={x} x={x - 40} y={718} width={110} height={160} rx={8} fill="none" stroke="#5a3820" strokeWidth={6} />
    ))}
    {/* ledger + quill + shop bell */}
    <path d="M 620 662 L 700 650 L 780 662 L 700 670 Z" fill="#efe0bc" stroke={INK} strokeWidth={4} />
    <path d="M 700 652 V 668" stroke={INK} strokeWidth={3} />
    <path d="M 770 658 Q 800 610 830 590" stroke="#efe0bc" strokeWidth={6} />
    <path d="M 1046 662 Q 1046 636 1062 634 Q 1078 636 1078 662 Z" fill="#d8a83a" stroke={INK} strokeWidth={4} />
    <circle cx={1062} cy={630} r={5} fill="#d8a83a" stroke={INK} strokeWidth={3} />
    {/* little "for sale" sword on display */}
    <g transform="translate(910 662) rotate(-90)">
      <rect x={-4} y={-90} width={8} height={70} fill="#cfd6de" stroke={INK} strokeWidth={3} />
      <rect x={-14} y={-22} width={28} height={7} fill="#8a6a3a" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);

// The post / doorframe that Baldur walks into
export const ShopPost: React.FC = () => (
  <g>
    <rect x={1600} y={60} width={52} height={846} fill="#5e3e28" stroke={INK} strokeWidth={6} />
    <path d="M 1614 80 V 880 M 1636 80 V 880" stroke="#4a3020" strokeWidth={4} />
    <rect x={1588} y={872} width={76} height={34} rx={4} fill="#8a8378" stroke={INK} strokeWidth={6} />
  </g>
);

// Night overlay for the interior
export const NightOverlay: React.FC<{f: number}> = ({f}) => (
  <g style={{mixBlendMode: 'multiply'}}>
    {/* night tint everywhere except the window (the sky keeps its own colors) */}
    <path d="M -200 -200 H 2120 V 1280 H -200 Z M 1180 240 V 560 H 1520 V 240 Z" fillRule="evenodd" fill="#2e3470" opacity={0.78} />
    <rect x={1180} y={240} width={340} height={320} fill="#2e3470" opacity={0.25} />
  </g>
);
export const NightGlows: React.FC<{f: number}> = ({f}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[620, 1110, 1600].map((x, i) => (
      <circle key={x} cx={x} cy={300} r={300 * flicker(f, i * 3 + 1)} fill="url(#torchGlow)" opacity={0.5} />
    ))}
  </g>
);

// ---------- exterior at night ----------
export const ShopExterior: React.FC<{f: number}> = ({f}) => {
  const v = villagerOnLoop(f, 300, 905, 90, 24, 200);
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="url(#nightSky)" />
      <Stars x0={0} y0={0} w={1920} h={520} n={70} f={f} seed={5} />
      <circle cx={1640} cy={150} r={56} fill="#f4f0d8" />
      <circle cx={1622} cy={136} r={10} fill="#dcd6b8" />
      {/* the next village burning on the horizon */}
      <ellipse cx={250} cy={700} rx={420} ry={240} fill="url(#fireGlow)" opacity={0.75 + 0.15 * Math.sin(f / 5)} />
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={180 + k * 50 + Math.sin(f / 20 + k) * 20} cy={560 - ((f * 0.8 + k * 50) % 220)} r={40 + ((f * 0.8 + k * 50) % 220) * 0.25} fill="#3a2a3a" opacity={0.5 * lin((f * 0.8 + k * 50) % 220, 0, 220, 1, 0)} />
      ))}
      <path d="M -100 720 Q 200 640 500 700 Q 900 620 1300 690 Q 1700 640 2020 700 L 2020 820 L -100 820 Z" fill="#141630" />
      {/* street */}
      <rect x={-200} y={800} width={2320} height={400} fill="#26243a" />
      {Array.from({length: 40}, (_, i) => (
        <path key={i} d={`M ${(i * 97) % 2000 - 40} ${830 + ((i * 53) % 230)} h 34`} stroke="#1a1828" strokeWidth={5} />
      ))}
      {/* shop facade */}
      <path d="M 480 270 L 960 70 L 1440 270 Z" fill="#3a1f2a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={520} y={270} width={880} height={300} fill="#c9b48e" stroke={INK} strokeWidth={8} />
      {[520, 700, 880, 1040, 1220, 1400].map((x) => (
        <rect key={x} x={x - 12} y={270} width={24} height={300} fill="#3a2616" />
      ))}
      <path d="M 520 420 L 700 300 M 1220 300 L 1400 420" stroke="#3a2616" strokeWidth={20} />
      {[[580, 330], [1260, 330]].map(([x, y]) => (
        <rect key={x} x={x} y={y} width={100} height={110} fill="#ffcf6a" stroke={INK} strokeWidth={6} />
      ))}
      <rect x={520} y={570} width={880} height={340} fill="#7a7468" stroke={INK} strokeWidth={8} />
      {Array.from({length: 22}, (_, i) => (
        <rect key={i} x={520 + (i % 11) * 80 - (Math.floor(i / 11) % 2) * 40} y={590 + Math.floor(i / 11) * 140} width={80} height={70} fill="none" stroke="#5a554b" strokeWidth={4} />
      ))}
      <rect x={620} y={640} width={150} height={130} fill="#ffcf6a" stroke={INK} strokeWidth={6} />
      <rect x={1150} y={640} width={150} height={130} fill="#ffcf6a" stroke={INK} strokeWidth={6} />
      <path d="M 695 640 V 770 M 1225 640 V 770 M 620 705 H 770 M 1150 705 H 1300" stroke="#4a3020" strokeWidth={8} />
      {/* open door with warm light */}
      <path d="M 850 905 V 470 Q 960 400 1070 470 V 905 Z" fill="#ffcf7a" stroke={INK} strokeWidth={8} />
      <path d="M 850 905 L 1070 905 L 1240 1080 L 680 1080 Z" fill="url(#warmSpill)" opacity={0.8} />
      <path d="M 1070 905 V 470 L 1120 440 V 930 Z" fill="#6a4228" stroke={INK} strokeWidth={6} />
      {/* hanging sign */}
      <path d="M 1100 520 H 1260" stroke="#2a1a10" strokeWidth={10} />
      <g transform={`rotate(${Math.sin(f / 18) * 3} 1240 520)`}>
        <path d="M 1200 520 V 548 M 1280 520 V 548" stroke="#2a1a10" strokeWidth={5} />
        <rect x={1150} y={546} width={180} height={90} rx={10} fill="#b07a44" stroke={INK} strokeWidth={6} />
        <text x={1240} y={584} textAnchor="middle" fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={24} fill="#3a2010">BALDUR'S</text>
        <text x={1240} y={616} textAnchor="middle" fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={24} fill="#3a2010">BLADES</text>
      </g>
      {/* lantern */}
      <rect x={790} y={560} width={34} height={46} rx={6} fill="#ffcf6a" stroke={INK} strokeWidth={5} />
      <circle cx={807} cy={584} r={120 * flicker(f, 2)} fill="url(#torchGlow)" opacity={0.6} />
      {/* well + villager (still looping at night) */}
      {v.behind && <Villager x={v.x} y={v.y} s={0.62} dir={v.dir} f={f} />}
      <ellipse cx={300} cy={920} rx={110} ry={28} fill="#4a4658" stroke={INK} strokeWidth={6} />
      <rect x={190} y={860} width={220} height={60} fill="#5a566a" stroke={INK} strokeWidth={6} />
      <path d="M 210 860 V 730 M 390 860 V 730 M 180 740 L 300 690 L 420 740 Z" stroke={INK} strokeWidth={8} fill="#3a1f2a" />
      {!v.behind && <Villager x={v.x} y={v.y} s={0.62} dir={v.dir} f={f} />}
      {/* guard, still perfectly still */}
      <Guard x={1620} y={960} s={0.92} dir={-1} />
    </g>
  );
};

// ---------- back room ----------
export const BackRoom: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={0} y={0} width={1920} height={800} fill="#5a3c2a" />
    {Array.from({length: 33}, (_, i) => (
      <path key={i} d={`M ${i * 60} 0 V 800`} stroke="#46301f" strokeWidth={5} />
    ))}
    <rect x={0} y={0} width={1920} height={60} fill="#2e1e12" />
    <rect x={0} y={800} width={1920} height={280} fill="#6e4a30" />
    {Array.from({length: 16}, (_, i) => (
      <path key={i} d={`M ${i * 130 - 40} 800 L ${i * 150 - 200} 1080`} stroke="#5a3a24" strokeWidth={4} />
    ))}
    {/* small window with the moon */}
    <rect x={1360} y={230} width={220} height={190} fill="url(#nightSky)" stroke={INK} strokeWidth={8} />
    <circle cx={1520} cy={280} r={26} fill="#f4f0d8" />
    <path d="M 1470 230 V 420 M 1360 325 H 1580" stroke="#4a3020" strokeWidth={12} />
    {/* moonlight on the floor */}
    <path d="M 1360 420 L 1580 420 L 1700 900 L 1300 900 Z" fill="#a8b8ff" opacity={0.08} />
    {/* wardrobe */}
    <rect x={150} y={300} width={260} height={520} rx={8} fill="#6a4228" stroke={INK} strokeWidth={6} />
    <path d="M 280 300 V 820" stroke={INK} strokeWidth={5} />
    <circle cx={265} cy={560} r={8} fill="#d6a640" stroke={INK} strokeWidth={3} />
    <circle cx={295} cy={560} r={8} fill="#d6a640" stroke={INK} strokeWidth={3} />
    {/* bed: headboard, frame, mattress */}
    <rect x={530} y={520} width={46} height={300} rx={10} fill="#7a4e2c" stroke={INK} strokeWidth={6} />
    <rect x={1110} y={600} width={40} height={220} rx={10} fill="#7a4e2c" stroke={INK} strokeWidth={6} />
    <rect x={560} y={700} width={570} height={90} rx={12} fill="#7a4e2c" stroke={INK} strokeWidth={6} />
    <rect x={570} y={668} width={550} height={44} rx={16} fill="#e8dcc0" stroke={INK} strokeWidth={6} />
    <rect x={584} y={628} width={130} height={52} rx={22} fill="#f6efdc" stroke={INK} strokeWidth={6} />
    {/* nightstand + candle */}
    <rect x={1180} y={680} width={130} height={140} rx={6} fill="#6a4228" stroke={INK} strokeWidth={6} />
    <rect x={1232} y={630} width={22} height={50} fill="#f3e7c8" stroke={INK} strokeWidth={4} />
    <path d={`M 1243 630 Q ${1236 + Math.sin(f * 0.8) * 3} 612 1243 598 Q ${1252 + Math.sin(f * 0.6) * 3} 614 1243 630 Z`} fill="#ffb84a" />
    <circle cx={1243} cy={612} r={230 * flicker(f, 9)} fill="url(#torchGlow)" opacity={0.7} />
    {/* rug */}
    <ellipse cx={850} cy={930} rx={330} ry={56} fill="#2e5a6a" stroke={INK} strokeWidth={5} />
  </g>
);

// Blanket drawn over the sleeping Baldur
export const Blanket: React.FC = () => (
  <g>
    <path d="M 790 640 Q 800 600 860 596 L 1120 600 Q 1136 650 1124 712 L 790 712 Z" fill="#7a3a5a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 820 640 L 1110 640 M 820 676 L 1110 676" stroke="#5e2a44" strokeWidth={5} strokeDasharray="20 14" />
  </g>
);

// The building around the back room (seen when the free camera drifts out through the wall)
export const Cutaway: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-4000} y={-3000} width={10000} height={7000} fill="url(#nightSky)" />
    <Stars x0={-1600} y0={-1300} w={5000} h={900} n={120} f={f} seed={9} />
    <circle cx={2900} cy={-900} r={140} fill="#f4f0d8" />
    {/* ground */}
    <rect x={-4000} y={1300} width={10000} height={2000} fill="#1a1828" />
    {/* building: roof + facade */}
    <path d="M -1000 -560 L 960 -1320 L 2920 -560 Z" fill="#3a1f2a" stroke={INK} strokeWidth={16} strokeLinejoin="round" />
    <rect x={2300} y={-1180} width={130} height={420} fill="#4a3c3a" stroke={INK} strokeWidth={12} />
    {[0, 1, 2].map((k) => (
      <circle key={k} cx={2365 + Math.sin(f / 15 + k) * 30} cy={-1220 - ((f * 1.2 + k * 90) % 270)} r={50 + ((f * 1.2 + k * 90) % 270) * 0.3} fill="#4a4660" opacity={0.6 * lin((f * 1.2 + k * 90) % 270, 0, 270, 1, 0)} />
    ))}
    <path d="M -920 -560 H 2840 V 1300 H -920 Z M -30 -30 V 1110 H 1950 V -30 Z" fill="#6e6a64" fillRule="evenodd" stroke={INK} strokeWidth={14} />
    {/* stone blocks */}
    {Array.from({length: 120}, (_, i) => {
      const col = i % 15, row = Math.floor(i / 15);
      const x = -920 + col * 260 - (row % 2) * 130;
      const y = -560 + row * 232;
      if (x > -60 && x < 1960 && y > -60 && y < 1120) return null;
      return <rect key={i} x={x} y={y} width={260} height={232} fill="none" stroke="#55514b" strokeWidth={8} />;
    })}
    {/* section edge (wall thickness) */}
    <rect x={-30} y={-30} width={1980} height={1140} fill="none" stroke="#3e3a35" strokeWidth={60} />
    {/* other (dark) shop window + lit upstairs window */}
    <rect x={-760} y={200} width={480} height={380} fill="#1e2040" stroke={INK} strokeWidth={14} />
    <rect x={2160} y={-380} width={360} height={300} fill="#ffcf6a" stroke={INK} strokeWidth={14} />
    <path d="M 2340 -380 V -80 M 2160 -230 H 2520" stroke="#4a3020" strokeWidth={18} />
    <text x={-520} y={-300} textAnchor="middle" fontFamily="Inter, 'DejaVu Sans', sans-serif" fontWeight={900} fontSize={110} fill="#b07a44" stroke={INK} strokeWidth={10} paintOrder="stroke">BALDUR'S BLADES</text>
  </g>
);
