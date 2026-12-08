import React from 'react';
import {AbsoluteFill, Img, staticFile, delayRender, continueRender} from 'remotion';
import {Capone, Era} from './capone';
import {OL} from './rig';

const FONT = {title: '"Luckiest Guy", sans-serif', ui: 'Fredoka, sans-serif'};
const useFonts = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    const defs: [string, string, string][] = [
      ['Luckiest Guy', 'fonts/luckiest-guy-latin-400-normal.woff2', '400'],
      ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600'],
      ['Fredoka', 'fonts/fredoka-latin-700-normal.woff2', '700'],
    ];
    Promise.all(defs.map(async ([fa, file, w]) => { const ff = new FontFace(fa, `url(${staticFile(file)})`, {weight: w}); await ff.load(); document.fonts.add(ff); })).then(() => continueRender(h));
  }, [h]);
};

const Card: React.FC<{w: number; label: string; sub?: string; children: React.ReactNode}> = ({w, label, sub, children}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
    <div style={{width: w, height: 720, border: `5px solid ${OL}`, borderRadius: 22, background: '#f3dfc0', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', position: 'relative', overflow: 'hidden'}}>
      <div style={{position: 'absolute', bottom: 34, width: w * 0.62, height: 26, borderRadius: '50%', background: 'rgba(60,40,30,0.22)'}} />
      <div style={{paddingBottom: 46}}>{children}</div>
    </div>
    <div style={{fontFamily: FONT.title, fontSize: 34, color: OL, letterSpacing: 1}}>{label}</div>
    {sub && <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 22, color: '#5a4636', marginTop: -10}}>{sub}</div>}
  </div>
);

const Frame: React.FC<{title: string; tag: string; note: string; children: React.ReactNode}> = ({title, tag, note, children}) => {
  useFonts();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#ecd3ae, #e4c49a)', padding: '44px 60px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontFamily: FONT.title, fontSize: 64, color: OL}}>{title}</div>
        <div style={{fontFamily: FONT.title, fontSize: 30, color: '#fff3dc', background: OL, padding: '12px 26px', borderRadius: 14}}>{tag}</div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 34, marginTop: 26}}>{children}</div>
      <div style={{position: 'absolute', left: 60, right: 60, bottom: 30, fontFamily: FONT.ui, fontWeight: 600, fontSize: 24, color: OL}}>{note}</div>
    </AbsoluteFill>
  );
};

// A: perbandingan gaya + close-up wajah vs foto asli
export const SheetStyle: React.FC = () => (
  <Frame title="AL CAPONE" tag="PREVIEW 1: PILIH GAYA" note="Kiri: gaya bawaan skill (kepala besar). Tengah: proporsi dewasa, lebih dekat ke video borninlore. Kanan: close-up wajah vs foto asli 1930 (bekas luka ada di pipi kiri Capone = sisi kanan layar).">
    <Card w={440} label="A. KARTUN TEBAL" sub="kepala besar, badan pendek">
      <Capone uid="a1" era="boss" height={620} pose={{foreL: 70, armL: 8, mouth: 'smirk'}} />
    </Card>
    <Card w={440} label="B. PROPORSI DEWASA" sub="mirip gaya borninlore">
      <Capone uid="b1" era="boss" height={640} hs={0.74} ts={1} ls={1} pose={{foreL: 70, armL: 8, mouth: 'smirk'}} />
    </Card>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <div style={{width: 760, height: 720, border: `5px solid ${OL}`, borderRadius: 22, background: '#f3dfc0', position: 'relative', overflow: 'hidden', display: 'flex'}}>
        <div style={{width: 300, display: 'flex', flexDirection: 'column', gap: 10, padding: 16}}>
          <Img src={staticFile('ref_capone_1930.jpg')} style={{width: 268, borderRadius: 10, border: `3px solid ${OL}`, filter: 'grayscale(1)'}} />
          <Img src={staticFile('ref_capone_mugshot.jpg')} style={{width: 268, borderRadius: 10, border: `3px solid ${OL}`}} />
          <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 18, color: '#5a4636'}}>Foto asli (domain publik, Wikimedia Commons)</div>
        </div>
        <div style={{position: 'absolute', left: 190, top: 30}}>
          <Capone uid="c1" era="young" height={1500} hs={1} ts={0.86} ls={0.72} />
        </div>
      </div>
      <div style={{fontFamily: FONT.title, fontSize: 34, color: OL}}>CLOSE-UP WAJAH</div>
      <div style={{fontFamily: FONT.ui, fontWeight: 600, fontSize: 22, color: '#5a4636', marginTop: -10}}>tanpa topi, 3 sayatan di pipi kiri</div>
    </div>
  </Frame>
);

// B: empat era (proporsi dewasa)
const ERAS: [Era, string, string, Record<string, unknown>][] = [
  ['young', '1917 · UMUR 18', 'penjaga pintu Harvard Inn, luka masih baru', {mouth: 'smirk', armR: 6}],
  ['boss', '1929 · UMUR 30', 'raja Chicago: fedora mutiara, cerutu', {foreL: 70, armL: 8, mouth: 'smirk'}],
  ['prison', '1934 · ALCATRAZ', 'tahanan nomor 85', {mouth: 'neutral', brow: 0.6}],
  ['old', '1946 · FLORIDA', 'sakit, pikun, jubah mandi', {mouth: 'neutral', look: [0.6, 0.4], head: 4}],
];
export const SheetEras: React.FC<{hs?: number; ts?: number; ls?: number; tag?: string}> = ({hs = 0.74, ts = 1, ls = 1, tag = 'PREVIEW 2: EMPAT ERA'}) => (
  <Frame title="AL CAPONE" tag={tag} note="Satu rig karakter yang sama, ganti kostum dan rambut per era. Semua bisa dianimasikan (kedip, mulut, alis, lengan, kepala) di Remotion.">
    {ERAS.map(([era, label, sub, pose], i) => (
      <Card key={era} w={410} label={label} sub={sub}>
        <Capone uid={'e' + i} era={era} height={640} hs={hs} ts={ts} ls={ls} pose={pose} />
      </Card>
    ))}
  </Frame>
);
