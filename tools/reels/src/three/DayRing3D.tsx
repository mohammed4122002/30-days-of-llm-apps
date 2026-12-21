// @ts-nocheck — عناصر three (mesh, points…) أنواعها من R3F
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing, spring} from 'remotion';

// حلقة 3D من 30 مكعب ذهبي (30 يوم): بتلف، المكعبات بتولع وحدة وحدة لحد اليوم الحالي، ومكعب اليوم بيطلع لبرّا
export const DayRing3D: React.FC<{start?: number; day: number}> = ({start = 0, day}) => {
  const f = useCurrentFrame() - start; const {width, height, fps} = useVideoConfig();
  const rot = interpolate(f, [0, 60], [Math.PI * 1.2, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) + f * 0.004;
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 3.6, 12.5], fov: 40}} gl={{antialias: true, preserveDrawingBuffer: true}}>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 3, 4]} intensity={60} color={'#FFE7A8'} />
      <pointLight position={[0, -2, -3]} intensity={30} color={'#F2C45A'} />
      <group rotation={[0, rot, 0]} position={[0, -0.3, 0]}>
        {Array.from({length: 30}).map((_, i) => {
          const a = (i / 30) * Math.PI * 2 + Math.PI / 2 - ((day - 1) / 30) * Math.PI * 2;
          const lit = f >= 6 + i * 1.1 && i < day; const cur = i === day - 1;
          const up = cur ? spring({frame: f - (6 + i * 1.1), fps, config: {damping: 10, stiffness: 120}}) : 0;
          const r = 2.2 + up * 0.55;
          return <mesh key={i} position={[Math.cos(a) * r, up * 0.35, Math.sin(a) * r]} rotation={[0, -a, 0]} scale={cur ? 1 + up * 0.5 : 1}>
            <boxGeometry args={[0.32, 0.32, 0.32]} />
            <meshStandardMaterial color={lit ? (cur ? '#FFF1C4' : '#F2C45A') : '#4a4234'} metalness={0.7} roughness={0.25} emissive={lit ? '#F2C45A' : '#000000'} emissiveIntensity={cur ? 1.2 : lit ? 0.35 : 0} />
          </mesh>;
        })}
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.2, 0.01, 8, 200]} /><meshBasicMaterial color={'#F2C45A'} transparent opacity={0.5} /></mesh>
      </group>
    </ThreeCanvas>
  );
};
