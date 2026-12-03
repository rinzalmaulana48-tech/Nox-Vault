// Uji bahasa kamera v2: tiap 30 frame satu jenis shot.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Camera, Layer, W, camKeys, Grain} from '../cap/kit';
import {Capone, Torrio, Wilson, Cop, ArmIn} from '../cap/chars';
import {Envelope, Money} from '../cap/world';
import {useFonts2, MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Vig, Tint, Handle, Bubble, Stamp, Arrow} from './core';
import {CityNight, Street, Office, BigDesk, Garage, Cell, Treasury, Mansion, QuietRoom, Armchair, HangLamp} from './loc';

const blur = (px: number): React.CSSProperties => ({filter: `blur(${px}px)`});

// 0 EST: kota malam + jalan
const T0: React.FC<{f: number}> = ({f}) => (
  <>
    <Camera cam={camKeys(f, [[0, {x: 960, y: 520, z: 1.05}], [30, {x: 990, y: 520, z: 1.1}]])} bg="#120a1c">
      <Layer p={0.2}><W><CityNight uid="t0c" /></W></Layer>
      <Layer p={1}><W><Street uid="t0s" time="night" f={f} /></W></Layer>
    </Camera>
    <LocTag f={30} text="CHICAGO" sub="1929" at={0} />
  </>
);
// 1 MCU Capone di kantor, latar blur, judul nama
const T1: React.FC<{f: number}> = ({f}) => {
  const m = MCU(1240, 1);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1414">
        <Layer p={1} style={blur(6)}><W><Office uid="t1o" /></W></Layer>
        <Layer p={1}><W><Capone f={f} uid="t1c" era="boss" {...m} mouth="smile" look={-0.4} pose={{armL: 8, armR: 8}} /></W></Layer>
      </Camera>
      <NameTitle f={30} at={0} text="AL CAPONE" x={330} y={820} />
    </>
  );
};
// 2 CU wajah
const T2: React.FC<{f: number}> = ({f}) => {
  const m = CU(960, 1);
  return (
    <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1414">
      <Layer p={1} style={blur(10)}><W><Office uid="t2o" /></W></Layer>
      <Layer p={1}><W><Capone f={f} uid="t2c" era="boss" {...m} mouth="neutral" brow="angry" /></W></Layer>
    </Camera>
  );
};
// 3 OTS: punggung Capone blur di depan, Torrio menghadap kamera
const T3: React.FC<{f: number}> = ({f}) => {
  const t = MED(1260, 1.05), c = MCU(420, 1.25);
  return (
    <>
      <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1414">
        <Layer p={1} style={blur(5)}><W><Office uid="t3o" wall="#3a2a3a" /></W></Layer>
        <Layer p={1}><W><Torrio f={f} uid="t3t" {...t} mouth="talk" pose={{armR: 30, elbR: -70, handR: 'open'}} /><BigDesk uid="t3d" x={1200} y={900} w={1400} /></W></Layer>
        <Layer p={1} style={blur(3)}><W><Capone f={f} uid="t3c" era="young" {...c} back /></W></Layer>
      </Camera>
      <Bubble f={30} at={0} text="You don't sell beer." x={1300} y={170} w={460} tail="b" />
    </>
  );
};
// 4 tampak belakang: Capone memandang jendela kota
const T4: React.FC<{f: number}> = ({f}) => {
  const c = MED(760, 1.0);
  return (
    <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1414">
      <Layer p={1}><W><Office uid="t4o" /></W></Layer>
      <Layer p={1}><W><Capone f={f} uid="t4c" era="boss" {...c} back pose={{armL: 4, armR: 4}} /></W></Layer>
    </Camera>
  );
};
// 5 duduk di meja: Wilson, lampu gantung
const T5: React.FC<{f: number}> = ({f}) => (
  <Camera cam={{x: 960, y: 560, z: 1.15}} bg="#141a16">
    <Layer p={1}><W><Treasury uid="t5t" night /></W></Layer>
    <Layer p={1}><W><HangLamp x={960} y={120} id="t5l" /><Wilson f={f} uid="t5w" x={960} y={1060} h={820} pose={{sit: true, armL: 30, elbL: -80, armR: 30, elbR: -80, handL: 'hold', handR: 'hold'}} /><BigDesk uid="t5d" x={960} y={820} w={1200} /></W></Layer>
  </Camera>
);
// 6 insert tangan: amplop dari kanan ke tangan polisi dari kiri
const T6: React.FC<{f: number}> = ({f}) => (
  <Camera cam={{x: 960, y: 540, z: 1}} bg="#3a2418">
    <Layer p={1}><W>
      <rect x={-700} y={-700} width={3320} height={2480} fill="#5a3422" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M-700 ${-200 + i * 140} L2620 ${-140 + i * 140}`} stroke="#4a2a1a" strokeWidth={6} />)}
      <ArmIn uid="t6a" x={1500} y={560} ang={90} s={1.3} hand="hold" sleeve="#3a3a44" sleeveS="#2a2a32" cuff="#f0ece0" ring prop={<Envelope x={-60} y={10} s={1.4} />} />
      <ArmIn uid="t6b" x={420} y={600} ang={-90} s={1.3} hand="open" sleeve="#2a3a6a" sleeveS="#1e2a4e" cuff={null} />
    </W></Layer>
  </Camera>
);
// 7 duduk di kursi (Florida), tampak belakang
const T7: React.FC<{f: number}> = ({f}) => (
  <Camera cam={{x: 960, y: 560, z: 1.05}} bg="#e8d8c0">
    <Layer p={1}><W><QuietRoom uid="t7q" f={f} /></W></Layer>
    <Layer p={1}><W><Capone f={f} uid="t7c" era="old" x={760} y={1060} h={820} back pose={{sit: true}} /><Armchair x={760} y={1080} s={1.15} /></W></Layer>
  </Camera>
);
const T8: React.FC<{f: number}> = ({f}) => <ChapterBlack f={f + 30} d={66} num="III" title="Scarface" />;
const T9: React.FC<{f: number}> = ({f}) => (
  <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1a1a">
    <Layer p={1}><W><Garage uid="t9g" /></W></Layer>
    <Layer p={1}><W><Cell uid="t9x" tally={23} /></W></Layer>
  </Camera>
);
const T10: React.FC<{f: number}> = ({f}) => (
  <Camera cam={{x: 960, y: 540, z: 1}} bg="#2a1a1a">
    <Layer p={1}><W><Cell uid="t10x" tally={23} /></W></Layer>
    <Layer p={1}><W><Capone f={f} uid="t10c" era="prisonAlc" x={700} y={1000} h={760} pose={{sit: true, armL: 20, elbL: -40, armR: 20, elbR: -40}} eyes="half" /></W></Layer>
  </Camera>
);
const T11: React.FC<{f: number}> = ({f}) => (
  <Camera cam={{x: 960, y: 540, z: 1}} bg="#ff9a6a">
    <Layer p={1}><W><Mansion uid="t11m" f={f} /></W></Layer>
  </Camera>
);

const LIST = [T0, T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11];
export const V2_TEST_LEN = LIST.length * 30;
export const V2Test: React.FC = () => {
  useFonts2();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {LIST.map((C, i) => <Sequence key={i} from={i * 30} durationInFrames={30}><Wrap C={C} /></Sequence>)}
      <Vig o={0.4} />
      <Grain />
      <Handle />
    </AbsoluteFill>
  );
};
const Wrap: React.FC<{C: React.FC<{f: number}>}> = ({C}) => { const f = useCurrentFrame(); return <C f={f} />; };
