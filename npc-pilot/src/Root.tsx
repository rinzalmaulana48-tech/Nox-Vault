import React from 'react';
import {Composition} from 'remotion';
import {NpcPilot} from './NpcPilot';
import {FPS, DURATION} from './data/pilot';

export const Root: React.FC = () => (
  <Composition id="NpcPilot" component={NpcPilot} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
);
