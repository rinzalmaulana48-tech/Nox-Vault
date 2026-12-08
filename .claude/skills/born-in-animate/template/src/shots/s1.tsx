// CONTOH BAB (30 detik) gaya Born In Animate. Salin pola ini untuk tiap bab: shots/s2.tsx, s3.tsx, ...
// Aturan: 1 shot = 1 frasa VO (1.5–3.5 dtk), kamera selalu bergerak pelan, tokoh MCU/CU/MED, latar diblur,
// overlay teks hanya label/judul (tanpa subtitle terbakar). Contoh lengkap 250 shot: examples/capone/shots/.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mk, OUT, Mother, Father, Cop} from '../cap/chars';
import {MCU, CU, MED, LocTag, NameTitle, ChapterBlack, Bubble, Stamp, Arrow, FlashW, PhotoFrame, Split} from '../v2/core';
import {Street, CityNight, Office, Cell} from '../v2/loc';
import {Flat} from '../v2/loc2';
import {phoneEar, Watch, inHand} from '../v2/hands';
import {Extra} from '../v2/extras';
import {SP, Sc, push, drift, Table, ARM, EnvPass, Word, Memory, pr, io} from '../v2/tpl';

// ---------- TOKOH UTAMA BARU (fiktif) ----------
// mk(pakaian, wajah, skala kepala, lebar badan). Satu tokoh = beberapa "era" pakaian.
const VITO_FACE = {hair: 'slick' as const, hairC: '#2a2024', w: 168, jaw: 122, chin: 556, eye: 'heavy' as const, nose: 0.95, age: 0.2, hat: 'fedora' as const, hatC: '#3a3440', band: '#1d1820'};
export const Vito = mk(OUT.boss, VITO_FACE, 1, 0.98);
export const VitoYoung = mk(OUT.young, {...VITO_FACE, hat: 'none', age: 0.05}, 1, 0.9);

// ---------- COLD OPEN ----------
const O01: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 470, z: 1.18}, {x: 1000, y: 520, z: 1.06})} base="#120a1c"
    bg={<CityNight uid="o1c" />} pbg={0.3}
    mid={<Street uid="o1s" time="night" f={f} shops={['DINER', 'CIGARS', 'HOTEL']} />}>
    <LocTag f={f} text="NEW YORK" sub="1925" at={6} />
  </Sc>
);
const O02: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.06, 1000, 520)} bg={<Office uid="o2o" />} blur={7}
    mid={<Vito f={f} uid="o2v" {...MCU(1220)} mouth={f > 14 ? 'smile' : 'neutral'} look={-0.3} pose={{armL: 6, armR: 6}} />}>
    <NameTitle f={f} at={8} text="VITO MARELLI" x={430} y={800} />
  </Sc>
);
const O03: React.FC<SP> = ({f, d}) => (
  <AbsoluteFill>
    <Split f={f}
      left={<Sc cam={push(f, d, 1.0, 1.05)} bg={<Office uid="o3a" wall="#3a3a4a" />} blur={4} mid={<Vito f={f} uid="o3v" {...MED(470)} mouth="talk" pose={phoneEar('R', {bw: 0.98})} />} />}
      right={<Sc cam={push(f, d, 1.0, 1.05)} bg={<Office uid="o3b" wall="#3a4a44" night={false} />} blur={4} mid={<Cop f={f} uid="o3c" {...MED(1450)} mouth="neutral" brow="up" pose={phoneEar('L', {bw: 0.98})} />} />} />
    <Bubble f={f} at={12} text="Yes, Mr. Marelli." x={1250} y={250} w={380} tail="l" />
  </AbsoluteFill>
);
// insert tangan: amplop berpindah di atas meja
const O04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.08, 960, 560)} base="#3a2418" bg={<Table uid="o4t" />}
    mid={<EnvPass t={pr(f, 2, d - 8, io)} giver="capone" taker="cop" uid="o4" />} />
);

// ---------- BAB I ----------
const C1: React.FC<SP> = ({f, d}) => <ChapterBlack f={f} d={d} num="I" title="Born Poor" />;
const B01: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.05, 960, 540)} bg={<Flat uid="b1f" f={f} />}
    mid={<>
      <Father f={f} uid="b1fa" {...MED(650, 0.95)} mouth="talk" look={0.5} pose={{armL: 8, armR: 8}} />
      <Mother f={f} uid="b1mo" {...MED(1290, 0.92)} mouth="smile" look={-0.5} pose={{armL: 8, armR: 8}} />
    </>}>
    <Arrow f={f} at={10} name="YOUR FATHER" x={420} y={150} tx={600} ty={300} />
    <Arrow f={f} at={22} name="YOUR MOTHER" x={1520} y={170} tx={1300} ty={320} />
  </Sc>
);
// figuran bervariasi: indeks berbeda = wajah/baju/tinggi berbeda; walk = siklus jalan
const B02: React.FC<SP> = ({f, d}) => (
  <Sc cam={drift(f, d, {x: 900, y: 540, z: 1.04}, {x: 1020, y: 540, z: 1.0})} bg={<Street uid="b2s" time="day" f={f} shops={['BAKERY', 'TAILOR', 'BARBER']} />}
    mid={<>{[0, 1, 2, 3, 4].map((i) => <Extra key={i} i={i + 11} kind={i % 2 ? 'woman' : 'worker'} f={f + i * 9} uid={'b2e' + i} x={260 + i * 350 + f * (i % 2 ? 1.4 : -1.2)} y={990} h={620} walk={1} flip={i % 2 === 0} />)}</>}>
    <LocTag f={f} text="LITTLE ITALY" sub="BROOKLYN" at={6} />
  </Sc>
);
// motif "REMEMBER": benda yang akan kembali di akhir cerita
const B03: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.1, 960, 560)} base="#2a1810" bg={<Table uid="b3t" />}
    mid={ARM.father({uid: 'b3a', x: 1380, y: 600, ang: 110, s: 1.9, hand: 'hold', prop: inHand(110, <g transform="translate(-70 -40)"><Watch f={f * 4} s={1.1} /></g>)})}>
    <Stamp f={f} at={18} x={560} y={230} />
  </Sc>
);
// kilas balik: bingkai foto sepia
const B04: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.04)} base="#1a1210">
    <Memory>
      <PhotoFrame sepia x={960} y={510} w={1000} h={620} r={-2} caption="Brooklyn, 1912">
        <svg width={1000} height={620} viewBox="0 0 1920 1080">
          <Flat uid="b4f" />
          <VitoYoung f={0} uid="b4v" {...MED(960, 0.9)} mouth="smile" pose={{armL: 6, armR: 6}} />
        </svg>
      </PhotoFrame>
    </Memory>
  </Sc>
);
// angka besar di dalam adegan (bukan layar teks kosong)
const B05: React.FC<SP> = ({f, d}) => (
  <Sc cam={push(f, d, 1.0, 1.07, 960, 520)} bg={<Cell uid="b5c" tally={Math.min(12, Math.floor(f / 4))} />}
    mid={<VitoYoung f={f} uid="b5v" {...CU(980)} mouth="frown" brow="sad" look={0.3} />}>
    <Word f={f} at={10} t="3 YEARS" x={430} y={200} s={96} />
    <FlashW f={f} at={[0]} d={6} o={0.4} />
  </Sc>
);

export const ROWS1: [number, React.FC<SP>][] = [
  [0, O01], [3.0, O02], [5.6, O03], [8.6, O04],
  [11.4, C1], [14.0, B01], [17.6, B02], [20.6, B03], [23.6, B04], [26.6, B05],
];
