// Pemeran VERSI ANIME. Semua desain orisinal; ciri fisik diambil dari teks Conan Doyle / ilustrasi Paget (domain publik),
// bukan dari desain anime/manga yang sudah ada.
import {mkA, type AFaceP} from './aface';
import {OUT, type Outfit} from '../cap/chars';

const PALE = {skin: '#f3e2d8', skinSh: '#d6b6ac'};

// ---------- MORIARTY ----------
// Rambut hitam kebiruan disisir ke belakang (dahi tinggi terbuka), uban perak di pelipis (1891),
// mata abu-baja sipit menukik (tsurime) setengah terpejam, bayangan cekung di bawah mata.
const MOR: Partial<AFaceP> = {...PALE, hair: 'swept', hairC: '#22222e', hairHi: '#5a6080', streak: '#a9adb8', strands: 1, back: 'nape',
  iris: '#7d8c98', irisD: '#2a323a', lid: 0.42, tsuri: 0.9, bags: 0.8, w: 146, jaw: 86, chin: 536, top: 62, browW: 6};
const FROCK: Outfit = {top: 'suit', c1: '#22222a', c1s: '#15151b', stripe: null, shirt: '#f4f1ea', shirtS: '#d4cec2', tie: '#4a1c2c', tieS: '#33121e',
  waistcoat: '#2b3b35', square: true, frock: true, pants: '#2e2e36', pantsS: '#202026', shoe: '#121014', shoeS: '#08070a', toe: '#121014'};
export const AMoriarty = mkA(FROCK, MOR, 0.9, 0.74);
export const AMoriartyHat = mkA(FROCK, {...MOR, hat: 'top', hatC: '#1c1b22', band: '#4a1c2c'}, 0.9, 0.74);
/** 21 tahun: rambut sama tapi lebih longgar, belum beruban, mata lebih terbuka */
export const AMoriartyYoung = mkA({...FROCK, c1: '#2c3040', c1s: '#1e2130', bow: true, waistcoat: '#5a4636', square: false, tie: '#2a2a3a', tieS: '#1a1a26'},
  {...MOR, streak: null, strands: 0, lid: 0.22, bags: 0.2, tsuri: 0.75, top: 68, back: 'short'}, 0.9, 0.78);
/** kecil: anak jenius berjaket Eton, rambut belum disisir */
export const AMoriartyBoy = mkA({top: 'suit', c1: '#2e3444', c1s: '#20242f', stripe: null, shirt: '#f4f1ea', shirtS: '#d4cec2', tie: '#7a2a2a', tieS: '#5a1c1c', bow: true,
  pants: '#3a3a44', pantsS: '#28282f', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {...PALE, hair: 'kid', hairC: '#22222e', hairHi: '#5a6080', iris: '#7d8c98', irisD: '#2a323a', lid: 0, tsuri: 0.5, eyeS: 1.3, w: 154, jaw: 104, chin: 520, top: 70, blush: 0.6, back: 'short'}, 1.5, 0.84);

// ---------- SHERLOCK HOLMES ----------
// Rambut cokelat tua acak, mata kelabu tajam (tidak menukik), wajah tirus; jubah kamar abu / deerstalker + jas abu.
const HOL: Partial<AFaceP> = {skin: '#f0d6c2', skinSh: '#d0ac96', hair: 'messy', hairC: '#3a2a26', hairHi: '#7a5e50', iris: '#8a9aa0', irisD: '#2e3438', lid: 0.12, tsuri: 0.2, bags: 0.3, w: 144, jaw: 90, chin: 556, nose: 1.1, back: 'short'};
export const AHolmesGown = mkA({top: 'robe', c1: '#8a8274', c1s: '#6a6356', shirt: '#f3efe6', shirtS: '#d2cbbd', tie: null, belt: '#c8b07a', frock: true,
  pants: '#3a3842', pantsS: '#2a2830', shoe: '#5a3a26', shoeS: '#3e281a', toe: '#5a3a26'}, HOL, 0.9, 0.8);
export const AHolmesStreet = mkA({top: 'suit', c1: '#5c574e', c1s: '#45413a', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#1d1820', tieS: '#100c12', bow: true, frock: true,
  pants: '#3a3842', pantsS: '#2a2830', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'}, {...HOL, hat: 'deerstalker', hatC: '#9a8a64', band: '#6a5a3e'}, 0.9, 0.8);

// ---------- PENDUKUNG ----------
export const APorlock = mkA({top: 'suit', c1: '#6a5a44', c1s: '#4e4232', stripe: null, shirt: '#e8e0cc', shirtS: '#c6bca6', tie: '#4a4a3a', tieS: '#34342a',
  pants: '#5a5040', pantsS: '#423a2e', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {hair: 'messy', hairC: '#a8643a', iris: '#6a8a5a', irisD: '#2a3424', lid: 0, tsuri: -0.3, glasses: true, hat: 'bowler', hatC: '#4a4038', band: '#2a2420', brow: 'sad', blush: 0.3, w: 146, jaw: 96, chin: 548}, 0.95, 0.8);
export const AInspector = mkA({top: 'suit', c1: '#5a4a3a', c1s: '#40342a', stripe: null, shirt: '#f1ede4', shirtS: '#cfc8ba', tie: '#2a2428', tieS: '#1a1418', frock: true, waistcoat: '#7a6a4a',
  pants: '#4a4440', pantsS: '#34302c', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  {skin: '#eed0b8', skinSh: '#cca890', hair: 'neat', hairC: '#5a3e2a', iris: '#6a5a40', irisD: '#2a2218', lid: 0.35, tsuri: 0, beard: 'mutton', hat: 'bowler', hatC: '#2e2a26', band: '#1d1820', w: 156, jaw: 112, chin: 554, browW: 9, age: 0.5}, 0.95, 0.92);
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
