import React from 'react';
import {AbsoluteFill} from 'remotion';
import './fonts';
import {Buddy as Mascot} from './Buddy';
export const MascotTest: React.FC = () => (
  <AbsoluteFill style={{background: '#FAF1DA', display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', padding: 30, gap: 14}}>
    {([['idle', 'smile', 0.3], ['thumbs', 'stars', 0.8], ['point', 'wow', 0.5], ['wave', 'laugh', 0.4], ['think', 'worried', 0.2], ['shrug', 'wink', 0.6]] as const).map(([p, f, m], i) =>
      <div key={i} style={{width: 330, height: 440}}><Mascot size={320} pose={p as any} face={f as any} mouth={m} blinkSeed={i} /></div>)}
  </AbsoluteFill>
);
