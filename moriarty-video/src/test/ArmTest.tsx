// Uji lengan: pose-pose dari film, untuk membandingkan sebelum/sesudah perbaikan rig.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AMoriarty, AHolmesRobe, AConstable} from '../anime/acast';
import {reach, toBody, sitHands} from '../v2/hands';
import {walkPose} from '../v2/extras';
import {FULL} from '../v2/core';
import type {Pose} from '../cap/chars';

const cell = (i: number) => ({x: 160 + (i % 6) * 320, y: 520 + Math.floor(i / 6) * 520, h: 470});
export const ArmTest: React.FC = () => {
  const f = useCurrentFrame();
  const P: ((c: ReturnType<typeof cell>) => Pose)[] = [
    (c) => ({armL: 6, armR: 6, elbL: -8, elbR: -8}),
    (c) => ({...reach('L', ...toBody(c, c.x - 160, c.y - 300), {hand: 'open'}), ...reach('R', ...toBody(c, c.x - 60, c.y - 240), {hand: 'open', bend: 'in'})}),
    (c) => ({...reach('R', 420, 360, {hand: 'point', bend: 'in'}), armL: 6}),
    (c) => ({...reach('R', ...toBody(c, c.x + 30, c.y - 420), {hand: 'relax', bend: 'in'}), armL: 6}),
    (c) => reach('R', ...toBody(c, c.x + 40, c.y - 390), {hand: 'open', bend: 'in'}),
    (c) => ({armL: 150, elbL: 20, armR: 150, elbR: 20, handL: 'open', handR: 'open'}),
    (c) => ({armL: 30, elbL: 60, armR: 30, elbR: 60}),
    (c) => walkPose(f, 1),
    (c) => ({...reach('R', ...toBody(c, c.x - 20, c.y - 500), {hand: 'hold'}), armL: 8}),
    (c) => ({...reach('R', ...toBody(c, c.x - 180, c.y - 380), {hand: 'point'}), armL: 8}),
    (c) => ({...reach('L', ...toBody(c, c.x - 40, c.y - 250), {hand: 'fist'}), ...reach('R', ...toBody(c, c.x + 40, c.y - 250), {hand: 'fist'})}),
    (c) => ({armL: 10, armR: 10, elbL: -40, elbR: -40}),
  ];
  return (
    <AbsoluteFill style={{background: '#8a8a90'}}>
      <svg width={1920} height={1080}>
        {P.map((p, i) => { const c = cell(i); return <AMoriarty key={i} f={f} uid={'at' + i} {...c} mouth="neutral" pose={p(c)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
