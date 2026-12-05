import React from 'react';
import {PROMPTS, TOASTS, ITEMS, EVENTS} from '../data/pilot';
import {lin, eased, easeOut, rnd, clamp} from '../lib/anim';
import {heroAt} from '../lib/paths';

export const UI_FONT = "Inter, 'DejaVu Sans', Arial, sans-serif";
export const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";

// ---------- HP / stamina (always full, always boring) ----------
const Bar: React.FC<{y: number; color: string; dark: string; label: string; icon: string}> = ({y, color, dark, label, icon}) => (
  <div style={{position: 'absolute', left: 40, top: y, display: 'flex', alignItems: 'center', gap: 12}}>
    <div style={{width: 40, height: 40, borderRadius: 10, background: 'rgba(10,10,18,0.75)', border: '3px solid #c9a96a', color, fontSize: 24, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI_FONT}}>{icon}</div>
    <div style={{width: 340, height: 26, background: 'rgba(10,10,18,0.75)', border: '3px solid #c9a96a', borderRadius: 6, padding: 3, boxSizing: 'border-box'}}>
      <div style={{width: '100%', height: '100%', background: `linear-gradient(${color}, ${dark})`, borderRadius: 3, boxShadow: 'inset 0 4px 0 rgba(255,255,255,0.35)'}} />
    </div>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#f3ead6', textShadow: '0 2px 0 #000'}}>{label}</div>
  </div>
);

export const Bars: React.FC = () => (
  <>
    <Bar y={34} color="#e8443a" dark="#9a1e18" label="100/100" icon="♥" />
    <Bar y={84} color="#5ad04a" dark="#2a8a24" label="100/100" icon="⚡" />
    <div style={{position: 'absolute', left: 40, top: 134, fontFamily: MONO, fontWeight: 700, fontSize: 18, color: '#c9a96a', textShadow: '0 2px 0 #000'}}>LV 1 · SHOPKEEPER · NO XP</div>
  </>
);

// ---------- minimap ----------
// Player arrow on the map (map px, relative to center) — moves a lot.
export const playerOnMap = (f: number): [number, number] => {
  if (f < 600) {
    const a = f * 0.034;
    const r = 78 + 16 * Math.sin(f * 0.05);
    return [Math.cos(a) * r + 10 * Math.sin(f * 0.13), Math.sin(a * 1.3) * r * 0.8];
  }
  if (f < 664) {
    const t = (f - 600) / 64;
    const start = playerOnMap(599);
    const end: [number, number] = [22, 4];
    return [start[0] + (end[0] - start[0]) * easeOut(t), start[1] + (end[1] - start[1]) * easeOut(t)];
  }
  if (f < 1240) {
    const h = heroAt(f);
    return [clamp((h.x - 850) / 30, -30, 30), clamp((h.z - 880) / 8, -14, 14)];
  }
  if (f < 1440) {
    const t = (f - 1240) / 120;
    return [20 + eased(t, 0, 1, 0, 140, easeOut), 2 - t * 30];
  }
  // night + after: far away, wandering at the edge
  const a = f * 0.02 + 1;
  return [Math.cos(a) * 96, Math.sin(a) * 96];
};

export const Minimap: React.FC<{f: number; night: boolean}> = ({f, night}) => {
  const [px, py] = playerOnMap(f);
  const [qx, qy] = playerOnMap(f + 2);
  const ang = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
  // NPC dot: static
  const R = 104;
  return (
    <div style={{position: 'absolute', right: 34, top: 30, width: R * 2 + 16, height: R * 2 + 46}}>
      <svg width={R * 2 + 16} height={R * 2 + 16} viewBox={`${-R - 8} ${-R - 8} ${R * 2 + 16} ${R * 2 + 16}`}>
        <defs>
          <clipPath id="mapClip">
            <circle r={R} />
          </clipPath>
        </defs>
        <circle r={R + 6} fill="#c9a96a" stroke="#2a1e10" strokeWidth={4} />
        <g clipPath="url(#mapClip)">
          <rect x={-R} y={-R} width={R * 2} height={R * 2} fill={night ? '#3a3a52' : '#e9dcb8'} />
          {/* roads */}
          <path d="M -120 10 H 120 M 22 -120 V 120 M -120 -60 L 120 60" stroke={night ? '#5a5a76' : '#c9b48a'} strokeWidth={10} fill="none" />
          {/* buildings */}
          {Array.from({length: 18}, (_, i) => (
            <rect key={i} x={-100 + rnd(i * 5) * 190} y={-100 + rnd(i * 9 + 2) * 190} width={14 + rnd(i) * 16} height={12 + rnd(i * 3) * 14} fill={night ? '#4a4a66' : '#b89a6a'} />
          ))}
          <circle cx={-50} cy={50} r={18} fill={night ? '#2a3a4a' : '#8ab7c9'} />
          {/* player arrow (gold) */}
          <g transform={`translate(${px} ${py}) rotate(${ang})`}>
            <path d="M 14 0 L -9 -10 L -4 0 L -9 10 Z" fill="#ffcc33" stroke="#3a2a00" strokeWidth={2.5} strokeLinejoin="round" />
          </g>
          {/* the NPC: white dot, never moves */}
          <circle r={7} fill="#ffffff" stroke="#2a1e10" strokeWidth={3} />
        </g>
        <circle r={R} fill="none" stroke="#2a1e10" strokeWidth={4} />
        <text x={0} y={-R + 18} textAnchor="middle" fontFamily={UI_FONT} fontWeight={900} fontSize={16} fill="#2a1e10">N</text>
      </svg>
      <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 17, color: '#f3ead6', textShadow: '0 2px 0 #000', marginTop: 2}}>MILLBROOK VILLAGE</div>
    </div>
  );
};

// ---------- [E] Talk prompt (flickers in) ----------
export const InteractPrompt: React.FC<{f: number}> = ({f}) => {
  const iv = PROMPTS.find(([a, b]) => f >= a && f < b);
  if (!iv) return null;
  const t = f - iv[0];
  if (t < 10 && rnd(Math.floor(f / 2) * 7.1) < 0.45) return null; // flicker in
  return (
    <div style={{position: 'absolute', right: 60, bottom: 196, display: 'flex', alignItems: 'center', gap: 14, fontFamily: UI_FONT, fontWeight: 900, fontSize: 34, color: '#fff', textShadow: '0 3px 0 #000'}}>
      <div style={{width: 54, height: 54, borderRadius: 10, background: '#f3ead6', color: '#1a1a22', border: '4px solid #1a1a22', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${12 + 8 * Math.sin(f / 5)}px #ffd75a`}}>E</div>
      Talk
    </div>
  );
};

// ---------- quest toast (slides in from the top) ----------
export const QuestToast: React.FC<{f: number}> = ({f}) => {
  const t = TOASTS.find((q) => f >= q.at && f < q.at + q.dur);
  if (!t) return null;
  const k = f - t.at;
  const y = Math.min(eased(k, 0, 10, -140, 160, easeOut), eased(k, t.dur - 10, t.dur, 160, -140));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, height: 104, background: 'linear-gradient(90deg, rgba(10,8,4,0) 0%, rgba(10,8,4,0.85) 25%, rgba(10,8,4,0.85) 75%, rgba(10,8,4,0) 100%)', borderTop: '3px solid rgba(232,184,74,0.8)', borderBottom: '3px solid rgba(232,184,74,0.8)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 6, color: '#e8b84a'}}>{t.kind}</div>
      <div style={{fontFamily: UI_FONT, fontWeight: 900, fontSize: 40, color: '#fff6dc', textShadow: '0 3px 0 #000'}}>{t.text}</div>
    </div>
  );
};

// ---------- item pickup labels (world-space positions converted by the caller) ----------
export const pickupLabels = (f: number) =>
  ITEMS.filter((it) => f >= it.at && f < it.at + 44).map((it) => ({...it, k: f - it.at, i: ITEMS.indexOf(it)}));

export const PickupLabel: React.FC<{x: number; y: number; k: number; label: string}> = ({x, y, k, label}) => (
  <div style={{position: 'absolute', left: x, top: y - k * 1.6, transform: `translateX(-50%) scale(${lin(k, 0, 4, 0.6, 1)})`, opacity: lin(k, 30, 44, 1, 0), fontFamily: UI_FONT, fontWeight: 900, fontSize: 30, color: '#9dff7a', whiteSpace: 'nowrap', textShadow: '-3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000, 0 3px 0 #000'}}>
    {label}
  </div>
);

export const hudVisible = (f: number) => f >= EVENTS.hudIn && f < EVENTS.fade[0] + 10;

