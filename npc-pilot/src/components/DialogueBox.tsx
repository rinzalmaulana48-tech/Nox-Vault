import React from 'react';
import {NPC} from '../data/pilot';
import {dialogueAt} from '../lib/paths';
import {lin} from '../lib/anim';
import {UI_FONT, MONO} from './GameUI';

// Bottom-center dialogue box: speaker name in gold, typewriter text, blinking ▼,
// and a "SKIP »" indicator that lights up and gets pressed when the player skips.
export const BOX = {left: 410, width: 1100, top: 786, height: 150};

export const DialogueBox: React.FC<{f: number}> = ({f}) => {
  const d = dialogueAt(f);
  if (!d) return null;
  const pressK = d.skipF != null ? f - d.skipF : -1;
  const pressed = pressK >= 0 && pressK < 6;
  const lit = pressK >= 0 && pressK < 14;
  const hot = d.skipF != null && f >= d.skipF - 10 && pressK < 14; // the player hovers over SKIP
  return (
    <div
      style={{
        position: 'absolute',
        left: BOX.left,
        top: BOX.top,
        width: BOX.width,
        height: BOX.height,
        transform: `scaleY(${d.open})`,
        transformOrigin: '50% 100%',
        background: 'linear-gradient(rgba(14,12,20,0.88), rgba(8,6,12,0.92))',
        border: '3px solid rgba(201,169,106,0.9)',
        borderRadius: 14,
        boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(0,0,0,0.6)',
        boxSizing: 'border-box',
        padding: '16px 30px',
      }}
    >
      <div style={{fontFamily: UI_FONT, fontWeight: 900, fontSize: 28, color: '#e8b84a', letterSpacing: 1, textShadow: '0 2px 0 #000'}}>{NPC.name}</div>
      <div style={{fontFamily: UI_FONT, fontWeight: 700, fontSize: 40, color: '#f6f0e2', marginTop: 8, textShadow: '0 2px 0 #000', whiteSpace: 'nowrap'}}>
        {d.text}
        {d.done && f % 20 < 12 && <span style={{color: '#e8b84a', fontSize: 28, marginLeft: 14}}>▼</span>}
      </div>
      {/* SKIP » */}
      <div
        style={{
          position: 'absolute',
          right: 18,
          top: 14,
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 22,
          padding: '4px 12px',
          borderRadius: 6,
          color: lit ? '#1a1a22' : hot ? '#ffe9a0' : 'rgba(246,240,226,0.45)',
          background: lit ? '#ffd75a' : 'rgba(255,255,255,0.06)',
          border: `2px solid ${lit || hot ? '#ffd75a' : 'rgba(246,240,226,0.3)'}`,
          transform: `scale(${pressed ? 0.86 : 1})`,
          boxShadow: lit ? `0 0 ${lin(pressK, 0, 14, 30, 0)}px #ffd75a` : 'none',
        }}
      >
        SKIP »
      </div>
    </div>
  );
};
