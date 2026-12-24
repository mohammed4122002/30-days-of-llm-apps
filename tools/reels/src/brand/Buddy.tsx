// «سبارك» — شخصية البراند: راس دائري بلحية، شرارة AI ذهبية فوق، هودي أسود، تعابير مبالغ فيها.
// نفس واجهة Mascot (pose / face / mouth) + تعبير إضافي 'stars' (عيون نجوم).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Boil, INK, GOLD} from './Mascot';
import type {Pose, Face} from './Mascot';

export type BFace = Face | 'stars';
const SKIN = '#FFF6E6';
const BLUSH = '#F7A08A';
const S = {stroke: INK, strokeWidth: 10, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

const star = (cx: number, cy: number, r: number, rot = 0) => {
  const p: string[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + rot, rr = i % 2 ? r * 0.36 : r;
    p.push(`${cx + Math.sin(a) * rr},${cy - Math.cos(a) * rr}`);
  }
  return <polygon points={p.join(' ')} fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />;
};

type HandT = 'fist' | 'open' | 'point' | 'thumb';
const hand = (x: number, y: number, t: HandT, rot = 0) => {
  const fing = (ang: number, len: number, w = 22) => {
    const a = (ang * Math.PI) / 180, x2 = x + Math.sin(a) * len, y2 = y - Math.cos(a) * len;
    return <g key={ang}><line x1={x} y1={y} x2={x2} y2={y2} stroke={INK} strokeWidth={w} strokeLinecap="round" /><line x1={x} y1={y} x2={x2} y2={y2} stroke={SKIN} strokeWidth={w - 12} strokeLinecap="round" /></g>;
  };
  return <g transform={`rotate(${rot} ${x} ${y})`}>
    {t === 'open' ? [-50, -18, 14, 46].map(a => fing(a, 54, 26)) : null}
    {t === 'open' ? fing(-102, 40, 26) : null}
    {t === 'point' ? fing(0, 64, 26) : null}
    <circle cx={x} cy={y} r={30} fill={SKIN} {...S} strokeWidth={9} />
    {t === 'thumb' ? fing(-6, 58, 28) : null}
  </g>;
};

export const Buddy: React.FC<{size?: number; pose?: Pose; face?: BFace; mouth?: number; blinkSeed?: number; style?: React.CSSProperties}> = ({size = 600, pose = 'idle', face = 'smile', mouth = 0, blinkSeed = 0, style}) => {
  const f = useCurrentFrame();
  const id = 'bboil' + blinkSeed;
  const m = Math.max(0, Math.min(1, mouth));
  const bob = Math.sin(f / 9) * 4 - m * 6;          // بيهز راسه مع الكلام
  const tilt = Math.sin(f / 23) * 3 + (face === 'worried' ? -6 : pose === 'think' ? 7 : 0);
  const blink = ((f + blinkSeed * 37) % 96) < 4 && face !== 'stars' && face !== 'laugh';
  const wave = Math.sin(f / 3.2) * 22;
  const spark = Math.sin(f / 7) * 10;

  // ── العيون ──
  const eye = (cx: number, right: boolean) => {
    const cy = 172;
    if (face === 'stars') return star(cx, cy, 30, f / 10 * (right ? 1 : -1));
    if (blink || (face === 'wink' && right)) return <path d={`M${cx - 20} ${cy + 2} Q${cx} ${cy + 14} ${cx + 20} ${cy + 2}`} fill="none" {...S} strokeWidth={9} />;
    if (face === 'laugh') return <path d={`M${cx - 22} ${cy + 8} Q${cx} ${cy - 20} ${cx + 22} ${cy + 8}`} fill="none" {...S} strokeWidth={10} />;
    if (face === 'wow') return <g><ellipse cx={cx} cy={cy} rx={27} ry={31} fill="#fff" {...S} strokeWidth={8} /><circle cx={cx + 2} cy={cy + 4} r={9} fill={INK} /></g>;
    const look = pose === 'think' ? -8 : 0;
    return <g><ellipse cx={cx} cy={cy + look} rx={17} ry={face === 'worried' ? 19 : 24} fill={INK} /><circle cx={cx + 6} cy={cy - 9 + look} r={6} fill="#fff" /></g>;
  };
  const brow = (cx: number, right: boolean) => {
    const d = right ? 1 : -1;
    if (face === 'worried') return <path d={`M${cx - 20 * d} ${128} L${cx + 18 * d} ${140}`} {...S} strokeWidth={11} transform={right ? undefined : undefined} />;
    if (face === 'wow' || face === 'stars') return <path d={`M${cx - 20} 122 Q${cx} 108 ${cx + 20} 122`} fill="none" {...S} strokeWidth={11} />;
    if (pose === 'think' && right) return <path d={`M${cx - 20} 122 Q${cx} 110 ${cx + 20} 120`} fill="none" {...S} strokeWidth={11} />;
    return <path d={`M${cx - 18} 136 Q${cx} 128 ${cx + 18} 136`} fill="none" {...S} strokeWidth={11} />;
  };

  // ── التم (بيفتح مع الصوت) ──
  const mouthEl = (() => {
    const cy = 252;
    if (face === 'wow') return <ellipse cx={200} cy={cy + 6} rx={20} ry={18 + m * 10} fill="#3B1510" {...S} strokeWidth={8} />;
    if (face === 'worried') return <path d={`M166 ${cy + 8} Q183 ${cy - 4} 200 ${cy + 8} Q217 ${cy + 20} 234 ${cy + 6}`} fill="none" {...S} strokeWidth={9} />;
    const big = face === 'laugh' || face === 'stars';
    const h = (big ? 40 : 18) + m * 34, w = big ? 58 : 46;
    return <g>
      <path d={`M${200 - w} ${cy} Q200 ${cy + 8} ${200 + w} ${cy} Q${200 + w - 6} ${cy + h} 200 ${cy + h + 4} Q${200 - w + 6} ${cy + h} ${200 - w} ${cy} Z`} fill="#3B1510" {...S} strokeWidth={9} />
      {h > 24 ? <ellipse cx={200} cy={cy + h * 0.78} rx={w * 0.42} ry={7 + m * 5} fill="#E8584A" /> : null}
      <path d={`M${200 - w + 10} ${cy + 4} Q200 ${cy + 12} ${200 + w - 10} ${cy + 4}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={h > 22 ? 1 : 0} />
    </g>;
  })();

  // ── الإيدين ──
  const arm = (d: string) => <><path d={d} fill="none" stroke={INK} strokeWidth={38} strokeLinecap="round" /><path d={d} fill="none" stroke="#2B2A27" strokeWidth={20} strokeLinecap="round" /></>;
  const L = (() => {
    if (pose === 'point') return <g>{arm('M132 352 Q84 330 70 262')}{hand(68, 252, 'point', -12)}</g>;
    if (pose === 'shrug') return <g>{arm('M132 352 Q80 344 62 300')}{hand(58, 290, 'open', -40)}</g>;
    return <g>{arm('M132 352 Q100 400 106 452')}{hand(106, 458, 'fist')}</g>;
  })();
  const R = (() => {
    if (pose === 'wave') return <g transform={`rotate(${wave} 270 352)`}>{arm('M268 352 Q330 320 338 252')}{hand(340, 240, 'open', 10)}</g>;
    if (pose === 'thumbs') return <g>{arm('M268 352 Q322 354 334 300')}{hand(336, 290, 'thumb')}</g>;
    if (pose === 'think') return <g>{arm('M268 352 Q300 340 262 316')}{hand(252, 306, 'point', -30)}</g>;
    if (pose === 'shrug') return <g>{arm('M268 352 Q320 344 338 300')}{hand(342, 290, 'open', 40)}</g>;
    return <g>{arm('M268 352 Q300 400 294 452')}{hand(294, 458, 'fist')}</g>;
  })();

  return (
    <svg viewBox="0 0 400 500" width={size} height={size * 1.25} style={{overflow: 'visible', ...style}}>
      <defs><Boil id={id} scale={2} /></defs>
      <g filter={`url(#${id})`}>
        {/* الجسم: هودي أسود + ظل ذهبي */}
        <path d="M104 500 Q104 372 156 330 L244 330 Q296 372 296 500 Z" fill={GOLD} transform="translate(12 6)" />
        <path d="M104 500 Q104 372 156 330 L244 330 Q296 372 296 500 Z" fill={INK} {...S} />
        <path d="M150 334 Q200 372 250 334" fill="none" stroke="#3A3935" strokeWidth={10} strokeLinecap="round" />
        <line x1={182} y1={350} x2={178} y2={404} stroke={GOLD} strokeWidth={7} strokeLinecap="round" /><circle cx={178} cy={408} r={7} fill={GOLD} />
        <line x1={218} y1={350} x2={222} y2={404} stroke={GOLD} strokeWidth={7} strokeLinecap="round" /><circle cx={222} cy={408} r={7} fill={GOLD} />
        <text x={200} y={470} textAnchor="middle" fontFamily="PermanentMarker" fontSize={40} fill={GOLD}>AI</text>
        {L}
        <g transform={`translate(0 ${bob}) rotate(${tilt} 200 300)`}>
          {/* الشرارة فوق الراس */}
          <g transform={`rotate(${spark} 200 64)`}>
            <path d="M200 64 Q194 40 210 22" fill="none" {...S} strokeWidth={9} />
            {star(214, 16, 24, f / 20)}
          </g>
          {/* الراس */}
          <circle cx={200} cy={190} r={130} fill={SKIN} {...S} strokeWidth={11} />
          {/* اللحية */}
          <path d="M76 222 A130 130 0 0 0 324 222 L306 220 Q298 280 200 286 Q102 280 94 220 Z" fill={INK} />
          <path d="M168 236 Q184 226 200 232 Q216 226 232 236" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
          {face === 'smile' || face === 'laugh' || face === 'stars' || face === 'wink' ? <g><ellipse cx={122} cy={214} rx={20} ry={12} fill={BLUSH} opacity={0.85} /><ellipse cx={278} cy={214} rx={20} ry={12} fill={BLUSH} opacity={0.85} /></g> : null}
          {brow(148, false)}{brow(252, true)}
          {eye(148, false)}{eye(252, true)}
          {mouthEl}
          {face === 'worried' ? <path d="M318 112 Q330 136 318 148 Q306 136 318 112 Z" fill="#8FD3F0" stroke={INK} strokeWidth={6} /> : null}
        </g>
        {R}
      </g>
    </svg>
  );
};

// خطوط سرعة كوميكس ورا الشخصية بلحظات الحماس
export const SpeedLines: React.FC<{size: number; o: number}> = ({size, o}) => {
  const f = useCurrentFrame();
  const n = 22;
  return <svg width={size} height={size} viewBox="-100 -100 200 200" style={{position: 'absolute', opacity: o, transform: `rotate(${f * 0.6}deg)`}}>
    {Array.from({length: n}).map((_, i) => {
      const a = (i / n) * Math.PI * 2, b = a + 0.09;
      return <polygon key={i} points={`${Math.cos(a) * 34},${Math.sin(a) * 34} ${Math.cos(a) * 100},${Math.sin(a) * 100} ${Math.cos(b) * 100},${Math.sin(b) * 100}`} fill={i % 2 ? GOLD : INK} />;
    })}
  </svg>;
};
