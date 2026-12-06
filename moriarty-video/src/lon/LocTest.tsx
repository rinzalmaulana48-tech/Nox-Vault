import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LonSky, LonStreet, Study, WDesk, WebMap, BakerSt, Door221B, Lecture, Corridor, Nursery, Garden, Falls, Manor, YardRoom, Docks} from './loc';
const L: [string, React.ReactNode][] = [['LonSky', <LonSky uid="a" f={20} />], ['LonStreet', <LonStreet uid="b" f={20} cab={1200} />], ['Study', <><Study uid="c" f={20} /><WDesk uid="cd" /></>], ['WebMap', <WebMap uid="d" f={10} hot={3} />],
  ['BakerSt', <BakerSt uid="e" f={20} />], ['Door221B', <Door221B uid="f" f={20} />], ['Lecture', <Lecture uid="g" />], ['Corridor', <Corridor uid="h" />],
  ['Nursery', <Nursery uid="i" />], ['Garden', <Garden uid="j" />], ['Falls', <Falls uid="k" f={20} />], ['Manor', <Manor uid="l" f={20} />], ['YardRoom', <YardRoom uid="m" />], ['Docks', <Docks uid="n" f={20} />], ['StreetDay', <LonStreet uid="o" time="day" fog={0.3} />], ['Lecture flag', <Lecture uid="p" flag lines={['ARMY EXAMINATION', 'Sandhurst · 1880']} />]];
export const LocTest: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <svg width={1920} height={1080}>
      {L.map(([n, el], i) => (
        <g key={n} transform={`translate(${(i % 4) * 480} ${Math.floor(i / 4) * 270}) scale(0.25)`}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" overflow="hidden">{el}</svg>
          <text x={30} y={120} fontSize={90} fill="#ff0" stroke="#000" strokeWidth={6} paintOrder="stroke">{n}</text>
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);
