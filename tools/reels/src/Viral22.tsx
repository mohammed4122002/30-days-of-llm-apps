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
  return <AbsoluteFill style={{transform: `scale(${1 + punch * (1 - p) + drift})`}}>{children}</AbsoluteFill>;
};
const Photo: React.FC<{src: string; dim?: number; pos?: string}> = ({src, dim = 0.25, pos = 'center'}) => (
  <AbsoluteFill><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: 'brightness(1.05) saturate(.95) contrast(1.05)'}} />
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim}) 0%, rgba(0,0,0,${dim * 0.4}) 40%, rgba(0,0,0,${dim + 0.35}) 100%)`}} /></AbsoluteFill>
);
const Dark: React.FC<{glow?: string}> = ({glow = 'rgba(242,196,90,.22)'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 38%, ${glow}, transparent 60%), linear-gradient(180deg,#14110c,#070605)`}} />
);
const Pop: React.FC<{at: number; children: React.ReactNode; s?: number; y?: number; rot?: number; style?: React.CSSProperties}> = ({at, children, s = 0.3, y = 0, rot = 0, style}) => {
  const f = useCurrentFrame(); const p = useS(at, 10, 220); if (f < at) return null;
  return <div style={{transform: `translateY(${y * (1 - p)}px) scale(${s + (1 - s) * p}) rotate(${rot * (1 - p)}deg)`, opacity: Math.min(1, (f - at) / 3), ...style}}>{children}</div>;
};
const Pos: React.FC<{x?: number; y: number; children: React.ReactNode}> = ({x = 540, y, children}) => (
  <div style={{position: 'absolute', left: x - 540, top: y, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{children}</div>
);
const Huge: React.FC<{children: React.ReactNode; size?: number; g?: boolean; c?: string}> = ({children, size = 170, g = true, c}) => (
  <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: size, lineHeight: 1.15, whiteSpace: 'nowrap', textAlign: 'center', ...(g && !c ? {...gold, filter: 'drop-shadow(0 0 40px rgba(242,196,90,.5)) drop-shadow(0 10px 30px rgba(0,0,0,.9))'} : {color: c ?? '#fff', textShadow: stroke})}}>{children}</div>
);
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
        const g = GOLD.has(w) || act;
        return <span key={i} style={{fontSize: 104, opacity: on ? 1 : 0, transform: `scale(${on ? 0.6 + 0.4 * p + (act ? 0.08 : 0) : 0.6}) translateY(${on ? (1 - p) * 30 : 30}px)`, display: 'inline-block',
          color: g ? G2 : '#fff', textShadow: g ? `${stroke}, 0 0 40px rgba(242,196,90,.55)` : stroke, ...(/[a-zA-Z]/.test(w) ? ltr : {})}}>{w}</span>;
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
      <Pos y={300}><Pop at={A(0)} s={1.6}><Huge size={120} c="#fff">الكل عنده</Huge></Pop><Pop at={A(0.9)} s={1.6}><Huge size={150}>نفس الأدوات</Huge></Pop></Pos>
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
  </>;
};

export const Viral22: React.FC = () => {
  const f = useCurrentFrame();
  const flash = (P as any).scenes.map((s: any) => A(s[3] ?? s[1] * SP)).some((t: number) => f >= t && f < t + 3);
  return <AbsoluteFill style={{background: INK, fontFamily: 'Cairo', overflow: 'hidden'}}>
    <Beats />
    <Captions />
    {flash ? <AbsoluteFill style={{background: '#fff', opacity: 0.18}} /> : null}
    {/* شريط التقدّم + الشعار */}
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: 'rgba(255,255,255,.12)'}}><div style={{width: `${(f / viral22Frames) * 100}%`, height: '100%', background: `linear-gradient(90deg,${G3},${G2},${G1})`, boxShadow: `0 0 16px ${G2}`}} /></div>
    <div style={{position: 'absolute', left: 36, top: 44, display: 'flex', alignItems: 'center', gap: 14, padding: '6px 22px 6px 6px', borderRadius: 99, background: 'rgba(10,9,7,.6)', border: '1.5px solid rgba(242,196,90,.5)'}}>
      <Img src={staticFile('avatar.jpg')} style={{width: 58, height: 58, borderRadius: '50%', objectFit: 'cover'}} />
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: G2, ...ltr}}>DAY 22/30</div>
    </div>
    <Audio src={staticFile('audio/voice/day-22-mix.wav')} />
  </AbsoluteFill>;
};
