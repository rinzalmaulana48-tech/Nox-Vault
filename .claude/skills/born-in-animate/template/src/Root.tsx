import React from 'react';
import {Composition} from 'remotion';
import {Film, END} from './Film';

export const Root = () => (
  <>
    {/* Film penuh. audio=false saat render (audio dimix terpisah lalu di-mux). */}
    <Composition id="Film" component={Film} defaultProps={{audio: false}} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
    {/* Pratinjau dengan VO (public/vo.wav) di Studio */}
    <Composition id="FilmVO" component={Film} defaultProps={{audio: true}} durationInFrames={Math.round(END * 30)} fps={30} width={1920} height={1080} />
  </>
);
