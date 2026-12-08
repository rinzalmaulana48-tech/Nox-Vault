// Komposisi utama: "If You Had Been Born as Al Capone" (±10 menit)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {useFonts, Grain, Vignette, Watermark, Subtitles, ChapterCard} from './cap/kit';
import {SP, T} from './cap/shot';
import * as A from './cap/shots1';
import * as Bq from './cap/shots2';
import * as Cq from './cap/shots3';
import * as Dq from './cap/shots4';
import * as Eq from './cap/shots5';
import * as Fq from './cap/shots6';

type Row = [number, React.FC<SP>];
// [detik mulai, adegan] — tiap adegan berakhir saat adegan berikutnya mulai (potongan keras)
export const SHOTS: Row[] = [
  [0, A.S01], [4.8, A.S02], [6.5, A.S03], [8.8, A.S04], [13.1, A.S05], [21.0, A.S06a], [24.9, A.S06b], [28.4, A.S06c], [34.1, A.S07], [41.6, A.S08],
  [43.6, A.S09a], [46.3, A.S09b], [50.2, A.S10], [52.5, A.S11], [56.7, A.S12], [62.7, A.S13], [65.2, A.S14], [68.8, A.S15], [73.4, A.S16], [77.9, A.S17], [83.4, A.S18],
  [86.4, Bq.S19], [90.7, Bq.S20], [99.1, Bq.S21], [103.9, Bq.S22], [105.9, Bq.S23], [108.8, Bq.S24],
  [113.2, Bq.S25], [118.2, Bq.S26], [122.7, Bq.S27], [126.1, Bq.S28], [130.8, Bq.S29], [134.5, Bq.S30], [137.5, Bq.S31], [142.0, Bq.S32], [145.2, Bq.S33], [148.7, Bq.S34],
  [155.5, Bq.S35], [160.5, Bq.S36], [162.4, Bq.S37], [166.4, Bq.S38],
  [171.9, Cq.S39], [175.7, Cq.S40], [183.1, Cq.S41], [188.8, Cq.S42], [192.2, Cq.S43], [198.8, Cq.S44], [205.2, Cq.S45],
  [209.9, Cq.S46], [212.6, Cq.S47], [215.5, Cq.S48], [219.4, Cq.S49], [225.3, Cq.S50], [229.7, Cq.S51], [234.1, Cq.S52], [239.4, Cq.S53], [242.2, Cq.S54], [247.5, Cq.S55], [253.1, Cq.S56], [257.5, Cq.S57], [260.8, Cq.S58],
  [267.6, Dq.S59], [271.4, Dq.S60], [276.9, Dq.S61], [282.8, Dq.S62], [287.6, Dq.S63], [294.6, Dq.S64], [297.9, Dq.S65], [304.6, Dq.S66], [306.5, Dq.S67], [311.4, Dq.S68],
  [317.6, Dq.S69], [323.9, Dq.S70], [333.6, Dq.S71], [336.7, Dq.S72], [344.7, Dq.S73], [348.7, Dq.S74], [354.6, Dq.S75],
  [361.7, Eq.S76], [365.2, Eq.S77], [369.3, Eq.S78], [376.5, Eq.S79], [379.8, Eq.S80], [385.0, Eq.S81], [388.2, Eq.S82], [394.5, Eq.S83],
  [404.0, Eq.S84], [407.4, Eq.S85], [410.9, Eq.S86], [417.3, Eq.S87], [422.5, Eq.S88], [426.7, Eq.S89], [434.0, Eq.S90], [442.7, Eq.S91], [451.3, Eq.S92], [452.8, Eq.S93], [459.8, Eq.S94], [462.0, Eq.S95],
  [465.5, Fq.S96], [471.5, Fq.S97], [476.2, Fq.S98], [483.4, Fq.S99], [485.9, Fq.S100], [496.7, Fq.S101], [505.0, Fq.S102], [513.8, Fq.S103], [521.2, Fq.S104], [527.9, Fq.S105],
  [532.9, Fq.S106], [537.2, Fq.S107], [543.9, Fq.S108], [547.8, Fq.S109], [557.0, Fq.S110], [564.9, Fq.S111], [574.1, Fq.S112], [583.7, Fq.S113], [587.0, Fq.S114], [590.5, Fq.S115], [593.0, Fq.S116],
];
export const CHAPTERS: [number, string, string][] = [
  [43.6, 'I', 'BROOKLYN'], [86.4, 'II', 'THE GENTLEMAN GANGSTER'], [113.2, 'III', 'SCARFACE'], [155.5, 'IV', 'SONNY'], [171.9, 'V', 'THE GREATEST FAVOR'], [209.9, 'VI', 'FLOWERS'], [267.6, 'VII', 'THE BOSS'], [361.7, 'VIII', "VALENTINE'S DAY"], [404.0, 'IX', 'THE ACCOUNTANT'], [465.5, 'X', 'NUMBER 85'], [532.9, 'XI', 'PALM ISLAND'],
];
export const END = 599.3;
export const HIDE_SUBS: [number, number][] = [[485.9, 496.4]];

const Shot: React.FC<{C: React.FC<SP>; s: number; e: number}> = ({C, s, e}) => {
  const f = useCurrentFrame();
  return <C f={f} d={T(e) - T(s)} s={s} a={(sec: number) => T(sec) - T(s)} />;
};
const Chap: React.FC<{num: string; title: string}> = ({num, title}) => {
  const f = useCurrentFrame();
  return <ChapterCard f={f} num={num} title={title} dur={66} />;
};

export const Capone: React.FC<{from?: number; to?: number; audio?: boolean}> = ({audio = true}) => {
  useFonts();
  return (
    <AbsoluteFill style={{background: '#120a14'}}>
      {SHOTS.map(([s, C], i) => {
        const e = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : END;
        return <Sequence key={i} from={T(s)} durationInFrames={T(e) - T(s)} name={C.name || 'shot' + i}><Shot C={C} s={s} e={e} /></Sequence>;
      })}
      {CHAPTERS.map(([s, n, t]) => <Sequence key={n} from={T(s) + 4} durationInFrames={66}><Chap num={n} title={t} /></Sequence>)}
      <Vignette o={0.45} />
      <Grain />
      <Watermark />
      <Subtitles hide={HIDE_SUBS} />
      {audio ? <Audio src={staticFile('vo.wav')} /> : null}
    </AbsoluteFill>
  );
};
