// ريل اليوم 24 (Accuracy vs F1) — ستايل «فايرل»: لقطة جديدة كل 2-3 ثواني، زوم ضربات، كابشن ضخم كلمة بكلمة، ستيكرات إيموجي، شريط تقدّم.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';
const BeatStart = React.createContext(0);
import P from './voiceDay24.json';

const FPS = 30, SP = (P as any).speed ?? 1, OFF = P.off;
export const viral24Frames = Math.round(P.end * FPS);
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
    {src.startsWith('v24/') ? <Sequence from={fa} layout="none"><OffthreadVideo muted src={staticFile(vid)} style={st} /></Sequence> : <Img src={staticFile(src)} style={st} />}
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
const Huge: React.FC<{children: React.ReactNode; size?: number; g?: boolean; c?: string}> = ({children, size = 170, g = true, c}) => {
  const n = txtLen(children); const fs = n ? Math.min(size, 980 / (n * 0.5)) : size;
  return <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: fs, lineHeight: 1.15, whiteSpace: 'nowrap', textAlign: 'center', ...(g && !c ? {...gold, filter: 'drop-shadow(0 0 40px rgba(242,196,90,.5)) drop-shadow(0 10px 30px rgba(0,0,0,.9))'} : {color: c ?? '#fff', textShadow: stroke})}}>{children}</div>;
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
    fontFamily: 'Cairo', fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', boxShadow: '0 0 80px rgba(255,77,66,.5)'}}>{children}</div>;
};
type Tk = [string, string];
const Code: React.FC<{lines: {at: number; t: Tk[]; hl?: boolean; bad?: boolean}[]}> = ({lines}) => {
  const f = useCurrentFrame();
  return <div style={{width: 980, borderRadius: 30, overflow: 'hidden', background: 'rgba(16,14,11,.95)', border: '2px solid rgba(242,196,90,.4)', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 50px rgba(242,196,90,.15)', ...ltr}}>
    <div style={{display: 'flex', gap: 12, padding: '18px 24px', background: 'rgba(0,0,0,.3)'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}<span style={{marginLeft: 16, fontFamily: MONO, fontSize: 26, color: G2}}>day24.py</span></div>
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
          color: act ? INK : g ? G2 : '#fff', WebkitTextStroke: act ? '0' : '9px #000', paintOrder: 'stroke fill', textShadow: act ? 'none' : '0 8px 24px rgba(0,0,0,.8)', ...(/[a-zA-Z]/.test(w) ? ltr : {})}}>{w}</span>;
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
const Beats: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    {/* 0: الخطّاف */}
    <Beat a={0} b={4.6}><Photo src="v24/hook.jpg" dim={0.35} />
      <Pos y={190}><Pop at={A(0.1)} s={1.6}><Huge size={110} c="#fff">نموذج دقته</Huge></Pop>
        <Pop at={A(1.8)} s={2.6}><Big><Count at={A(1.8)} dur={18} to={90} />%</Big></Pop>
        <Pop at={A(2.6)} s={0.5}><div style={{padding: '6px 40px 14px', borderRadius: 24, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 70}}>ممتاز، صح؟ 😎</div></Pop></Pos></Beat>
    <Beat a={4.6} b={9.0} punch={0.25}><Dark glow="rgba(255,77,66,.35)" />
      <Pos y={200}><Pop at={A(4.8)} s={1.6}><Huge size={150} c="#fff">لأ…</Huge></Pop><Pop at={A(5.4)} s={3}><Huge size={210} c={RED}>كارثة!</Huge></Pop></Pos>
      <Pos y={760}><Chip at={A(7.3)} e="❌" t="شكاوى انلقطت: 0" s="ولا وحدة!" rot={-3} /></Pos><Emo at={A(5.6)} e="🚨" x={880} y={200} size={140} /></Beat>
    <Beat a={9.0} b={10.9} punch={0.2}><Dark glow="rgba(255,255,255,.08)" />
      <Pos y={330}><Pop at={A(9.1)} s={2.4}><Huge size={190} c="#fff">كيف هيك؟</Huge></Pop><Pop at={A(10.0)} s={0.5}><Huge size={100}>خليك معي 👇</Huge></Pop></Pos></Beat>
    {/* التعريف */}
    <Beat a={10.9} b={17.8} punch={0.08}><Photo src="v24/rings.jpg" dim={0.3} />
      <Pos y={250}><Pop at={A(11.1)} s={0.5} y={40}><div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 44px 22px 22px', borderRadius: 999, background: 'rgba(10,9,7,.78)', border: `2.5px solid ${G2}`, boxShadow: '0 0 50px rgba(242,196,90,.3), 0 20px 50px rgba(0,0,0,.6)', direction: 'rtl'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 150, height: 150, borderRadius: '50%', objectFit: 'cover', border: `4px solid ${G2}`}} />
        <div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, color: '#fff', lineHeight: 1.2}}>محمد أبو سعادة</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: G2}}>مهندس ومدرّب ذكاء اصطناعي</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: '#b9b0a0', ...ltr, textAlign: 'right'}}>AI AGENT ENGINEER</div></div>
      </div></Pop></Pos>
      <Pos y={560}><Pop at={A(15.2)} s={1.4}><Huge size={100} c="#fff">30 يوم · 30 تطبيق</Huge></Pop></Pos></Beat>
    <Beat a={17.8} b={20.1}><Dark />
      <Pos y={150}><Pop at={A(17.9)} s={1.6}><Huge size={110}>اليوم 24</Huge></Pop></Pos>
      <Pos y={380}><div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 130px)', gap: 18, ...ltr}}>
        {Array.from({length: 30}).map((_, i) => {const on = f >= A(18.0) + i * 1.3; const cur = i === 23; const done = i < 24;
          return <div key={i} style={{width: 130, height: 92, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40,
            background: on && done ? (cur ? `linear-gradient(135deg,${G1},${G2})` : 'rgba(242,196,90,.22)') : 'rgba(255,255,255,.05)', color: on && done ? (cur ? INK : G1) : '#4a453d',
            transform: `scale(${on ? (cur ? 1.18 + Math.sin(f / 4) * 0.05 : 1) : 0.6})`, opacity: on ? 1 : 0.3, boxShadow: cur && on ? `0 0 50px ${G2}` : 'none'}}>{i + 1}</div>;})}
      </div></Pos></Beat>
    {/* Accuracy */}
    <Beat a={20.1} b={27.9} punch={0.06}><Photo src="v24/target.jpg" dim={0.4} />
      <Pos y={140}><Pop at={A(20.2)} s={2}><Huge size={150}><span style={ltr}>Accuracy</span></Huge></Pop><Pop at={A(21.4)} s={0.6}><Huge size={90} c="#fff">كم مرة صبت؟ 🎯</Huge></Pop></Pos>
      <Pos y={620}><Pop at={A(23.0)} s={0.5}><Glass w={860}><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: G2, ...ltr}}><span>CORRECT</span><span><Count at={A(24.4)} dur={A(26.2) - A(24.4)} to={90} /> / 100</span></div>
        <div style={{marginTop: 18, ...ltr}}><Bar at={A(24.4)} dur={A(26.2) - A(24.4)} w={780} /></div></Glass></Pop>
        <Pop at={A(26.2)} s={2.2}><div style={{marginTop: 30, padding: '0 46px 8px', borderRadius: 28, background: `linear-gradient(120deg,${G1},${G2})`, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 130, ...ltr}}>= 90%</div></Pop></Pos>
      <Emo at={A(27.5)} e="✅" x={880} y={1000} size={120} /></Beat>
    {/* 100 رسالة */}
    <Beat a={27.9} b={34.4} punch={0.05}><Photo src="v24/envelopes.jpg" dim={0.55} />
      <Pos y={130}><Pop at={A(28.6)} s={1.6}><Huge size={80} c="#fff">جرّب هاي…</Huge></Pop><Pop at={A(30.0)} s={2}><Huge size={130}>100 رسالة</Huge></Pop></Pos>
      <Pos y={420}><div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 54px)', gap: 12, ...ltr}}>{Array.from({length: 100}).map((_, i) => {const bad = [7, 18, 23, 41, 46, 58, 64, 77, 82, 95].includes(i); const on = f >= A(30.2) + i * 0.4; const red = bad && f >= A(33.2);
        return <div key={i} style={{width: 54, height: 54, borderRadius: 12, background: red ? RED : on ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.08)', boxShadow: red ? `0 0 30px ${RED}` : 'none', transform: `scale(${red ? 1.15 + 0.08 * Math.sin(f / 3) : on ? 1 : 0.5})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>{red ? '😡' : on ? '✉️' : ''}</div>;})}</div></Pos>
      <Pos y={1230 - 140}><div /></Pos></Beat>
    {/* الكسول */}
    <Beat a={34.4} b={41.0} punch={0.06}><Photo src="v24/lazy.jpg" dim={0.4} />
      <Pos y={140}><Pop at={A(35.1)} s={1.8}><Huge size={130}>نموذج كسول</Huge></Pop></Pos><Emo at={A(35.9)} e="😴" x={880} y={300} size={140} />
      {[37.6, 38.3, 39.0, 39.6, 40.2].map((t, i) => <div key={i} style={{position: 'absolute', left: [120, 560, 260, 640, 360][i], top: [430, 480, 640, 700, 860][i]}}><Pop at={A(t)} s={2.4} rot={i % 2 ? 8 : -8}>
        <div style={{padding: '4px 34px 12px', border: `6px solid ${G2}`, borderRadius: 18, color: G1, background: 'rgba(10,9,7,.75)', fontFamily: 'Cairo', fontWeight: 800, fontSize: 64}}>عادي ✓</div></Pop></div>)}</Beat>
    {/* الرقم كذب */}
    <Beat a={41.0} b={44.8}><Dark />
      <Pos y={150}><Pop at={A(41.1)} s={1.6}><Huge size={110} c="#fff"><span style={ltr}>Accuracy</span>؟</Huge></Pop><Pop at={A(42.2)} s={2.6}><Big><Count at={A(42.2)} dur={15} to={90} />%</Big></Pop></Pos>
      <Pos y={760}><Chip at={A(43.2)} e="❌" t="شكاوى انلقطت: 0" s="من أصل 10" rot={3} /></Pos></Beat>
    <Beat a={44.8} b={46.2} punch={0.3}><Dark glow="rgba(255,77,66,.4)" />
      <Pos y={380}><Stamp at={A(45.0)} size={110}>الرقم كذب عليك!</Stamp></Pos><Emo at={A(45.4)} e="🤥" x={540} y={800} size={180} rot={0} /></Beat>
    {/* F1 */}
    <Beat a={46.2} b={50.5} punch={0.2}><Photo src="v24/net.jpg" dim={0.35} />
      <Pos y={150}><Pop at={A(46.3)} s={1.4}><Huge size={100} c="#fff">هون بيجي</Huge></Pop><Pop at={A(47.5)} s={3}><Big size={280}>F1</Big></Pop>
        <Pop at={A(49.5)} s={0.5}><div style={{padding: '6px 40px 14px', borderRadius: 24, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 66}}>جواب لسؤالين 🎣</div></Pop></Pos></Beat>
    <Beat a={50.5} b={57.3}><Dark />
      <Pos y={200}><Chip at={A(50.7)} e="🎯" t="لما قال «شكوى»… كان صح؟" s="Precision" rot={-2} />
        <div style={{height: 40}} /><Chip at={A(53.4)} e="🎣" t="من كل الشكاوى… كم لقط؟" s="Recall" rot={2} hot={f >= A(56.5)} /></Pos></Beat>
    <Beat a={57.3} b={60.0} punch={0.2}><AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${G2}, ${G3} 35%, #3a2a0c 70%, #0a0907)`}} />
      <Pos y={330}><Pop at={A(57.4)} s={2.4}><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 120, color: INK, ...ltr}}>🎯 + 🎣 = F1</div></Pop><Pop at={A(59.0)} s={0.5}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 84, color: INK}}>برقم واحد</div></Pop></Pos></Beat>
    <Beat a={60.0} b={64.4}><Photo src="v24/lazy.jpg" dim={0.65} pos="center 70%" />
      <Pos y={180}><Pop at={A(60.2)} s={1.6}><Huge size={110} c="#fff">والكسول؟</Huge></Pop></Pos>
      <Pos y={560}><Pop at={A(63.8)} s={3}><Big c={RED} size={170}>F1 = 0</Big></Pop></Pos><Emo at={A(64.0)} e="🫠" x={540} y={960} size={160} rot={0} /></Beat>
    {/* الخلاصة */}
    <Beat a={64.4} b={71.9}><Dark />
      <Pos y={160}><Pop at={A(64.5)} s={1.6}><Huge size={110}>يعني:</Huge></Pop></Pos>
      <Pos y={380}><Chip at={A(65.0)} e="🎯" t="Accuracy" s="كم مرة صبت" rot={-2} /><div style={{height: 30}} /><Chip at={A(68.2)} e="🎣" t="F1" s="بتلقط اللي بيهمك؟" rot={2} hot /></Pos></Beat>
    {/* الكود */}
    <Beat a={71.9} b={78.4}><Dark />
      <Pos y={130}><Pop at={A(72.0)} s={1.8}><Huge size={120}>يلا عملي!</Huge></Pop></Pos>
      <Pos y={330}><Code lines={[
        {at: A(73.8), t: [['import ', G2], ['evaluate', '#EDE6D6']]},
        {at: A(74.4), t: [['acc = evaluate.', '#EDE6D6'], ['load', G2], ['(', '#EDE6D6'], ['"accuracy"', '#B9D98C'], [')', '#EDE6D6']]},
        {at: A(75.1), t: [['f1  = evaluate.', '#EDE6D6'], ['load', G2], ['(', '#EDE6D6'], ['"f1"', '#B9D98C'], [')', '#EDE6D6']], hl: true},
      ]} /></Pos>
      <Pos y={600}><div style={{display: 'flex', gap: 30, direction: 'rtl', transform: 'scale(.85)'}}><Pop at={A(76.9)} s={0.4} rot={-4}><VS e="🤖" t="الأساسي" c="#8f877a" /></Pop><Pop at={A(77.6)} s={0.4} rot={4}><VS e="✨" t="المضبوط" c={G2} /></Pop></div></Pos></Beat>
    {/* الأساسي = عملة */}
    <Beat a={78.4} b={83.5} punch={0.1}><Photo src="v24/coin.jpg" dim={0.45} />
      <Pos y={150}><Pop at={A(78.6)} s={1.6}><Huge size={110} c="#fff">الأساسي؟</Huge></Pop><Pop at={A(80.6)} s={3}><Big c={RED} size={220}>50%</Big></Pop></Pos>
      <Pos y={430}><Pop at={A(82.6)} s={2}><Huge size={110}>زي رمي عملة!</Huge></Pop></Pos></Beat>
    {/* المضبوط */}
    <Beat a={83.5} b={94.8} punch={0.06}><Photo src="v24/scale.jpg" dim={0.4} />
      <Pos y={130}><Pop at={A(83.6)} s={1.6}><Huge size={110} c="#fff">والمضبوط؟</Huge></Pop><Pop at={A(84.4)} s={2.6}><Big><Count at={A(84.4)} dur={24} to={83} />%</Big></Pop>
        <Pop at={A(86.8)} s={2.2} rot={-3}><div style={{marginTop: 10, padding: '0 40px 6px', borderRadius: 26, background: `linear-gradient(120deg,${G1},${G2})`, color: INK, fontFamily: MONO, fontWeight: 800, fontSize: 100, ...ltr}}>F1 85%</div></Pop></Pos>
      <Pos y={880}><Pop at={A(90.3)} s={1.4}><Huge size={88} c="#fff">تحسّن بالأرقام…</Huge></Pop><Pop at={A(92.6)} s={1.4}><Huge size={88}>مش بالإحساس 💪</Huge></Pop></Pos></Beat>
    {/* انتبه */}
    <Beat a={94.8} b={106.7}><Dark glow="rgba(255,150,60,.25)" />
      <Pos y={140}><Pop at={A(94.9)} s={2}><Huge size={140} c={G2}>انتبه ⚠️</Huge></Pop></Pos>
      <Pos y={430}><Chip at={A(97.0)} e="🧪" t="الأرقام هون على 6 أمثلة" s="للشرح بس" rot={-2} /><div style={{height: 20}} />
        <Chip at={A(100.6)} e="📊" t="بمشروعك: قيس على مئات" rot={2} hot /><div style={{height: 20}} />
        <Chip at={A(102.7)} e="🔒" t="من بيانات الامتحان" s="مش اللي ذاكرها" rot={-2} /></Pos></Beat>
    {/* بوت شكاوى */}
    <Beat a={106.7} b={114.9} punch={0.06}><Photo src="v24/headset.jpg" dim={0.4} />
      <Pos y={140}><Pop at={A(106.8)} s={1.8}><Huge size={120}>بوت شكاوى؟</Huge></Pop></Pos>
      <Pos y={460}><Chip at={A(108.5)} e="🚨" t="أهم إشي" s="ما تفوتك ولا شكوى" rot={-2} /></Pos>
      <Pos y={850}><Pop at={A(112.7)} s={2.4} rot={-3}><div style={{padding: '0 50px 10px', borderRadius: 30, background: `linear-gradient(120deg,${G1},${G2})`, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 110, boxShadow: '0 0 70px rgba(242,196,90,.5)'}}><span style={ltr}>F1</span> هو رقمك</div></Pop></Pos></Beat>
    {/* القواعد */}
    <Beat a={114.9} b={130.4} punch={0.05}><Photo src="v24/rings.jpg" dim={0.3} />
      <Pos y={120}><Pop at={A(115.0)} s={1.8}><Huge size={120}>سكرين شوت</Huge></Pop></Pos><Emo at={A(115.3)} e="📸" x={985} y={95} size={90} />
      <Pos y={340}><Rule at={A(116.5)} n="1" t={<><bdi style={ltr}>Accuracy</bdi> لحاله بيكذب<br />لما البيانات مش متوازنة</>} /><Rule at={A(121.1)} n="2" t={<><bdi style={ltr}>F1</bdi> لما الحالة النادرة<br />هي اللي بتهمك</>} /><Rule at={A(126.0)} n="3" t="قارن قبل وبعد… على نفس الامتحان" /></Pos></Beat>
    {/* الحكمة */}
    <Beat a={130.4} b={133.6} punch={0.12}><Photo src="v24/ruler.jpg" dim={0.45} />
      <Pos y={200}><Pop at={A(130.5)} s={1.6}><Huge size={110} c="#fff">اللي ما بتقيسه…</Huge></Pop><Pop at={A(132.4)} s={2.4} rot={-3}><div style={{marginTop: 20, padding: '6px 50px 18px', borderRadius: 26, background: `linear-gradient(120deg,${G1},${G2})`, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 100, boxShadow: '0 0 70px rgba(242,196,90,.5)'}}>ما بتقدر تحسّنه</div></Pop></Pos></Beat>
    {/* CTA */}
    <Beat a={133.6} b={135.7}><Dark glow="rgba(242,196,90,.3)" />
      <Pos y={260}><Pop at={A(133.7)} s={1.6}><Huge size={110} c="#fff">اكتب بالتعليقات</Huge></Pop></Pos>
      <Pos y={500}><Pop at={A(133.8)} s={0.5}><div style={{width: 900, display: 'flex', alignItems: 'center', gap: 24, padding: '26px 34px', borderRadius: 99, background: 'rgba(20,18,14,.95)', border: `3px solid ${G2}`, direction: 'rtl', boxShadow: '0 0 60px rgba(242,196,90,.35)'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 90, height: 90, borderRadius: '50%', objectFit: 'cover'}} />
        <span style={{flex: 1, fontFamily: 'Cairo', fontWeight: 800, fontSize: 70, color: '#fff'}}>{'قياس'.slice(0, Math.max(0, Math.round(interpolate(f, [A(134.0), A(134.6)], [0, 4], CL)))) || <span style={{color: '#6d665a'}}>اكتب تعليق…</span>}</span>
        <span style={{fontSize: 60}}>📩</span></div></Pop></Pos><Emo at={A(134.8)} e="💬" x={860} y={820} size={140} /></Beat>
    {/* بكرة */}
    <Beat a={135.7} b={141.6}><Dark glow="rgba(255,77,66,.25)" />
      <Pos y={160}><Pop at={A(135.8)} s={2}><Huge size={130}>بكرة</Huge></Pop></Pos><Emo at={A(136.0)} e="😈" x={880} y={150} size={120} />
      <Pos y={430}><Pop at={A(136.7)} s={1.4}><Huge size={86} c="#fff">بحاول أخرّب تطبيقي</Huge></Pop><Pop at={A(138.3)} s={2.4} rot={-3}><div style={{marginTop: 20, padding: '8px 40px 16px', border: `7px solid ${RED}`, borderRadius: 24, color: RED, background: 'rgba(10,9,7,.8)', fontFamily: 'Cairo', fontWeight: 800, fontSize: 80}}>بجملة وحدة!</div></Pop>
        <Pop at={A(139.7)} s={1.4}><div style={{marginTop: 30, fontFamily: 'Cairo', fontWeight: 800, fontSize: 70, color: G2}}>مين رح يربح؟ ⚔️</div></Pop></Pos></Beat>
    {/* التوقيع */}
    <Beat a={141.6} b={160} punch={0.1}><Photo src="v24/target.jpg" dim={0.55} />
      <Pos y={330}><Pop at={A(141.7)} s={2}><Huge size={150}>من غزة…</Huge></Pop><Pop at={A(142.7)} s={2.4}><Huge size={190}>للعالم</Huge></Pop></Pos><Emo at={A(143.0)} e="🌍" x={540} y={820} size={170} rot={0} /></Beat>
  </>;
};

const SLAMS = [1.8, 5.4, 33.8, 42.2, 45.4, 47.5, 63.8, 80.6, 85.0, 110.6, 112.9, 138.3].map(A);
export const Viral24: React.FC = () => {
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
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: 'rgba(255,255,255,.12)'}}><div style={{width: `${(f / viral24Frames) * 100}%`, height: '100%', background: `linear-gradient(90deg,${G3},${G2},${G1})`, boxShadow: `0 0 16px ${G2}`}} /></div>
    <div style={{position: 'absolute', left: 36, top: 44, display: 'flex', alignItems: 'center', gap: 14, padding: '6px 22px 6px 6px', borderRadius: 99, background: 'rgba(10,9,7,.6)', border: '1.5px solid rgba(242,196,90,.5)'}}>
      <Img src={staticFile('avatar.jpg')} style={{width: 58, height: 58, borderRadius: '50%', objectFit: 'cover'}} />
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: G2, ...ltr}}>DAY 24/30</div>
    </div>
    <Audio src={staticFile('audio/voice/day-24-mix.wav')} />
  </AbsoluteFill>;
};
