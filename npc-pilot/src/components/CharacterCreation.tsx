import React from 'react';
import {AbsoluteFill} from 'remotion';
import {lin} from '../lib/anim';
import {EVENTS} from '../data/pilot';
import {BaldurBody} from './Baldur';
import {UI_FONT, MONO} from './GameUI';

// Fake "character creation" flash at the start of the pilot.
const ROWS: [string, string][] = [
  ['NAME', 'Baldur'],
  ['CLASS', 'Shopkeeper'],
  ['COURAGE', '■□□□□□□□□□'],
  ['FREE WILL', '[ LOCKED ]'],
  ['DIALOGUE LINES', '1'],
  ['RESPAWN', 'Daily, 6:00 AM'],
];

export const CharacterCreation: React.FC<{f: number; from: number}> = ({f, from}) => {
  const k = f - from;
  const confirm = EVENTS.creationConfirm;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2a2440 0%, #0a0810 70%)', opacity: lin(k, 0, 6, 0, 1)}}>
      <div style={{position: 'absolute', top: 90, width: '100%', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, letterSpacing: 10, color: '#e8b84a'}}>CREATE YOUR CHARACTER</div>
      {/* portrait */}
      <div style={{position: 'absolute', left: 330, top: 220, width: 520, height: 640, border: '3px solid #c9a96a', borderRadius: 16, background: 'rgba(255,255,255,0.04)', overflow: 'hidden'}}>
        <svg width={520} height={640} viewBox="-260 -560 520 640">
          <ellipse cx={0} cy={20} rx={170} ry={26} fill="rgba(232,184,74,0.25)" />
          <g transform={`rotate(${Math.floor(k / 8) % 2 ? 0 : 0})`}>
            <BaldurBody mode="idle" f={f} local={k} dir={1} face={(Math.floor(k / 14) % 3) - 1 as -1 | 0 | 1} />
          </g>
        </svg>
      </div>
      {/* sliders */}
      <div style={{position: 'absolute', left: 920, top: 240, width: 680}}>
        {ROWS.map(([label, value], i) => {
          const show = k >= 4 + i * 6;
          return (
            <div key={label} style={{display: 'flex', justifyContent: 'space-between', padding: '16px 22px', marginBottom: 10, borderRadius: 10, background: show ? 'rgba(255,255,255,0.06)' : 'transparent', opacity: show ? 1 : 0, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>
              <span style={{color: '#c9a96a'}}>{label}</span>
              <span style={{color: label === 'FREE WILL' ? '#ff6a5a' : '#f6f0e2'}}>{value}</span>
            </div>
          );
        })}
        <div
          style={{
            marginTop: 26,
            textAlign: 'center',
            padding: '18px 0',
            borderRadius: 12,
            fontFamily: UI_FONT,
            fontWeight: 900,
            fontSize: 40,
            letterSpacing: 4,
            color: f >= confirm ? '#1a1a22' : '#e8b84a',
            background: f >= confirm ? '#ffd75a' : 'transparent',
            border: '4px solid #e8b84a',
            transform: `scale(${f >= confirm && f < confirm + 5 ? 0.9 : 1})`,
            opacity: k >= 40 ? 1 : 0,
          }}
        >
          CONFIRM
        </div>
      </div>
    </AbsoluteFill>
  );
};
