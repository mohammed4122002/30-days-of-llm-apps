import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Globe3D} from './Globe3D';
import {Ribbon3D} from './Ribbon3D';
import {Core3D} from './Core3D';
// لقطات ثابتة من مشاهد الـ3D (لخلفيات الكاروسيل)
export const Test3D: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #1a1408, #050403 70%)'}}>
    <Sequence durationInFrames={60}><Globe3D y={-0.4} zoom={5.6} /></Sequence>
    <Sequence from={60} durationInFrames={60}><Ribbon3D /></Sequence>
    <Sequence from={120}><Core3D y={-0.3} zoom={6.2} /></Sequence>
  </AbsoluteFill>
);
