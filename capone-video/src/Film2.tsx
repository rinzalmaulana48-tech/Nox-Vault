// Komposisi v2: "If You Had Been Born as Al Capone" — bahasa kamera ala referensi, tanpa subtitle terbakar.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Grain} from './cap/kit';
import {useFonts2, Vig, Handle} from './v2/core';
import type {SP} from './v2/tpl';
import {ROWS1} from './v2/s1';
import {ROWS2} from './v2/s2';
import {ROWS3} from './v2/s3';
import {ROWS4} from './v2/s4';
import {ROWS5} from './v2/s5';
import {ROWS6} from './v2/s6';

const T = (s: number) => Math.round(s * 30);
type Row = [number, React.FC<SP>];
export const SHOTS2: Row[] = [...ROWS1, ...ROWS2, ...ROWS3, ...ROWS4, ...ROWS5, ...ROWS6];
export const END2 = 599.3;

const Shot: React.FC<{C: React.FC<SP>; s: number; e: number}> = ({C, s, e}) => {
  const f = useCurrentFrame();
  return <C f={f} d={T(e) - T(s)} s={s} a={(sec: number) => T(sec) - T(s)} />;
};
export const Capone2: React.FC<{audio?: boolean}> = ({audio = true}) => {
  useFonts2();
  return (
    <AbsoluteFill style={{background: '#0a0608'}}>
      {SHOTS2.map(([s, C], i) => {
        const e = i + 1 < SHOTS2.length ? SHOTS2[i + 1][0] : END2;
        return <Sequence key={i} from={T(s)} durationInFrames={T(e) - T(s)} name={(C.displayName || C.name || 'shot') + '@' + s}><Shot C={C} s={s} e={e} /></Sequence>;
      })}
      <Vig o={0.42} />
      <Grain />
      <Handle />
      {audio ? <Audio src={staticFile('vo.wav')} /> : null}
    </AbsoluteFill>
  );
};
