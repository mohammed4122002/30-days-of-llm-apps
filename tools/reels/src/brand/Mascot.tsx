// «أبو سعادة» — الشخصية الرسمية للبراند (ستايل دودل: حبر أسود سميك + خردلي)
// مبنية من صورة محمد: كاب أسود، لحية قصيرة وشنب، ابتسامة عريضة، جاكيت بفر غامق، إبهام لفوق.
// كلها SVG فبتتحرك بالكامل: التم مع الصوت، رمش، وضعيات (idle / thumbs / point / wave / think)، تعابير.
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

export const INK = '#111110', GOLD = '#E5B544', CREAM = '#F8E6B8', SOFT = '#FAF1DA';
const SKIN = '#B9784F', SKIN_D = '#9A5F3B', HAIR = '#1E1712', JACKET = '#26241F', JACKET_L = '#3A3730';
export type Pose = 'idle' | 'thumbs' | 'point' | 'wave' | 'think' | 'shrug';
export type Face = 'smile' | 'wow' | 'worried' | 'wink' | 'laugh';

// فلتر «غليان» الخط المرسوم باليد: البذرة بتتغير كل 4 فريمات
export const Boil: React.FC<{id: string; scale?: number}> = ({id, scale = 2.2}) => {
  const f = useCurrentFrame();
  return <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={Math.floor(f / 4) % 6} /><feDisplacementMap in="SourceGraphic" scale={scale} /></filter>;
};

const S = {stroke: INK, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export const Mascot: React.FC<{size?: number; pose?: Pose; face?: Face; mouth?: number; blinkSeed?: number; flip?: boolean; style?: React.CSSProperties}> = ({size = 600, pose = 'idle', face = 'smile', mouth = 0, blinkSeed = 0, flip, style}) => {
  const f = useCurrentFrame();
  const id = 'boil' + blinkSeed;
  const bob = Math.sin(f / 9) * 4;
  const blink = ((f + blinkSeed * 37) % 96) < 4;
  const tilt = Math.sin(f / 23) * 2.2;
  const m = Math.max(0, Math.min(1, mouth));
  const wave = pose === 'wave' ? Math.sin(f / 4) * 16 : 0;
  // التم: مفتوح بابتسامة، ارتفاعه حسب الصوت
  const mh = face === 'wow' ? 26 + m * 10 : face === 'laugh' ? 30 + m * 8 : 12 + m * 26;
  const mouthPath = face === 'worried'
    ? `M168 ${268} Q200 ${256 - m * 6} 232 268 Q200 ${270 + 8 + m * 14} 168 268 Z`
    : face === 'wow' ? '' : `M156 250 Q200 258 244 250 Q240 ${250 + mh} 200 ${252 + mh + 6} Q160 ${250 + mh} 156 250 Z`;
  const eye = (cx: number, right: boolean) => {
    if (blink || (face === 'wink' && right)) return <path d={`M${cx - 17} 186 Q${cx} 192 ${cx + 17} 186`} fill="none" {...S} strokeWidth={6} />;
    if (face === 'wow' || face === 'worried') return <g><ellipse cx={cx} cy={184} rx={13} ry={face === 'wow' ? 16 : 13} fill="#fff" {...S} strokeWidth={5} /><circle cx={cx + 2} cy={186} r={6.5} fill={INK} /></g>;
    // عيون مبتسمة (زي الصورة): قوس مقلوب
    return <path d={`M${cx - 18} 190 Q${cx} 170 ${cx + 18} 190`} fill="none" {...S} strokeWidth={7} />;
  };
  const brow = (cx: number, dir: number) => {
    const y = face === 'wow' ? 150 : face === 'worried' ? 158 : 160;
    const k = face === 'worried' ? -dir * 8 : face === 'wow' ? 0 : dir * 3;
    return <path d={`M${cx - 22} ${y + k} Q${cx} ${y - 8} ${cx + 22} ${y - k}`} fill="none" stroke={HAIR} strokeWidth={11} strokeLinecap="round" />;
  };
  // الإيدين حسب الوضعية
  const hand = (() => {
    if (pose === 'thumbs') return <g transform="translate(318 330) rotate(-8)">
      <path d="M-40 70 Q-48 20 -30 8 L-6 6 Q0 -40 14 -46 Q30 -48 26 -10 L48 -8 Q64 -4 60 14 Q66 26 56 36 Q62 50 50 58 Q50 74 30 74 Z" fill={SKIN} {...S} />
      <path d="M26 -10 Q10 -8 4 4 M50 22 L30 20 M48 44 L28 42" fill="none" {...S} strokeWidth={5} /></g>;
    if (pose === 'point') return <g transform="translate(330 300) rotate(-28)">
      <path d="M-34 60 Q-40 20 -22 10 L60 4 Q76 6 74 18 Q72 28 58 28 L30 30 Q40 44 30 56 Q20 70 -6 70 Z" fill={SKIN} {...S} /></g>;
    if (pose === 'wave') return <g transform={`translate(330 250) rotate(${wave})`} style={{transformOrigin: '330px 330px'}}>
      <path d="M-26 70 L-30 0 Q-30 -12 -20 -12 Q-10 -12 -10 0 L-10 -40 Q-10 -52 0 -52 Q10 -52 10 -40 L12 -44 Q14 -56 24 -54 Q34 -52 32 -40 L34 -30 Q38 -42 48 -38 Q56 -34 52 -20 L42 50 Q36 74 10 76 Z" fill={SKIN} {...S} /></g>;
    if (pose === 'think') return <g transform="translate(232 300)">
      <path d="M-30 40 Q-34 0 -10 -6 L10 -8 Q30 -6 30 14 Q30 40 6 46 Z" fill={SKIN} {...S} /></g>;
    if (pose === 'shrug') return <g>
      <path d="M60 330 Q30 300 40 270 Q56 250 74 268 L84 300" fill={SKIN} {...S} /><path d="M340 330 Q370 300 360 270 Q344 250 326 268 L316 300" fill={SKIN} {...S} /></g>;
    return null;
  })();
  return (
    <svg viewBox="0 0 400 480" width={size} height={size * 1.2} style={{overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined, ...style}}>
      <defs><Boil id={id} /></defs>
      <g filter={`url(#${id})`} transform={`translate(0 ${bob})`}>
        {/* الظل الخردلي الصلب (توقيع البراند) */}
        <path d="M62 474 Q60 360 110 330 L290 330 Q342 360 340 474 Z" fill={GOLD} transform="translate(14 10)" />
        {/* الجسم: جاكيت بفر */}
        <path d="M62 474 Q60 360 110 330 L290 330 Q342 360 340 474 Z" fill={JACKET} {...S} />
        <path d="M80 392 Q200 402 322 392 M70 436 Q200 446 332 436" fill="none" stroke={JACKET_L} strokeWidth={6} strokeLinecap="round" />
        <path d="M200 334 L200 474" stroke={GOLD} strokeWidth={7} strokeLinecap="round" />
        <path d="M150 332 Q200 372 250 332" fill={JACKET_L} {...S} strokeWidth={6} />
        {/* الرقبة */}
        <path d="M172 300 L170 338 Q200 352 230 338 L228 300 Z" fill={SKIN_D} {...S} strokeWidth={6} />
        <g transform={`rotate(${tilt} 200 210)`}>
          {/* الأذنين */}
          <path d="M106 200 Q84 196 88 222 Q92 244 112 238" fill={SKIN} {...S} />
          <path d="M294 200 Q316 196 312 222 Q308 244 288 238" fill={SKIN} {...S} />
          {/* الراس */}
          <path d="M110 170 Q108 110 160 100 L244 100 Q294 110 292 172 L290 238 Q286 300 224 312 L176 312 Q114 300 110 238 Z" fill={SKIN} {...S} />
          {/* اللحية: على الفك وحوالين التم + الشنب */}
          <path d="M112 226 Q118 296 176 312 L224 312 Q282 296 288 226 Q276 262 250 272 Q240 300 200 302 Q160 300 150 272 Q124 262 112 226 Z" fill={HAIR} />
          <path d="M156 246 Q178 226 200 238 Q222 226 244 246 Q222 240 200 246 Q178 240 156 246 Z" fill={HAIR} {...S} strokeWidth={4} />
          {/* التم */}
          {face === 'wow' ? <ellipse cx={200} cy={270} rx={18} ry={mh / 2 + 6} fill={INK} /> :
            <g><path d={mouthPath} fill={face === 'worried' ? INK : '#fff'} {...S} strokeWidth={6} />{face !== 'worried' ? <path d={`M162 253 Q200 ${262 + mh * 0.35} 238 253`} fill="none" stroke="#d8d2c4" strokeWidth={3} /> : null}</g>}
          {/* الأنف */}
          <path d="M196 196 Q190 222 200 228 Q210 230 214 222" fill="none" {...S} strokeWidth={6} />
          {eye(160, false)}{eye(240, true)}
          {brow(158, 1)}{brow(242, -1)}
          {/* الكاب الأسود + حروف AI الذهبية */}
          <path d="M104 152 Q104 70 200 64 Q296 70 296 152 Q200 132 104 152 Z" fill={INK} {...S} />
          <path d="M104 150 Q200 128 296 150 Q330 150 352 166 Q300 176 200 162 Q130 158 104 150 Z" fill={INK} {...S} />
          <text x="200" y="124" textAnchor="middle" fontFamily="PermanentMarker" fontSize="40" fill={GOLD}>AI</text>
          <circle cx={200} cy={66} r={7} fill={GOLD} stroke={INK} strokeWidth={4} />
        </g>
        {hand}
      </g>
    </svg>
  );
};
