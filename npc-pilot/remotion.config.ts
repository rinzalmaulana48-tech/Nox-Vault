import {Config} from '@remotion/cli/config';
import fs from 'fs';
// Di lingkungan cloud Claude, Chromium ada di /opt/pw-browsers/chromium.
// Di komputer lain, Remotion memakai browser bawaannya sendiri.
const CHROME = '/opt/pw-browsers/chromium';
if (fs.existsSync(CHROME)) Config.setBrowserExecutable(CHROME);
Config.setEntryPoint('src/index.ts');
Config.setChromiumOpenGlRenderer('swangle');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
