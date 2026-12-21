// @ts-nocheck — عناصر three (mesh, points…) أنواعها من R3F
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {noise3D} from '@remotion/noise';
import * as THREE from 'three';

// «عقل» من جزيئات: كرة نقاط بتتنفس بضجيج 3D + خطوط عصبية بين النقاط القريبة + حلقات مدارية
const N = 2600;
export const Core3D: React.FC<{start?: number; color?: string; y?: number; zoom?: number}> = ({start = 0, color = '#F2C45A', y = 0, zoom = 7.4}) => {
  const f = useCurrentFrame() - start; const {width, height} = useVideoConfig(); const t = f / 30;
  const base = useMemo(() => {const a: number[] = []; for (let i = 0; i < N; i++) {const yy = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - yy * yy), th = Math.PI * (3 - Math.sqrt(5)) * i; a.push(Math.cos(th) * r, yy, Math.sin(th) * r);} return a;}, []);
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const x = base[i * 3], yy = base[i * 3 + 1], z = base[i * 3 + 2];
    const d = 1 + 0.22 * noise3D('c', x * 1.6 + t * 0.5, yy * 1.6, z * 1.6 + t * 0.3) + 0.06 * Math.sin(t * 3 + yy * 6);
    pos[i * 3] = x * d * 1.08; pos[i * 3 + 1] = yy * d * 0.92; pos[i * 3 + 2] = z * d;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const lines = useMemo(() => new THREE.BufferGeometry(), []);
  const lp: number[] = [];
  for (let i = 0; i < N; i += 7) for (let j = i + 7; j < Math.min(N, i + 160); j += 7) {
    const dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1], dz = pos[i * 3 + 2] - pos[j * 3 + 2];
    if (dx * dx + dy * dy + dz * dz < 0.07) lp.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
  }
  lines.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const intro = interpolate(f, [0, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
  const pulse = 1 + 0.04 * Math.sin(t * 5);
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 0, zoom], fov: 40}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <group position={[0, y, 0]} rotation={[0.3, t * 0.5, 0.1]} scale={intro * pulse}>
        <points geometry={geo}><pointsMaterial color={color} size={0.045} transparent opacity={0.95} /></points>
        <lineSegments geometry={lines}><lineBasicMaterial color={color} transparent opacity={0.5} /></lineSegments>
        <mesh scale={0.42 + 0.05 * Math.sin(t * 4)}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial color={'#FFF1C4'} wireframe transparent opacity={0.6} /></mesh>
      </group>
      {[0, 1, 2].map((k) => (
        <mesh key={k} position={[0, y, 0]} rotation={[1.2 + k * 0.5, t * (0.6 + k * 0.25), k]} scale={intro}>
          <torusGeometry args={[1.55 + k * 0.18, 0.006, 8, 160]} /><meshBasicMaterial color={color} transparent opacity={0.55 - k * 0.12} />
        </mesh>))}
    </ThreeCanvas>
  );
};
