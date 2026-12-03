import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from './kit';
import {Capone, Torrio, OBanion, Wilson, Ness, Galluccio, Sister, Mae, Mother, Father, Cop, Guard, Judge, Mayor, Reporter, Gangster, Worker, Waiter, Teacher, SonnyKid, SonnyAdult, MaeOld} from './chars';

export const CastTest: React.FC<{row?: number}> = ({row = 0}) => {
  useFonts();
  const f = useCurrentFrame() + 10;
  const eras = ['kid', 'teen', 'young', 'boss', 'silk', 'prisonAtl', 'prisonAlc', 'old'] as const;
  const cast = [Torrio, OBanion, Wilson, Ness, Galluccio, Sister, Mae, Mother, Father, Cop, Guard, Judge, Mayor, Reporter, Gangster, Worker, Waiter, Teacher, SonnyKid, SonnyAdult, MaeOld];
  return (
    <AbsoluteFill style={{background: '#d9c4a0'}}>
      <svg width={1920} height={1080}>
        {row === 0 ? eras.map((e, i) => <Capone key={e} f={f} uid={'c' + i} era={e} x={130 + i * 236} y={1040} h={e === 'kid' ? 560 : e === 'teen' ? 840 : 960}
          pose={i === 3 ? {armR: 70, elbR: -20, handR: 'point'} : i === 4 ? {armR: 10, elbR: -120, handR: 'cigar', foreFrontR: true} : i === 2 ? {armL: 30, elbL: -100, handL: 'fist', foreFrontL: true} : {}}
          mouth={i === 1 ? 'smile' : i === 2 ? 'grin' : i === 6 ? 'frown' : 'neutral'} brow={i === 2 ? 'angry' : i === 6 ? 'sad' : 'neutral'} />) : null}
        {row === 1 ? cast.slice(0, 11).map((C, i) => <C key={i} f={f} uid={'p' + i} x={100 + i * 172} y={1040} h={i === 0 ? 820 : 940} mouth={i % 3 === 0 ? 'smile' : 'neutral'} />) : null}
        {row === 2 ? cast.slice(11).map((C, i) => <C key={i} f={f} uid={'q' + i} x={110 + i * 190} y={1040} h={i === 7 ? 560 : 940} mouth={i % 3 === 0 ? 'talk' : 'neutral'} />) : null}
      </svg>
    </AbsoluteFill>
  );
};
