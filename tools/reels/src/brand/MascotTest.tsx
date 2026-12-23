import React from 'react';
import {AbsoluteFill} from 'remotion';
import './fonts';
import {Mascot} from './Mascot';
export const MascotTest: React.FC = () => (
  <AbsoluteFill style={{background: '#fff', display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', padding: 30, gap: 10}}>
    {([['idle', 'smile', 0.3], ['thumbs', 'smile', 0.8], ['point', 'wow', 0.5], ['wave', 'laugh', 0.4], ['think', 'worried', 0.2], ['shrug', 'wink', 0.6]] as const).map(([p, f, m], i) =>
      <div key={i} style={{width: 330, height: 420}}><Mascot size={320} pose={p as any} face={f as any} mouth={m} blinkSeed={i} /></div>)}
  </AbsoluteFill>
);
