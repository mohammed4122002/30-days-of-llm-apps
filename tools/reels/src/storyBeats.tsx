// @ts-nocheck
// مكوّنات مشتركة لريلز الأسلوب القصصي (اليوم 15+): لوح القواعد، تيرمنال، ختم، كرت عنوان
import React from 'react';
import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {ltr} from './voiceKit';
import {At, Burst, Cam, F, Pop, RED, Room, Sticker, lerp} from './storyKit';

export const GREEN = '#2f8f4e';

// 3 قواعد «احفظ» بكروت زجاجية راقية + 🔖
export const SaveBoard: React.FC<{T: (s: number) => number; title: number; rules: [React.ReactNode, number][]; saved: number}> = ({T, title, rules, saved}) => {
  const f = useCurrentFrame(); const on = f >= F(T(saved));
  return <AbsoluteFill>
    <Lux a="#FFE2A0" b="#FFD7C2" />
    <Cam keys={[[0, 1.05, 0, 30], [T(rules[2][1]) + 1, 1, 0, 0], [T(saved) - 0.1, 1.04, 0, 0]]}>
      <Kicker T={T} at={title} en="SAVE THIS · CHEAT SHEET">📌 احفظ هاي القواعد الثلاث</Kicker>
      {rules.map(([t, at], i) => { const k = lerp(f, F(T(at)), F(T(at)) + 16, 0, 1, Easing.out(Easing.back(1.4)));
        return <At key={i} x={540} y={560 + i * 235}><div style={{opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * (i % 2 ? -420 : 420)}px) rotate(${(1 - k) * (i % 2 ? -6 : 6)}deg)`}}>
          <Shine T={T} at={at + 0.4}><Glass w={880} pad="24px 30px"><div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <GoldBig size={92}>0{i + 1}</GoldBig>
            <span style={{fontWeight: 800, fontSize: 42, color: INK, lineHeight: 1.35, flex: 1}}>{t}</span>
            <span style={{width: 60, height: 60, borderRadius: 30, background: k > 0.9 ? GREEN : '#ddd', color: '#fff', fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>✓</span>
          </div></Glass></Shine></div></At>; })}
      <At x={540} y={1610}><Pop at={T(saved)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: INK, color: GOLD_LT, borderRadius: 999, padding: '14px 40px', fontWeight: 800, fontSize: 46, direction: 'rtl', boxShadow: '0 20px 40px rgba(0,0,0,.25)', transform: `scale(${on ? 1 + 0.04 * Math.sin(f / 4) : 1})`}}>🔖 احفظ الفيديو</div></Pop></At>
    </Cam>
    <Burst at={T(saved) + 0.05} x={540} y={1610} />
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
  <div style={{display: 'flex', alignItems: 'center', gap: 12, background: on > 0.5 ? c : '#fff', border: `6px solid ${INK}`, borderRadius: 999, padding: '12px 32px', boxShadow: on > 0.5 ? `0 0 ${30 * on}px rgba(232,192,102,.9), 6px 7px 0 ${INK}` : `6px 7px 0 rgba(0,0,0,.2)`, fontFamily: 'monospace', fontWeight: 800, fontSize: 46, color: INK, direction: 'ltr', whiteSpace: 'nowrap'}}>
    <span style={{fontSize: 54}}>{icon}</span>{label}</div>
);

// ───────── طبقة «راقية»: خلفية أورورا ناعمة + غبار ذهبي + حبيبات ─────────
export const Lux: React.FC<{a?: string; b?: string; base?: string; dust?: boolean}> = ({a = '#FFE7B0', b = '#CFE3FF', base = '#FBF7EF', dust = true}) => {
  const f = useCurrentFrame();
  const blob = (c: string, x: number, y: number, r: number, k: number) => <div style={{position: 'absolute', left: x + Math.sin(f / (90 + k * 20) + k) * 80 - r, top: y + Math.cos(f / (110 + k * 15) + k) * 70 - r, width: r * 2, height: r * 2, borderRadius: '50%', background: c, filter: 'blur(90px)', opacity: 0.75}} />;
  return <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
    {blob(a, 220, 380, 420, 1)}{blob(b, 900, 900, 460, 2)}{blob(a, 600, 1700, 380, 3)}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 60%)'}} />
    {dust ? Array.from({length: 26}).map((_, i) => { const x = random('dx' + i) * 1080, sp = 0.4 + random('ds' + i) * 0.9, y = (random('dy' + i) * 2100 - f * sp) % 2100;
      return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 30 + i) * 14, top: (y < 0 ? y + 2100 : y) - 90, width: 4 + random('dr' + i) * 6, height: 4 + random('dr' + i) * 6, borderRadius: '50%', background: GOLD_LT, opacity: 0.25 + 0.35 * Math.abs(Math.sin(f / 20 + i)), boxShadow: '0 0 10px #E8C066'}} />; }) : null}
    <AbsoluteFill style={{opacity: 0.06, backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '5px 5px'}} />
    <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(60,40,10,.18)'}} />
  </AbsoluteFill>;
};
// كرت زجاجي راقٍ
export const Glass: React.FC<{w?: number; children: React.ReactNode; pad?: string; dir?: 'rtl' | 'ltr'; dark?: boolean; r?: number}> = ({w = 820, children, pad = '28px 34px', dir = 'rtl', dark, r = 36}) => (
  <div style={{width: w, padding: pad, borderRadius: r, direction: dir, background: dark ? 'linear-gradient(160deg,rgba(26,24,20,.92),rgba(12,11,9,.96))' : 'linear-gradient(160deg,rgba(255,255,255,.92),rgba(255,255,255,.72))',
    border: dark ? '2px solid rgba(232,192,102,.55)' : '2px solid rgba(255,255,255,.95)', boxShadow: '0 30px 70px rgba(70,50,10,.22), 0 6px 18px rgba(70,50,10,.12), inset 0 1px 0 rgba(255,255,255,.8)', backdropFilter: 'blur(14px)', position: 'relative', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 6, background: 'linear-gradient(90deg,#B8862E,#F6D98A,#B8862E)'}} />{children}</div>
);
// لمعة ضوء بتمر على العنصر
export const Shine: React.FC<{T: (s: number) => number; at: number; children: React.ReactNode; r?: number}> = ({T, at, children, r = 36}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(T(at)), F(T(at)) + 22, -0.4, 1.4, Easing.inOut(Easing.cubic));
  return <div style={{position: 'relative', borderRadius: r, overflow: 'hidden'}}>{children}
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(105deg, transparent ${k * 100 - 18}%, rgba(255,255,255,.75) ${k * 100}%, transparent ${k * 100 + 18}%)`, mixBlendMode: 'overlay'}} /></div>;
};
// طفو ناعم
export const Float: React.FC<{children: React.ReactNode; amp?: number; seed?: number}> = ({children, amp = 10, seed = 0}) => {
  const f = useCurrentFrame(); return <div style={{transform: `translateY(${Math.sin(f / 22 + seed) * amp}px) rotate(${Math.sin(f / 40 + seed) * 0.8}deg)`}}>{children}</div>;
};
// رقم/كلمة ذهبية ضخمة
export const GoldBig: React.FC<{children: React.ReactNode; size?: number; c?: string}> = ({children, size = 150, c}) => (
  <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: size, lineHeight: 1, direction: 'ltr', whiteSpace: 'nowrap',
    ...(c ? {color: c} : {background: 'linear-gradient(180deg,#F9E3A3 0%,#E2B04A 45%,#9C6B1C 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}),
    filter: 'drop-shadow(0 10px 18px rgba(80,50,0,.28))'}}>{children}</div>
);
// شريحة عنوان راقية (فوق): خط ذهبي صغير + نص
export const Kicker: React.FC<{T: (s: number) => number; at: number; en?: string; children: React.ReactNode; y?: number}> = ({T, at, en, children, y = 310}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(T(at)), F(T(at)) + 14, 0, 1, Easing.out(Easing.cubic));
  return <At x={540} y={y}><div style={{opacity: k, transform: `translateY(${(1 - k) * -30}px)`, textAlign: 'center'}}>
    {en ? <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, letterSpacing: 6, color: '#9C6B1C', marginBottom: 10, direction: 'ltr'}}>— {en} —</div> : null}
    <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 64, color: INK, direction: 'rtl', whiteSpace: 'nowrap', textShadow: '0 4px 0 rgba(232,192,102,.45)'}}>{children}</div>
    <div style={{height: 7, width: 220 * k, margin: '12px auto 0', borderRadius: 4, background: 'linear-gradient(90deg,#B8862E,#F6D98A,#B8862E)'}} /></div></At>;
};
