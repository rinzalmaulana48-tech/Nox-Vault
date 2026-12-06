// Pemeran VERSI ANIME: fan-art tokoh anime "Moriarty the Patriot" (Yuukoku no Moriarty; manga Ryōsuke Takeuchi & Hikaru Miyoshi,
// anime Production I.G) atas permintaan pengguna, digambar ulang dengan rig vektor Born In Animate. Tokoh tanpa padanan
// di anime (profesor tua, Conan Doyle, polisi, figuran) memakai desain orisinal dengan gaya yang sama.
import {mkA, type AFaceP} from './aface';
import {OUT, type Outfit} from '../cap/chars';

const PALE = {skin: '#f3e2d8', skinSh: '#d6b6ac'};

// ---------- WILLIAM JAMES MORIARTY (fan-art "Moriarty the Patriot", rujukan gambar dari pengguna) ----------
// Rambut pirang sedang, lurus berhelai, poni samping panjang menutup sebagian satu mata, helai panjang sampai kerah;
// mata merah sipit, senyum tipis; setelan tiga potong cokelat, dasi merah, saputangan saku putih, topi tinggi hitam.
const WIL: Partial<AFaceP> = {...PALE, hair: 'fringe', bang: 1, sideLen: 590, hairC: '#ead27a', hairHi: '#fff4c2', back: 'nape',
  iris: '#d02a3a', irisD: '#4a0812', lid: 0.42, tsuri: 0.45, bags: 0, w: 144, jaw: 86, chin: 540, top: 66, browW: 6};
const BROWN3: Outfit = {top: 'suit', c1: '#4e3628', c1s: '#38261c', stripe: null, shirt: '#f6f3ee', shirtS: '#d8d2c8', tie: '#b8202e', tieS: '#86141e',
  waistcoat: '#3e2a20', square: true, pants: '#4a3326', pantsS: '#34241a', shoe: '#1a1210', shoeS: '#0e0a08', toe: '#1a1210'};
export const AMoriarty = mkA(BROWN3, WIL, 0.9, 0.76);
export const AMoriartyHat = mkA(BROWN3, {...WIL, hat: 'top', hatC: '#232228', band: '#3a2a2c'}, 0.9, 0.76);
/** 21 tahun: profesor muda, setelan biru tua */
export const AMoriartyYoung = mkA({...BROWN3, c1: '#2c3244', c1s: '#1e2230', waistcoat: '#262b3a', pants: '#2c3244', pantsS: '#1e2230'},
  {...WIL, lid: 0.25, sideLen: 560}, 0.9, 0.78);
/** kecil: anak yatim jenius, kemeja + rompi sederhana */
export const AMoriartyBoy = mkA({top: 'vest', c1: '#f4f1ea', c1s: '#d4cec2', vest: '#5a4a3a', vestS: '#42362a', shirt: '#f4f1ea', shirtS: '#d4cec2', tie: '#b8202e', tieS: '#86141e', bow: true,
  pants: '#4a4038', pantsS: '#34302a', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {...WIL, lid: 0.05, tsuri: 0.2, eyeS: 1.3, w: 154, jaw: 104, chin: 520, top: 70, blush: 0.5, sideLen: 470, back: 'short'}, 1.5, 0.84);

// ---------- SHERLOCK HOLMES (fan-art) ----------
// Rambut biru tua bergelombang sebahu diikat ekor kuda, mata biru tua, ekspresi santai-berani.
const HOL: Partial<AFaceP> = {skin: '#f2dccb', skinSh: '#d2b09c', hair: 'messy', hairC: '#26325a', hairHi: '#5a74b8', back: 'tail', iris: '#3a5aa0', irisD: '#141c3a', lid: 0.15, tsuri: 0.35, w: 146, jaw: 90, chin: 540};
export const AHolmesGown = mkA({top: 'vest', c1: '#f6f3ee', c1s: '#d8d2c8', vest: '#22242c', vestS: '#16171c', shirt: '#f6f3ee', shirtS: '#d8d2c8', tie: null,
  pants: '#2a2c34', pantsS: '#1c1e24', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'}, HOL, 0.9, 0.8);
export const AHolmesStreet = mkA({top: 'suit', c1: '#2a2e3e', c1s: '#1c1f2b', stripe: null, shirt: '#f6f3ee', shirtS: '#d8d2c8', tie: null, frock: true, waistcoat: '#22242c',
  pants: '#2a2c34', pantsS: '#1c1e24', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'}, HOL, 0.9, 0.8);
/** Holmes dalam jubah rumah (dressing gown) */
export const AHolmesRobe = mkA({top: 'suit', c1: '#8a6a5a', c1s: '#6a4e42', stripe: null, shirt: '#f6f3ee', shirtS: '#d8d2c8', tie: null, frock: true, waistcoat: '#22242c',
  pants: '#2a2c34', pantsS: '#1c1e24', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'}, HOL, 0.9, 0.8);

// ---------- KELUARGA & JARINGAN MORIARTY (fan-art) ----------
/** Albert: kakak angkat, rambut cokelat belah samping sampai tengkuk, mata hijau, setelan hijau tua */
export const AAlbert = mkA({top: 'suit', c1: '#2c3e30', c1s: '#1e2c22', stripe: null, shirt: '#f6f3ee', shirtS: '#d8d2c8', tie: '#8ac43a', tieS: '#5e8a26', waistcoat: '#24342a', square: true,
  pants: '#2c3e30', pantsS: '#1e2c22', shoe: '#1a1210', shoeS: '#0e0a08', toe: '#1a1210'},
  {...PALE, hair: 'neat', hairC: '#7a5234', hairHi: '#b88a62', back: 'nape', iris: '#2e9a5a', irisD: '#0e3a20', lid: 0.35, tsuri: 0.2, w: 146, jaw: 90, chin: 544}, 0.88, 0.8);
/** Louis: adik, pirang pendek, kacamata, bekas luka bakar di pipi, mata merah */
export const ALouis = mkA({top: 'suit', c1: '#26262e', c1s: '#18181e', stripe: null, shirt: '#f6f3ee', shirtS: '#d8d2c8', tie: '#26262e', tieS: '#18181e', waistcoat: '#1e1e24',
  pants: '#26262e', pantsS: '#18181e', shoe: '#121014', shoeS: '#08070a', toe: '#121014'},
  {...PALE, hair: 'fringe', bang: -1, sideLen: 420, hairC: '#e4cc72', hairHi: '#fff2c0', back: 'short', iris: '#c02838', irisD: '#40060e', lid: 0.3, tsuri: 0.5, glasses: true, scar: true, w: 140, jaw: 84, chin: 536}, 0.9, 0.74);
/** Sebastian Moran: sangat tinggi, rambut hitam dengan poni menutup satu mata, mata gelap sipit */
export const AMoran = mkA({top: 'suit', c1: '#30302e', c1s: '#20201e', stripe: null, shirt: '#e8e2d6', shirtS: '#c6bfb2', tie: null, frock: true, waistcoat: '#3e3a32',
  pants: '#2e2e2c', pantsS: '#1e1e1c', shoe: '#141010', shoeS: '#0a0808', toe: '#141010'},
  {skin: '#e6c6ac', skinSh: '#c4a086', hair: 'fringe', bang: 1, sideLen: 400, hairC: '#1c1a1e', hairHi: '#4a4a56', back: 'short', iris: '#4a3a2a', irisD: '#140e0a', lid: 0.55, tsuri: 0.7, w: 152, jaw: 104, chin: 548, browW: 9, stubble: true}, 0.88, 0.95);
/** Fred Porlock (versi anime): pemuda kurus, rambut hitam acak, mata abu */
export const APorlock = mkA({top: 'suit', c1: '#3e4a44', c1s: '#2c3631', stripe: null, shirt: '#ece6da', shirtS: '#cac2b4', tie: null,
  pants: '#3a3a3a', pantsS: '#2a2a2a', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {skin: '#f2dccb', skinSh: '#d2b09c', hair: 'messy', hairC: '#1e2224', hairHi: '#4e5a60', iris: '#8a9298', irisD: '#2a3034', lid: 0.1, tsuri: -0.1, brow: 'sad', w: 140, jaw: 88, chin: 532}, 0.95, 0.74);
/** George Lestrade: inspektur, rambut cokelat pendek, janggut tipis, mantel cokelat */
export const AInspector = mkA({top: 'suit', c1: '#6a5238', c1s: '#4e3c28', stripe: null, shirt: '#f1ede4', shirtS: '#cfc8ba', tie: '#3a2a24', tieS: '#2a1c18', frock: true, waistcoat: '#4a3a2a',
  pants: '#4a4440', pantsS: '#34302c', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  {skin: '#eccfb6', skinSh: '#caa68c', hair: 'messy', hairC: '#6a4a2e', hairHi: '#a07a54', iris: '#6a5a40', irisD: '#2a2218', lid: 0.35, tsuri: 0, stubble: true, w: 154, jaw: 106, chin: 548, browW: 9}, 0.95, 0.9);

// ---------- PENDUKUNG ----------
export const AConstable = mkA({top: 'uniform', c1: '#232a3e', c1s: '#181d2c', shirt: '#232a3e', shirtS: '#181d2c', tie: null, pants: '#232a3e', pantsS: '#181d2c',
  shoe: '#141014', shoeS: '#0a080a', toe: '#141014', belt: '#141014', buttons: true},
  {skin: '#f0d0b6', skinSh: '#cea88e', hair: 'neat', hairC: '#3a2a24', iris: '#4a5a6a', irisD: '#1e2630', lid: 0.1, tsuri: 0, must: 'thick', hat: 'bobby', hatC: '#232a3e', w: 154, jaw: 108, chin: 552, browW: 9}, 0.95, 0.94);
export const AOldProfessor = mkA({...OUT.judge, collar: 'shirt'},
  {skin: '#eed2c0', skinSh: '#ccac9a', hair: 'bald', hairC: '#eeeae4', iris: '#5a6a7a', irisD: '#222a32', lid: 0.45, tsuri: -0.2, glasses: true, beard: 'full', w: 150, jaw: 100, chin: 552, browW: 10, age: 0.9}, 0.95, 0.9);
export const AConanDoyle = mkA({top: 'suit', c1: '#7a6a52', c1s: '#5c4f3c', stripe: '#8a7a60', shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#3a2a2a', tieS: '#2a1c1c', waistcoat: '#6a5a44',
  pants: '#6a5c48', pantsS: '#4e4434', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {skin: '#f0d0b6', skinSh: '#cea88e', hair: 'neat', hairC: '#5a3e2a', iris: '#5a7a8a', irisD: '#223038', lid: 0.15, tsuri: -0.1, must: 'walrus', w: 160, jaw: 116, chin: 556, browW: 10, age: 0.3}, 1, 1.02);
export const AStudent = mkA({top: 'suit', c1: '#3a3a44', c1s: '#28282f', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#5a2a2a', tieS: '#401c1c', bow: true,
  pants: '#3a3a44', pantsS: '#28282f', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  {skin: '#f2d8c4', skinSh: '#d2b09a', hair: 'messy', hairC: '#8a5a34', iris: '#7a6040', irisD: '#2a2018', lid: 0, tsuri: 0, blush: 0.3, w: 146, jaw: 96, chin: 548}, 0.95, 0.8);

// ---------- PENJAHAT LONDON ----------
export const AThief = mkA({top: 'shirt', c1: '#8a7a5a', c1s: '#6a5c42', shirt: '#8a7a5a', shirtS: '#6a5c42', tie: null, vest: '#4a4038', vestS: '#34302c',
  pants: '#4a4440', pantsS: '#34302c', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {skin: '#ecc8ac', skinSh: '#c8a28a', hair: 'messy', hairC: '#3a2a24', iris: '#6a5a3a', irisD: '#2a2216', lid: 0.4, tsuri: 0.6, hat: 'newsboy', hatC: '#5a5048', w: 148, jaw: 100, chin: 550}, 0.95, 0.82);
export const AForger = mkA({top: 'vest', c1: '#e8e0cc', c1s: '#c6bca6', vest: '#3a4438', vestS: '#2a3228', shirt: '#e8e0cc', shirtS: '#c6bca6', tie: '#2a2428', tieS: '#1a1418',
  pants: '#3a3a44', pantsS: '#28282f', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {skin: '#eed2c0', skinSh: '#ccac9a', hair: 'bald', hairC: '#8a7a6a', iris: '#6a6a5a', irisD: '#2a2a22', lid: 0.3, tsuri: -0.1, glasses: true, must: 'thick', w: 150, jaw: 104, chin: 552, age: 0.6}, 0.95, 0.88);
export const ABlackmailer = mkA({top: 'suit', c1: '#3a2e3a', c1s: '#2a202a', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#6a2a4a', tieS: '#4a1c34', frock: true, square: true,
  pants: '#3a3842', pantsS: '#2a2830', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'},
  {skin: '#f0d6c4', skinSh: '#d0b0a0', hair: 'neat', hairC: '#2a2024', iris: '#8a6a3a', irisD: '#2e2210', lid: 0.5, tsuri: 0.7, hat: 'top', hatC: '#2a2228', band: '#6a2a4a', w: 148, jaw: 98, chin: 552}, 0.92, 0.86);
export const AKiller = mkA({top: 'suit', c1: '#2e2c30', c1s: '#1e1c20', stripe: null, shirt: '#d8d2c8', shirtS: '#b4ada2', tie: '#2a2428', tieS: '#1a1418',
  pants: '#2e2c30', pantsS: '#1e1c20', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'},
  {skin: '#e6c4aa', skinSh: '#c29e86', hair: 'messy', hairC: '#1e1a1e', iris: '#4a4a4a', irisD: '#141414', lid: 0.55, tsuri: 0.8, brow: 'angry', hat: 'bowler', hatC: '#1e1c20', band: '#141014', w: 154, jaw: 110, chin: 556, browW: 9}, 0.95, 1.0);
