import React from 'react';
import {Composition} from 'remotion';
import {Test3D} from './Test3D';
import {HeroSheet, HeroCloseup, HeroTurn} from './HeroPreview';

export const Root: React.FC = () => (
  <>
    <Composition id="Test3D" component={Test3D} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="HeroSheet" component={HeroSheet} durationInFrames={1} fps={24} width={1920} height={1080} />
    <Composition id="HeroCloseup" component={HeroCloseup} durationInFrames={1} fps={24} width={1080} height={1080} />
    <Composition id="HeroTurn" component={HeroTurn} durationInFrames={120} fps={24} width={1080} height={1080} />
  </>
);
