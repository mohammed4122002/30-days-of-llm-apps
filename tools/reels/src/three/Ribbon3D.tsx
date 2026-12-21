// @ts-nocheck — عناصر three (mesh, points…) أنواعها من R3F
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';

// شريط من مئات الخطوط بيلتف (زي تصاميم Three.js الفنية) — ذهبي متدرج
export const Ribbon3D: React.FC<{lines?: number; hue?: 'gold' | 'red' | 'green'; opacity?: number}> = ({lines = 170, hue = 'gold', opacity = 0.9}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  const t = f / 30;
  const geos = useMemo(() => Array.from({length: lines}, () => new THREE.BufferGeometry()), [lines]);
  const cols = hue === 'red' ? ['#FF4D42', '#FFB199'] : hue === 'green' ? ['#3DDC84', '#F2C45A'] : ['#B8862F', '#FFE7A8'];
  const c0 = new THREE.Color(cols[0]), c1 = new THREE.Color(cols[1]);
  geos.forEach((g, i) => {
    const u = i / lines, pts: number[] = [];
    for (let k = 0; k <= 60; k++) {
      const v = (k / 60) * Math.PI * 2;
      const tw = u * Math.PI * 2 + t * 0.6;
      const R = 1.25 + 0.35 * Math.sin(v * 2 + t * 0.8);
      const x = R * Math.cos(v) + 0.42 * Math.cos(tw) * Math.cos(v);
      const y = R * Math.sin(v) * 0.82 + 0.42 * Math.cos(tw) * Math.sin(v);
      const z = 0.42 * Math.sin(tw) + 0.3 * Math.sin(v * 3 + t);
      pts.push(x, y, z);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  });
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 6.2], fov: 45}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <group rotation={[0.9 + 0.15 * Math.sin(t * 0.5), t * 0.25, 0.3]}>
        {geos.map((g, i) => (
          // @ts-ignore
          <line key={i} geometry={g}><lineBasicMaterial color={c0.clone().lerp(c1, (Math.sin(i / lines * Math.PI * 2 + t) + 1) / 2)} transparent opacity={opacity * (0.35 + 0.65 * ((i % 7) / 6))} /></line>
        ))}
      </group>
    </ThreeCanvas>
  );
};
