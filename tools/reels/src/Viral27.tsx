// ريل اليوم 27 (نشر التطبيق على Hugging Face Spaces) — مع مشاهد 3D حقيقية بـ Three.js (@remotion/three) — ستايل «فايرل»: لقطة جديدة كل 2-3 ثواني، زوم ضربات، كابشن ضخم كلمة بكلمة، ستيكرات إيموجي، شريط تقدّم.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';
const BeatStart = React.createContext(0);
import P from './voiceDay27.json';
import {Globe3D} from './three/Globe3D';
import {Ribbon3D} from './three/Ribbon3D';
import {Core3D} from './three/Core3D';
import {DayRing3D} from './three/DayRing3D';

const FPS = 30, SP = (P as any).speed ?? 1, OFF = P.off;
export const viral27Frames = Math.round(P.end * FPS);
const A = (s: number) => Math.round((s / SP + OFF) * FPS);
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const G1 = '#FFF1C4', G2 = '#F2C45A', G3 = '#C9A24B', RED = '#FF4D42', INK = '#0A0907';
const ltr: React.CSSProperties = {direction: 'ltr'};
const MONO = "'DejaVu Sans Mono', monospace";
const gold: React.CSSProperties = {background: `linear-gradient(100deg,${G1},${G2} 45%,${G3} 90%)`, WebkitBackgroundClip: 'text', color: 'transparent'};
const stroke = '0 0 2px #000, 0 6px 0 rgba(0,0,0,.55), 0 10px 40px rgba(0,0,0,.9)';

const useS = (at: number, d = 12, st = 200) => {const f = useCurrentFrame(); return spring({frame: f - at, fps: FPS, config: {damping: d, stiffness: st, mass: 0.7}});};

// ── لقطة (Beat): خلفية كاملة بتدخل بضربة زوم ──
const Beat: React.FC<{a: number; b: number; children: React.ReactNode; punch?: number}> = ({a, b, children, punch = 0.12}) => {
  const f = useCurrentFrame(); const fa = A(a), fb = A(b);
  if (f < fa || f >= fb) return null;
  const p = spring({frame: f - fa, fps: FPS, config: {damping: 14, stiffness: 160}});
  const drift = interpolate(f, [fa, fb], [0, 0.05]);
  const q = interpolate(f, [fa, fa + 6], [0, 1], {...CL, easing: Easing.out(Easing.cubic)}); const dir = random(`w${a}`) > 0.5 ? 1 : -1;
  const sw = interpolate(f, [fa, fa + 14], [-0.4, 1.4], CL);
  return <AbsoluteFill style={{transform: `translateX(${(1 - q) * dir * 260}px) scale(${1 + punch * (1 - p) + drift})`, filter: q < 1 ? `blur(${(1 - q) * 14}px)` : undefined}}>
    <BeatStart.Provider value={fa}>{children}</BeatStart.Provider>
    {sw < 1.35 ? <AbsoluteFill style={{background: `linear-gradient(115deg, transparent ${sw * 100 - 18}%, rgba(255,226,150,.28) ${sw * 100}%, transparent ${sw * 100 + 18}%)`, mixBlendMode: 'screen', pointerEvents: 'none'}} /> : null}
  </AbsoluteFill>;
};
// شرارات ذهبية طايرة فوق المشهد (حياة)
const Embers: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>{Array.from({length: 26}).map((_, i) => {
    const sp = 1.2 + random(`es${i}`) * 2.4; const x0 = random(`ex${i}`) * 1080; const y = 1920 - ((random(`ey${i}`) * 1920 + f * sp) % 2100);
    const x = x0 + Math.sin(f / (18 + i) + i) * 40; const r = 3 + random(`er${i}`) * 7; const tw = 0.5 + 0.5 * Math.sin(f / 5 + i * 1.7);
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: '#FFD98A', opacity: 0.35 + 0.55 * tw, boxShadow: `0 0 ${r * 3}px ${r}px rgba(242,180,70,.55)`}} />;})}</AbsoluteFill>;
};
const Photo: React.FC<{src: string; dim?: number; pos?: string; t0?: number}> = ({src, dim = 0.25, pos = 'center', t0}) => {
  const fa = t0 === undefined ? React.useContext(BeatStart) : A(t0); const vid = src.replace(/\.jpg$/, '.mp4'); const st: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: 'brightness(1.05) saturate(.95) contrast(1.05)'};
  return <AbsoluteFill>
    {src.startsWith('v27/') ? <Sequence from={fa} layout="none"><OffthreadVideo muted src={staticFile(vid)} style={st} /></Sequence> : <Img src={staticFile(src)} style={st} />}
    <Embers />
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim}) 0%, rgba(0,0,0,${dim * 0.4}) 40%, rgba(0,0,0,${dim + 0.35}) 100%)`}} /></AbsoluteFill>;
};
const Dark: React.FC<{glow?: string}> = ({glow = 'rgba(242,196,90,.22)'}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 36%, ${glow}, transparent 62%), linear-gradient(180deg,#15120c,#070605)`}}>
    <div style={{position: 'absolute', left: -540, right: -540, top: 1150, height: 900, transform: 'perspective(700px) rotateX(62deg)', transformOrigin: 'top',
      backgroundImage: 'linear-gradient(rgba(242,196,90,.16) 2px, transparent 2px), linear-gradient(90deg, rgba(242,196,90,.16) 2px, transparent 2px)', backgroundSize: '90px 90px',
      backgroundPosition: `0 ${(f * 2) % 90}px`, maskImage: 'linear-gradient(180deg, rgba(0,0,0,.9), transparent 75%)', WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,.9), transparent 75%)'}} />
    {Array.from({length: 14}).map((_, i) => {const r = 30 + random(`br${i}`) * 90; const x = random(`bx${i}`) * 1080; const y = (random(`by${i}`) * 1920 - f * (0.3 + random(`bs${i}`) * 0.5) + 3840) % 1920;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: 'radial-gradient(circle, rgba(242,196,90,.25), transparent 70%)', filter: 'blur(2px)'}} />;})}
  </AbsoluteFill>;
};
const Pop: React.FC<{at: number; children: React.ReactNode; s?: number; y?: number; rot?: number; style?: React.CSSProperties}> = ({at, children, s = 0.3, y = 0, rot = 0, style}) => {
  const f = useCurrentFrame(); const p = useS(at, 10, 220); if (f < at) return null;
  return <div style={{transform: `translateY(${y * (1 - p)}px) scale(${s + (1 - s) * p}) rotate(${rot * (1 - p)}deg)`, opacity: Math.min(1, (f - at) / 3), ...style}}>{children}</div>;
};
const Pos: React.FC<{x?: number; y: number; children: React.ReactNode}> = ({x = 540, y, children}) => (
  <div style={{position: 'absolute', left: x - 540, top: y, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{children}</div>
);
const txtLen = (c: React.ReactNode): number => typeof c === 'string' ? c.length : Array.isArray(c) ? c.reduce((a: number, x) => a + txtLen(x), 0) : React.isValidElement(c) ? txtLen((c.props as any).children) : 0;
const Huge: React.FC<{children: React.ReactNode; size?: number; g?: boolean; c?: string; dir?: 'rtl' | 'ltr'}> = ({children, size = 170, g = true, c, dir = 'rtl'}) => {
  const n = txtLen(children); const fs = n ? Math.min(size, 980 / (n * 0.5)) : size;
  return <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: fs, lineHeight: 1.15, whiteSpace: 'nowrap', textAlign: 'center', direction: dir, ...(g && !c ? {...gold, filter: 'drop-shadow(0 0 40px rgba(242,196,90,.5)) drop-shadow(0 10px 30px rgba(0,0,0,.9))'} : {color: c ?? '#fff', textShadow: stroke})}}>{children}</div>;
};
const Emo: React.FC<{at: number; e: string; x: number; y: number; size?: number; rot?: number}> = ({at, e, x, y, size = 150, rot = -12}) => {
  const f = useCurrentFrame(); const p = useS(at, 8, 260); if (f < at) return null;
  return <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, fontSize: size, transform: `scale(${p}) rotate(${rot + Math.sin((f - at) / 8) * 5}deg)`, filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.6))'}}>{e}</div>;
};
const Notif: React.FC<{at: number; app: string; ic: string; t: string; out?: [number, number, number]}> = ({at, app, ic, t, out}) => {
  const f = useCurrentFrame(); const p = useS(at, 13, 200); if (f < at) return null;
  const o = out ? interpolate(f, [out[0], out[0] + 10], [0, 1], {...CL, easing: Easing.in(Easing.cubic)}) : 0;
  return <div style={{width: 900, padding: '24px 30px', borderRadius: 40, background: 'rgba(30,28,24,.82)', backdropFilter: 'blur(20px)', border: '1.5px solid rgba(255,255,255,.12)',
    boxShadow: '0 20px 60px rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', gap: 24, direction: 'rtl', marginBottom: 20,
    transform: `translateY(${(1 - p) * -120}px) translate(${o * (out?.[1] ?? 0)}px, ${o * 300}px) rotate(${o * (out?.[2] ?? 0)}deg)`, opacity: p * (1 - o * 0.9)}}>
    <div style={{width: 92, height: 92, borderRadius: 22, background: 'rgba(242,196,90,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54}}>{ic}</div>
    <div style={{flex: 1}}><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Cairo', fontWeight: 800, fontSize: 28, color: '#b9b0a0'}}><span>{app}</span><span style={ltr}>now</span></div>
      <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 42, color: '#fff'}}>{t}</div></div>
  </div>;
};
const Chart: React.FC<{at: number; up: boolean; w?: number}> = ({at, up, w = 820}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [at, at + 24], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const pts = up ? [[0, 300], [120, 270], [240, 285], [360, 200], [480, 180], [600, 90], [720, 20]] : [[0, 200], [120, 206], [240, 196], [360, 210], [480, 200], [600, 205], [720, 202]];
  return <svg width={w} height={330} viewBox="-20 0 760 330"><path d={pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ')} stroke={up ? G2 : '#77706a'} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round"
    strokeDasharray={1200} strokeDashoffset={1200 * (1 - p)} style={{filter: up ? `drop-shadow(0 0 18px ${G2})` : 'none'}} /></svg>;
};


const Count: React.FC<{at: number; dur: number; from?: number; to: number}> = ({at, dur, from = 0, to}) => {const f = useCurrentFrame(); return <>{Math.round(interpolate(f, [at, at + dur], [from, to], {...CL, easing: Easing.out(Easing.cubic)})).toLocaleString('en-US')}</>;};
const Count2: React.FC<{at: number; dur: number; from: number; to: number}> = ({at, dur, from, to}) => {const f = useCurrentFrame(); return <>{String(Math.round(interpolate(f, [at, at + dur], [from, to], CL))).padStart(2, '0')}</>;};
const Glass: React.FC<{w?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, children, style}) => (
  <div style={{width: w, padding: '26px 34px', borderRadius: 36, background: 'linear-gradient(160deg, rgba(36,32,26,.88), rgba(14,12,10,.92))', border: '2px solid rgba(242,196,90,.45)',
    boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 50px rgba(242,196,90,.15), inset 0 1px 0 rgba(255,241,196,.12)', backdropFilter: 'blur(12px)', ...style}}>{children}</div>
);
const Tagx: React.FC<{c: string; children: React.ReactNode}> = ({c, children}) => <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 100, color: c, WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,.8)'}}>{children}</div>;
const Col: React.FC<{on: boolean; t: string; en: string; w?: number}> = ({on, t, en, w = 1}) => (
  <div style={{flex: w, textAlign: 'center', padding: '14px 0', borderRadius: 20, background: on ? 'rgba(242,196,90,.25)' : 'transparent', transform: on ? 'scale(1.05)' : 'none'}}>
    <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 64, color: on ? G1 : '#fff'}}>{t}</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: G2}}>{en}</div></div>
);
const Ex: React.FC<{t: string}> = ({t}) => <div style={{padding: '16px 50px 26px', borderRadius: 30, background: 'rgba(30,27,22,.9)', border: '2px solid rgba(255,255,255,.15)', fontFamily: 'Cairo', fontWeight: 800, fontSize: 100, color: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{t}</div>;
const Lab: React.FC<{c: string; t: string}> = ({c, t}) => <div style={{marginTop: 26, padding: '8px 46px 18px', borderRadius: 26, background: c, color: c === RED ? '#fff' : INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 84, boxShadow: `0 0 50px ${c}88`}}>{t}</div>;
const VS: React.FC<{e: string; t: string; c: string}> = ({e, t, c}) => <div style={{width: 380, padding: '30px 0', borderRadius: 40, background: 'rgba(20,18,14,.9)', border: `4px solid ${c}`, textAlign: 'center', boxShadow: `0 0 50px ${c}44`}}>
  <div style={{fontSize: 170}}>{e}</div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 64, color: c}}>{t}</div></div>;
const Stamp: React.FC<{at: number; children: React.ReactNode; size?: number}> = ({at, children, size = 100}) => {
  const f = useCurrentFrame(); const p = useS(at, 9, 260); if (f < at) return null;
  return <div style={{transform: `rotate(-8deg) scale(${2.4 - 1.4 * p})`, opacity: Math.min(1, (f - at) / 3), padding: '6px 50px 20px', border: `10px solid ${RED}`, borderRadius: 30, color: RED, background: 'rgba(10,9,7,.85)',
    fontFamily: 'Cairo', fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', direction: 'rtl', boxShadow: '0 0 80px rgba(255,77,66,.5)'}}>{children}</div>;
};
type Tk = [string, string];
const Code: React.FC<{lines: {at: number; t: Tk[]; hl?: boolean; bad?: boolean}[]}> = ({lines}) => {
  const f = useCurrentFrame();
  return <div style={{width: 980, borderRadius: 30, overflow: 'hidden', background: 'rgba(16,14,11,.95)', border: '2px solid rgba(242,196,90,.4)', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 50px rgba(242,196,90,.15)', ...ltr}}>
    <div style={{display: 'flex', gap: 12, padding: '18px 24px', background: 'rgba(0,0,0,.3)'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}<span style={{marginLeft: 16, fontFamily: MONO, fontSize: 26, color: G2}}>app.py</span></div>
    <div style={{padding: '14px 0 20px'}}>{lines.map((l, i) => {const ty = interpolate(f, [l.at, l.at + 14], [0, 1], CL); const full = l.t.map((x) => x[0]).join(''); let left = Math.round(full.length * ty);
      return <div key={i} style={{display: 'flex', alignItems: 'center', minHeight: 72, padding: '0 24px', opacity: f >= l.at ? 1 : 0, background: l.bad ? 'rgba(255,77,66,.18)' : l.hl && ty >= 1 ? 'rgba(242,196,90,.14)' : 'transparent', borderLeft: `6px solid ${l.bad ? RED : l.hl && ty >= 1 ? G2 : 'transparent'}`}}>
        <span style={{flex: 1, fontFamily: MONO, fontSize: 40, whiteSpace: 'pre'}}>{l.t.map((x, k) => {const s = x[0].slice(0, Math.max(0, left)); left -= x[0].length; return <span key={k} style={{color: x[1]}}>{s}</span>;})}</span>
        {ty >= 1 && !l.bad ? <Pop at={l.at + 15} s={0.2}><span style={{fontSize: 44}}>✅</span></Pop> : null}{l.bad ? <Pop at={l.at + 18} s={0.2}><span style={{fontSize: 44}}>❌</span></Pop> : null}</div>;})}</div>
  </div>;
};
const Split: React.FC<{n: string; t: string; en: string}> = ({n, t, en}) => <div style={{width: 440, padding: '30px 0', borderRadius: 40, background: 'rgba(10,9,7,.88)', border: `4px solid ${G2}`, textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: G2, letterSpacing: 6}}>{en}</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 150, color: G1}}>{n}</div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 54, color: '#fff'}}>{t}</div></div>;
const TT: React.FC<{n: string; bad?: boolean}> = ({n, bad}) => <div style={{width: 450, padding: '24px 20px', borderRadius: 34, background: 'rgba(10,9,7,.9)', border: `4px solid ${bad ? RED : G2}`, textAlign: 'center', boxShadow: bad ? '0 0 60px rgba(255,77,66,.5)' : 'none'}}>
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, color: bad ? RED : G2, letterSpacing: 6}}>{n}</div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 60, color: '#fff', marginTop: 10}}>«خدمة رائعة»</div></div>;
const Bar: React.FC<{at: number; dur: number; w: number}> = ({at, dur, w}) => {const f = useCurrentFrame(); const p = interpolate(f, [at, at + dur], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  return <div style={{width: w, height: 28, borderRadius: 14, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}><div style={{width: `${p * 100}%`, height: '100%', background: `linear-gradient(90deg,${G3},${G2},${G1})`, boxShadow: `0 0 24px ${G2}`}} /></div>;};
const Toggle: React.FC<{e: string; n: string; t: string; on: boolean}> = ({e, n, t, on}) => <div style={{width: 900, display: 'flex', alignItems: 'center', gap: 30, padding: '30px 40px', borderRadius: 40, background: 'rgba(20,18,14,.92)', border: `4px solid ${on ? G2 : 'rgba(255,255,255,.12)'}`, boxShadow: on ? '0 0 60px rgba(242,196,90,.4)' : 'none', transform: on ? 'scale(1.04)' : 'scale(.96)', opacity: on ? 1 : 0.6, ...ltr}}>
  <span style={{fontSize: 110}}>{e}</span><div style={{flex: 1}}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 64, color: '#fff'}}>{n}</div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 48, color: G2}}>{t}</div></div>
  <div style={{width: 150, height: 80, borderRadius: 40, background: on ? G2 : '#3a352d', position: 'relative'}}><div style={{position: 'absolute', top: 8, left: on ? 78 : 8, width: 64, height: 64, borderRadius: 32, background: on ? INK : '#8a8276'}} /></div></div>;
const Rule: React.FC<{at: number; n: string; t: React.ReactNode}> = ({at, n, t}) => (
  <Pop at={at} s={0.3} rot={-4}><div style={{width: 960, display: 'flex', alignItems: 'center', gap: 28, padding: '26px 32px', borderRadius: 36, background: 'rgba(20,18,14,.92)', border: `3px solid ${G2}`, boxShadow: '0 0 40px rgba(242,196,90,.25)', direction: 'rtl', marginBottom: 30}}>
    <div style={{minWidth: 110, height: 110, borderRadius: 28, background: `linear-gradient(135deg,${G1},${G2})`, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cairo', fontWeight: 800, fontSize: 70}}>{n}</div>
    <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 54, color: '#fff', lineHeight: 1.25}}>{t}</div></div></Pop>
);

// ── الكابشن الضخم ──
const GOLD = new Set((P as any).goldWords as string[]);
const Captions: React.FC<{y?: number}> = ({y = 1180}) => {
  const f = useCurrentFrame(); const t = f / FPS - OFF;
  const pg = (P.pages as any[]).find((p) => t >= p.s - 0.03 && t < p.e + 0.05); if (!pg) return null;
  return <div style={{position: 'absolute', top: y, left: 30, right: 30, display: 'flex', justifyContent: 'center'}}>
    <div style={{direction: 'rtl', display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', fontFamily: 'Cairo', fontWeight: 800, lineHeight: 1.2}}>
      {pg.w.map(([w, ws]: [string, number], i: number) => {
        const wf = Math.round((ws + OFF) * FPS); const on = f >= wf - 1; const nxt = pg.w[i + 1]; const act = on && (!nxt || f < Math.round((nxt[1] + OFF) * FPS) - 1);
        const p = spring({frame: f - wf, fps: FPS, config: {damping: 11, stiffness: 260, mass: 0.6}});
        const g = GOLD.has(w);
        return <span key={i} style={{fontSize: 100, opacity: on ? 1 : 0, transform: `scale(${on ? 0.6 + 0.4 * p + (act ? 0.1 : 0) : 0.6}) translateY(${on ? (1 - p) * 30 : 30}px) rotate(${act ? -2 : 0}deg)`, display: 'inline-block',
          padding: '0 18px 8px', borderRadius: 18, background: act ? `linear-gradient(100deg,${G1},${G2})` : 'transparent', boxShadow: act ? '0 10px 30px rgba(0,0,0,.6), 0 0 40px rgba(242,196,90,.45)' : 'none',
          color: act ? INK : g ? G2 : '#fff', WebkitTextStroke: act ? '0' : '9px #000', paintOrder: 'stroke fill', textShadow: act ? 'none' : '0 8px 24px rgba(0,0,0,.8)', ...(/[a-zA-Z]/.test(w) && !/[\u0600-\u06FF]/.test(w) ? ltr : {})}}>{w}</span>;
      })}
    </div>
  </div>;
};

// ── اللقطات ──
const Chip: React.FC<{at: number; e: string; t: string; s?: string; rot?: number; hot?: boolean}> = ({at, e, t, s, rot = 0, hot}) => (
  <Pop at={at} s={0.4} rot={rot}><div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 40px 22px 26px', borderRadius: 36, direction: 'rtl', marginBottom: 26,
    background: hot ? `linear-gradient(120deg,${G1},${G2} 55%,${G3})` : 'rgba(14,12,9,.82)', border: hot ? 0 : '2.5px solid rgba(242,196,90,.55)', boxShadow: hot ? '0 0 60px rgba(242,196,90,.45)' : '0 20px 50px rgba(0,0,0,.6)'}}>
    <span style={{fontSize: 84}}>{e}</span><div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, color: hot ? INK : '#fff', lineHeight: 1.2}}>{t}</div>
      {s ? <div style={{fontFamily: 'Cairo', fontWeight: 700, fontSize: 36, color: hot ? '#3a2a0c' : G2}}>{s}</div> : null}</div></div></Pop>
);
const Big: React.FC<{c?: string; size?: number; children: React.ReactNode}> = ({c, size = 230, children}) => <div style={{fontFamily: MONO, fontWeight: 800, fontSize: size, lineHeight: 1.05, ...(c ? {color: c, textShadow: `0 0 50px ${c}88`} : gold), ...ltr, filter: c ? undefined : 'drop-shadow(0 0 40px rgba(242,196,90,.5))'}}>{children}</div>;
const GoldBox: React.FC<{size?: number; children: React.ReactNode}> = ({size = 96, children}) => <div style={{padding: '4px 46px 16px', borderRadius: 28, background: `linear-gradient(120deg,${G1},${G2})`, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: size, boxShadow: '0 0 70px rgba(242,196,90,.5)', whiteSpace: 'nowrap', direction: 'rtl'}}>{children}</div>;
const Msg: React.FC<{t: string; c?: string}> = ({t, c = 'rgba(255,255,255,.18)'}) => <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 40px 26px', borderRadius: '44px 44px 12px 44px', background: 'rgba(24,22,18,.92)', border: `3px solid ${c}`, direction: 'rtl', boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>
  <span style={{fontSize: 64}}>💬</span><span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 64, color: '#fff'}}>{t}</span></div>;
// نافذة شات (شكل Gradio) — رسائل بتطلع بالتوقيت
const ChatUI: React.FC<{msgs: {at: number; me?: boolean; t: string; type?: [number, number]}[]; w?: number}> = ({msgs, w = 900}) => {
  const f = useCurrentFrame();
  return <div style={{width: w, borderRadius: 34, overflow: 'hidden', background: 'rgba(18,16,13,.95)', border: `2.5px solid ${G2}`, boxShadow: '0 30px 80px rgba(0,0,0,.7), 0 0 60px rgba(242,196,90,.2)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 26px', background: 'rgba(0,0,0,.35)', ...ltr}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
      <span style={{flex: 1, textAlign: 'center', fontFamily: 'Cairo', fontWeight: 800, fontSize: 34, color: G1, direction: 'rtl'}}>مساعدي الذكي ✨</span></div>
    <div style={{padding: '24px 26px', minHeight: 300, display: 'flex', flexDirection: 'column', gap: 18}}>{msgs.map((m, i) => {
      if (f < m.at) return null; const p = spring({frame: f - m.at, fps: FPS, config: {damping: 13, stiffness: 220}});
      const txt = m.type ? m.t.slice(0, Math.round(interpolate(f, m.type, [0, m.t.length], CL))) : m.t;
      return <div key={i} style={{alignSelf: m.me ? 'flex-start' : 'flex-end', maxWidth: '82%', padding: '14px 26px 20px', borderRadius: m.me ? '30px 30px 30px 8px' : '30px 30px 8px 30px', background: m.me ? `linear-gradient(120deg,${G1},${G2})` : 'rgba(255,255,255,.08)', color: m.me ? INK : '#fff',
        fontFamily: 'Cairo', fontWeight: 800, fontSize: 46, direction: 'rtl', transform: `scale(${0.7 + 0.3 * p})`, opacity: p}}>{txt}</div>;})}</div>
    <div style={{margin: '0 26px 24px', display: 'flex', gap: 14, ...ltr}}><div style={{flex: 1, height: 70, borderRadius: 20, background: 'rgba(255,255,255,.06)', border: '1.5px solid rgba(255,255,255,.12)'}} />
      <div style={{width: 150, height: 70, borderRadius: 20, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>إرسال</div></div>
  </div>;
};
const Flow: React.FC<{items: {at: number; e: string; t: string; hot?: boolean}[]}> = ({items}) => <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
  {items.map((it, i) => <React.Fragment key={i}>{i ? <Pop at={it.at - 4} s={0.2}><div style={{fontSize: 70, color: G2, lineHeight: 1}}>⬇</div></Pop> : null}
    <Pop at={it.at} s={0.4}><div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 44px 24px', borderRadius: 32, background: it.hot ? `linear-gradient(120deg,${G1},${G2})` : 'rgba(14,12,9,.9)', border: it.hot ? 0 : `2.5px solid ${G2}`, direction: 'rtl', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>
      <span style={{fontSize: 70}}>{it.e}</span><span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, color: it.hot ? INK : '#fff'}}>{it.t}</span></div></Pop></React.Fragment>)}</div>;
const Url: React.FC<{at: number}> = ({at}) => {const f = useCurrentFrame(); const s = 'localhost:7860'; const n = Math.round(interpolate(f, [at, at + 20], [0, s.length], CL));
  return <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 860, padding: '22px 34px', borderRadius: 99, background: 'rgba(14,12,9,.92)', border: `3px solid ${G2}`, boxShadow: '0 0 60px rgba(242,196,90,.35)', ...ltr}}>
    <span style={{fontSize: 50}}>🔒</span><span style={{fontFamily: MONO, fontWeight: 700, fontSize: 60, color: G1}}>{s.slice(0, n)}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: G2}}>|</span></span></div>;};
// ── مكونات خاصة باليوم 27 ──
const UrlBar: React.FC<{at: number; s: string; ic?: string; w?: number; size?: number}> = ({at, s, ic = '🔗', w = 940, size = 44}) => {const f = useCurrentFrame(); const n = Math.round(interpolate(f, [at, at + 26], [0, s.length], CL));
  return <div style={{display: 'flex', alignItems: 'center', gap: 18, width: w, padding: '20px 32px', borderRadius: 99, background: 'rgba(14,12,9,.92)', border: `3px solid ${G2}`, boxShadow: '0 0 60px rgba(242,196,90,.35)', ...ltr}}>
    <span style={{fontSize: size + 6}}>{ic}</span><span style={{fontFamily: MONO, fontWeight: 700, fontSize: size, color: G1, whiteSpace: 'nowrap'}}>{s.slice(0, n)}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: G2}}>|</span></span></div>;};
const Tag: React.FC<{at: number; t: string; c?: string}> = ({at, t, c = G2}) => <Pop at={at} s={2.2}><div style={{padding: '10px 30px', borderRadius: 18, border: `3px solid ${c}`, background: 'rgba(10,9,7,.8)', color: c, fontFamily: MONO, fontWeight: 800, fontSize: 46, letterSpacing: 4, boxShadow: `0 0 40px ${c}55`, ...ltr}}>{t}</div></Pop>;
// إطار متصفح (2D) — العقل 3D بيبين جوّاه
const Browser: React.FC<{top: number; h: number; url: string}> = ({top, h, url}) => <div style={{position: 'absolute', left: 70, right: 70, top, height: h, borderRadius: 40, border: `3px solid ${G2}`, boxShadow: '0 0 80px rgba(242,196,90,.3), inset 0 0 120px rgba(0,0,0,.6)', overflow: 'hidden'}}>
  <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 26px', background: 'rgba(20,18,14,.95)', borderBottom: '2px solid rgba(242,196,90,.3)', ...ltr}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />)}
    <div style={{flex: 1, marginLeft: 18, padding: '8px 22px', borderRadius: 99, background: 'rgba(255,255,255,.07)', fontFamily: MONO, fontSize: 28, color: '#cfc6b3'}}>🔒 {url}</div></div></div>;
const Status: React.FC<{at: number}> = ({at}) => {const f = useCurrentFrame(); const on = f >= at; const bl = 0.55 + 0.45 * Math.sin(f / 4);
  return <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 54px', borderRadius: 99, background: on ? 'rgba(10,30,16,.92)' : 'rgba(30,26,14,.92)', border: `4px solid ${on ? '#3DDC84' : G2}`, boxShadow: on ? '0 0 90px rgba(61,220,132,.55)' : 'none', ...ltr}}>
    <div style={{width: 46, height: 46, borderRadius: 23, background: on ? '#3DDC84' : G2, opacity: on ? 1 : bl, boxShadow: on ? '0 0 30px #3DDC84' : 'none'}} />
    <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 96, color: on ? '#3DDC84' : G2, letterSpacing: 4}}>{on ? 'RUNNING' : 'BUILDING'}</span></div>;};
const Load: React.FC<{at: number; dur: number}> = ({at, dur}) => {const f = useCurrentFrame(); const p = interpolate(f, [at, at + dur], [0, 1], {...CL, easing: Easing.inOut(Easing.quad)});
  return <div style={{width: 900, padding: '26px 34px 30px', borderRadius: 36, background: 'rgba(14,12,9,.9)', border: `2.5px solid ${G2}`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', direction: 'rtl', marginBottom: 18}}><span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 52, color: '#fff'}}>⏳ تحميل النموذج…</span><span style={{fontFamily: MONO, fontWeight: 800, fontSize: 50, color: G2}}>{Math.round(p * 100)}%</span></div>
    <div style={{height: 34, borderRadius: 17, background: 'rgba(255,255,255,.08)', overflow: 'hidden', ...ltr}}><div style={{width: `${p * 100}%`, height: '100%', background: `linear-gradient(90deg,${G3},${G2},${G1})`, boxShadow: `0 0 30px ${G2}`,
      backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,.25) 0 14px, transparent 14px 28px), linear-gradient(90deg,${G3},${G2},${G1})`, backgroundPosition: `${f * 2}px 0`}} /></div></div>;};
const Name: React.FC<{at: number; t: string; x: number; y: number; rot: number}> = ({at, t, x, y, rot}) => <div style={{position: 'absolute', left: x, top: y}}><Pop at={at} s={2.4} rot={rot * 3}><div style={{transform: `rotate(${rot}deg)`, padding: '8px 40px 18px', borderRadius: 30, background: 'rgba(14,12,9,.9)', border: `3px solid ${G2}`, fontFamily: 'Cairo', fontWeight: 800, fontSize: 84, color: '#fff', boxShadow: '0 0 40px rgba(242,196,90,.35), 0 20px 50px rgba(0,0,0,.6)'}}>{t}</div></Pop></div>;
const Layer: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) => <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
const C = {k: '#E9A35A', s: '#A6D98F', f: '#7FB4FF', t: '#EDE6D6', c: '#8a8272', r: '#FF8A7E'};

const Beats: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    {/* 1. الخطّاف: كرة أرضية 3D — أقواس ضوء من غزة للعالم */}
    <Beat a={0} b={7.95} punch={0.06}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #1a1408, #050403 70%)'}} />
      <Layer><Globe3D start={A(0)} y={-0.55} zoom={6.4} /></Layer><Embers />
      <Pos y={140}><Pop at={A(0.05)} s={1.6}><Huge size={74} c="#fff">تطبيقي كان على جهازي بس</Huge></Pop>
        <Pop at={A(2.3)} s={2.6} rot={-3}><div style={{marginTop: 26}}><GoldBox size={110}>هلأ؟ للعالم كله 🌍</GoldBox></div></Pop></Pos>
      <Pos y={470}><div style={{display: 'flex', gap: 22}}><Tag at={A(4.85)} t="LIVE" c="#3DDC84" /><Tag at={A(5.76)} t="FREE" /><Tag at={A(7.3)} t="NO SERVER" c={G1} /></div></Pos></Beat>
    <Beat a={7.95} b={9.75} punch={0.25}><Dark glow="rgba(242,196,90,.3)" />
      <Pos y={430}><Pop at={A(8.0)} s={2.6}><Huge size={230} c="#fff">كيف؟</Huge></Pop><Pop at={A(8.9)} s={0.4}><Huge size={140}>استنى ✋</Huge></Pop></Pos></Beat>
    {/* 2. التعريف */}
    <Beat a={9.75} b={17.05} punch={0.08}><Dark />
      <Pos y={300}><Pop at={A(9.8)} s={0.5} y={40}><div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 44px 22px 22px', borderRadius: 999, background: 'rgba(10,9,7,.78)', border: `2.5px solid ${G2}`, boxShadow: '0 0 50px rgba(242,196,90,.3), 0 20px 50px rgba(0,0,0,.6)', direction: 'rtl'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 150, height: 150, borderRadius: '50%', objectFit: 'cover', border: `4px solid ${G2}`}} />
        <div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, color: '#fff', lineHeight: 1.2}}>محمد أبو سعادة</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: G2}}>مهندس ومدرّب ذكاء اصطناعي</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: '#b9b0a0', ...ltr, textAlign: 'right'}}>AI AGENT ENGINEER</div></div>
      </div></Pop></Pos>
      <Pos y={640}><Pop at={A(13.6)} s={1.4}><Huge size={100} c="#fff">30 يوم · 30 تطبيق</Huge></Pop></Pos></Beat>
    {/* 3. اليوم 27: حلقة 3D من 30 مكعب */}
    <Beat a={17.05} b={19.0} punch={0.1}><Dark /><Layer><DayRing3D start={A(17.05)} day={27} /></Layer>
      <Pos y={170}><Pop at={A(17.1)} s={1.8}><Huge size={150}>اليوم 27</Huge></Pop><Pop at={A(18.0)} s={0.5}><Huge size={60} c="#b9b0a0">من 30</Huge></Pop></Pos></Beat>
    {/* 4. المشكلة */}
    <Beat a={19.0} b={26.4} punch={0.1}><Photo src="v27/laptop.jpg" dim={0.35} />
      <Pos y={150}><Pop at={A(19.1)} s={1.6}><Huge size={120} c="#fff">على جهازك؟</Huge></Pop><Pop at={A(22.2)} s={0.5}><div style={{marginTop: 30}}><Stamp at={A(22.2)} size={110}>مش موجود!</Stamp></div></Pop></Pos>
      <Pos y={1430}><Chip at={A(23.2)} e="🙅" t="صاحبك ما بيقدر يجربه" rot={-3} /><Chip at={A(24.7)} e="👀" t="والزبون ما بيشوفه" rot={3} /></Pos></Beat>
    {/* 5. Hugging Face Spaces — شريط 3D */}
    <Beat a={26.4} b={33.1} punch={0.12}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1c160b, #050403 70%)'}} /><Layer o={0.85}><Ribbon3D /></Layer>
      <Pos y={150}><Pop at={A(26.45)} s={1.6}><Huge size={110} c="#fff">الحل:</Huge></Pop></Pos><Emo at={A(26.9)} e="🤗" x={540} y={430} size={200} rot={0} />
      <Pos y={600}><Pop at={A(27.15)} s={2.4}><Huge size={104} dir="ltr">Hugging Face Spaces</Huge></Pop></Pos>
      <Pos y={1430}><Pop at={A(29.65)} s={0.5}><GoldBox size={80}>مجاني 💸 + رابط</GoldBox></Pop><Pop at={A(32.0)} s={0.5}><div style={{marginTop: 34}}><UrlBar at={A(32.1)} s="huggingface.co/spaces/my-app" /></div></Pop></Pos></Beat>
    {/* 6. الحركة الذكية: عقل 3D جوّا المتصفح */}
    <Beat a={33.1} b={45.9} punch={0.08}><Dark glow="rgba(242,196,90,.18)" /><Browser top={330} h={800} url="my-app.hf.space" />
      <Layer><Core3D start={A(33.3)} y={0.62} /></Layer>
      <Pos y={120}><Pop at={A(33.15)} s={1.6}><Huge size={110}>الحركة الذكية 🧠</Huge></Pop></Pos>
      <Pos y={930}><Pop at={A(37.3)} s={2.4} rot={-3}><GoldBox size={78}>بيشتغل جوّا متصفحك!</GoldBox></Pop></Pos>
      <Pos y={1420}><Chip at={A(41.6)} e="🚫" t="ما في سيرفر أدفعله" rot={-3} /><Chip at={A(44.3)} e="🔒" t="كلامك ما بيطلع من جهازك" rot={3} hot /></Pos></Beat>
    {/* 7. الثمن */}
    <Beat a={45.9} b={54.5} punch={0.1}><Photo src="v27/scale.jpg" dim={0.4} />
      <Pos y={140}><Pop at={A(45.95)} s={1.6}><Huge size={104} c="#fff">بس كل إشي إله</Huge></Pop><Pop at={A(47.5)} s={2.6} rot={-3}><div style={{marginTop: 20}}><GoldBox size={110}>ثمن ⚖️</GoldBox></div></Pop></Pos>
      <Pos y={1420}><Pop at={A(48.2)} s={0.5} y={60}><Load at={A(48.3)} dur={A(51.3) - A(48.3)} /></Pop><div style={{height: 30}} /><Chip at={A(52.8)} e="🤏" t="النماذج لازم تكون صغيرة" rot={-2} /></Pos></Beat>
    {/* 8. الكود */}
    <Beat a={54.5} b={59.1} punch={0.12}><Dark />
      <Pos y={120}><Pop at={A(54.55)} s={2}><Huge size={130}>يلا عملي! ⚡</Huge></Pop></Pos>
      <Pos y={380}><Pop at={A(54.6)} s={0.5} y={80}><Code lines={[
        {at: A(54.7), t: [['api', C.t], [' = ', C.c], ['HfApi', C.f], ['()', C.t]]},
        {at: A(55.4), t: [['api', C.t], ['.', C.c], ['upload_folder', C.f], ['(...)', C.t]], hl: true},
        {at: A(56.6), t: [['api', C.t], ['.', C.c], ['create_repo', C.f], ['(repo, ', C.t]]},
        {at: A(56.9), t: [['  space_sdk', C.k], ['=', C.c], ['"static"', C.s], [')', C.t]], hl: true},
        {at: A(57.6), t: [['print', C.k], ['(', C.t], ['"…/spaces/"', C.s], [' + repo)', C.t]]},
      ]} /></Pop></Pos></Beat>
    {/* 9. RUNNING */}
    <Beat a={59.1} b={62.3} punch={0.18}><Photo src="v27/rocket.jpg" dim={0.3} />
      <Pos y={160}><Pop at={A(59.15)} s={1.6}><Huge size={110} c="#fff">والحالة:</Huge></Pop></Pos>
      <Pos y={430}><Pop at={A(59.3)} s={0.5}><Status at={A(60.3)} /></Pop></Pos>
      <Pos y={1430}><Pop at={A(61.0)} s={2.6} rot={-3}><GoldBox size={90}>تطبيقي صار online 🚀</GoldBox></Pop></Pos></Beat>
    {/* 10. التجربة */}
    <Beat a={62.3} b={66.5} punch={0.1}><Dark />
      <Pos y={130}><Pop at={A(62.35)} s={1.6}><Huge size={120}>جربته 🧪</Huge></Pop></Pos>
      <Pos y={400}><Pop at={A(62.5)} s={0.4} y={80}><ChatUI w={920} msgs={[{at: A(63.6), me: true, t: 'اقترح اسم لمطعم فلافل في غزة', type: [A(63.6), A(66.0)]}]} /></Pop></Pos></Beat>
    {/* 11. الأسماء الغريبة */}
    <Beat a={66.5} b={75.9} punch={0.1}><Photo src="v27/robot.jpg" dim={0.35} />
      <Pos y={120}><Pop at={A(66.55)} s={1.6}><Huge size={110} c="#fff">وجاوبني… 😐</Huge></Pop></Pos>
      <Name at={A(67.5)} t="النوم" x={90} y={330} rot={-6} /><Name at={A(68.2)} t="المطبخ" x={600} y={390} rot={5} /><Name at={A(68.9)} t="الجيتار" x={120} y={560} rot={4} />
      <Name at={A(69.5)} t="الغرفة" x={620} y={640} rot={-5} /><Name at={A(70.3)} t="البرتقال" x={300} y={820} rot={-3} /><Emo at={A(71.0)} e="😂" x={880} y={300} size={170} />
      <Pos y={1430}><Pop at={A(72.3)} s={0.5}><GoldBox size={64}>نموذج صغير = ثمن المجاني</GoldBox></Pop></Pos></Beat>
    {/* 12. الترقية */}
    <Beat a={75.9} b={84.6} punch={0.1}><Photo src="v27/server.jpg" dim={0.45} />
      <Pos y={120}><Pop at={A(75.95)} s={1.6}><Huge size={120}>بدك عقل أقوى؟</Huge></Pop></Pos>
      <Pos y={330}><Flow items={[{at: A(78.0), e: '🖥️', t: 'Gradio على سيرفر'}, {at: A(81.6), e: '🧠', t: 'نموذج أكبر'}, {at: A(83.6), e: '🔗', t: 'نفس الرابط… عقل أقوى', hot: true}]} /></Pos></Beat>
    {/* 13. أخطر غلطة */}
    <Beat a={84.6} b={89.9} punch={0.14}><Dark glow="rgba(255,77,66,.3)" />
      <Pos y={130}><Pop at={A(84.65)} s={1.8}><Huge size={130} c={RED}>أخطر غلطة ⚠️</Huge></Pop></Pos>
      <Pos y={420}><Pop at={A(85.8)} s={0.5} y={80}><Code lines={[
        {at: A(86.0), t: [['import', C.k], [' gradio ', C.t], ['as', C.k], [' gr', C.t]]},
        {at: A(86.9), t: [['HF_TOKEN', C.t], [' = ', C.c], ['"hf_aB3x…"', C.r]], bad: true},
      ]} /></Pop></Pos>
      <Pos y={900}><Stamp at={A(87.4)} size={110}>جوّا الكود؟!</Stamp></Pos></Beat>
    {/* 14. Secrets */}
    <Beat a={89.9} b={93.5} punch={0.16}><Photo src="v27/vault.jpg" dim={0.35} />
      <Pos y={150}><Pop at={A(89.95)} s={2.4} rot={-3}><GoldBox size={100}>🔑 حطه بالـ<bdi style={ltr}>Secrets</bdi></GoldBox></Pop></Pos>
      <Pos y={1430}><Pop at={A(91.85)} s={2.4}><div style={{padding: '8px 50px 20px', borderRadius: 30, background: RED, color: '#fff', fontFamily: 'Cairo', fontWeight: 800, fontSize: 90, boxShadow: '0 0 70px rgba(255,77,66,.6)', direction: 'rtl'}}>مش بالكود أبدًا!</div></Pop></Pos></Beat>
    {/* 15. القواعد — شريط 3D وراها */}
    <Beat a={93.5} b={104.8} punch={0.05}><AbsoluteFill style={{background: '#060504'}} /><Layer o={0.4}><Ribbon3D /></Layer>
      <Pos y={110}><Pop at={A(93.55)} s={1.8}><Huge size={120}>سكرين شوت</Huge></Pop></Pos><Emo at={A(93.9)} e="📸" x={985} y={95} size={90} />
      <Pos y={330}><Rule at={A(94.6)} n="1" t={<>المتصفح: مجاني وخاص<br />بس النماذج صغيرة</>} /><Rule at={A(99.1)} n="2" t={<>السيرفر: أذكى<br />بس بتدفع</>} /><Rule at={A(101.8)} n="3" t={<>حط الـ<bdi style={ltr}>token</bdi><br />بالـ<bdi style={ltr}>Secrets</bdi> 🔑</>} /></Pos></Beat>
    {/* 16. الحكمة */}
    <Beat a={104.8} b={107.1} punch={0.16}><Photo src="v27/cv.jpg" dim={0.4} />
      <Pos y={170}><Pop at={A(104.85)} s={1.6}><Huge size={140} c="#fff">الرابط أقوى</Huge></Pop><Pop at={A(105.9)} s={2.6} rot={-3}><div style={{marginTop: 26}}><GoldBox size={110}>من الـ<bdi style={ltr}>CV</bdi> 🔥</GoldBox></div></Pop></Pos></Beat>
    {/* 17. CTA */}
    <Beat a={107.1} b={109.05}><Dark glow="rgba(242,196,90,.3)" />
      <Pos y={260}><Pop at={A(107.15)} s={1.6}><Huge size={110} c="#fff">اكتب بالتعليقات</Huge></Pop></Pos>
      <Pos y={500}><Pop at={A(107.2)} s={0.5}><div style={{width: 900, display: 'flex', alignItems: 'center', gap: 24, padding: '26px 34px', borderRadius: 99, background: 'rgba(20,18,14,.95)', border: `3px solid ${G2}`, direction: 'rtl', boxShadow: '0 0 60px rgba(242,196,90,.35)'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 90, height: 90, borderRadius: '50%', objectFit: 'cover'}} />
        <span style={{flex: 1, fontFamily: 'Cairo', fontWeight: 800, fontSize: 70, color: '#fff'}}>{'نشر'.slice(0, Math.max(0, Math.round(interpolate(f, [A(107.4), A(108.0)], [0, 3], CL)))) || <span style={{color: '#6d665a'}}>اكتب تعليق…</span>}</span>
        <span style={{fontSize: 60}}>📩</span></div></Pop></Pos><Emo at={A(108.3)} e="💬" x={860} y={820} size={140} /></Beat>
    {/* 18. بكرة */}
    <Beat a={109.05} b={114.5} punch={0.1}><Photo src="v27/agent.jpg" dim={0.4} />
      <Pos y={130}><Pop at={A(109.1)} s={2}><Huge size={130}>بكرة</Huge></Pop><Pop at={A(111.1)} s={1.4}><Huge size={110} c="#fff" dir="ltr">AI + n8n</Huge></Pop></Pos>
      <Pos y={1430}><Pop at={A(113.6)} s={2.4} rot={-3}><GoldBox size={96}>موظف آلي 🤖</GoldBox></Pop></Pos></Beat>
    {/* التوقيع: الكرة الأرضية 3D من جديد */}
    <Beat a={114.5} b={140} punch={0.06}><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #1a1408, #050403 70%)'}} /><Layer><Globe3D start={A(114.3) - 30} y={-0.75} zoom={6.4} /></Layer><Embers />
      <Pos y={200}><Pop at={A(114.55)} s={2}><Huge size={150}>من غزة…</Huge></Pop><Pop at={A(115.5)} s={2.4}><Huge size={190}>للعالم</Huge></Pop></Pos></Beat>
  </>;
};

const SLAMS = [2.3, 7.3, 22.2, 27.2, 37.3, 60.3, 71.0, 83.6, 87.4, 92.3, 105.9, 113.6].map(A);

export const Viral27: React.FC = () => {
  const f = useCurrentFrame();
  const sh = SLAMS.reduce((acc, t) => {const d = f - t; return d >= 0 && d < 10 ? acc + (1 - d / 10) : acc;}, 0);
  const sx = Math.sin(f * 2.1) * 16 * sh, sy = Math.cos(f * 2.7) * 12 * sh;
  const flash = (P as any).scenes.map((s: any) => A(s[3] ?? s[1] * SP)).some((t: number) => f >= t && f < t + 3);
  return <AbsoluteFill style={{background: INK, fontFamily: 'Cairo', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}><Beats /></AbsoluteFill>
    <Captions />
    {flash ? <AbsoluteFill style={{background: '#fff', opacity: 0.12}} /> : null}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.55) 100%)', pointerEvents: 'none'}} />
    <AbsoluteFill style={{opacity: 0.09, mixBlendMode: 'overlay', pointerEvents: 'none'}}><svg width="1080" height="1920"><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(f / 2) % 50} /></filter><rect width="1080" height="1920" filter="url(#gr)" /></svg></AbsoluteFill>
    {/* شريط التقدّم + الشعار */}
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: 'rgba(255,255,255,.12)'}}><div style={{width: `${(f / viral27Frames) * 100}%`, height: '100%', background: `linear-gradient(90deg,${G3},${G2},${G1})`, boxShadow: `0 0 16px ${G2}`}} /></div>
    <div style={{position: 'absolute', left: 36, top: 44, display: 'flex', alignItems: 'center', gap: 14, padding: '6px 22px 6px 6px', borderRadius: 99, background: 'rgba(10,9,7,.6)', border: '1.5px solid rgba(242,196,90,.5)'}}>
      <Img src={staticFile('avatar.jpg')} style={{width: 58, height: 58, borderRadius: '50%', objectFit: 'cover'}} />
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: G2, ...ltr}}>DAY 27/30</div>
    </div>
    <Audio src={staticFile('audio/voice/day-27-mix.wav')} />
  </AbsoluteFill>;
};
