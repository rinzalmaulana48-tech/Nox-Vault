import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Hero} from './Hero';

const Cam: React.FC<{pos: [number, number, number]; look: [number, number, number]}> = ({pos, look}) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(...pos);
  camera.lookAt(...look);
  return null;
};

const Lights: React.FC = () => (
  <>
    <hemisphereLight args={['#fff4e0', '#6a5a80', 1.1]} />
    <directionalLight position={[2.5, 5, 4]} intensity={2.4} color="#fff2dc" castShadow shadow-mapSize={[2048, 2048]} />
    {/* rim light oranye dari belakang kiri, ungu dari belakang kanan (gaya senja) */}
    <directionalLight position={[-4, 3, -4]} intensity={2.2} color="#ffa860" />
    <directionalLight position={[4, 2, -3]} intensity={1.6} color="#9a8cff" />
  </>
);

const Floor: React.FC = () => (
  <mesh rotation-x={-Math.PI / 2} receiveShadow>
    <circleGeometry args={[9, 48]} />
    <meshToonMaterial color="#6a5a86" />
  </mesh>
);

const Label: React.FC<{x: string; text: string}> = ({x, text}) => (
  <div style={{position: 'absolute', left: x, bottom: 70, transform: 'translateX(-50%)', color: '#fff', fontFamily: 'sans-serif', fontWeight: 800, fontSize: 30, letterSpacing: 2, textShadow: '0 2px 6px #0008'}}>{text}</div>
);

// 4 tampilan berjejer: depan, 3/4, samping, belakang
export const HeroSheet: React.FC = () => {
  const {width, height} = useVideoConfig();
  const views = [0, -0.75, -Math.PI / 2, Math.PI];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#3a2a55, #8a5a7a 60%, #e09a6a)'}}>
      <ThreeCanvas width={width} height={height} shadows="percentage" camera={{fov: 30}} gl={{alpha: true}} flat>
        <Cam pos={[0, 2.0, 11]} look={[0, 1.2, 0]} />
        <Lights />
        <Floor />
        {views.map((ry, i) => (
          <group key={i} position={[(i - 1.5) * 1.75, 0, 0]} rotation={[0, ry, 0]}>
            <Hero pose={{armL: 12, armR: 12, elbL: 8, elbR: 8}} />
          </group>
        ))}
      </ThreeCanvas>
      {['DEPAN', '3/4', 'SAMPING', 'BELAKANG'].map((t, i) => <Label key={t} x={`${50 + (i - 1.5) * 16.4}%`} text={t} />)}
    </AbsoluteFill>
  );
};

// close-up wajah + dada (detail kostum)
export const HeroCloseup: React.FC = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#f6c21a, #f2b40a)'}}>
      <ThreeCanvas width={width} height={height} shadows="percentage" camera={{fov: 30}} gl={{alpha: true}} flat>
        <Cam pos={[0.35, 1.75, 4.2]} look={[0, 1.6, 0]} />
        <Lights />
        <group rotation={[0, -0.12, 0]}>
          <Hero pose={{armL: 10, armR: 10, elbL: 6, elbR: 6}} />
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

// turntable 360° + melambai
export const HeroTurn: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const ry = (f / durationInFrames) * Math.PI * 2;
  const wave = Math.sin(f / 4);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#3a2a55, #8a5a7a 60%, #e09a6a)'}}>
      <ThreeCanvas width={width} height={height} shadows="percentage" camera={{fov: 30}} gl={{alpha: true}} flat>
        <Cam pos={[0, 1.8, 7]} look={[0, 1.25, 0]} />
        <Lights />
        <Floor />
        <group rotation={[0, ry, 0]}>
          <Hero pose={{armL: 12, armR: 150 + wave * 15, elbL: 8, elbR: 15 + wave * 10, head: wave * 4}} />
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
