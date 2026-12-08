import React from 'react';
import {Composition} from 'remotion';
import {Film, END} from './Film';
import {ArmTest} from './test/ArmTest';
import {PrevMoriarty, PrevExpr, PrevCast, PrevExtras} from './Preview';
import {LocTest} from './lon/LocTest';
import {PrevAnimeMoriarty, PrevAnimeExpr, PrevAnimeCast, PrevAnimeExtras} from './anime/APreview';

export const Root = () => (
  <>
    {/* Film penuh. audio=false saat render (audio dimix terpisah lalu di-mux). */}
    <Composition id="Film" component={Film} defaultProps={{audio: false}} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
    {/* Pratinjau dengan VO (public/vo.wav) di Studio */}
    <Composition id="ArmTest" component={ArmTest} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="FilmVO" component={Film} defaultProps={{audio: true}} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
    {/* Preview karakter */}
    <Composition id="PrevMoriarty" component={PrevMoriarty} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevExpr" component={PrevExpr} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevCast" component={PrevCast} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevExtras" component={PrevExtras} durationInFrames={30} fps={30} width={1920} height={1080} />
    {/* Preview karakter versi anime */}
    <Composition id="PrevAnimeMoriarty" component={PrevAnimeMoriarty} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevAnimeExpr" component={PrevAnimeExpr} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevAnimeCast" component={PrevAnimeCast} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PrevAnimeExtras" component={PrevAnimeExtras} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="LocTest" component={LocTest} durationInFrames={30} fps={30} width={1920} height={1080} />
  </>
);
