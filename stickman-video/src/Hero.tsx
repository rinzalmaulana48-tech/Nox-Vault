import React, {useMemo} from 'react';
import * as THREE from 'three';

// Stickman utama, kostum hoodie tosca (referensi dari pengguna):
// hoodie tosca, kerah V tosca tua, tali hoodie putih, badge kuning di dada, tudung terlipat di belakang leher.
export const INK = '#0f1622';
export const HOOD = {base: '#18b5ad', dark: '#0e8f89', cuff: '#12a39c', string: '#eafcfb', badge: '#f6cf3a'};

// gradient map 3 tingkat (pola contoh resmi webgl_materials_toon)
const useGradient = () =>
  useMemo(() => {
    const t = new THREE.DataTexture(new Uint8Array([90, 180, 255]), 3, 1, THREE.RedFormat);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  }, []);

type V3 = [number, number, number];

// mesh toon + garis tepi (inverted hull: salinan sisi-belakang berwarna tinta, sedikit lebih besar)
const Toon: React.FC<{
  children: React.ReactNode; color: string; position?: V3; rotation?: V3; quaternion?: THREE.Quaternion;
  scale?: V3; line?: number; basic?: boolean;
}> = ({children, color, position, rotation, quaternion, scale = [1, 1, 1], line = 0.07, basic}) => {
  const g = useGradient();
  return (
    <group position={position} rotation={rotation} quaternion={quaternion} scale={scale}>
      <mesh castShadow>
        {children}
        {basic ? <meshBasicMaterial color={color} /> : <meshToonMaterial color={color} gradientMap={g} />}
      </mesh>
      {line > 0 && (
        <mesh scale={[1 + line, 1 + line, 1 + line]}>
          {children}
          <meshBasicMaterial color={INK} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
};

// batang (kapsul) dari titik a ke b, dengan garis tepi tebal tetap
const Limb: React.FC<{a: V3; b: V3; r: number; color: string; line?: number}> = ({a, b, r, color, line = 0.018}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const len = A.distanceTo(B);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  const g = useGradient();
  return (
    <group position={mid} quaternion={q}>
      <mesh castShadow>
        <capsuleGeometry args={[r, len, 4, 16]} />
        <meshToonMaterial color={color} gradientMap={g} />
      </mesh>
      {line > 0 && (
        <mesh>
          <capsuleGeometry args={[r + line, len, 4, 16]} />
          <meshBasicMaterial color={INK} side={THREE.BackSide} />
        </mesh>
      )}
    </group>
  );
};

// bidang datar (segitiga kerah V) pada permukaan dada
const Flat: React.FC<{pts: [number, number][]; color: string; z: number; y?: number; tilt?: number; border?: number}> = ({pts, color, z, y = 0, tilt = 0, border = 0.014}) => {
  const geo = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))), [pts]);
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const big = useMemo(
    () => new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1;
      return new THREE.Vector2(x + (dx / d) * border * 1.6, y + (dy / d) * border * 1.6);
    }))),
    [pts, border, cx, cy],
  );
  return (
    <group position={[0, y, z]} rotation={[tilt, 0, 0]}>
      <mesh geometry={big}><meshBasicMaterial color={INK} /></mesh>
      <mesh geometry={geo} position={[0, 0, 0.002]}><meshBasicMaterial color={color} /></mesh>
    </group>
  );
};

// tempel elemen datar di permukaan bola kepala (x, y = posisi di wajah, menghadap keluar)
const HR = 0.33;
const OnHead: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <group rotation={[-Math.asin(y / HR), Math.asin(x / Math.sqrt(HR * HR - y * y)), 0]}>
    <group position={[0, 0, HR + 0.004]}>{children}</group>
  </group>
);

export type HeroPose = {armL?: number; armR?: number; elbL?: number; elbR?: number; legL?: number; legR?: number; head?: number};

// titik ujung lengan dari sudut bahu + siku (derajat, 0 = lurus ke bawah)
const arm = (sx: number, side: 1 | -1, ang: number, elb: number) => {
  const sh: V3 = [sx, 1.56, 0];
  const a = (ang * Math.PI) / 180, e = ((ang + elb) * Math.PI) / 180;
  const el: V3 = [sh[0] + side * Math.sin(a) * 0.36, sh[1] - Math.cos(a) * 0.36, 0.02];
  const hd: V3 = [el[0] + side * Math.sin(e) * 0.34, el[1] - Math.cos(e) * 0.34, 0.05];
  return {sh, el, hd};
};

export const Hero: React.FC<{pose?: HeroPose; mouth?: 'smile' | 'open'}> = ({pose = {}, mouth = 'open'}) => {
  const {armL = 14, armR = 14, elbL = 10, elbR = 10, legL = 0, legR = 0, head = 0} = pose;
  const L = arm(-0.26, -1, armL, elbL), R = arm(0.26, 1, armR, elbR);
  const leg = (x: number, a: number): [V3, V3] => {
    const r = (a * Math.PI) / 180;
    return [[x, 0.98, 0], [x + Math.sin(r) * 0.92, 0.98 - Math.cos(r) * 0.92, 0]];
  };
  const [lA, lB] = leg(-0.1, legL), [rA, rB] = leg(0.1, legR);
  const Z = 0.205; // permukaan depan dada
  return (
    <group>
      {/* kaki stickman */}
      <Limb a={lA} b={lB} r={0.065} color={INK} line={0} />
      <Limb a={rA} b={rB} r={0.065} color={INK} line={0} />
      {/* badan hoodie (pipih ke depan) */}
      <Toon color={HOOD.base} position={[0, 1.27, 0]} scale={[1, 1, 0.78]} line={0.065}>
        <capsuleGeometry args={[0.255, 0.48, 6, 24]} />
      </Toon>
      {/* karet bawah hoodie */}
      <Toon color={HOOD.cuff} position={[0, 0.99, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.78, 1]} line={0.08}>
        <torusGeometry args={[0.235, 0.04, 10, 32]} />
      </Toon>
      {/* tudung terlipat di belakang leher */}
      <Toon color={HOOD.base} position={[0, 1.66, -0.1]} rotation={[-0.5, 0, 0]} scale={[1.15, 0.7, 0.9]} line={0.1}>
        <sphereGeometry args={[0.2, 24, 16]} />
      </Toon>
      <Toon color={HOOD.dark} position={[0, 1.64, -0.02]} rotation={[Math.PI / 2 - 0.25, 0, 0]} scale={[1, 0.8, 1]} line={0.08}>
        <torusGeometry args={[0.15, 0.045, 10, 28]} />
      </Toon>
      {/* kerah V (tosca tua) + kaos dalam */}
      <Flat pts={[[-0.16, 0.25], [0.16, 0.25], [0, 0]]} y={1.42} tilt={-0.14} color={HOOD.dark} z={Z - 0.003} />
      {/* tali hoodie putih */}
      <Limb a={[-0.055, 1.5, Z + 0.02]} b={[-0.065, 1.28, Z + 0.03]} r={0.012} color={HOOD.string} line={0.008} />
      <Limb a={[0.055, 1.5, Z + 0.02]} b={[0.065, 1.3, Z + 0.03]} r={0.012} color={HOOD.string} line={0.008} />
      {/* badge kuning di dada kiri (kanan layar) */}
      <group position={[0.14, 1.27, Z + 0.01]}>
        <mesh><boxGeometry args={[0.13, 0.11, 0.012]} /><meshBasicMaterial color={INK} /></mesh>
        <mesh position={[0, 0, 0.008]}><boxGeometry args={[0.105, 0.085, 0.01]} /><meshBasicMaterial color={HOOD.badge} /></mesh>
        <mesh position={[0, 0, 0.015]}><boxGeometry args={[0.05, 0.014, 0.005]} /><meshBasicMaterial color={INK} /></mesh>
      </group>
      {/* lengan hoodie + manset + tangan stickman */}
      {[L, R].map((s, i) => (
        <group key={i}>
          <Limb a={s.sh} b={s.el} r={0.08} color={HOOD.base} />
          <Limb a={s.el} b={s.hd} r={0.075} color={HOOD.base} />
          <mesh position={s.hd}><sphereGeometry args={[0.085, 16, 12]} /><meshToonMaterial color={HOOD.cuff} /></mesh>
          <mesh position={[s.hd[0], s.hd[1] - 0.07, s.hd[2]]}><sphereGeometry args={[0.065, 16, 12]} /><meshToonMaterial color={INK} /></mesh>
        </group>
      ))}
      {/* leher + kepala stickman */}
      <Limb a={[0, 1.6, 0]} b={[0, 1.76, 0]} r={0.06} color={INK} line={0} />
      <group position={[0, 2.06, 0]} rotation={[0, 0, (head * Math.PI) / 180]}>
        <mesh castShadow><sphereGeometry args={[0.33, 40, 24]} /><meshToonMaterial color={INK} /></mesh>
        {/* mata bulat putih + pupil (kelopak bawah sedikit, pupil melihat ke depan) */}
        {[-0.12, 0.12].map((x) => (
          <OnHead key={x} x={x} y={0.05}>
            <mesh scale={[0.82, 1, 1]}><circleGeometry args={[0.078, 28]} /><meshBasicMaterial color="#ffffff" /></mesh>
            <mesh position={[x > 0 ? -0.012 : 0.012, -0.006, 0.002]} scale={[0.78, 1, 1]}><circleGeometry args={[0.034, 20]} /><meshBasicMaterial color={INK} /></mesh>
            <mesh position={[x > 0 ? 0.0 : 0.02, 0.016, 0.004]}><circleGeometry args={[0.011, 10]} /><meshBasicMaterial color="#ffffff" /></mesh>
          </OnHead>
        ))}
        {/* mulut */}
        <OnHead x={0.02} y={-0.13}>
          {mouth === 'open' ? (
            <>
              <mesh rotation={[0, 0, Math.PI]} scale={[1, 0.8, 1]}><circleGeometry args={[0.09, 24, 0, Math.PI]} /><meshBasicMaterial color="#ffffff" /></mesh>
              <mesh position={[0, -0.03, 0.002]} rotation={[0, 0, Math.PI]} scale={[0.72, 0.5, 1]}><circleGeometry args={[0.09, 24, 0, Math.PI]} /><meshBasicMaterial color="#e0706a" /></mesh>
            </>
          ) : (
            <mesh rotation={[0, 0, Math.PI]}><torusGeometry args={[0.07, 0.012, 6, 16, Math.PI]} /><meshBasicMaterial color="#ffffff" /></mesh>
          )}
        </OnHead>
      </group>
    </group>
  );
};
