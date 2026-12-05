import React from 'react';
import {Composition} from 'remotion';
import {Test3D} from './Test3D';

export const Root: React.FC = () => (
  <Composition id="Test3D" component={Test3D} durationInFrames={96} fps={24} width={1920} height={1080} />
);
