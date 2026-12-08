import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

// Uji gaya: ruangan senja 3D + stickman, kamera mengorbit (dikendalikan frame, deterministik).
const INK = '#141018';

const Limb: React.FC<{from: [number, number, number]; to: [number, number, number]; r?: number; color?: string}> = ({from, to, r = 0.07, color = INK}) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const len = a.distanceTo(b);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return (
    <mesh position={mid} quaternion={q} castShadow>
      <capsuleGeometry args={[r, len, 4, 12]} />
      <meshToonMaterial color={color} />
    </mesh>
  );
};

const Stickman: React.FC<{f: number}> = ({f}) => {
  const wave = Math.sin(f / 5) * 0.25;
  return (
    <group position={[0, 0, 0]}>
      {/* kepala */}
      <mesh position={[0, 1.95, 0]} castShadow>
        <sphereGeometry args={[0.32, 32, 16]} />
        <meshToonMaterial color={INK} />
      </mesh>
      {/* mata garis putih */}
      {[-0.11, 0.11].map((x) => (
        <mesh key={x} position={[x, 2.0, 0.3]}>
          <boxGeometry args={[0.08, 0.025, 0.02]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
      <mesh position={[0, 1.88, 0.3]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.07, 0.012, 6, 16, Math.PI]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* hoodie merah */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <capsuleGeometry args={[0.2, 0.55, 4, 16]} />
        <meshToonMaterial color="#e0303a" />
      </mesh>
      <Limb from={[-0.22, 1.55, 0]} to={[-0.4, 1.05 + wave, 0.15]} color="#e0303a" r={0.075} />
      <Limb from={[0.22, 1.55, 0]} to={[0.55, 1.9 - wave, 0.1]} color="#e0303a" r={0.075} />
      <Limb from={[-0.1, 0.95, 0]} to={[-0.15, 0.05, 0]} />
      <Limb from={[0.1, 0.95, 0]} to={[0.18, 0.05, 0.05]} />
    </group>
  );
};

const Room: React.FC = () => (
  <group>
    {/* lantai papan */}
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[12, 12]} />
      <meshToonMaterial color="#5a4660" />
    </mesh>
    {/* dinding belakang dengan lubang jendela (4 panel) */}
    <mesh position={[0, 2.5, -3]} receiveShadow>
      <boxGeometry args={[12, 5, 0.2]} />
      <meshToonMaterial color="#4a3a58" />
    </mesh>
    {/* jendela menyala senja */}
    <mesh position={[-1.4, 2.6, -2.88]}>
      <planeGeometry args={[2.2, 2]} />
      <meshBasicMaterial color="#ffb070" />
    </mesh>
    {[-2.5, -1.4, -0.3].map((x) => (
      <mesh key={x} position={[x, 2.6, -2.86]}>
        <boxGeometry args={[0.06, 2.1, 0.05]} />
        <meshToonMaterial color="#2a2030" />
      </mesh>
    ))}
    {/* meja + monitor */}
    <mesh position={[1.8, 0.75, -1.8]} castShadow receiveShadow>
      <boxGeometry args={[2, 0.08, 0.9]} />
      <meshToonMaterial color="#3a2e44" />
    </mesh>
    {[[1, -2.15], [2.6, -2.15], [1, -1.45], [2.6, -1.45]].map(([x, z]) => (
      <mesh key={`${x}${z}`} position={[x, 0.37, z]} castShadow>
        <boxGeometry args={[0.06, 0.74, 0.06]} />
        <meshToonMaterial color="#2a2030" />
      </mesh>
    ))}
    <mesh position={[1.8, 1.2, -2.05]} castShadow>
      <boxGeometry args={[0.9, 0.55, 0.05]} />
      <meshBasicMaterial color="#8a7cff" />
    </mesh>
  </group>
);

const Rig: React.FC<{f: number; dur: number}> = ({f, dur}) => {
  const camera = useThree((s) => s.camera);
  const t = interpolate(f, [0, dur - 1], [0, 1], {easing: Easing.inOut(Easing.cubic)});
  const ang = interpolate(t, [0, 1], [-0.9, 0.5]);
  const dist = interpolate(t, [0, 1], [6.5, 4.2]);
  camera.position.set(Math.sin(ang) * dist, interpolate(t, [0, 1], [3.8, 2.2]), Math.cos(ang) * dist);
  camera.lookAt(0, 1.3, -0.5);
  return null;
};

export const Test3D: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#1a1222'}}>
      <ThreeCanvas width={width} height={height} shadows="percentage" camera={{fov: 40}}>
        <color attach="background" args={['#2a1e36']} />
        <fog attach="fog" args={['#2a1e36', 6, 16]} />
        <Rig f={f} dur={durationInFrames} />
        <hemisphereLight args={['#b8a0ff', '#40283a', 1.2]} />
        {/* cahaya senja dari jendela */}
        <directionalLight position={[-3, 4, -6]} intensity={3} color="#ffa060" castShadow shadow-mapSize={[2048, 2048]} />
        {/* rim light ungu dari monitor */}
        <pointLight position={[1.8, 1.4, -1.5]} intensity={6} distance={6} color="#9a8cff" />
        <Room />
        <Stickman f={f} />
      </ThreeCanvas>
      {/* letterbox sinematik 2:1 */}
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 68, background: '#000'}} />
        <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 68, background: '#000'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
