// @ts-nocheck — عناصر three (mesh, points…) أنواعها من R3F
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import * as THREE from 'three';
import LAND from './land.json';

// كرة أرضية ذهبية: نقاط على سطح الكرة + أقواس ضوء بتطير بين المدن + هالة
const GOLD = new THREE.Color('#F2C45A');
const fib = (n: number, r: number) => {
  const pts: number[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2, rad = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
    pts.push(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r);
  }
  return new Float32Array(pts);
};
const rnd = (s: number) => { const x = Math.sin(s * 9301 + 49297) * 233280; return x - Math.floor(x); };
const ll = (lat: number, lon: number, r: number) => {
  const p = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
};
const CITIES: [number, number][] = [[31.5, 34.45], [51.5, -0.1], [40.7, -74], [35.7, 139.7], [25.2, 55.3], [48.9, 2.35], [-33.9, 151.2], [1.35, 103.8], [30, 31.2], [-23.5, -46.6], [55.7, 37.6], [37.8, -122.4]];

const Arc: React.FC<{a: THREE.Vector3; b: THREE.Vector3; prog: number}> = ({a, b, prog}) => {
  const geo = useMemo(() => {
    const mid = a.clone().add(b).multiplyScalar(0.5); mid.setLength(1 + a.distanceTo(b) * 0.55);
    const c = new THREE.QuadraticBezierCurve3(a, mid, b);
    return new THREE.TubeGeometry(c, 80, 0.0045, 6, false);
  }, [a, b]);
  const n = geo.index ? geo.index.count : 0;
  geo.setDrawRange(0, Math.floor(n * Math.min(1, Math.max(0, prog))));
  return <mesh geometry={geo}><meshBasicMaterial color={'#FFD97A'} transparent opacity={0.95} /></mesh>;
};

export const Globe3D: React.FC<{start?: number; size?: number; arcs?: number; spin?: number; zoom?: number; y?: number}> = ({start = 0, arcs = 11, spin = 1, zoom = 4.9, y = 0}) => {
  const f = useCurrentFrame() - start; const {width, height} = useVideoConfig();
  const pts = useMemo(() => new Float32Array(LAND as number[]), []);
  const ocean = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(fib(1800, 0.995), 3)); return g; }, []);
  const ptsGeo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pts, 3)); return g; }, [pts]);
  const stars = useMemo(() => { const a: number[] = []; for (let i = 0; i < 900; i++) a.push((rnd(i) - .5) * 30, (rnd(i + 7) - .5) * 40, -4 - rnd(i + 3) * 18); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return g; }, []);
  const cityV = useMemo(() => CITIES.map(([a, b]) => ll(a, b, 1.01)), []);
  const intro = interpolate(f, [0, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const rot = f * 0.006 * spin + 2.2;
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 0, interpolate(intro, [0, 1], [9, zoom])], fov: 42}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <ambientLight intensity={0.6} />
      <points geometry={stars}><pointsMaterial color={'#F2C45A'} size={0.035} transparent opacity={0.55} /></points>
      <group position={[0, y, 0]} rotation={[0.35, rot, 0.08]} scale={intro}>
        <points geometry={ocean}><pointsMaterial color={'#F2C45A'} size={0.008} transparent opacity={0.22} /></points>
        <mesh><sphereGeometry args={[0.985, 64, 64]} /><meshBasicMaterial color={'#0b0905'} /></mesh>
        <points geometry={ptsGeo}><pointsMaterial color={GOLD} size={0.024} transparent opacity={0.95} /></points>
        <mesh><sphereGeometry args={[1.0, 32, 16]} /><meshBasicMaterial color={'#F2C45A'} wireframe transparent opacity={0.07} /></mesh>
        {cityV.slice(1, 1 + arcs).map((c, i) => <Arc key={i} a={cityV[0]} b={c} prog={(f - 20 - i * 6) / 26} />)}
        {cityV.map((c, i) => { const on = interpolate(f - 20 - (i - 1) * 6 - 26, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); const pulse = 1 + 0.35 * Math.sin(f * 0.25 + i);
          return <mesh key={i} position={c} scale={(i === 0 ? 1.8 : on) * pulse}><sphereGeometry args={[0.018, 12, 12]} /><meshBasicMaterial color={i === 0 ? '#ffffff' : '#FFD97A'} /></mesh>; })}
      </group>
      <mesh position={[0, y, -0.5]} scale={intro}><ringGeometry args={[1.02, 1.32, 96]} /><meshBasicMaterial color={'#F2C45A'} transparent opacity={0.10} /></mesh>
    </ThreeCanvas>
  );
};
