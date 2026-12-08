import React from 'react';
import {Composition} from 'remotion';
import {SheetStyle, SheetEras} from './Sheet';
import {CastTest} from './cap/CastTest';
import {Capone, END} from './Film';
import {V2Test, V2_TEST_LEN} from './v2/test';
import {Capone2, END2} from './Film2';

export const Root = () => (
  <>
    <Composition id="SheetStyle" component={SheetStyle} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="SheetEras" component={SheetEras} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="SheetErasTebal" component={() => <SheetEras hs={1} ts={0.86} ls={0.72} tag="EMPAT ERA · KARTUN TEBAL" />} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="CastTest0" component={() => <CastTest row={0} />} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="CastTest1" component={() => <CastTest row={1} />} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="CastTest2" component={() => <CastTest row={2} />} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="Capone" component={Capone} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="V2Test" component={V2Test} durationInFrames={V2_TEST_LEN} fps={30} width={1920} height={1080} />
    <Composition id="Capone2" component={Capone2} durationInFrames={Math.round(END2 * 30)} fps={30} width={1920} height={1080} />
  </>
);
