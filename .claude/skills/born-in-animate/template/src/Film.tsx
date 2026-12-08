// Komposisi utama gaya Born In Animate: daftar shot [detik mulai, komponen] dari src/shots/*.tsx,
// tiap shot dibungkus Sequence; di atasnya vignette, grain, dan watermark kanal. Tanpa subtitle terbakar.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Grain} from './cap/kit';
import {useFonts2, Vig, Handle} from './v2/core';
import type {SP} from './v2/tpl';
import {ROWS1} from './shots/s1';

const T = (s: number) => Math.round(s * 30);
type Row = [number, React.FC<SP>];
// Tambahkan ROWS2, ROWS3, ... (satu file per bab) di sini.
export const SHOTS: Row[] = [...ROWS1];
// Detik akhir film = panjang VO (lihat ffprobe public/vo.wav).
export const END = 30.0;

const Shot: React.FC<{C: React.FC<SP>; s: number; e: number}> = ({C, s, e}) => {
  const f = useCurrentFrame();
  return <C f={f} d={T(e) - T(s)} s={s} a={(sec: number) => T(sec) - T(s)} />;
};

export const Film: React.FC<{audio?: boolean}> = ({audio = false}) => {
  useFonts2();
  return (
    <AbsoluteFill style={{background: '#0a0608'}}>
      {SHOTS.map(([s, C], i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : END;
        return (
          <Sequence key={i} from={T(s)} durationInFrames={T(e) - T(s)} name={(C.displayName || C.name || 'shot') + '@' + s}>
            <Shot C={C} s={s} e={e} />
          </Sequence>
        );
      })}
      <Vig o={0.42} />
      <Grain />
      <Handle />
      {audio ? <Audio src={staticFile('vo.wav')} /> : null}
    </AbsoluteFill>
  );
};
