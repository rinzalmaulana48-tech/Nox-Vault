import React from 'react';
import {spring} from 'remotion';
import {CAPTIONS, FPS} from '../data/pilot';
import {UI_FONT} from './GameUI';

// Narration captions: staged 2–5 word chunks that pop in along the bottom edge,
// BELOW the dialogue box (box bottom = 936, captions centered at ~1004).
export const captionAt = (f: number) => {
  for (const seg of CAPTIONS) {
    for (let i = 0; i < seg.chunks.length; i++) {
      const [at, text, end] = seg.chunks[i];
      const next = seg.chunks[i + 1]?.[0] ?? seg.end;
      const stop = end ?? next;
      if (f >= at && f < Math.min(stop, next)) return {text, at};
    }
  }
  return null;
};

const OUTLINE = [-4, 0, 4]
  .flatMap((x) => [-4, 0, 4].map((y) => `${x}px ${y}px 0 #000`))
  .concat(['0 6px 0 #000'])
  .join(', ');

export const Captions: React.FC<{f: number}> = ({f}) => {
  const c = captionAt(f);
  if (!c) return null;
  const s = spring({frame: f - c.at, fps: FPS, config: {damping: 12, stiffness: 220, mass: 0.6}, from: 0.55, to: 1});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 962, height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${s})`, fontFamily: UI_FONT, fontWeight: 900, fontSize: 50, color: '#ffffff', letterSpacing: 0.5, textShadow: OUTLINE, whiteSpace: 'nowrap'}}>{c.text}</div>
    </div>
  );
};
