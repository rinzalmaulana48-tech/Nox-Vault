import React from 'react';
import {Composition} from 'remotion';
import {SheetStyle, SheetEras} from './Sheet';

export const Root = () => (
  <>
    <Composition id="SheetStyle" component={SheetStyle} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="SheetEras" component={SheetEras} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="SheetErasTebal" component={() => <SheetEras hs={1} ts={0.86} ls={0.72} tag="EMPAT ERA · KARTUN TEBAL" />} durationInFrames={1} fps={30} width={1920} height={1080} />
  </>
);
