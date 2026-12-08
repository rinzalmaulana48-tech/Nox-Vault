import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
const out = process.argv[2]; const frames = process.argv.slice(3).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const comp = await selectComposition({serveUrl, id: process.env.COMP || 'Intro', ...(fs.existsSync('/opt/pw-browsers/chromium') ? {browserExecutable: '/opt/pw-browsers/chromium'} : {})});
for (const fr of frames) {
  await renderStill({composition: comp, serveUrl, frame: fr, output: `${out}/f${String(fr).padStart(4, '0')}.png`, ...(fs.existsSync('/opt/pw-browsers/chromium') ? {browserExecutable: '/opt/pw-browsers/chromium'} : {}), scale: Number(process.env.SC || 0.5), chromiumOptions: {gl: 'swangle'}});
  console.log('ok', fr);
}
