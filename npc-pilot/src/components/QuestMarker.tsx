import React from 'react';
import {lin} from '../lib/anim';

// Bouncing yellow "!" quest marker. Gentle sine bounce that never stops.
// (x, y) = the point just above the head. appear = frame it pops in (with a "ding" pulse).
export const QuestMarker: React.FC<{x: number; y: number; f: number; appear?: number; s?: number}> = ({x, y, f, appear = -999, s = 1}) => {
  if (f < appear) return null;
  const bounce = Math.sin(f / 7) * 11;
  const pop = lin(f, appear, appear + 4, 0, 1.25) * (f < appear + 4 ? 1 : 0) + (f >= appear + 4 ? lin(f, appear + 4, appear + 8, 1.25, 1) : 0);
  const ring = f - appear; // ding pulse
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ring >= 0 && ring < 24 && (
        <>
          <circle cx={0} cy={-55} r={20 + ring * 6} fill="none" stroke="#ffe066" strokeWidth={lin(ring, 0, 24, 10, 0)} opacity={lin(ring, 0, 24, 1, 0)} />
          <circle cx={0} cy={-55} r={10 + ring * 3.5} fill="none" stroke="#fff6c0" strokeWidth={lin(ring, 0, 24, 6, 0)} opacity={lin(ring, 0, 24, 1, 0)} />
        </>
      )}
      <g transform={`translate(0 ${bounce}) scale(${pop})`}>
        {/* soft glow */}
        <ellipse cx={0} cy={-55} rx={46} ry={62} fill="url(#qmGlow)" />
        <defs>
          <radialGradient id="qmGlow">
            <stop offset="0" stopColor="#ffe066" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffe066" stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* "!" bar */}
        <path d="M -16 -112 L 16 -112 L 10 -30 L -10 -30 Z" fill="#ffd21f" stroke="#3a2a00" strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={-8} r={13} fill="#ffd21f" stroke="#3a2a00" strokeWidth={6} />
        <path d="M -8 -104 L 6 -104 L 3 -60" stroke="#fff6c0" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
