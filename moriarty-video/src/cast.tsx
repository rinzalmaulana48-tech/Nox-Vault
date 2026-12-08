// Pemeran video "If You Had Been Born as Professor Moriarty" (kanal Born In Legend).
// Rujukan wajah: deskripsi Conan Doyle di "The Final Problem" (1893) dan ilustrasi Sidney Paget di The Strand
// (keduanya domain publik): sangat tinggi & kurus, dahi menonjol membulat putih, mata cekung, tanpa kumis/jenggot,
// pucat, bahu bungkuk karena belajar, wajah menjorok ke depan.
import {mk, OUT, type Outfit, type FaceP} from './cap/chars';

const PALE = {skin: '#ecd3c4', skinSh: '#cba99a'};

// ---------- MORIARTY ----------
const MOR_FACE: Partial<FaceP> = {...PALE, hair: 'fringe', hairC: '#5a504a', w: 148, jaw: 90, chin: 594, top: 6, eye: 'heavy', nose: 1.05, age: 0.62, sunken: 0.85, browW: 9};
const FROCK: Outfit = {top: 'suit', c1: '#26242c', c1s: '#18161c', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#1d1820', tieS: '#100c12',
  waistcoat: '#2e2c36', square: true, frock: true, pants: '#3a3842', pantsS: '#2a2830', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'};
/** 1891, raja kejahatan London: botak berkubah, jas panjang hitam */
export const Moriarty = mk(FROCK, MOR_FACE, 1, 0.78);
/** sama, dengan topi tinggi (di jalan) */
export const MoriartyHat = mk(FROCK, {...MOR_FACE, hat: 'top', hatC: '#1e1c22', band: '#2e2c34'}, 1, 0.78);
/** 21 tahun, profesor muda jenius: rambut hitam, dahi sudah tinggi, wajah pucat */
export const MoriartyYoung = mk({...FROCK, c1: '#30323c', c1s: '#22242c', bow: true, waistcoat: '#4a3a34', square: false},
  {...PALE, hair: 'slick', hairC: '#2a2024', w: 150, jaw: 96, chin: 584, top: 30, eye: 'heavy', nose: 1.0, age: 0.08, sunken: 0.35, browW: 9}, 1, 0.86);
/** masa kecil: anak berjaket Eton, kepala besar, dahi tinggi */
export const MoriartyBoy = mk({top: 'suit', c1: '#2e3444', c1s: '#20242f', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#7a2a2a', tieS: '#5a1c1c', bow: true,
  pants: '#3a3a44', pantsS: '#28282f', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {...PALE, hair: 'part', hairC: '#2a2024', w: 176, jaw: 126, chin: 544, top: 40, eye: 'round', nose: 0.68, age: 0, browW: 10}, 1.55, 0.84);

// ---------- SHERLOCK HOLMES ----------
const HOL_FACE: Partial<FaceP> = {skin: '#e9c6aa', skinSh: '#c9a088', hair: 'slick', hairC: '#2a2024', w: 150, jaw: 96, chin: 586, top: 44, eye: 'round', nose: 1.18, age: 0.3, sunken: 0.3, browW: 10};
/** Baker Street: jubah kamar abu "mouse-coloured" dengan tali */
export const HolmesGown = mk({top: 'robe', c1: '#8a8274', c1s: '#6a6356', shirt: '#f3efe6', shirtS: '#d2cbbd', tie: null, belt: '#c8b07a', frock: true,
  pants: '#3a3842', pantsS: '#2a2830', shoe: '#5a3a26', shoeS: '#3e281a', toe: '#5a3a26'}, HOL_FACE, 1, 0.86);
/** di luar: jas panjang abu + topi deerstalker */
export const HolmesStreet = mk({top: 'suit', c1: '#5c574e', c1s: '#45413a', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#1d1820', tieS: '#100c12', bow: true, frock: true,
  pants: '#3a3842', pantsS: '#2a2830', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'}, {...HOL_FACE, hat: 'deerstalker', hatC: '#9a8a64', band: '#6a5a3e'}, 1, 0.86);

// ---------- PEMERAN PENDUKUNG ----------
/** Fred Porlock: perantara yang gugup, menulis surat bersandi ke Holmes */
export const Porlock = mk({top: 'suit', c1: '#6a5a44', c1s: '#4e4232', stripe: null, shirt: '#e8e0cc', shirtS: '#c6bca6', tie: '#4a4a3a', tieS: '#34342a',
  pants: '#5a5040', pantsS: '#423a2e', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {hair: 'part', hairC: '#7a6a50', w: 150, jaw: 100, chin: 562, top: 60, eye: 'round', nose: 0.9, age: 0.35, sunken: 0.35, glasses: true, hat: 'bowler', hatC: '#4a4038', band: '#2a2420', brow: 'sad'}, 1, 0.8);
/** Inspektur Scotland Yard: topi bowler, cambang lebar */
export const Inspector = mk({top: 'suit', c1: '#5a4a3a', c1s: '#40342a', stripe: null, shirt: '#f1ede4', shirtS: '#cfc8ba', tie: '#2a2428', tieS: '#1a1418', frock: true, waistcoat: '#7a6a4a',
  pants: '#4a4440', pantsS: '#34302c', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  {hair: 'part', hairC: '#5a3e2a', w: 166, jaw: 118, chin: 560, top: 64, eye: 'heavy', nose: 1.0, age: 0.5, beard: 'mutton', hat: 'bowler', hatC: '#2e2a26', band: '#1d1820'}, 1, 0.95);
/** Polisi London (bobby): helm tinggi biru tua, tunik berkancing */
export const Constable = mk({top: 'uniform', c1: '#232a3e', c1s: '#181d2c', shirt: '#232a3e', shirtS: '#181d2c', tie: null, pants: '#232a3e', pantsS: '#181d2c',
  shoe: '#141014', shoeS: '#0a080a', toe: '#141014', belt: '#141014', buttons: true},
  {hair: 'none', hairC: '#3a2a24', w: 168, jaw: 122, chin: 560, eye: 'round', nose: 0.95, age: 0.3, must: 'thick', hat: 'bobby', hatC: '#232a3e'}, 1, 0.96);
/** Profesor tua di universitas: janggut putih, jubah akademik hitam */
export const OldProfessor = mk({...OUT.judge, collar: 'shirt'},
  {hair: 'bald', hairC: '#e6e0d6', w: 162, jaw: 112, chin: 560, top: 50, eye: 'round', nose: 1.05, age: 0.85, glasses: true, beard: 'full', must: 'thick', browW: 12}, 1, 0.92);
/** Mahasiswa (figuran universitas) */
export const Student = mk({top: 'suit', c1: '#3a3a44', c1s: '#28282f', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#5a2a2a', tieS: '#401c1c', bow: true,
  pants: '#3a3a44', pantsS: '#28282f', shoe: '#1a1418', shoeS: '#0e0a0c', toe: '#1a1418'},
  {hair: 'wavy', hairC: '#6a4a30', w: 156, jaw: 104, chin: 556, eye: 'round', nose: 0.85, age: 0.05}, 1, 0.84);
/** Arthur Conan Doyle (tokoh nyata, pencipta Moriarty): kumis walrus tebal, badan kekar, jas tweed */
export const ConanDoyle = mk({top: 'suit', c1: '#7a6a52', c1s: '#5c4f3c', stripe: '#8a7a60', shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#3a2a2a', tieS: '#2a1c1c', waistcoat: '#6a5a44',
  pants: '#6a5c48', pantsS: '#4e4434', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {hair: 'part', hairC: '#5a3e2a', w: 184, jaw: 142, chin: 566, top: 62, eye: 'round', nose: 1.0, age: 0.4, must: 'walrus', browW: 12}, 1, 1.08);

// ---------- PENJAHAT LONDON (figuran "web") ----------
export const Thief = mk({top: 'shirt', c1: '#8a7a5a', c1s: '#6a5c42', shirt: '#8a7a5a', shirtS: '#6a5c42', tie: null, vest: '#4a4038', vestS: '#34302c',
  pants: '#4a4440', pantsS: '#34302c', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {hair: 'slick', hairC: '#3a2a24', w: 160, jaw: 112, chin: 552, eye: 'heavy', nose: 0.95, age: 0.2, stubble: true, hat: 'newsboy', hatC: '#5a5048'}, 1, 0.86);
export const Forger = mk({top: 'vest', c1: '#e8e0cc', c1s: '#c6bca6', vest: '#3a4438', vestS: '#2a3228', shirt: '#e8e0cc', shirtS: '#c6bca6', tie: '#2a2428', tieS: '#1a1418',
  pants: '#3a3a44', pantsS: '#28282f', shoe: '#2a1a14', shoeS: '#1a100c', toe: '#2a1a14'},
  {hair: 'bald', hairC: '#8a7a6a', w: 158, jaw: 108, chin: 556, eye: 'round', nose: 1.0, age: 0.6, glasses: true, must: 'thin'}, 1, 0.9);
export const Blackmailer = mk({top: 'suit', c1: '#3a2e3a', c1s: '#2a202a', stripe: null, shirt: '#f3efe6', shirtS: '#d2cbbd', tie: '#6a2a4a', tieS: '#4a1c34', frock: true, square: true,
  pants: '#3a3842', pantsS: '#2a2830', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'},
  {hair: 'slick', hairC: '#2a2024', w: 164, jaw: 116, chin: 556, eye: 'heavy', nose: 0.95, age: 0.35, must: 'thin', hat: 'top', hatC: '#2a2228', band: '#4a2a3a'}, 1, 0.92);
export const Killer = mk({top: 'suit', c1: '#2e2c30', c1s: '#1e1c20', stripe: null, shirt: '#d8d2c8', shirtS: '#b4ada2', tie: '#2a2428', tieS: '#1a1418',
  pants: '#2e2c30', pantsS: '#1e1c20', shoe: '#141014', shoeS: '#0a080a', toe: '#141014'},
  {hair: 'none', hairC: '#2a2024', w: 174, jaw: 132, chin: 566, eye: 'heavy', nose: 1.1, age: 0.4, stubble: true, brow: 'angry', hat: 'bowler', hatC: '#1e1c20', band: '#141014'}, 1, 1.05);
