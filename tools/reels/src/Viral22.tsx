// ريل اليوم 22 — ستايل «فايرل»: لقطة جديدة كل 2-3 ثواني، زوم ضربات، كابشن ضخم كلمة بكلمة، ستيكرات إيموجي، شريط تقدّم.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import P from './voiceDay22.json';

const FPS = 30, SP = (P as any).speed ?? 1, OFF = P.off;
export const viral22Frames = Math.round(P.end * FPS);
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
    {children}
    {sw < 1.35 ? <AbsoluteFill style={{background: `linear-gradient(115deg, transparent ${sw * 100 - 18}%, rgba(255,226,150,.28) ${sw * 100}%, transparent ${sw * 100 + 18}%)`, mixBlendMode: 'screen', pointerEvents: 'none'}} /> : null}
  </AbsoluteFill>;
};
const Photo: React.FC<{src: string; dim?: number; pos?: string}> = ({src, dim = 0.25, pos = 'center'}) => (
  <AbsoluteFill><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: 'brightness(1.05) saturate(.95) contrast(1.05)'}} />
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim}) 0%, rgba(0,0,0,${dim * 0.4}) 40%, rgba(0,0,0,${dim + 0.35}) 100%)`}} /></AbsoluteFill>
);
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
    <div style={{display: 'flex', gap: 12, padding: '18px 24px', background: 'rgba(0,0,0,.3)'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}<span style={{marginLeft: 16, fontFamily: MONO, fontSize: 26, color: G2}}>day22.py</span></div>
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
const Rule: React.FC<{at: number; n: string; t: string}> = ({at, n, t}) => (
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
const Beats: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    {/* 0: الخطّاف */}
    <Beat a={0} b={2.3}><Photo src="cine21/hook.jpg" dim={0.35} />
      <Pos y={300}><Pop at={A(0)} s={1.6}><Huge size={120} c="#fff">الكل عنده</Huge></Pop><Pop at={A(0.9)} s={1.6}><Huge size={150}>نفس النماذج</Huge></Pop></Pos>
      <Emo at={A(1.2)} e="🤖" x={860} y={250} size={130} /></Beat>
    {/* 1: ثلاث نماذج */}
    <Beat a={2.3} b={6.25} punch={0.06}><Dark />
      {[['Claude', '#D97757', 2.35], ['ChatGPT', '#10A37F', 3.3], ['Gemini', '#5B8BFF', 3.95]].map(([n, c, t], i) => (
        <Pos key={n as string} y={170 + i * 260}><Pop at={A(t as number)} s={2} rot={i % 2 ? 6 : -6}>
          <div style={{width: 820, padding: '26px 0', borderRadius: 40, background: `linear-gradient(135deg, ${c}33, rgba(20,18,14,.9))`, border: `3px solid ${c}`, textAlign: 'center', fontFamily: 'Cairo', fontWeight: 800, fontSize: 110, color: '#fff', ...ltr, boxShadow: `0 0 60px ${c}55`}}>{n}</div>
        </Pop></Pos>))}
      <Pos y={950}><Pop at={A(4.75)} s={2}><div style={{padding: '10px 50px', borderRadius: 24, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 70}}>= نفس الأدوات</div></Pop></Pos>
    </Beat>
    {/* 2: ناس بتكسب وناس لأ */}
    <Beat a={6.25} b={10.45}><Dark />
      <Pos y={130}><Pop at={A(6.3)} s={1.5}><Huge size={92} c="#fff">طيب ليش…</Huge></Pop></Pos>
      <Pos y={290}><Pop at={A(8.3)}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 60, color: G2}}>💰 ناس بتكسب</div><Chart at={A(8.4)} up w={760} /></Pop></Pos>
      <Pos y={780}><Pop at={A(9.6)}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 60, color: '#8f877a'}}>😐 وناس لأ</div><Chart at={A(9.7)} up={false} w={760} /></Pop></Pos>
    </Beat>
    {/* 3: كلمة وحدة + غلطة */}
    <Beat a={10.45} b={12.45}><Dark glow="rgba(242,196,90,.3)" />
      <Pos y={330}><Pop at={A(10.5)} s={2}><Huge size={120} c="#fff">الجواب؟</Huge></Pop>
        <Pop at={A(11.3)} s={0.4}><div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 30}}><div style={{fontSize: 130}}>🔒</div><div style={{filter: 'blur(26px)'}}><Huge size={170}>البيانات</Huge></div></div></Pop></Pos>
    </Beat>
    <Beat a={12.45} b={16.35}><Dark glow="rgba(255,77,66,.25)" />
      <Pos y={240}><Pop at={A(12.5)} s={1.8}><Huge size={96} c="#fff">بآخر الفيديو…</Huge></Pop></Pos>
      <Pos y={470}><Pop at={A(13.5)} s={0.5} rot={-4}><div style={{width: 900, padding: '30px 34px', borderRadius: 30, background: '#14120e', border: `3px solid ${RED}`, boxShadow: `0 0 60px rgba(255,77,66,.35)`, fontFamily: MONO, fontSize: 44, color: '#EDE6D6', ...ltr}}>
        rows = [...] <span style={{color: RED, fontWeight: 700}}>* 50</span></div></Pop>
        <Pop at={A(14.4)} s={2.2} rot={-10}><div style={{marginTop: 30, padding: '8px 40px 16px', border: `7px solid ${RED}`, borderRadius: 20, color: RED, fontFamily: 'Cairo', fontWeight: 800, fontSize: 80, transform: 'rotate(-6deg)', background: 'rgba(10,9,7,.8)'}}>غلطة بكودي أنا!</div></Pop></Pos>
      <Emo at={A(15.2)} e="😱" x={880} y={1000} size={150} />
    </Beat>
    {/* 4: التعريف */}
    <Beat a={16.35} b={22.9} punch={0.08}><Photo src="cine21/laptop.jpg" dim={0.45} />
      <Pos y={250}><Pop at={A(16.6)} s={0.5} y={40}><div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 44px 22px 22px', borderRadius: 999, background: 'rgba(10,9,7,.78)', border: `2.5px solid ${G2}`, boxShadow: '0 0 50px rgba(242,196,90,.3), 0 20px 50px rgba(0,0,0,.6)', direction: 'rtl'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 150, height: 150, borderRadius: '50%', objectFit: 'cover', border: `4px solid ${G2}`}} />
        <div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, color: '#fff', lineHeight: 1.2}}>محمد أبو سعادة</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: G2}}>مهندس ومدرّب ذكاء اصطناعي</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: '#b9b0a0', ...ltr, textAlign: 'right'}}>AI AGENT ENGINEER</div></div>
      </div></Pop></Pos>
    </Beat>
    <Beat a={22.9} b={28.6}><Dark />
      <Pos y={200}><Pop at={A(23.0)} s={1.6}><Huge size={110} c="#fff">30 يوم · 30 تطبيق</Huge></Pop></Pos>
      <Pos y={420}><div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 130px)', gap: 18, ...ltr}}>
        {Array.from({length: 30}).map((_, i) => {const on = f >= A(23.4) + i * 2; const cur = i === 21; const done = i < 22;
          return <div key={i} style={{width: 130, height: 92, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40,
            background: on && done ? (cur ? `linear-gradient(135deg,${G1},${G2})` : 'rgba(242,196,90,.22)') : 'rgba(255,255,255,.05)', color: on && done ? (cur ? INK : G1) : '#4a453d',
            transform: `scale(${on ? (cur ? 1.18 + Math.sin(f / 4) * 0.05 : 1) : 0.6})`, opacity: on ? 1 : 0.3, boxShadow: cur && on ? `0 0 50px ${G2}` : 'none'}}>{i + 1}</div>;})}
      </div></Pos>
    </Beat>
    {/* 5: البيانات! */}
    <Beat a={28.6} b={30.6} punch={0.25}><AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${G2}, ${G3} 35%, #3a2a0c 70%, #0a0907)`}} />
      <Pos y={330}><Pop at={A(29.5)} s={2.5}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 220, color: INK, textShadow: '0 0 60px rgba(255,241,196,.6)'}}>البيانات!</div></Pop></Pos>
      <Emo at={A(29.7)} e="💎" x={540} y={240} size={150} rot={0} /></Beat>
    {/* 6: إشعارات */}
    <Beat a={30.6} b={35.5} punch={0.05}><Dark />
      <Pos y={160}>
        <Notif at={A(30.7)} app="Instagram · تعليق" ic="⭐" t="الخدمة كانت ممتازة 👌" />
        <Notif at={A(32.4)} app="WhatsApp" ic="💬" t="بدي أرجّع الطلب" />
        <Notif at={A(34.4)} app="شكوى جديدة" ic="😠" t="تأخر التوصيل 3 أيام!" />
      </Pos></Beat>
    <Beat a={35.5} b={37.0} punch={0.2}><Photo src="cine22/hook.jpg" dim={0.3} />
      <Pos y={260}><Pop at={A(35.6)} s={2.2}><Huge size={190}>هاد ذهب</Huge></Pop></Pos><Emo at={A(35.8)} e="💰" x={860} y={200} size={140} /></Beat>
    <Beat a={37.0} b={41.0}><Dark glow="rgba(255,255,255,.06)" />
      <Pos y={160}>
        <Notif at={A(37.0)} app="Instagram · تعليق" ic="⭐" t="الخدمة كانت ممتازة 👌" out={[A(37.2), -500, -30]} />
        <Notif at={A(37.0)} app="WhatsApp" ic="💬" t="بدي أرجّع الطلب" out={[A(37.5), 500, 25]} />
        <Notif at={A(37.0)} app="شكوى جديدة" ic="😠" t="تأخر التوصيل 3 أيام!" out={[A(37.8), -300, 40]} />
      </Pos>
      <Pos y={420}><Pop at={A(39.2)} s={2}><div style={{padding: '10px 44px 18px', borderRadius: 24, border: `6px solid ${RED}`, color: RED, fontFamily: 'Cairo', fontWeight: 800, fontSize: 84, transform: 'rotate(-5deg)'}}><span>النموذج تعلّم: </span><span style={{direction: 'ltr', unicodeBidi: 'isolate'}}>0%</span></div></Pop></Pos>
      <Emo at={A(39.5)} e="🗑️" x={540} y={820} size={170} rot={0} />
    </Beat>
    {/* 7: شو يعني Dataset؟ */}
    <Beat a={41.0} b={46.4}><Dark />
      <Pos y={220}><Pop at={A(41.4)} s={2}><Huge size={150}><span style={ltr}>Dataset</span>؟</Huge></Pop></Pos>
      <Emo at={A(42.2)} e="🤔" x={540} y={560} size={170} rot={0} />
      <Pos y={720}><Pop at={A(44.6)} s={0.4}><div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 40px', borderRadius: 99, background: 'rgba(10,9,7,.85)', border: `3px solid ${G2}`, ...ltr}}>
        <span style={{fontSize: 60}}>⏱</span><span style={{fontFamily: MONO, fontWeight: 700, fontSize: 70, color: G2}}>00:<Count2 at={A(44.6)} dur={A(51.9) - A(44.6)} from={10} to={0} /></span></div></Pop></Pos>
    </Beat>
    {/* 8: جدول عمودين */}
    <Beat a={46.4} b={51.9} punch={0.08}><Photo src="v22/table.jpg" dim={0.55} />
      <Pos y={160}><div style={{display: 'flex', gap: 24, direction: 'rtl'}}>
        <Pop at={A(46.5)} s={2} rot={-6}><Tagx c={G2}>جدول.</Tagx></Pop><Pop at={A(47.2)} s={2} rot={5}><Tagx c={G1}>عمودين.</Tagx></Pop><Pop at={A(48.5)} s={2} rot={-4}><Tagx c="#fff">بس!</Tagx></Pop></div></Pos>
      <Pos y={430}><Pop at={A(47.0)} s={0.6}><Glass w={940}><div style={{display: 'flex', direction: 'rtl'}}>
        <Col on={f >= A(49.4) && f < A(50.5)} t="النص" en="text" /><div style={{width: 3, background: 'rgba(242,196,90,.35)'}} /><Col on={f >= A(50.5)} t="الجواب" en="label" w={0.7} /></div>
        {[0, 1, 2].map((i) => <div key={i} style={{display: 'flex', direction: 'rtl', borderTop: '1px solid rgba(242,196,90,.15)', height: 70, alignItems: 'center'}}><div style={{flex: 1, margin: '0 24px', height: 20, borderRadius: 10, background: 'rgba(255,255,255,.08)'}} /><div style={{flex: 0.7, margin: '0 24px', height: 20, borderRadius: 10, background: 'rgba(242,196,90,.14)'}} /></div>)}
      </Glass></Pop></Pos>
    </Beat>
    {/* 9: أمثلة */}
    <Beat a={51.9} b={58.5}><Dark />
      <Pos y={200}><Pop at={A(51.95)} s={0.5} y={-80}><Ex t="«خدمة رائعة»" /></Pop><Pop at={A(53.1)} s={2.2} rot={-8}><Lab c={G2} t="✅ إيجابي" /></Pop></Pos>
      <Pos y={600}><Pop at={A(54.5)} s={0.5} y={-80}><Ex t="«تأخر الطلب»" /></Pop><Pop at={A(55.5)} s={2.2} rot={7}><Lab c={RED} t="❌ سلبي" /></Pop></Pos>
      <Emo at={A(57.0)} e="👌" x={860} y={980} size={150} />
    </Beat>
    {/* 10: دفتر تمارين */}
    <Beat a={58.5} b={63.2}><Photo src="v22/book.jpg" dim={0.55} />
      <Pos y={170}><Pop at={A(58.6)} s={1.8}><Huge size={110}>دفتر تمارين</Huge></Pop><Pop at={A(60.0)} s={0.4}><div style={{marginTop: 10, padding: '6px 34px 12px', borderRadius: 18, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 64}}>محلول ✓</div></Pop></Pos>
      <Pos y={560}><Pop at={A(61.0)} s={0.5}><Glass w={880}><div style={{display: 'flex', direction: 'rtl', alignItems: 'center', justifyContent: 'space-around', fontFamily: 'Cairo', fontWeight: 800, fontSize: 60, padding: '10px 0'}}>
        <span>السؤال</span><span style={{color: G2, fontSize: 80}}>←</span><Pop at={A(62.2)} s={0.3}><span style={{color: G2}}>الحل</span></Pop></div></Glass></Pop></Pos>
    </Beat>
    {/* 11: النموذج = طالب */}
    <Beat a={63.2} b={68.0} punch={0.08}><Photo src="v22/student.jpg" dim={0.5} />
      <Pos y={170}><Pop at={A(63.3)} s={1.8}><Huge size={120}>النموذج = طالب</Huge></Pop></Pos><Emo at={A(64.0)} e="🎓" x={900} y={120} size={140} />
      <Pos y={700}><Pop at={A(64.3)} s={0.5}><Glass w={880}><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: G2, ...ltr}}><span>{f >= A(67.0) ? 'SOLVES ALONE ✓' : 'STUDYING…'}</span><span><Count at={A(64.4)} dur={A(67.0) - A(64.4)} to={100} />%</span></div>
        <div style={{marginTop: 20, ...ltr}}><Bar at={A(64.4)} dur={A(67.0) - A(64.4)} w={820} /></div></Glass></Pop></Pos>
    </Beat>
    {/* 12: المحترف vs المبتدئ */}
    <Beat a={68.0} b={72.0}><Dark />
      <Pos y={170}><Pop at={A(68.3)} s={2}><Huge size={100} c="#fff">الحركة اللي بتفرّق</Huge></Pop></Pos>
      <Pos y={430}><div style={{display: 'flex', gap: 30, direction: 'rtl'}}>
        <Pop at={A(70.6)} s={0.3} rot={-6}><VS e="😎" t="المحترف" c={G2} /></Pop><Pop at={A(71.1)} s={0.3}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 90, color: '#fff', marginTop: 120}}>vs</div></Pop><Pop at={A(71.3)} s={0.3} rot={6}><VS e="🤡" t="المبتدئ" c="#8f877a" /></Pop></div></Pos>
    </Beat>
    {/* 13: 80/20 */}
    <Beat a={72.0} b={78.9} punch={0.06}><Photo src="v22/split.jpg" dim={0.6} />
      <Pos y={170}><Pop at={A(72.1)} s={1.8}><Huge size={92} c="#fff">ما بتعطيه الدفتر كله!</Huge></Pop></Pos>
      <Pos y={480}><div style={{display: 'flex', gap: interpolate(f, [A(76.5), A(77.2)], [0, 50], CL), width: 960, ...ltr}}>
        <div style={{flex: 80, height: 320, borderRadius: 34, background: f >= A(74.5) ? `linear-gradient(135deg,${G1},${G2} 60%,${G3})` : 'rgba(242,196,90,.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: INK, boxShadow: f >= A(74.5) ? '0 0 60px rgba(242,196,90,.5)' : 'none'}}>
          {f >= A(74.5) ? <Pop at={A(74.5)} s={1.6}><div style={{textAlign: 'center'}}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 130}}>80%</div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 50}}>للمذاكرة</div></div></Pop> : null}</div>
        <div style={{flex: 20, height: 320, borderRadius: 34, background: f >= A(76.5) ? '#14110c' : 'rgba(242,196,90,.3)', border: f >= A(76.5) ? `5px dashed ${G2}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          transform: `translateY(${interpolate(f, [A(76.5), A(77.2)], [0, 60], CL)}px) rotate(${interpolate(f, [A(76.5), A(77.2)], [0, 6], CL)}deg)`}}>
          {f >= A(76.5) ? <><div style={{fontSize: 70}}>🔒</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 50, color: G2}}>20%</div></> : null}</div>
      </div>
      <Pop at={A(77.3)} s={0.5}><div style={{marginTop: 90, fontFamily: 'Cairo', fontWeight: 800, fontSize: 56, color: G1, textShadow: stroke}}>🔒 مخبّى للامتحان</div></Pop></Pos>
    </Beat>
    {/* 14: ليش؟ */}
    <Beat a={78.9} b={82.9} punch={0.3}><Dark glow="rgba(255,77,66,.25)" />
      <Pos y={250}><Pop at={A(78.95)} s={3}><Huge size={300}>ليش؟</Huge></Pop></Pos><Emo at={A(79.6)} e="🤨" x={540} y={820} size={190} rot={0} />
    </Beat>
    {/* 15: نفس الأسئلة → 100% */}
    <Beat a={82.9} b={88.6}><Photo src="v22/exam.jpg" dim={0.6} />
      <Pos y={150}><Pop at={A(83.0)} s={1.8}><Huge size={90} c="#fff">📝 نفس الأسئلة اللي ذاكرها</Huge></Pop></Pos>
      <Pos y={430}><Pop at={A(85.4)} s={0.3}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 230, ...gold, filter: 'drop-shadow(0 0 50px rgba(242,196,90,.6))', ...ltr}}><Count at={A(85.4)} dur={18} to={100} />%</div></Pop>
        <Pop at={A(86.6)} s={2}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 70, color: '#fff', textShadow: stroke}}>ورح تنبسط 🎉</div></Pop></Pos>
      <Emo at={A(86.4)} e="🥳" x={170} y={420} size={130} /><Emo at={A(86.7)} e="🎉" x={900} y={400} size={130} />
    </Beat>
    <Beat a={88.6} b={90.0} punch={0.25}><Dark glow="rgba(255,77,66,.35)" />
      <Pos y={360}><Stamp at={A(88.65)} size={110}>ما فهم ولا إشي!</Stamp></Pos><Emo at={A(89.0)} e="💀" x={540} y={850} size={180} rot={0} />
    </Beat>
    {/* 16: الكود */}
    <Beat a={90.0} b={98.5} punch={0.05}><Dark />
      <Pos y={150}><Pop at={A(90.1)} s={1.8}><Huge size={110} c="#fff">يلا على الكود! 🤗</Huge></Pop></Pos>
      <Pos y={420}><Pop at={A(90.6)} s={0.6}><Code lines={[
        {at: A(92.1), t: [['from ', G2], ['datasets ', '#EDE6D6'], ['import ', G2], ['Dataset', G1]]},
        {at: A(94.8), t: [['rows ', '#EDE6D6'], ['= ', G2], ['[ ', '#EDE6D6'], ['{text, label}', '#E8C98A'], [' … ]', '#EDE6D6']]},
        {at: A(96.0), t: [['ds ', '#EDE6D6'], ['= ', G2], ['Dataset', G1], ['.from_list(rows)', '#EDE6D6']]},
        {at: A(97.0), t: [['ds.', '#EDE6D6'], ['train_test_split', G1], ['(', '#EDE6D6'], ['0.2', '#E8C98A'], [')', '#EDE6D6']], hl: true},
      ]} /></Pop></Pos>
    </Beat>
    <Beat a={98.5} b={104.0} punch={0.3}><AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, ${G2}, ${G3} 30%, #2a1e08 65%, #0a0907)`}} />
      <Pos y={150}><Pop at={A(98.6)} s={3}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 210, color: INK}}>بووم! 💥</div></Pop></Pos>
      <Pos y={520}><div style={{display: 'flex', gap: 30, ...ltr}}>
        <Pop at={A(99.9)} s={0.3}><Split n="80" t="للتدريب" en="TRAIN" /></Pop><Pop at={A(101.9)} s={0.3}><Split n="20" t="للامتحان" en="TEST" /></Pop></div></Pos>
    </Beat>
    {/* 17: الغلطة */}
    <Beat a={104.0} b={109.9}><Dark glow="rgba(255,77,66,.3)" />
      <Pos y={200}><Pop at={A(104.1)} s={2.2}><Huge size={150} c={RED}>🚨 الغلطة</Huge></Pop><Pop at={A(106.6)} s={1.8}><Huge size={90} c="#fff">بالكود تبعي أنا!</Huge></Pop></Pos>
      <Pos y={620}><Pop at={A(107.6)} s={0.5} rot={-3}><Code lines={[{at: A(107.7), t: [['rows ', '#EDE6D6'], ['= ', G2], ['[ … ] ', '#EDE6D6'], ['* 50', RED]], bad: true}]} /></Pop></Pos>
    </Beat>
    <Beat a={109.9} b={115.8} punch={0.08}><Photo src="v22/dup.jpg" dim={0.6} />
      <Pos y={140}><Pop at={A(110.5)} s={0.3}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 250, color: RED, textShadow: '0 0 60px rgba(255,77,66,.6), 0 10px 30px #000', ...ltr}}>×<Count at={A(110.5)} dur={16} to={50} /></div></Pop>
        <Pop at={A(111.3)} s={1.6}><Huge size={70} c="#fff">نفس الجملتين!</Huge></Pop></Pos>
      <Pos y={720}><div style={{display: 'flex', gap: 30, ...ltr}}>
        <Pop at={A(113.4)} s={0.4}><TT n="TRAIN" bad={f >= A(115.0)} /></Pop><Pop at={A(115.0)} s={0.4}><TT n="TEST" bad /></Pop></div></Pos>
    </Beat>
    <Beat a={115.8} b={121.6}><Dark glow="rgba(255,77,66,.2)" />
      <Pos y={200}><Pop at={A(116.3)} s={1.8}><Huge size={100} c="#fff">الطالب شاف الامتحان</Huge></Pop><Pop at={A(118.6)} s={1.8}><Huge size={110}>قبل ما يدخله</Huge></Pop></Pos>
      <Emo at={A(117.3)} e="📄" x={360} y={760} size={200} rot={-10} /><Emo at={A(117.6)} e="👀" x={700} y={760} size={200} rot={8} />
    </Beat>
    <Beat a={121.6} b={124.8} punch={0.3}><Dark glow="rgba(255,77,66,.4)" />
      <Pos y={300}><Stamp at={A(121.7)} size={190}>غش!</Stamp></Pos><Emo at={A(122.0)} e="🚫" x={540} y={850} size={190} rot={0} />
    </Beat>
    {/* 18: الحل */}
    <Beat a={124.8} b={130.8}><Dark glow="rgba(242,196,90,.3)" />
      <Pos y={140}><Pop at={A(122.5 + 2.4)} s={2}><Huge size={110} c="#fff">الحل؟ 3 كلمات</Huge></Pop></Pos>
      {[['مختلفة', '🧩', 124.85], ['نظيفة', '🧹', 125.95], ['متنوعة', '🌈', 126.85]].map(([w, e, t], i) => (
        <Pos key={w as string} y={360 + i * 240}><Pop at={A(t as number)} s={2.4} rot={i % 2 ? 6 : -6}><div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '10px 50px 20px', borderRadius: 34, background: 'rgba(10,9,7,.8)', border: `4px solid ${G2}`, boxShadow: '0 0 50px rgba(242,196,90,.35)', direction: 'rtl'}}>
          <span style={{fontSize: 100}}>{e}</span><Huge size={130}>{w as string}</Huge></div></Pop></Pos>))}
    </Beat>
    <Beat a={130.8} b={140.6}><Dark />
      <Pos y={180}>
        <Pop at={A(130.9)} s={0.5} y={40}><Glass w={940}><div style={{display: 'flex', alignItems: 'center', gap: 24, direction: 'rtl'}}><span style={{fontSize: 70}}>🧹</span><div style={{flex: 1, fontFamily: 'Cairo', fontWeight: 800, fontSize: 56, color: '#fff'}}>شيل المكرر قبل ما تقسم</div></div>
          <div style={{fontFamily: MONO, fontSize: 30, color: G2, ...ltr, marginTop: 8}}>df.drop_duplicates() → split ✓</div></Glass></Pop>
        <div style={{height: 40}} />
        <Pop at={A(132.9)} s={0.5} y={40}><Glass w={940}><div style={{display: 'flex', alignItems: 'center', gap: 24, direction: 'rtl'}}><span style={{fontSize: 70}}>🌈</span><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 56, color: '#fff'}}>ونوّع:</div></div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 18, direction: 'rtl'}}>{[['🗣️ لهجات', 133.9], ['📏 جمل قصيرة وطويلة', 135.0], ['🧠 حالات صعبة', 138.0]].map(([w, t]) => <Pop key={w as string} at={A(t as number)} s={2} rot={-6}>
            <div style={{padding: '8px 28px 14px', borderRadius: 99, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 42}}>{w}</div></Pop>)}</div></Glass></Pop>
      </Pos>
    </Beat>
    {/* 19: push_to_hub */}
    <Beat a={140.6} b={147.1} punch={0.08}><Photo src="v22/hub.jpg" dim={0.55} />
      <Pos y={160}><Pop at={A(140.7)} s={1.8}><Huge size={100} c="#fff">سطر واحد كمان…</Huge></Pop></Pos>
      <Pos y={420}><Pop at={A(141.6)} s={0.5}><Code lines={[{at: A(141.7), t: [['ds.', '#EDE6D6'], ['push_to_hub', G1], ['(', '#EDE6D6'], ['"…"', '#E8C98A'], [')', '#EDE6D6']], hl: true}]} /></Pop>
        <Pop at={A(144.2)} s={0.5}><Glass w={900} style={{marginTop: 40}}><div style={{display: 'flex', alignItems: 'center', gap: 20, ...ltr}}><span style={{fontSize: 70}}>🤗</span><div style={{flex: 1}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: '#fff'}}>{f >= A(145.4) ? 'UPLOADED ✓' : 'UPLOADING…'}</div><div style={{marginTop: 12}}><Bar at={A(144.3)} dur={30} w={700} /></div></div></div></Glass></Pop></Pos>
    </Beat>
    <Beat a={147.1} b={154.6}><Dark />
      <Pos y={200}><Pop at={A(147.2)} s={0.4}><Toggle e="🌍" n="Public" t="للعالم" on={f >= A(149.4) && f < A(152.8)} /></Pop>
        <div style={{height: 40}} /><Pop at={A(150.6)} s={0.4}><Toggle e="🔒" n="Private" t="إلك بس" on={f >= A(152.9)} /></Pop></Pos>
    </Beat>
    {/* 20: دورك */}
    <Beat a={154.6} b={160.8}><Dark />
      <Pos y={150}><Pop at={A(154.7)} s={2}><Huge size={120}>هلأ دورك</Huge></Pop></Pos>
      <Pos y={420}><Pop at={A(155.6)} s={0.4}><Huge size={100} c="#fff">🛒 عندك متجر؟</Huge></Pop>
        <div style={{height: 30}} /><Notif at={A(157.0)} app="تعليق زبون" ic="⭐" t="«المنتج وصل مكسور»" /><Pop at={A(159.6)} s={2} rot={-8}><Lab c={RED} t="سلبي" /></Pop></Pos>
    </Beat>
    <Beat a={160.8} b={164.6}><Dark />
      <Pos y={250}><Pop at={A(160.9)} s={0.4}><Huge size={100} c="#fff">🏥 عندك عيادة؟</Huge></Pop>
        <div style={{height: 30}} /><Notif at={A(162.0)} app="سؤال متكرر" ic="❓" t="«شو مواعيد الدوام؟»" /><Notif at={A(162.8)} app="سؤال متكرر" ic="❓" t="«في تأمين؟»" /></Pos>
    </Beat>
    <Beat a={164.6} b={167.6} punch={0.2}><Photo src="v22/invest.jpg" dim={0.45} />
      <Pos y={200}><Pop at={A(164.7)} s={1.8}><Huge size={100} c="#fff">كل صف بتضيفه</Huge></Pop><Pop at={A(166.4)} s={2.6}><Huge size={190}>= فلوس</Huge></Pop></Pos><Emo at={A(166.6)} e="💰" x={540} y={760} size={180} rot={0} />
    </Beat>
    {/* 21: سكرين شوت */}
    <Beat a={167.6} b={181.7} punch={0.04}><Dark />
      {f >= A(167.85) && f < A(167.85) + 10 ? <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [A(167.85), A(167.85) + 10], [0.9, 0], CL), zIndex: 5}} /> : null}
      <Pos y={130}><Pop at={A(167.9)} s={2}><Huge size={96}>خد سكرين شوت!</Huge></Pop></Pos><Emo at={A(168.1)} e="📸" x={950} y={120} size={110} />
      <Pos y={330}>
        <Rule at={A(169.5)} n="1" t="كل مثال: نص + جواب واضح" />
        <Rule at={A(173.0)} n="2" t="شيل المكرر قبل ما تقسم" />
        <Rule at={A(176.4)} n="3" t="الامتحان ممنوع يشوفه وقت التدريب" />
      </Pos>
    </Beat>
    {/* 22: الختام */}
    <Beat a={181.7} b={185.2} punch={0.1}><Photo src="cine22/hook.jpg" dim={0.4} />
      <Pos y={140}><Pop at={A(181.8)} s={1.6}><Huge size={92} c="#fff">النماذج بتروح وبتيجي…</Huge></Pop><Pop at={A(183.6)} s={2.4}><Huge size={150}>بياناتك بتضل إلك</Huge></Pop></Pos>
    </Beat>
    <Beat a={185.2} b={189.75}><Dark glow="rgba(242,196,90,.3)" />
      <Pos y={170}><Pop at={A(185.3)} s={2}><Huge size={110} c="#fff">بدك الكود؟ 👇</Huge></Pop></Pos>
      <Pos y={460}><Pop at={A(185.9)} s={0.5}><div style={{width: 940, display: 'flex', alignItems: 'center', gap: 20, padding: '24px 28px', borderRadius: 40, background: '#1c1915', border: `3px solid ${G2}`, boxShadow: '0 0 60px rgba(242,196,90,.35)', direction: 'rtl'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 96, height: 96, borderRadius: '50%', objectFit: 'cover'}} />
        <div style={{flex: 1, fontFamily: 'Cairo', fontWeight: 800, fontSize: 80, color: '#fff'}}>{'بيانات'.slice(0, Math.round(interpolate(f, [A(186.5), A(187.4)], [0, 6], CL)))}<span style={{color: G2, opacity: f % 16 < 8 ? 1 : 0}}>|</span></div>
        <div style={{padding: '12px 30px 18px', borderRadius: 24, background: G2, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 44}}>نشر</div></div></Pop></Pos>
      <Emo at={A(187.6)} e="💬" x={860} y={820} size={150} />
    </Beat>
    <Beat a={189.75} b={195.4}><Dark />
      <Pos y={160}><Pop at={A(189.8)} s={2}><Huge size={130}>بكرة</Huge></Pop><Emo at={A(190.0)} e="👀" x={860} y={180} size={130} /><Pop at={A(190.6)} s={1.6}><Huge size={84} c="#fff">ندرّب نموذج على هاي البيانات</Huge></Pop></Pos>
      <Pos y={640}><Pop at={A(192.9)} s={0.4} rot={-4}><div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '20px 44px', borderRadius: 34, background: 'rgba(10,9,7,.85)', border: `4px solid ${G2}`}}>
        <span style={{fontSize: 100, position: 'relative'}}>🖥️<span style={{position: 'absolute', left: -10, right: -10, top: '48%', height: 12, background: RED, transform: 'rotate(-25deg)', borderRadius: 6}} /></span>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 60, color: '#fff', direction: 'rtl'}}>بدون كرت شاشة<div style={{fontFamily: MONO, fontSize: 56, color: G2, ...ltr, textAlign: 'right'}}>$0</div></div></div></Pop></Pos>
    </Beat>
    <Beat a={195.4} b={210} punch={0.1}><Photo src="cine21/hook.jpg" dim={0.5} />
      <Pos y={330}><Pop at={A(195.5)} s={2}><Huge size={150}>من غزة…</Huge></Pop><Pop at={A(196.5)} s={2.4}><Huge size={190}>للعالم</Huge></Pop></Pos><Emo at={A(196.8)} e="🌍" x={540} y={820} size={170} rot={0} />
    </Beat>
  </>;
};

const SLAMS = [0.9, 2.35, 3.3, 3.95, 10.5, 14.4, 29.5, 35.6, 39.2, 46.5, 47.2, 48.5, 53.1, 55.5, 74.5, 78.95, 85.4, 88.65, 98.6, 104.1, 110.5, 115.0, 121.7, 124.85, 125.95, 126.85, 166.4, 167.9, 183.6, 195.5].map(A);
export const Viral22: React.FC = () => {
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
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: 'rgba(255,255,255,.12)'}}><div style={{width: `${(f / viral22Frames) * 100}%`, height: '100%', background: `linear-gradient(90deg,${G3},${G2},${G1})`, boxShadow: `0 0 16px ${G2}`}} /></div>
    <div style={{position: 'absolute', left: 36, top: 44, display: 'flex', alignItems: 'center', gap: 14, padding: '6px 22px 6px 6px', borderRadius: 99, background: 'rgba(10,9,7,.6)', border: '1.5px solid rgba(242,196,90,.5)'}}>
      <Img src={staticFile('avatar.jpg')} style={{width: 58, height: 58, borderRadius: '50%', objectFit: 'cover'}} />
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: G2, ...ltr}}>DAY 22/30</div>
    </div>
    <Audio src={staticFile('audio/voice/day-22-mix.wav')} />
  </AbsoluteFill>;
};
