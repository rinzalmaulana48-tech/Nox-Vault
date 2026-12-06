// Lembar preview karakter (sebelum animasi penuh).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts2, CREAM, RED, GOLD, OL, FONT} from './v2/core';
import {BRAND} from './brand';
import {Grain} from './cap/kit';
import type {Mouth, Brow, Eyes, Pose} from './cap/chars';
import {Moriarty, MoriartyHat, MoriartyYoung, MoriartyBoy, HolmesGown, HolmesStreet, Porlock, Inspector, Constable, OldProfessor, Student, ConanDoyle, Thief, Forger, Blackmailer, Killer} from './cast';


const Bg: React.FC<{title: string; sub: string; children: React.ReactNode; note?: string}> = ({title, sub, children, note}) => {
  useFonts2();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #4a2a48 0%, #2a1628 55%, #140a14 100%)'}}>
      <div style={{position: 'absolute', left: 60, top: 36}}>
        <div style={{fontFamily: FONT.title, fontSize: 58, color: CREAM, WebkitTextStroke: `4px ${OL}`, paintOrder: 'stroke fill', textShadow: `4px 4px 0 ${RED}`}}>{title}</div>
        <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: 'rgba(255,243,220,0.75)', marginTop: 4}}>{sub}</div>
      </div>
      <div style={{position: 'absolute', right: 50, top: 46, display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: RED}} />
        <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: CREAM}}>{BRAND.handle}</div>
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>{children}</svg>
      {note ? <div style={{position: 'absolute', left: 60, bottom: 26, fontFamily: FONT.ui, fontWeight: 600, fontSize: 19, color: 'rgba(255,243,220,0.55)'}}>{note}</div> : null}
      <Grain />
    </AbsoluteFill>
  );
};
export const Label: React.FC<{x: number; y: number; t: string; s?: string; c?: string}> = ({x, y, t, s, c = GOLD}) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={30} fill={c} stroke={OL} strokeWidth={6} paintOrder="stroke">{t}</text>
    {s ? <text x={x} y={y + 30} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={19} fill="rgba(255,243,220,0.8)">{s}</text> : null}
  </g>
);
export const Floor: React.FC<{y: number}> = ({y}) => <rect x={0} y={y} width={1920} height={1080 - y} fill="rgba(0,0,0,0.22)" />;
export const IDLE: Pose = {armL: 5, armR: 5, elbL: -6, elbR: -6};

// 1) Moriarty: tiga era + close-up
export const PrevMoriarty: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg title="PROFESSOR MORIARTY" sub="PREVIEW KARAKTER · TOKOH UTAMA · 3 ERA" note="Rujukan: deskripsi Conan Doyle & ilustrasi Sidney Paget, The Strand Magazine 1893 (domain publik)">
      <Floor y={930} />
      <MoriartyBoy f={f} uid="pb" x={230} y={930} h={430} eyes="open" mouth="neutral" pose={IDLE} />
      <MoriartyYoung f={f} uid="py" x={520} y={930} h={700} eyes="open" mouth="neutral" look={0.2} pose={{armL: 5, armR: 18, elbR: -70, handR: 'hold'}} />
      <Moriarty f={f} uid="pm" x={850} y={930} h={760} eyes="open" mouth="neutral" look={-0.15} pose={{...IDLE, armL: 4, armR: 4}} tilt={-2} />
      <Label x={230} y={985} t="KECIL" s="anak jenius, ±10 thn" />
      <Label x={520} y={985} t="21 TAHUN" s="profesor muda" />
      <Label x={850} y={985} t="1891" s="raja kejahatan London" />
      {/* close-up kepala */}
      <rect x={1120} y={170} width={720} height={740} rx={18} fill="rgba(0,0,0,0.25)" stroke="rgba(255,243,220,0.25)" strokeWidth={3} />
      <svg x={1120} y={170} width={720} height={740} viewBox="0 0 720 740" overflow="hidden">
        <Moriarty f={f} uid="pcu" x={360} y={60 + 3500 * 0.6} h={3500 * 0.6} eyes="open" mouth="neutral" look={-0.25} pose={IDLE} />
      </svg>
      <Label x={1480} y={985} t="CLOSE-UP" s="dahi berkubah · mata cekung · pucat · tanpa kumis" />
    </Bg>
  );
};

// 2) Ekspresi Moriarty + versi topi tinggi
const Head: React.FC<{x: number; y: number; C: any; uid: string; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number; t: string; k?: number; dy?: number}> = ({x, y, C, uid, mouth = 'neutral', brow = 'neutral', eyes = 'open', look = 0, t, k = 0.27, dy = 10}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={x - 170} y={y} width={340} height={400} rx={14} fill="rgba(0,0,0,0.25)" stroke="rgba(255,243,220,0.2)" strokeWidth={3} />
      <svg x={x - 170} y={y} width={340} height={400} viewBox="0 0 340 400" overflow="hidden">
        <C f={f} uid={uid} x={170} y={dy + 3500 * k} h={3500 * k} mouth={mouth} brow={brow} eyes={eyes} look={look} pose={IDLE} />
      </svg>
      <Label x={x} y={y + 440} t={t} />
    </g>
  );
};
export const PrevExpr: React.FC = () => (
  <Bg title="MORIARTY · EKSPRESI" sub="WAJAH MENGHADAP DEPAN, SIMETRIS · DIPAKAI SESUAI NARASI">
    <Head x={220} y={150} C={Moriarty} uid="e1" t="DINGIN" />
    <Head x={590} y={150} C={Moriarty} uid="e2" mouth="smile" look={-0.4} t="SENYUM TIPIS" />
    <Head x={960} y={150} C={Moriarty} uid="e3" mouth="frown" brow="angry" t="MURKA" />
    <Head x={1330} y={150} C={Moriarty} uid="e4" mouth="o" brow="up" eyes="wide" t="TERKEJUT" />
    <Head x={1700} y={150} C={MoriartyHat} uid="e5" mouth="talk" look={0.3} t="TOPI TINGGI" />
    <Head x={400} y={600} C={MoriartyYoung} uid="e6" mouth="smile" t="MUDA · BANGGA" />
    <Head x={960} y={600} C={MoriartyYoung} uid="e7" mouth="frown" brow="sad" t="MUDA · DIUSIR" />
    <Head x={1520} y={600} C={MoriartyBoy} uid="e8" mouth="neutral" look={0.4} t="KECIL · BERHITUNG" k={0.15} dy={120} />
  </Bg>
);

// 3) Pemeran utama lain
export const PrevCast: React.FC = () => {
  const f = useCurrentFrame();
  const row: [any, string, string, string, number, Mouth?, Brow?][] = [
    [HolmesGown, 'SHERLOCK HOLMES', 'Baker Street · jubah kamar', 'hg', 700],
    [HolmesStreet, 'SHERLOCK HOLMES', 'di luar · deerstalker', 'hs', 700],
    [Porlock, 'PORLOCK', 'perantara yang gugup', 'po', 610, 'o', 'sad'],
    [Inspector, 'INSPEKTUR', 'Scotland Yard', 'in', 660],
    [Constable, 'POLISI LONDON', 'bobby', 'co', 680],
    [OldProfessor, 'PROFESOR TUA', 'universitas', 'op', 620, 'frown', 'angry'],
    [ConanDoyle, 'CONAN DOYLE', 'pencipta Moriarty', 'cd', 680, 'smile'],
  ];
  return (
    <Bg title="PEMERAN PENDUKUNG" sub="LONDON 1891 · ERA VICTORIA">
      <Floor y={930} />
      {row.map(([C, t, s, uid, h, m, b], i) => (
        <g key={uid}>
          <C f={f} uid={uid} x={150 + i * 270} y={930} h={h} eyes="open" mouth={m || 'neutral'} brow={b || 'neutral'} look={i < 3 ? 0.3 : -0.2} pose={IDLE} />
          <Label x={150 + i * 270} y={985} t={t} s={s} />
        </g>
      ))}
    </Bg>
  );
};

// 4) Figuran: jaring penjahat London + mahasiswa
export const PrevExtras: React.FC = () => {
  const f = useCurrentFrame();
  const row: [any, string, string, Mouth?, Brow?][] = [[Thief, 'PENCURI', 'th'], [Forger, 'PEMALSU', 'fo'], [Blackmailer, 'PEMERAS', 'bl', 'smile'], [Killer, 'PEMBUNUH', 'ki', 'frown', 'angry'], [Student, 'MAHASISWA', 'st', 'smile']];
  return (
    <Bg title="FIGURAN" sub="JARING PENJAHAT LONDON · MAHASISWA">
      <Floor y={930} />
      {row.map(([C, t, uid, m, b], i) => (
        <g key={uid}>
          <C f={f} uid={uid} x={260 + i * 350} y={930} h={660} eyes="open" mouth={m || 'neutral'} brow={b || 'neutral'} look={(i % 2 ? 1 : -1) * 0.3} pose={IDLE} />
          <Label x={260 + i * 350} y={985} t={t} />
        </g>
      ))}
    </Bg>
  );
};
