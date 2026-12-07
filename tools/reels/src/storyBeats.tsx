// @ts-nocheck
// مكوّنات مشتركة لريلز الأسلوب القصصي (اليوم 15+): لوح القواعد، تيرمنال، ختم، كرت عنوان
import React from 'react';
import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {ltr} from './voiceKit';
import {At, Burst, Cam, F, Pop, RED, Room, Sticker, lerp} from './storyKit';

export const GREEN = '#2f8f4e';

// لوح فلين عليه 3 قواعد مثبّتة بدبابيس + 🔖 احفظ
export const SaveBoard: React.FC<{T: (s: number) => number; title: number; rules: [React.ReactNode, number][]; saved: number}> = ({T, title, rules, saved}) => {
  const f = useCurrentFrame(); const on = f >= F(T(saved)); const BG = ['#FFF1C4', '#DFF3E4', '#E3EEF8'];
  return <AbsoluteFill>
    <Cam keys={[[0, 1.04, 0, 20], [T(rules[2][1]), 1, 0, 0], [T(saved) - 0.1, 1.05, 0, 0]]}>
      <Room id="svb" wall="#F6EBD6" floor="#CDB38A" pattern="dots" horizon={1250}>
        <rect x={90} y={300} width={900} height={940} rx={18} fill="#C8A27A" stroke="#8a6a46" strokeWidth={16} />
        <g opacity={0.25}>{Array.from({length: 60}).map((_, i) => <circle key={i} cx={110 + random('k' + i) * 860} cy={320 + random('l' + i) * 900} r={3} fill="#6b4c2a" />)}</g>
      </Room>
      <At x={540} y={380}><Pop at={T(title)} y={-40}><div style={{fontWeight: 800, fontSize: 54, color: INK, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '4px 30px', direction: 'rtl', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>📌 احفظ هاي القواعد الثلاث</div></Pop></At>
      {rules.map(([t, at], i) => <At key={i} x={540 + (i - 1) * 40} y={620 + i * 240}><Pop at={T(at)} y={-80} rot={(i - 1) * 10}>
        <div style={{position: 'relative', width: 800, background: BG[i], border: `5px solid ${INK}`, borderRadius: 10, padding: '26px 30px', boxShadow: '8px 10px 0 rgba(0,0,0,.25)', direction: 'rtl', transform: `rotate(${(i - 1) * -2.5}deg)`}}>
          <div style={{position: 'absolute', top: -22, left: '50%', width: 36, height: 36, borderRadius: '50%', background: RED, border: `4px solid ${INK}`}} />
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 64, color: GOLD}}>0{i + 1}</span>
            <span style={{fontWeight: 800, fontSize: 42, color: INK, lineHeight: 1.3}}>{t}</span></div></div></Pop></At>)}
      <At x={890} y={1310}><Pop at={T(saved)} from={0.2}><div style={{fontSize: 90, transform: `scale(${on ? 1 + 0.08 * Math.sin(f / 4) : 1})`, filter: 'drop-shadow(0 0 16px #E8C066)'}}>🔖</div></Pop></At>
    </Cam>
    <Burst at={T(saved) + 0.05} x={890} y={1310} />
  </AbsoluteFill>;
};

// سطر بينكتب حرف حرف
export const useTyped = (T: (s: number) => number) => {
  const f = useCurrentFrame();
  return (s: string, a: number, b: number) => { const ch = Array.from(s); return ch.slice(0, Math.round(lerp(f, F(T(a)), F(T(b)), 0, ch.length, Easing.linear))).join(''); };
};
// تيرمنال: سطور [لون، محتوى، وقت الظهور، rtl؟]
export const Terminal: React.FC<{T: (s: number) => number; title?: string; lines: [string, React.ReactNode, number, boolean?][]; w?: number; size?: number; minH?: number; big?: number}> = ({T, title = 'python app.py', lines, w = 900, size = 34, minH = 380}) => {
  const f = useCurrentFrame();
  return <div style={{width: w, background: '#14161b', border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `12px 14px 0 ${GOLD_LT}`, overflow: 'hidden', fontFamily: 'monospace', fontSize: size, fontWeight: 700}}>
    <div style={{display: 'flex', gap: 10, padding: '14px 20px', background: '#23262d'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />)}
      <span style={{color: '#8c8377', marginLeft: 16, fontSize: 24}}>{title}</span></div>
    <div style={{padding: '14px 26px 26px', minHeight: minH}}>
      {lines.map(([c, txt, at, rtl], i) => f >= F(T(at)) ? <div key={i} style={{color: c, direction: rtl ? 'rtl' : 'ltr', textAlign: rtl ? 'right' : 'left', marginTop: 12, fontFamily: rtl ? 'Cairo' : 'monospace'}}>{txt}</div> : null)}
    </div></div>;
};
// ختم كبير مايل
export const Stamp: React.FC<{T: (s: number) => number; at: number; c?: string; size?: number; rot?: number; children: React.ReactNode}> = ({T, at, c = GREEN, size = 60, rot = -6, children}) => (
  <Pop at={T(at)} from={2.4} d={8}><div style={{border: `9px solid ${c}`, color: c, borderRadius: 22, padding: '0 28px', fontWeight: 800, fontSize: size, background: 'rgba(255,255,255,.95)', transform: `rotate(${rot}deg)`, direction: 'rtl', whiteSpace: 'nowrap'}}>{children}</div></Pop>
);
// كرت أبيض بحد أسود وظل ذهبي
export const Card: React.FC<{w?: number; children: React.ReactNode; bg?: string; pad?: string; dir?: 'rtl' | 'ltr'}> = ({w = 760, children, bg = '#fff', pad = '22px 30px', dir = 'rtl'}) => (
  <div style={{width: w, background: bg, border: `6px solid ${INK}`, borderRadius: 30, padding: pad, boxShadow: `10px 12px 0 ${GOLD_LT}`, direction: dir}}>{children}</div>
);
// عنوان المشهد فوق + سطر إنجليزي صغير تحته
export const Title: React.FC<{T: (s: number) => number; at: number; children: React.ReactNode; en?: string; bg?: string; y?: number}> = ({T, at, children, en, bg = '#fff', y = 240}) => <>
  <At x={540} y={y}><Pop at={T(at)} y={-40}><Sticker size={52} bg={bg}>{children}</Sticker></Pop></At>
  {en ? <At x={540} y={y + 120}><Pop at={T(at) + 0.3}><Sticker size={28} bg={INK} color={GOLD_LT}><span style={ltr}>{en}</span></Sticker></Pop></At> : null}
</>;
// عقدة (node) بخريطة: دائرة/كبسولة بأيقونة واسم
export const Node: React.FC<{label: string; icon: string; on?: number; c?: string}> = ({label, icon, on = 1, c = GOLD_LT}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, background: on > 0.5 ? c : '#fff', border: `6px solid ${INK}`, borderRadius: 999, padding: '10px 28px', boxShadow: on > 0.5 ? `0 0 ${30 * on}px rgba(232,192,102,.9), 6px 7px 0 ${INK}` : `6px 7px 0 rgba(0,0,0,.2)`, fontFamily: 'monospace', fontWeight: 800, fontSize: 38, color: INK, direction: 'ltr', whiteSpace: 'nowrap'}}>
    <span style={{fontSize: 44}}>{icon}</span>{label}</div>
);
