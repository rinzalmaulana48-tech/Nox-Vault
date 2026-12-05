import React from 'react';
import {Composition} from 'remotion';
import {Film, END} from './Film';
import {PrevMoriarty, PrevExpr, PrevCast, PrevExtras} from './Preview';

export const Root = () => (
  <>
    {/* Film penuh. audio=false saat render (audio dimix terpisah lalu di-mux). */}
    <Composition id="Film" component={Film} defaultProps={{audio: false}} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
    {/* Pratinjau dengan VO (public/vo.wav) di Studio */}
    <Composition id="FilmVO" component={Film} defaultProps={{audio: true}} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
    {/* Preview karakter */}
    <Composition id="PrevMoriarty" component={PrevMoriarty} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevExpr" component={PrevExpr} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevCast" component={PrevCast} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevExtras" component={PrevExtras} durationInFrames={30} fps={30} width={1920} height={1080} />
  </>
);
