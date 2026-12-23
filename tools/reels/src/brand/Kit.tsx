// عدّة البراند (ستايل موقع محمد): ورق أبيض/كريمي، حبر أسود، خردلي، حواف مقصوصة باليد، ظل خردلي صلب، دودلز.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, Easing, random} from 'remotion';
import DOODLES from './doodles.json';
import {Boil, INK, GOLD, CREAM, SOFT} from './Mascot';
export {INK, GOLD, CREAM, SOFT};
export const MUTED = '#55534C', LINE = '#D9D5C9', BAD = '#B3261E', OK = '#2E8B57';
export const CUT = '26px 18px 30px 16px / 18px 28px 16px 26px';
export const DISPLAY = 'Marhey, PermanentMarker, sans-serif', BODY = 'Plex, sans-serif', MARKER = 'PermanentMarker, Marhey, sans-serif', MONO = "'DejaVu Sans Mono', monospace";
export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ltr: React.CSSProperties = {direction: 'ltr', unicodeBidi: 'isolate'};
export const useSp = (at: number, d = 12, st = 200) => spring({frame: useCurrentFrame() - at, fps: 30, config: {damping: d, stiffness: st, mass: 0.7}});

// خلفيات: ورق أبيض بنقاط خفيفة / كريمي / لوح أسود
export const Paper: React.FC<{tone?: 'white' | 'cream' | 'gold' | 'ink'}> = ({tone = 'white'}) => {
  const bg = tone === 'cream' ? SOFT : tone === 'gold' ? GOLD : tone === 'ink' ? INK : '#FFFFFF';
  const dot = tone === 'ink' ? 'rgba(229,181,68,.16)' : 'rgba(17,17,16,.09)';
  return <AbsoluteFill style={{background: bg, backgroundImage: `radial-gradient(${dot} 2.4px, transparent 2.6px)`, backgroundSize: '44px 44px'}} />;
};
// دودل من موقع محمد (بيرسم نفسه + غليان الخط)
export const Doodle: React.FC<{n: keyof typeof DOODLES; size?: number; at?: number; rot?: number; white?: boolean; style?: React.CSSProperties}> = ({n, size = 160, at = 0, rot = 0, white, style}) => {
  const f = useCurrentFrame(); const p = useSp(at, 9, 220); if (f < at) return null;
  const id = `bd${n}${at}`;
  return <svg viewBox="-8 -8 116 116" width={size} height={size} style={{overflow: 'visible', transform: `scale(${p}) rotate(${rot + Math.sin((f - at) / 10) * 3}deg)`, ...style}}>
    <defs><Boil id={id} scale={2} /></defs>
    <style>{`.${id} .d-fill{fill:${white ? '#fff' : GOLD};stroke:${INK};stroke-width:4.5}.${id} .d-line{stroke:${INK};stroke-width:4.5;fill:none}.${id} .d-dot{fill:${INK};stroke:none}.${id} path{stroke-linecap:round;stroke-linejoin:round}`}</style>
    <g className={id} filter={`url(#${id})`} dangerouslySetInnerHTML={{__html: (DOODLES as any)[n]}} />
  </svg>;
};
// عنوان ضخم بخط Marhey
export const Title: React.FC<{children: React.ReactNode; size?: number; c?: string; at?: number; style?: React.CSSProperties}> = ({children, size = 120, c = INK, at = 0, style}) => {
  const f = useCurrentFrame(); const p = useSp(at, 11, 180); if (f < at) return null;
  return <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: size, lineHeight: 1.18, color: c, textAlign: 'center', direction: 'rtl', transform: `translateY(${(1 - p) * 60}px) scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, (f - at) / 4), ...style}}>{children}</div>;
};
// كلمة جوّا مستطيل خردلي (الهايلايتر) — بيتمدد من اليمين
export const Mark: React.FC<{children: React.ReactNode; at?: number; rot?: number; bg?: string; c?: string}> = ({children, at = 0, rot = -2, bg = GOLD, c = INK}) => {
  const f = useCurrentFrame(); const w = interpolate(f, [at, at + 10], [0, 100], {...CL, easing: Easing.out(Easing.cubic)});
  return <span style={{position: 'relative', display: 'inline-block', padding: '0 .28em', margin: '0 .06em', color: c}}>
    <span style={{position: 'absolute', inset: '.12em -.02em .02em', background: bg, border: `5px solid ${INK}`, borderRadius: CUT, transform: `rotate(${rot}deg)`, clipPath: `inset(0 0 0 ${100 - w}%)`, boxShadow: `8px 8px 0 ${INK}`, zIndex: 0}} />
    <span style={{position: 'relative', zIndex: 1}}>{children}</span></span>;
};
// خط متعرّج تحت الكلمة بيرسم نفسه
export const Squiggle: React.FC<{at: number; w?: number; c?: string}> = ({at, w = 520, c = GOLD}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [at, at + 14], [1, 0], {...CL, easing: Easing.out(Easing.cubic)});
  const d = Array.from({length: 9}, (_, i) => `${i === 0 ? 'M' : 'Q'}${i * (w / 8) - (i ? w / 16 : 0)} ${i ? (i % 2 ? 2 : 26) : 14} ${i ? i * (w / 8) : ''} ${i ? 14 : ''}`).join(' ');
  return <svg width={w} height={36} viewBox={`-6 0 ${w + 12} 30`} style={{overflow: 'visible'}}><path d={d} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={p} /></svg>;
};
// بطاقة: أبيض + حبر + ظل خردلي صلب + حواف مقصوصة + ميلان
export const Card: React.FC<{children: React.ReactNode; at?: number; rot?: number; w?: number; bg?: string; shadow?: string; pad?: string; style?: React.CSSProperties}> = ({children, at = 0, rot = 0, w, bg = '#fff', shadow = GOLD, pad = '30px 40px', style}) => {
  const f = useCurrentFrame(); const p = useSp(at, 10, 210); if (f < at) return null;
  return <div style={{width: w, padding: pad, background: bg, border: `6px solid ${INK}`, borderRadius: CUT, boxShadow: `${18 * p}px ${18 * p}px 0 ${shadow}`, transform: `rotate(${rot * p}deg) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, (f - at) / 3), direction: 'rtl', ...style}}>{children}</div>;
};
// ستيكر (بطاقة صغيرة مايلة)
export const Sticker: React.FC<{at: number; children: React.ReactNode; rot?: number; bg?: string; size?: number}> = ({at, children, rot = -4, bg = GOLD, size = 64}) =>
  <Card at={at} rot={rot} bg={bg} shadow={INK} pad="10px 34px 18px"><div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: size, color: bg === INK ? GOLD : INK, whiteSpace: 'nowrap'}}>{children}</div></Card>;
// خط متقطع بيمشي عليه الضو (للربط بين العقد)
export const Dashed: React.FC<{x1: number; y1: number; x2: number; y2: number; at: number; c?: string}> = ({x1, y1, x2, y2, at, c = INK}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [at, at + 12], [0, 1], CL); if (f < at) return null;
  const len = Math.hypot(x2 - x1, y2 - y1); const t = ((f - at) % 30) / 30;
  return <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={c} strokeWidth={7} strokeDasharray="18 16" strokeDashoffset={-f * 2} strokeLinecap="round" />
    {p >= 1 ? <circle cx={x1 + (x2 - x1) * t} cy={y1 + (y2 - y1) * t} r={14} fill={GOLD} stroke={INK} strokeWidth={5} /> : null}
    {len < 0 ? null : null}</svg>;
};
// شرارات صغيرة حوالين إشي (حركة)
export const Burst: React.FC<{at: number; x: number; y: number; r?: number; c?: string}> = ({at, x, y, r = 120, c = INK}) => {
  const f = useCurrentFrame(); const t = f - at; if (t < 0 || t > 16) return null; const p = interpolate(t, [0, 16], [0, 1], {easing: Easing.out(Easing.cubic)});
  return <svg style={{position: 'absolute', left: x - r * 1.6, top: y - r * 1.6, overflow: 'visible'}} width={r * 3.2} height={r * 3.2}>{Array.from({length: 8}).map((_, i) => {const a = i / 8 * Math.PI * 2 + random(`b${at}`) ; const r0 = r * (0.6 + p * 0.6), r1 = r * (0.8 + p * 0.9);
    return <line key={i} x1={r * 1.6 + Math.cos(a) * r0} y1={r * 1.6 + Math.sin(a) * r0} x2={r * 1.6 + Math.cos(a) * r1} y2={r * 1.6 + Math.sin(a) * r1} stroke={i % 2 ? GOLD : c} strokeWidth={9} strokeLinecap="round" opacity={1 - p} />;})}</svg>;
};
// انتقال ورقة: لوح خردلي/أسود بيمسح الشاشة
export const Wipe: React.FC<{at: number; c?: string}> = ({at, c = GOLD}) => {
  const f = useCurrentFrame(); const t = f - at; if (t < -1 || t > 14) return null;
  const x = interpolate(t, [0, 7, 14], [110, 0, -110], {...CL, easing: Easing.inOut(Easing.cubic)});
  return <AbsoluteFill style={{background: c, transform: `translateX(${x}%) skewX(-8deg)`, borderLeft: `10px solid ${INK}`, borderRight: `10px solid ${INK}`}} />;
};
