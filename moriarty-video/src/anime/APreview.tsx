// Lembar preview karakter VERSI ANIME.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts2, CREAM, RED, OL, FONT} from '../v2/core';
import {BRAND} from '../brand';
import {Grain} from '../cap/kit';
import type {Mouth, Brow, Eyes} from '../cap/chars';
import {Label, Floor, IDLE} from '../Preview';
import {Moriarty} from '../cast';
import {AMoriarty, AMoriartyHat, AMoriartyYoung, AMoriartyBoy, AHolmesGown, AHolmesStreet, APorlock, AInspector, AConstable, AOldProfessor, AConanDoyle, AStudent, AThief, AForger, ABlackmailer, AKiller} from './acast';

const SKY = '#8fd0ff';
const ABg: React.FC<{title: string; sub: string; children: React.ReactNode; note?: string}> = ({title, sub, children, note}) => {
  useFonts2();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #2e3a66 0%, #1a2142 55%, #0c1024 100%)'}}>
      {/* kilau diagonal ala key visual anime */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, transparent 0 38%, rgba(143,208,255,0.06) 38% 46%, transparent 46% 58%, rgba(143,208,255,0.04) 58% 61%, transparent 61%)'}} />
      <div style={{position: 'absolute', left: 60, top: 36}}>
        <div style={{fontFamily: FONT.title, fontSize: 58, color: CREAM, WebkitTextStroke: `4px ${OL}`, paintOrder: 'stroke fill', textShadow: `4px 4px 0 ${RED}`}}>{title}</div>
        <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: SKY, marginTop: 4}}>{sub}</div>
      </div>
      <div style={{position: 'absolute', right: 50, top: 46, display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: RED}} />
        <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 24, letterSpacing: 2, color: CREAM}}>{BRAND.handle}</div>
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>{children}</svg>
      {note ? <div style={{position: 'absolute', left: 60, bottom: 26, fontFamily: FONT.ui, fontWeight: 600, fontSize: 19, color: 'rgba(220,235,255,0.6)'}}>{note}</div> : null}
      <Grain />
    </AbsoluteFill>
  );
};
const Card: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({x, y, w, h, children}) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx={16} fill="rgba(0,0,0,0.25)" stroke="rgba(143,208,255,0.3)" strokeWidth={3} />
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`} overflow="hidden">{children}</svg>
  </>
);

// 1) Moriarty anime: tiga era + close-up + pembanding versi asli
export const PrevAnimeMoriarty: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ABg title="MORIARTY · VERSI ANIME" sub="DESAIN ORISINAL · TOKOH UTAMA · 3 ERA" note="Ciri dari teks Conan Doyle (domain publik): tinggi-kurus, dahi tinggi berkubah, mata cekung, pucat. Tidak meniru desain anime/manga mana pun.">
      <Floor y={930} />
      <AMoriartyBoy f={f} uid="ab" x={200} y={930} h={440} eyes="open" mouth="neutral" pose={IDLE} />
      <AMoriartyYoung f={f} uid="ay" x={470} y={930} h={720} eyes="open" mouth="smile" look={0.2} pose={{armL: 5, armR: 18, elbR: -70, handR: 'hold'}} />
      <AMoriarty f={f} uid="am" x={780} y={930} h={770} eyes="open" mouth="neutral" look={-0.15} pose={IDLE} />
      <Label x={200} y={985} t="KECIL" s="anak jenius, ±10 thn" />
      <Label x={470} y={985} t="21 TAHUN" s="profesor muda" />
      <Label x={780} y={985} t="1891" s="raja kejahatan London" />
      <Card x={1010} y={160} w={560} h={760}>
        <AMoriarty f={f} uid="acu" x={280} y={50 + 3500 * 0.82} h={3500 * 0.82} eyes="open" mouth="neutral" look={-0.2} pose={IDLE} />
      </Card>
      <Label x={1290} y={985} t="CLOSE-UP" s="uban perak di pelipis · mata abu-baja" />
      <Card x={1600} y={420} w={270} h={500}>
        <Moriarty f={f} uid="org" x={135} y={30 + 3500 * 0.3} h={3500 * 0.3} eyes="open" mouth="neutral" pose={IDLE} />
      </Card>
      <text x={1735} y={400} textAnchor="middle" fontFamily="Fredoka" fontWeight={600} fontSize={20} fill="rgba(220,235,255,0.7)">pembanding:</text>
      <Label x={1735} y={985} t="VERSI ASLI" s="(preview sebelumnya)" />
    </ABg>
  );
};

// 2) Ekspresi
const Head: React.FC<{x: number; y: number; C: any; uid: string; mouth?: Mouth; brow?: Brow; eyes?: Eyes; look?: number; t: string; k?: number; dy?: number}> = ({x, y, C, uid, mouth = 'neutral', brow = 'neutral', eyes = 'open', look = 0, t, k = 0.5, dy = 30}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Card x={x - 170} y={y} w={340} h={400}>
        <C f={f} uid={uid} x={170} y={dy + 3500 * k} h={3500 * k} mouth={mouth} brow={brow} eyes={eyes} look={look} pose={IDLE} />
      </Card>
      <Label x={x} y={y + 440} t={t} />
    </g>
  );
};
export const PrevAnimeExpr: React.FC = () => (
  <ABg title="MORIARTY ANIME · EKSPRESI" sub="WAJAH MENGHADAP DEPAN · DIPAKAI SESUAI NARASI">
    <Head x={220} y={150} C={AMoriarty} uid="e1" t="DINGIN" />
    <Head x={590} y={150} C={AMoriarty} uid="e2" mouth="smile" look={-0.4} t="SENYUM TIPIS" />
    <Head x={960} y={150} C={AMoriarty} uid="e3" mouth="frown" brow="angry" eyes="half" t="MURKA" />
    <Head x={1330} y={150} C={AMoriarty} uid="e4" mouth="o" brow="up" eyes="wide" t="TERKEJUT" />
    <Head x={1700} y={150} C={AMoriartyHat} uid="e5" mouth="talk" look={0.3} t="TOPI TINGGI" />
    <Head x={400} y={600} C={AMoriartyYoung} uid="e6" mouth="smile" t="MUDA · BANGGA" />
    <Head x={960} y={600} C={AMoriartyYoung} uid="e7" mouth="frown" brow="sad" t="MUDA · DIUSIR" />
    <Head x={1520} y={600} C={AMoriartyBoy} uid="e8" mouth="neutral" look={0.4} t="KECIL · BERHITUNG" k={0.26} dy={90} />
  </ABg>
);

// 3) Pemeran pendukung
export const PrevAnimeCast: React.FC = () => {
  const f = useCurrentFrame();
  const row: [any, string, string, string, number, Mouth?, Brow?][] = [
    [AHolmesGown, 'SHERLOCK HOLMES', 'Baker Street · jubah kamar', 'hg', 720],
    [AHolmesStreet, 'SHERLOCK HOLMES', 'di luar · deerstalker', 'hs', 720],
    [APorlock, 'PORLOCK', 'perantara yang gugup', 'po', 620, 'o'],
    [AInspector, 'INSPEKTUR', 'Scotland Yard', 'in', 680],
    [AConstable, 'POLISI LONDON', 'bobby', 'co', 690],
    [AOldProfessor, 'PROFESOR TUA', 'universitas', 'op', 640, 'frown', 'angry'],
    [AConanDoyle, 'CONAN DOYLE', 'pencipta Moriarty', 'cd', 690, 'smile'],
  ];
  return (
    <ABg title="PEMERAN PENDUKUNG · ANIME" sub="LONDON 1891 · ERA VICTORIA">
      <Floor y={930} />
      {row.map(([C, t, s, uid, h, m, b], i) => (
        <g key={uid}>
          <C f={f} uid={uid} x={150 + i * 270} y={930} h={h} eyes="open" mouth={m || 'neutral'} brow={b || 'neutral'} look={i < 3 ? 0.3 : -0.2} pose={IDLE} />
          <Label x={150 + i * 270} y={985} t={t} s={s} />
        </g>
      ))}
    </ABg>
  );
};

// 4) Figuran
export const PrevAnimeExtras: React.FC = () => {
  const f = useCurrentFrame();
  const row: [any, string, string, Mouth?, Brow?][] = [[AThief, 'PENCURI', 'th'], [AForger, 'PEMALSU', 'fo'], [ABlackmailer, 'PEMERAS', 'bl', 'smile'], [AKiller, 'PEMBUNUH', 'ki', 'frown', 'angry'], [AStudent, 'MAHASISWA', 'st', 'smile']];
  return (
    <ABg title="FIGURAN · ANIME" sub="JARING PENJAHAT LONDON · MAHASISWA">
      <Floor y={930} />
      {row.map(([C, t, uid, m, b], i) => (
        <g key={uid}>
          <C f={f} uid={uid} x={260 + i * 350} y={930} h={680} eyes="open" mouth={m || 'neutral'} brow={b || 'neutral'} look={(i % 2 ? 1 : -1) * 0.3} pose={IDLE} />
          <Label x={260 + i * 350} y={985} t={t} />
        </g>
      ))}
    </ABg>
  );
};
