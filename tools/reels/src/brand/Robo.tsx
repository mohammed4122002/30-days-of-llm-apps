// «روبو» — شخصية البراند الجديدة: الروبوت الخردلي من شعار موقع محمد، بجسم وإيدين ووضعيات وتعابير.
// نفس واجهة Mascot (pose / face / mouth) عشان تبدّل مكانها مباشرة.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Boil, INK, GOLD} from './Mascot';
import type {Pose, Face} from './Mascot';

const S = {stroke: INK, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const BLUSH = '#F4A38C';

export const Robo: React.FC<{size?: number; pose?: Pose; face?: Face; mouth?: number; blinkSeed?: number; style?: React.CSSProperties}> = ({size = 600, pose = 'idle', face = 'smile', mouth = 0, blinkSeed = 0, style}) => {
  const f = useCurrentFrame();
  const id = 'rboil' + blinkSeed;
  const hover = Math.sin(f / 10) * 9;
  const tilt = Math.sin(f / 21) * 3 + (face === 'worried' ? -4 : 0);
  const blink = ((f + blinkSeed * 41) % 90) < 4;
  const m = Math.max(0, Math.min(1, mouth));
  const wave = Math.sin(f / 3.5) * 18;
  const ant = Math.sin(f / 6) * 8;

  // ── العيون ──
  const eye = (cx: number, right: boolean) => {
    const cy = 168;
    if (blink || (face === 'wink' && right)) return <path d={`M${cx - 16} ${cy} Q${cx} ${cy + 9} ${cx + 16} ${cy}`} fill="none" {...S} strokeWidth={8} />;
    if (face === 'laugh') return <path d={`M${cx - 18} ${cy + 6} Q${cx} ${cy - 16} ${cx + 18} ${cy + 6}`} fill="none" {...S} strokeWidth={9} />;
    if (face === 'wow') return <g><circle cx={cx} cy={cy} r={21} fill="#fff" {...S} strokeWidth={7} /><circle cx={cx + 3} cy={cy + 2} r={10} fill={INK} /><circle cx={cx + 7} cy={cy - 3} r={3.5} fill="#fff" /></g>;
    return <g><ellipse cx={cx} cy={cy} rx={13} ry={16} fill={INK} /><circle cx={cx + 4} cy={cy - 6} r={4.5} fill="#fff" /></g>;
  };
  const brows = face === 'worried'
    ? <g><path d="M132 132 L170 142" {...S} strokeWidth={8} /><path d="M268 132 L230 142" {...S} strokeWidth={8} /></g>
    : face === 'wow' ? <g><path d="M130 128 Q150 116 172 126" fill="none" {...S} strokeWidth={8} /><path d="M228 126 Q250 116 270 128" fill="none" {...S} strokeWidth={8} /></g> : null;
  // ── التم ──
  const mh = 10 + m * 30;
  const mouthEl = face === 'wow' ? <ellipse cx={200} cy={226} rx={17} ry={14 + m * 8} fill={INK} />
    : face === 'worried' ? <path d={`M170 ${232} Q185 ${222} 200 ${232} Q215 ${242} 230 ${230}`} fill="none" {...S} strokeWidth={8} />
    : <g><path d={`M164 214 Q200 220 236 214 Q232 ${214 + mh + (face === 'laugh' ? 14 : 0)} 200 ${218 + mh + (face === 'laugh' ? 14 : 0)} Q168 ${214 + mh + (face === 'laugh' ? 14 : 0)} 164 214 Z`} fill={INK} {...S} strokeWidth={7} />
        {mh > 18 || face === 'laugh' ? <ellipse cx={200} cy={214 + mh * 0.72 + (face === 'laugh' ? 9 : 0)} rx={14} ry={6 + m * 3} fill="#E86A5E" /> : null}</g>;

  // ── الإيدين (من الكتفين 120,330 و 280,330) ──
  const arm = (d: string, hx: number, hy: number, k: string, thumb?: boolean) => <g key={k}>
    <path d={d} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d={d} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
    <circle cx={hx} cy={hy} r={25} fill={GOLD} {...S} strokeWidth={8} />
    {thumb ? <path d={`M${hx - 4} ${hy - 22} L${hx - 4} ${hy - 52}`} stroke={INK} strokeWidth={24} strokeLinecap="round" /> : null}
    {thumb ? <path d={`M${hx - 4} ${hy - 24} L${hx - 4} ${hy - 50}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" /> : null}
  </g>;
  const L = (() => { // الإيد اليسار (من جهة المشاهد)
    if (pose === 'shrug') return arm('M118 335 Q70 320 58 270', 56, 262, 'l');
    if (pose === 'think') return arm('M118 335 Q120 300 170 262', 172, 258, 'l');
    return arm('M118 335 Q86 370 92 420', 92, 424, 'l');
  })();
  const R = (() => { // الإيد اليمين
    if (pose === 'wave') return <g transform={`rotate(${wave} 282 335)`}>{arm('M282 335 Q330 300 336 238', 338, 230, 'r')}</g>;
    if (pose === 'point') return arm('M282 335 Q330 330 378 300', 384, 296, 'r');
    if (pose === 'thumbs') return arm('M282 335 Q326 330 332 282', 334, 276, 'r', true);
    if (pose === 'shrug') return arm('M282 335 Q330 320 342 270', 344, 262, 'r');
    return arm('M282 335 Q314 370 308 420', 308, 424, 'r');
  })();

  return (
    <svg viewBox="0 0 400 480" width={size} height={size * 1.2} style={{overflow: 'visible', ...style}}>
      <defs><Boil id={id} scale={2} /></defs>
      {/* ظل على الأرض (بيصغر لما يطير لفوق) */}
      <ellipse cx={200} cy={470} rx={110 - hover * 2} ry={14} fill={INK} opacity={0.12} />
      <g filter={`url(#${id})`} transform={`translate(0 ${hover - 6})`}>
        {L}
        {/* الجسم: أبيض + ظل خردلي + لوحة صدر */}
        <path d="M128 318 Q122 306 136 302 L264 302 Q278 306 272 318 L284 432 Q286 450 266 450 L134 450 Q114 450 116 432 Z" fill={GOLD} transform="translate(12 10)" />
        <path d="M128 318 Q122 306 136 302 L264 302 Q278 306 272 318 L284 432 Q286 450 266 450 L134 450 Q114 450 116 432 Z" fill="#fff" {...S} />
        <rect x={160} y={336} width={80} height={62} rx={14} fill={INK} />
        <text x={200} y={382} textAnchor="middle" fontFamily="PermanentMarker" fontSize={38} fill={GOLD}>AI</text>
        <circle cx={150} cy={424} r={7} fill={INK} /><circle cx={250} cy={424} r={7} fill={INK} />
        {/* الرقبة */}
        <rect x={180} y={278} width={40} height={30} rx={8} fill="#fff" {...S} strokeWidth={7} />
        <g transform={`rotate(${tilt} 200 190)`}>
          {/* الهوائي */}
          <g transform={`rotate(${ant} 200 82)`}><path d="M200 84 Q196 56 204 34" fill="none" {...S} /><circle cx={204} cy={26} r={14} fill={GOLD} {...S} strokeWidth={7} /></g>
          {/* الأذنين (براغي) */}
          <path d="M84 154 L62 156 L64 206 L86 206" fill="#fff" {...S} />
          <path d="M316 154 L338 156 L336 206 L314 206" fill="#fff" {...S} />
          {/* الراس: نفس شكل شعار الموقع */}
          <path d="M96 120 Q92 88 128 86 L268 82 Q304 82 306 116 L312 236 Q312 270 278 272 L128 276 Q92 276 92 242 Z" fill={GOLD} {...S} />
          {/* لمعة */}
          <path d="M120 104 Q160 98 196 98" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
          {face === 'smile' || face === 'laugh' || face === 'wink' ? <g><ellipse cx={124} cy={206} rx={16} ry={10} fill={BLUSH} opacity={0.8} /><ellipse cx={276} cy={206} rx={16} ry={10} fill={BLUSH} opacity={0.8} /></g> : null}
          {brows}
          {eye(158, false)}{eye(242, true)}
          {mouthEl}
          {face === 'worried' ? <path d="M300 120 Q306 134 300 142 Q294 134 300 120 Z" fill="#7EC8E3" stroke={INK} strokeWidth={4} /> : null}
        </g>
        {R}
      </g>
    </svg>
  );
};
