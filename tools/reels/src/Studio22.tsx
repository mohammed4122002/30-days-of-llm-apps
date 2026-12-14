// ريل اليوم 22 — ستايل «الاستوديو»: شخصية محمد ورا اللابتوب بغرفة دافية، كروت واجهة طايرة فوقه، وكابشن قصير بكلمة ذهبية.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import P from './voiceDay22.json';
import ENV from './env22.json';

const FPS = 30, SP = (P as any).speed ?? 1, OFF = P.off;
export const studio22Frames = Math.round(P.end * FPS);
const A = (s: number) => Math.round((s / SP + OFF) * FPS);          // ثانية بالتسجيل الأصلي → فريم
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const G1 = '#FFF1C4', G2 = '#F2C45A', G3 = '#C9A24B', RED = '#FF5A4E', INK = '#0B0A08', TXT = '#EDE6D6', MUTE = '#8F877A';
const ltr: React.CSSProperties = {direction: 'ltr'};
const MONO = "'DejaVu Sans Mono', 'Liberation Mono', monospace";
const goldTxt: React.CSSProperties = {background: `linear-gradient(100deg,${G1},${G2} 45%,${G3} 90%)`, WebkitBackgroundClip: 'text', color: 'transparent'};

// ── حركة ──
const useSpr = (at: number, damping = 15) => {const f = useCurrentFrame(); return spring({frame: f - at, fps: FPS, config: {damping, stiffness: 170, mass: 0.8}});};
const Pop: React.FC<{at: number; out?: number; y?: number; x?: number; s?: number; rot?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, out, y = 40, x = 0, s = 0.85, rot = 0, children, style}) => {
  const f = useCurrentFrame(); const p = useSpr(at);
  const o = Math.min(interpolate(f, [at, at + 6], [0, 1], CL), out ? interpolate(f, [out, out + 8], [1, 0], CL) : 1);
  if (f < at) return null;
  return <div style={{opacity: o, transform: `translate(${x * (1 - p)}px, ${y * (1 - p)}px) scale(${s + (1 - s) * p}) rotate(${rot * (1 - p)}deg)`, ...style}}>{children}</div>;
};
const At: React.FC<{x?: number; y: number; w?: number; children: React.ReactNode}> = ({x = 540, y, w = 1000, children}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{children}</div>
);
const Count: React.FC<{at: number; dur: number; from?: number; to: number; fmt?: (n: number) => string}> = ({at, dur, from = 0, to, fmt = (n) => Math.round(n).toLocaleString('en-US')}) => {
  const f = useCurrentFrame(); return <>{fmt(interpolate(f, [at, at + dur], [from, to], {...CL, easing: Easing.out(Easing.cubic)}))}</>;
};

// ── عناصر الواجهة ──
const Card: React.FC<{w?: number; pad?: string; children: React.ReactNode; style?: React.CSSProperties; hot?: boolean; bad?: boolean}> = ({w, pad = '26px 32px', children, style, hot, bad}) => (
  <div style={{width: w, padding: pad, borderRadius: 26, background: 'linear-gradient(160deg, rgba(34,30,24,.92), rgba(16,14,11,.94))',
    border: `2px solid ${bad ? 'rgba(255,90,78,.7)' : hot ? 'rgba(242,196,90,.75)' : 'rgba(242,196,90,.22)'}`,
    boxShadow: `0 24px 60px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,241,196,.08)${hot ? ', 0 0 50px rgba(242,196,90,.22)' : ''}${bad ? ', 0 0 50px rgba(255,90,78,.2)' : ''}`,
    color: TXT, fontFamily: 'Cairo', ...style}}>{children}</div>
);
const Tag: React.FC<{children: React.ReactNode; c?: string; size?: number; style?: React.CSSProperties}> = ({children, c = G2, size = 22, style}) => (
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 4, color: c, ...ltr, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Pill: React.FC<{children: React.ReactNode; c?: string; size?: number}> = ({children, c = G2, size = 24}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '10px 26px', borderRadius: 99, border: `2px solid ${c}`, background: 'rgba(10,9,7,.85)',
    boxShadow: `0 0 30px ${c}40`, fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 4, color: c, ...ltr, whiteSpace: 'nowrap'}}>{children}</div>
);
const Check: React.FC<{c?: string; size?: number}> = ({c = G2, size = 34}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={c} /><path d="M7 12.5l3.2 3.2L17 9" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Cross: React.FC<{size?: number}> = ({size = 34}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={RED} /><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg>
);
const Stamp: React.FC<{at: number; c?: string; children: React.ReactNode; size?: number}> = ({at, c = RED, children, size = 64}) => {
  const f = useCurrentFrame(); const p = useSpr(at, 11);
  if (f < at) return null;
  return <div style={{transform: `rotate(-7deg) scale(${1.7 - 0.7 * p})`, opacity: Math.min(1, (f - at) / 4), padding: '6px 34px 12px', border: `6px solid ${c}`, borderRadius: 18,
    color: c, fontFamily: 'Cairo', fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', background: 'rgba(10,9,7,.8)', boxShadow: `0 0 40px ${c}55`}}>{children}</div>;
};
const Bar: React.FC<{at: number; dur: number; w: number; c?: string; h?: number}> = ({at, dur, w, c = G2, h = 18}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [at, at + dur], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  return <div style={{width: w, height: h, borderRadius: h, background: 'rgba(255,255,255,.08)', overflow: 'hidden'}}><div style={{width: `${p * 100}%`, height: '100%', borderRadius: h, background: `linear-gradient(90deg, ${G3}, ${c})`, boxShadow: `0 0 20px ${c}`}} /></div>;
};
const BigWord: React.FC<{at: number; children: React.ReactNode; size?: number; out?: number}> = ({at, children, size = 150, out}) => (
  <Pop at={at} out={out} s={0.6} y={0}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: size, lineHeight: 1.2, whiteSpace: 'nowrap', ...goldTxt, filter: 'drop-shadow(0 0 40px rgba(242,196,90,.45))'}}>{children}</div></Pop>
);

// محرّر كود
type Tok = [string, string?];
const Editor: React.FC<{file: string; lines: {at: number; t: Tok[]; hl?: 'gold' | 'red'; ok?: number}[]; w?: number; badge?: React.ReactNode}> = ({file, lines, w = 960, badge}) => {
  const f = useCurrentFrame();
  return <Card w={w} pad="0" style={{overflow: 'hidden', ...ltr}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '16px 22px', borderBottom: '1px solid rgba(242,196,90,.15)', background: 'rgba(0,0,0,.25)'}}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c, opacity: 0.8}} />)}
      <div style={{marginLeft: 16, padding: '4px 16px', borderRadius: 8, background: 'rgba(242,196,90,.12)', color: G2, fontFamily: MONO, fontSize: 22}}>{file}</div>
      <div style={{flex: 1}} />{badge}
    </div>
    <div style={{padding: '18px 0 22px'}}>
      {lines.map((l, i) => {
        const vis = f >= l.at; const typed = interpolate(f, [l.at, l.at + 14], [0, 1], CL);
        const full = l.t.map((x) => x[0]).join(''); let left = Math.round(full.length * typed);
        return <div key={i} style={{display: 'flex', alignItems: 'center', minHeight: 50, padding: '0 22px', opacity: vis ? 1 : 0.0,
          background: l.hl === 'gold' && vis ? 'rgba(242,196,90,.12)' : l.hl === 'red' && vis ? 'rgba(255,90,78,.16)' : 'transparent',
          borderLeft: `4px solid ${l.hl === 'gold' && vis ? G2 : l.hl === 'red' && vis ? RED : 'transparent'}`}}>
          <span style={{width: 40, color: '#5d564a', fontFamily: MONO, fontSize: 24}}>{i + 1}</span>
          <span style={{flex: 1, fontFamily: MONO, fontSize: 29, whiteSpace: 'pre'}}>{l.t.map((x, k) => {const s = x[0].slice(0, Math.max(0, left)); left -= x[0].length; return <span key={k} style={{color: x[1] ?? TXT}}>{s}</span>;})}</span>
          {l.ok !== undefined && f >= l.ok ? <Pop at={l.ok} y={0} s={0.3}><Check size={32} /></Pop> : null}
        </div>;
      })}
    </div>
  </Card>;
};
const K = '#F2C45A', S = '#E8C98A', FN = '#FFE7A8', CM = '#6E675A', PL = TXT;

// ── المشهد العام: الغرفة ──
const Room: React.FC = () => {
  const f = useCurrentFrame(); const fl = 1 + Math.sin(f / 23) * 0.025 + Math.sin(f / 7.3) * 0.01;
  return <AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #17140F 0%, #110F0B 55%, #0A0907 100%)'}} />
    {/* شباك */}
    <div style={{position: 'absolute', left: 70, top: 330, width: 250, height: 440, borderRadius: 8, background: 'linear-gradient(160deg,#16140f,#0c0b09)', border: '10px solid #211d17', boxShadow: 'inset 0 0 60px rgba(0,0,0,.8)'}}>
      <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 8, marginLeft: -4, background: '#211d17'}} />
      <div style={{position: 'absolute', top: '50%', left: 0, right: 0, height: 8, marginTop: -4, background: '#211d17'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg, transparent 30%, rgba(242,196,90,.06) 45%, transparent 60%)'}} />
    </div>
    {/* رف صغير */}
    <div style={{position: 'absolute', left: 40, top: 900, width: 260, height: 10, borderRadius: 4, background: '#241f18'}} />
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 70 + i * 34, top: 820 + (i === 1 ? 10 : 0), width: 26, height: 80 - (i === 1 ? 10 : 0), borderRadius: 3, background: ['#3a2f1f', '#2a251d', '#4a3b22'][i]}} />)}
    {/* لمبة أرضية */}
    <div style={{position: 'absolute', left: 870, top: 560, width: 6, height: 900, background: 'linear-gradient(#2a251c,#15120e)'}} />
    <div style={{position: 'absolute', left: 806, top: 470, width: 134, height: 100, clipPath: 'polygon(18% 0, 82% 0, 100% 100%, 0 100%)', background: `linear-gradient(180deg, #3a2c14, ${G3} 70%, ${G1})`, opacity: 0.95}} />
    <div style={{position: 'absolute', left: 873 - 600, top: 560 - 520, width: 1200, height: 1100, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(242,196,90,${0.2 * fl}), rgba(242,196,90,${0.07 * fl}) 45%, transparent 75%)`}} />
    <div style={{position: 'absolute', left: 873 - 230, top: 570, width: 460, height: 900, clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', background: 'linear-gradient(180deg, rgba(255,226,150,.13), transparent 85%)'}} />
    {/* هالة ورا الشخصية */}
    <div style={{position: 'absolute', left: 540 - 650, top: 1180 - 650, width: 1300, height: 1300, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(242,196,90,.13), transparent 70%)'}} />
    {/* غبار */}
    {Array.from({length: 22}).map((_, i) => {
      const x = random(`dx${i}`) * 1080, y0 = random(`dy${i}`) * 1920, sp = 0.15 + random(`ds${i}`) * 0.35;
      const y = (y0 - f * sp + 1920 * 4) % 1920, r = 2 + random(`dr${i}`) * 3;
      return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 40 + i) * 12, top: y, width: r, height: r, borderRadius: '50%', background: G1, opacity: 0.12 + 0.2 * random(`do${i}`)}} />;
    })}
  </AbsoluteFill>;
};

// ── الشخصية ──
const SK1 = '#B98159', SK2 = '#8E5A3B', HAIR = '#16100C';
const Presenter: React.FC<{lean?: number}> = ({lean = 0}) => {
  const f = useCurrentFrame(); const e = (ENV as number[])[f] ?? 0; const e2 = (ENV as number[])[Math.max(0, f - 2)] ?? 0;
  const talk = Math.max(e, e2 * 0.7);
  const open = 2 + talk * 15;
  const bl = f % 97; const blink = bl < 2 || (f % 211 > 100 && f % 211 < 102) ? 0.1 : bl < 4 ? 0.5 : 1;
  const rot = Math.sin(f / 37) * 1.6 + Math.sin(f / 13) * talk * 1.2 + lean;
  const bob = -talk * 4 + Math.sin(f / 29) * 2;
  const brow = -talk * 3;
  const look = Math.sin(f / 71) * 3;
  const breathe = 1 + Math.sin(f / 45) * 0.006;
  const Eye = ({cx}: {cx: number}) => (
    <g transform={`translate(${cx} 318) scale(1 ${blink}) translate(${-cx} -318)`}>
      <ellipse cx={cx} cy={318} rx={25} ry={14} fill="#F6EFE6" />
      <circle cx={cx + look} cy={318} r={11} fill="#3B2416" /><circle cx={cx + look} cy={318} r={5.5} fill="#0B0705" />
      <circle cx={cx + look + 4} cy={313} r={3} fill="#fff" />
      <path d={`M ${cx - 27} 316 Q ${cx} 296 ${cx + 27} 316`} stroke="#2a1a12" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
  return <svg width={700} height={1070} viewBox="0 0 700 1070" style={{position: 'absolute', left: 190, top: 850, overflow: 'visible'}}>
    <defs>
      <radialGradient id="skin" cx="45%" cy="38%" r="65%"><stop offset="0" stopColor="#C68E63" /><stop offset=".7" stopColor={SK1} /><stop offset="1" stopColor={SK2} /></radialGradient>
      <linearGradient id="hood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262320" /><stop offset="1" stopColor="#0d0c0b" /></linearGradient>
      <radialGradient id="rim" cx="85%" cy="30%" r="70%"><stop offset="0" stopColor="rgba(242,196,90,.35)" /><stop offset="1" stopColor="rgba(242,196,90,0)" /></radialGradient>
      <clipPath id="mouth"><ellipse cx={350} cy={432} rx={30} ry={open} /></clipPath>
    </defs>
    <g transform={`scale(${breathe}) `} style={{transformOrigin: '350px 1070px'}}>
      {/* الجسم: هودي */}
      <path d="M 20 1070 C 30 760, 170 600, 285 560 L 415 560 C 530 600, 670 760, 680 1070 Z" fill="url(#hood)" />
      <path d="M 20 1070 C 30 760, 170 600, 285 560 L 415 560 C 530 600, 670 760, 680 1070 Z" fill="url(#rim)" />
      <path d="M 250 560 C 255 650, 445 650, 450 560 C 430 625, 270 625, 250 560 Z" fill="#070706" />
      <path d="M 315 620 C 312 680, 308 730, 304 790" stroke={G2} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 385 620 C 388 680, 392 730, 396 790" stroke={G2} strokeWidth={6} fill="none" strokeLinecap="round" />
      <rect x={297} y={786} width={14} height={30} rx={5} fill={G1} /><rect x={389} y={786} width={14} height={30} rx={5} fill={G1} />
    </g>
    {/* الراس */}
    <g transform={`translate(0 ${bob}) rotate(${rot} 350 540)`}>
      <path d="M 305 450 L 395 450 L 402 580 C 380 600, 320 600, 298 580 Z" fill={SK2} />
      <ellipse cx={226} cy={345} rx={22} ry={38} fill={SK2} /><ellipse cx={474} cy={345} rx={22} ry={38} fill={SK2} />
      <ellipse cx={350} cy={322} rx={124} ry={150} fill="url(#skin)" />
      {/* شعر قصير */}
      <path d="M 228 305 C 222 200, 285 148, 350 148 C 420 148, 480 198, 472 305 C 466 262, 448 232, 425 220 C 385 205, 315 205, 275 220 C 252 232, 234 262, 228 305 Z" fill={HAIR} />
      <path d="M 232 300 C 236 262, 252 236, 275 222" stroke="rgba(22,16,12,.5)" strokeWidth={10} fill="none" />
      {/* حواجب */}
      <g transform={`translate(0 ${brow})`}>
        <path d="M 268 284 Q 300 268 332 281" stroke={HAIR} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d="M 368 281 Q 400 268 432 284" stroke={HAIR} strokeWidth={13} fill="none" strokeLinecap="round" />
      </g>
      <Eye cx={300} /><Eye cx={400} />
      {/* أنف */}
      <path d="M 346 330 Q 338 372 328 384 Q 350 396 372 384 Q 362 372 354 330" fill="rgba(110,64,40,.45)" />
      <ellipse cx={338} cy={384} rx={6} ry={3.5} fill="rgba(60,30,18,.6)" /><ellipse cx={362} cy={384} rx={6} ry={3.5} fill="rgba(60,30,18,.6)" />
      {/* لحية */}
      <path d="M 226 330 C 224 440, 278 520, 350 524 C 422 520, 476 440, 474 330 C 466 385, 448 404, 428 410 C 400 418, 300 418, 272 410 C 252 404, 234 385, 226 330 Z" fill={HAIR} opacity={0.96} />
      <path d="M 300 408 Q 350 388 400 408 Q 386 420 350 415 Q 314 420 300 408 Z" fill={HAIR} />
      {/* تم */}
      <ellipse cx={350} cy={432} rx={33} ry={open + 4} fill="#5a2f22" />
      <ellipse cx={350} cy={432} rx={30} ry={open} fill="#240c08" />
      <g clipPath="url(#mouth)"><rect x={318} y={432 - open} width={64} height={Math.min(9, open * 0.6)} fill="#F4EEE6" /><ellipse cx={350} cy={432 + open} rx={18} ry={open * 0.5} fill="#a8463a" /></g>
      {/* إضاءة حافة من اللمبة */}
      <ellipse cx={350} cy={322} rx={124} ry={150} fill="url(#rim)" />
    </g>
  </svg>;
};
const Laptop: React.FC = () => {
  const f = useCurrentFrame(); const g = 0.6 + Math.sin(f / 20) * 0.15;
  return <>
    <div style={{position: 'absolute', left: 250, top: 1600, width: 580, height: 360, borderRadius: '28px 28px 0 0', background: 'linear-gradient(170deg,#2b2823,#141210 70%)',
      border: '2px solid rgba(242,196,90,.25)', boxShadow: '0 -20px 60px rgba(0,0,0,.6), inset 0 2px 0 rgba(255,241,196,.08)'}} />
    <div style={{position: 'absolute', left: 540 - 58, top: 1700, width: 116, height: 116, borderRadius: '50%', border: `4px solid ${G2}`, boxShadow: `0 0 ${30 * g}px rgba(242,196,90,${g}), inset 0 0 20px rgba(242,196,90,.4)`,
      overflow: 'hidden'}}><Img src={staticFile('avatar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) sepia(1) saturate(2.2) brightness(.85) contrast(1.15)', opacity: 0.9}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1880, height: 40, background: 'linear-gradient(180deg,#1a1712,#0b0a08)', borderTop: `2px solid rgba(242,196,90,.3)`}} />
  </>;
};

// ── الكابشن ──
const GOLD = new Set((P as any).goldWords as string[]);
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS - OFF;
  const pg = (P.pages as any[]).find((p) => t >= p.s - 0.03 && t < p.e + 0.05);
  if (!pg) return null;
  const st = Math.round((pg.s + OFF) * FPS); const p = spring({frame: f - st, fps: FPS, config: {damping: 16, stiffness: 220}});
  return <div style={{position: 'absolute', top: 1440, left: 40, right: 40, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - p) * 14}px) scale(${0.94 + 0.06 * p})`, opacity: Math.min(1, p * 1.5)}}>
    <div style={{direction: 'rtl', display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', fontFamily: 'Cairo', fontWeight: 800, fontSize: 64, lineHeight: 1.25}}>
      {pg.w.map(([w, ws]: [string, number], i: number) => {
        const g = GOLD.has(w); const on = t >= ws - 0.03;
        return <span key={i} style={g ? {background: `linear-gradient(100deg,${G1},${G2})`, color: INK, padding: '0 16px 6px', borderRadius: 12, boxShadow: '0 6px 24px rgba(0,0,0,.6), 0 0 30px rgba(242,196,90,.35)', opacity: on ? 1 : 0.35, ...(/[a-zA-Z]/.test(w) ? ltr : {})}
          : {color: '#fff', opacity: on ? 1 : 0.4, textShadow: '0 4px 18px rgba(0,0,0,.95), 0 0 3px #000', ...(/[a-zA-Z]/.test(w) ? ltr : {})}}>{w}</span>;
      })}
    </div>
  </div>;
};

// ── المشاهد ──
const Scene: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const f = useCurrentFrame(); const fa = A(a), fb = A(b);
  if (f < fa - 1 || f > fb + 7) return null;
  const o = Math.min(interpolate(f, [fa, fa + 7], [0, 1], CL), interpolate(f, [fb - 2, fb + 7], [1, 0], CL));
  const y = interpolate(f, [fb - 2, fb + 7], [0, -40], CL);
  return <AbsoluteFill style={{opacity: o, transform: `translateY(${y}px)`}}>{children}</AbsoluteFill>;
};
const Model: React.FC<{n: string; c: string; ic: string}> = ({n, c, ic}) => (
  <Card w={300} pad="22px 22px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
    <div style={{width: 84, height: 84, borderRadius: 24, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, color: '#fff', fontWeight: 800, ...ltr}}>{ic}</div>
    <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, ...ltr}}>{n}</div>
    <Tag size={18} c={MUTE}>SAME MODEL</Tag>
  </Card>
);
const Chart: React.FC<{at: number; up: boolean}> = ({at, up}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [at, at + 30], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const pts = up ? [[0, 150], [60, 135], [120, 140], [180, 100], [240, 90], [300, 40], [360, 10]] : [[0, 120], [60, 124], [120, 118], [180, 126], [240, 120], [300, 124], [360, 122]];
  const d = pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0]} ${q[1]}`).join(' ');
  return <svg width={360} height={170} viewBox="0 0 360 170"><path d={d} stroke={up ? G2 : '#6b645a'} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 * (1 - p)} style={{filter: up ? `drop-shadow(0 0 10px ${G2})` : 'none'}} /></svg>;
};
const Msg: React.FC<{ic: string; who: string; t: string; w?: number}> = ({ic, who, t, w = 620}) => (
  <Card w={w} pad="18px 26px" style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl'}}>
    <div style={{fontSize: 46}}>{ic}</div>
    <div style={{flex: 1}}><Tag size={18} c={MUTE} style={{textAlign: 'right'}}>{who}</Tag><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 38}}>{t}</div></div>
  </Card>
);
const Row: React.FC<{at: number; t: string; l?: string; lAt?: number; lc?: string; head?: boolean}> = ({at, t, l, lAt = 0, lc = G2, head}) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <Pop at={at} y={20}><div style={{display: 'flex', direction: 'rtl', borderTop: head ? 'none' : '1px solid rgba(242,196,90,.15)', padding: '14px 0'}}>
    <div style={{flex: 1.6, fontFamily: head ? MONO : 'Cairo', fontWeight: 800, fontSize: head ? 26 : 40, color: head ? G2 : TXT, textAlign: head ? 'center' : 'right', paddingRight: 24, ...(head ? ltr : {})}}>{t}</div>
    <div style={{width: 2, background: 'rgba(242,196,90,.2)'}} />
    <div style={{flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{head ? <Tag size={26}>{l}</Tag> : l && f >= lAt ? <Pop at={lAt} y={0} s={0.4}><div style={{padding: '4px 24px 8px', borderRadius: 14, background: lc, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 36}}>{l}</div></Pop> : null}</div>
  </div></Pop>;
};
const Rule: React.FC<{at: number; n: string; t: string; code?: string}> = ({at, n, t, code}) => (
  <Pop at={at} x={-60} y={0}><Card w={920} pad="22px 30px" hot style={{display: 'flex', alignItems: 'center', gap: 26, direction: 'rtl', marginBottom: 22}}>
    <div style={{width: 76, height: 76, borderRadius: 20, background: `linear-gradient(135deg,${G1},${G2})`, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cairo', fontWeight: 800, fontSize: 46}}>{n}</div>
    <div style={{flex: 1}}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, lineHeight: 1.3}}>{t}</div>{code ? <Tag size={22} c={MUTE} style={{marginTop: 4, textAlign: 'right'}}>{code}</Tag> : null}</div>
  </Card></Pop>
);

const Scenes: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    {/* 1 الخطّاف */}
    <Scene a={0} b={10.45}>
      <At y={200}><Pop at={A(0.1)}><Pill>SAME MODELS · SAME TOOLS</Pill></Pop></At>
      <div style={{position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26, ...ltr,
        transform: `translateY(${interpolate(f, [A(6.2), A(6.7)], [0, -60], CL)}px) scale(${interpolate(f, [A(6.2), A(6.7)], [1, 0.7], CL)})`}}>
        <Pop at={A(2.35)}><Model n="Claude" c="#D97757" ic="✳" /></Pop>
        <Pop at={A(3.3)}><Model n="ChatGPT" c="#10A37F" ic="◎" /></Pop>
        <Pop at={A(3.95)}><Model n="Gemini" c="#4C7BF4" ic="✦" /></Pop>
      </div>
      <div style={{position: 'absolute', top: 620, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30, direction: 'rtl'}}>
        <Pop at={A(8.4)}><Card w={440} hot style={{textAlign: 'center'}}><Tag size={20}>WINNING</Tag><div style={{fontWeight: 800, fontSize: 40}}>ناس بتكسب</div><Chart at={A(8.5)} up />
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 48, color: G2, ...ltr}}>+$<Count at={A(8.5)} dur={40} to={12400} /></div></Card></Pop>
        <Pop at={A(9.7)}><Card w={440} style={{textAlign: 'center', opacity: 0.85}}><Tag size={20} c={MUTE}>STUCK</Tag><div style={{fontWeight: 800, fontSize: 40, color: MUTE}}>وناس لأ</div><Chart at={A(9.8)} up={false} />
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 48, color: MUTE, ...ltr}}>$0</div></Card></Pop>
      </div>
    </Scene>
    {/* 2 التشويق */}
    <Scene a={10.45} b={16.35}>
      <At y={230}><Pop at={A(10.5)}><Card w={820} hot style={{textAlign: 'center'}}>
        <Tag>THE ANSWER · ONE WORD</Tag>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, marginTop: 14}}>
          <div style={{fontSize: 70}}>🔒</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 110, filter: 'blur(18px)', ...goldTxt}}>البيانات</div>
        </div>
      </Card></Pop></At>
      <At y={600}><Pop at={A(12.6)}><Editor w={820} file="my_code.py" badge={f >= A(14.4) ? <Pop at={A(14.4)} y={0} s={0.3}><Pill c={RED} size={20}>1 BUG FOUND</Pill></Pop> : null}
        lines={[{at: A(12.7), t: [['rows', PL], [' = [...] ', PL], ['* ', RED], ['??', RED]], hl: f >= A(14.4) ? 'red' : undefined}, {at: A(13.2), t: [['# مين الغلطان؟ 👀', CM]]}]} /></Pop></At>
    </Scene>
    {/* 3 التعريف */}
    <Scene a={16.35} b={28.6}>
      <At y={220}><Pop at={A(16.6)}><Card w={860} hot style={{display: 'flex', alignItems: 'center', gap: 30, direction: 'rtl'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 170, height: 170, borderRadius: '50%', objectFit: 'cover', border: `5px solid ${G2}`, boxShadow: `0 0 40px rgba(242,196,90,.4)`}} />
        <div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, lineHeight: 1.2}}>محمد أبو سعادة</div>
          <Pop at={A(18.3)} y={14}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 36, color: G2}}>مهندس ومدرّب ذكاء اصطناعي</div></Pop>
          <Tag size={20} c={MUTE} style={{marginTop: 8, textAlign: 'right'}}>AI AGENT ENGINEER</Tag></div>
      </Card></Pop></At>
      <At y={560}><Pop at={A(21.0)}><Card w={860} style={{textAlign: 'center'}}>
        <Tag>30 DAYS OF LLM APPS</Tag>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 58px)', gap: 14, justifyContent: 'center', marginTop: 22, ...ltr}}>
          {Array.from({length: 30}).map((_, i) => {const on = f >= A(23.0) + i * 2 && i < 22; const cur = i === 21;
            return <div key={i} style={{width: 58, height: 58, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700,
              background: on ? (cur ? `linear-gradient(135deg,${G1},${G2})` : 'rgba(242,196,90,.25)') : 'rgba(255,255,255,.05)', color: on ? (cur ? INK : G1) : '#4a453d',
              transform: cur && on ? `scale(${1.15 + Math.sin(f / 5) * 0.06})` : 'none', boxShadow: cur && on ? `0 0 30px ${G2}` : 'none'}}>{i + 1}</div>;})}
        </div>
        <Pop at={A(26.2)} y={10}><div style={{marginTop: 22, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: G2, ...ltr}}>DAY 22 / 30</div></Pop>
      </Card></Pop></At>
    </Scene>
    {/* 4 الجواب: البيانات */}
    <Scene a={28.6} b={41.0}>
      <At y={170}><BigWord at={A(29.4)} size={170}>البيانات</BigWord></At>
      <At y={420}>
        <div style={{transform: `rotate(${interpolate(f, [A(37.0), A(37.8)], [0, -6], CL)}deg) translateX(${interpolate(f, [A(37.0), A(37.8)], [0, -40], CL)}px)`}}><Pop at={A(30.7)} x={-80} y={0}><Msg ic="⭐" who="COMMENT" t="الخدمة كانت ممتازة 👌" /></Pop></div>
        <div style={{height: 22}} />
        <div style={{transform: `rotate(${interpolate(f, [A(37.0), A(37.8)], [0, 5], CL)}deg) translateX(${interpolate(f, [A(37.0), A(37.8)], [0, 60], CL)}px)`}}><Pop at={A(32.4)} x={80} y={0}><Msg ic="💬" who="WHATSAPP" t="بدي أرجّع الطلب" /></Pop></div>
        <div style={{height: 22}} />
        <div style={{transform: `rotate(${interpolate(f, [A(37.0), A(37.8)], [0, -3], CL)}deg) translateX(${interpolate(f, [A(37.0), A(37.8)], [0, -20], CL)}px)`}}><Pop at={A(34.4)} x={-80} y={0}><Msg ic="😠" who="COMPLAINT" t="تأخر التوصيل 3 أيام!" /></Pop></div>
      </At>
      <At y={880}><div style={{display: 'flex', gap: 20}}>
        <Pop at={A(35.6)} out={A(36.9)} y={0} s={0.4}><Pill>💰 GOLD</Pill></Pop>
        <Pop at={A(37.0)} y={0} s={0.4}><Pill c={MUTE}>UNSTRUCTURED · 0 ROWS</Pill></Pop>
        <Pop at={A(39.2)} y={0} s={0.4}><Pill c={RED}>MODEL LEARNED: 0%</Pill></Pop>
      </div></At>
    </Scene>
    {/* 5 الداتاسِت = جدول */}
    <Scene a={41.0} b={58.5}>
      <At y={170}><Pop at={A(41.2)}><Pill>WHAT IS A DATASET?</Pill></Pop></At>
      <At y={270}><Pop at={A(46.4)}><Card w={900} pad="10px 30px 20px" hot={f >= A(56.8)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, ...ltr, padding: '8px 0 10px', borderBottom: '1px solid rgba(242,196,90,.15)'}}><Tag size={20}>dataset.csv</Tag><div style={{flex: 1}} />
          <Pop at={A(47.1)} y={0}><Tag size={20} c={MUTE}>2 COLUMNS</Tag></Pop></div>
        <div style={{display: 'flex', direction: 'rtl', padding: '14px 0'}}>
          <div style={{flex: 1.6, textAlign: 'center', borderRadius: 12, padding: 6, background: f >= A(48.9) && f < A(50.4) ? 'rgba(242,196,90,.18)' : 'transparent'}}><Tag size={28}>text</Tag><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 28, color: MUTE}}>النص</div></div>
          <div style={{width: 2, background: 'rgba(242,196,90,.2)'}} />
          <div style={{flex: 1, textAlign: 'center', borderRadius: 12, padding: 6, background: f >= A(50.4) && f < A(52.0) ? 'rgba(242,196,90,.18)' : 'transparent'}}><Tag size={28}>label</Tag><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 28, color: MUTE}}>الجواب</div></div>
        </div>
        <Row at={A(51.9)} t="«خدمة رائعة»" l="إيجابي" lAt={A(53.1)} />
        <Row at={A(54.4)} t="«تأخر الطلب»" l="سلبي" lAt={A(55.5)} lc={RED} />
      </Card></Pop></At>
      <At y={860}><Pop at={A(56.9)} y={0} s={0.4}><Pill>✓ DATASET = TABLE</Pill></Pop></At>
    </Scene>
    {/* 6 دفتر التمارين */}
    <Scene a={58.5} b={68.0}>
      <At y={180}><Pop at={A(58.7)}><Card w={900} pad="20px 34px">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl'}}><div style={{fontSize: 48}}>📒</div><div style={{fontWeight: 800, fontSize: 44}}>دفتر تمارين محلول</div></div>
        {[['السؤال', 'الحل', 60.9], ['«خدمة رائعة»', 'إيجابي', 61.5], ['«تأخر الطلب»', 'سلبي', 62.1]].map(([q, a2, t], i) => (
          <Pop key={i} at={A(t as number)} y={16}><div style={{display: 'flex', direction: 'rtl', alignItems: 'center', gap: 18, marginTop: 14, fontWeight: 800, fontSize: i ? 36 : 26, color: i ? TXT : G2}}>
            <div style={{flex: 1.4}}>{q}</div><div style={{fontSize: 34, color: G2}}>←</div><div style={{flex: 1}}>{a2}</div></div></Pop>))}
      </Card></Pop></At>
      <At y={610}><Pop at={A(63.2)}><Card w={900} hot style={{display: 'flex', alignItems: 'center', gap: 26, direction: 'rtl'}}>
        <div style={{fontSize: 80}}>🎓</div>
        <div style={{flex: 1}}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><div style={{fontWeight: 800, fontSize: 42}}>النموذج = طالب</div>
          <Tag size={22}>{f >= A(67.0) ? 'SOLVES ALONE ✓' : 'STUDYING…'}</Tag></div>
          <div style={{marginTop: 18, ...ltr}}><Bar at={A(64.4)} dur={A(67.0) - A(64.4)} w={640} /></div></div>
      </Card></Pop></At>
    </Scene>
    {/* 7 تقسيم 80/20 */}
    <Scene a={68.0} b={78.9}>
      <At y={180}><Pop at={A(68.3)}><Pill>PRO MOVE · المحترف vs المبتدئ</Pill></Pop></At>
      <At y={330}><Pop at={A(72.0)}><Card w={940} pad="30px 30px">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl', marginBottom: 22}}><div style={{fontSize: 44}}>📒</div><div style={{fontWeight: 800, fontSize: 40}}>الدفتر = 100 مثال</div></div>
        <div style={{display: 'flex', gap: interpolate(f, [A(76.5), A(77.3)], [0, 40], CL), ...ltr}}>
          <div style={{flex: 80, height: 130, borderRadius: 20, background: f >= A(74.5) ? `linear-gradient(135deg,${G1},${G2} 60%,${G3})` : 'rgba(242,196,90,.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: INK, boxShadow: f >= A(74.5) ? `0 0 40px rgba(242,196,90,.35)` : 'none'}}>
            {f >= A(74.5) ? <><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 52}}>80%</div><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30}}>للمذاكرة · TRAIN</div></> : null}</div>
          <div style={{flex: 20, height: 130, borderRadius: 20, background: f >= A(76.5) ? '#1b1813' : 'rgba(242,196,90,.25)', border: f >= A(76.5) ? `3px dashed ${G2}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            transform: `translateY(${interpolate(f, [A(76.5), A(77.3)], [0, 30], CL)}px)`}}>
            {f >= A(76.5) ? <><div style={{fontSize: 40}}>🔒</div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: G2}}>20%</div></> : null}</div>
        </div>
        <Pop at={A(77.4)} y={10}><div style={{textAlign: 'left', marginTop: 46, fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: G2}}>← TEST: مخبّى للامتحان</div></Pop>
      </Card></Pop></At>
    </Scene>
    {/* 8 ليش؟ */}
    <Scene a={78.9} b={90.0}>
      <At y={170}><BigWord at={A(78.95)} size={190} out={A(82.8)}>ليش؟</BigWord></At>
      <At y={200}><Pop at={A(83.0)}><Card w={880} style={{textAlign: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...ltr}}><Tag>📝 EXAM</Tag><Tag c={RED} size={20}>↺ SAME QUESTIONS</Tag></div>
        {['«خدمة رائعة» ← ؟', '«تأخر الطلب» ← ؟'].map((q, i) => <Pop key={i} at={A(83.6 + i * 0.5)} y={10}><div style={{marginTop: 14, fontWeight: 800, fontSize: 38, direction: 'rtl', textAlign: 'right'}}>{q}</div></Pop>)}
        <Pop at={A(85.6)} y={0} s={0.5}><div style={{marginTop: 18, fontFamily: MONO, fontWeight: 700, fontSize: 120, ...goldTxt, ...ltr}}>SCORE <Count at={A(85.6)} dur={20} to={100} />%</div></Pop>
        <Pop at={A(86.6)} y={0}><div style={{fontSize: 56}}>🎉🎉</div></Pop>
      </Card></Pop></At>
      <At y={820}><Stamp at={A(88.6)}>وهو ما فهم ولا إشي!</Stamp></At>
    </Scene>
    {/* 9 الكود */}
    <Scene a={90.0} b={104.0}>
      <At y={170}><Pop at={A(90.1)}><Pill>🤗 datasets · HUGGING FACE</Pill></Pop></At>
      <At y={290}><Pop at={A(90.4)}><Editor file="day22.py" lines={[
        {at: A(92.0), t: [['from ', K], ['datasets ', PL], ['import ', K], ['Dataset', FN]], ok: A(93.3)},
        {at: A(94.6), t: [['rows ', PL], ['= ', K], ['[{', PL], ['"text"', S], [': … , ', PL], ['"label"', S], [': 1}, …]', PL]], ok: A(95.8)},
        {at: A(96.0), t: [['ds ', PL], ['= ', K], ['Dataset', FN], ['.from_list(rows)', PL]], ok: A(96.9)},
        {at: A(97.0), t: [['ds ', PL], ['= ', K], ['ds.', PL], ['train_test_split', FN], ['(test_size=', PL], ['0.2', S], [')', PL]], hl: 'gold', ok: A(98.5)},
      ]} /></Pop></At>
      <At y={770}><Pop at={A(98.6)} s={0.5} y={0}><Card w={900} hot style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center', ...ltr}}>
        <div style={{textAlign: 'center'}}><Tag size={20}>TRAIN</Tag><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 64, color: G2}}><Count at={A(99.9)} dur={24} to={80} /> rows</div><div style={{fontWeight: 800, fontSize: 28, color: MUTE}}>للتدريب</div></div>
        <div style={{width: 2, height: 120, background: 'rgba(242,196,90,.25)'}} />
        <div style={{textAlign: 'center'}}><Tag size={20}>TEST</Tag><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 64, color: G1}}><Count at={A(102.0)} dur={20} to={20} /> rows</div><div style={{fontWeight: 800, fontSize: 28, color: MUTE}}>للامتحان</div></div>
      </Card></Pop></At>
    </Scene>
    {/* 10 الغلطة */}
    <Scene a={104.0} b={122.4}>
      <At y={170}><Pop at={A(104.2)}><Pill c={RED}>⚠ THE BUG · IN MY CODE</Pill></Pop></At>
      <At y={280}><Pop at={A(104.5)}><Editor file="day22.py" badge={f >= A(108.0) ? <Pop at={A(108.0)} y={0} s={0.3}><Pill c={RED} size={20}>BUG</Pill></Pop> : null} lines={[
        {at: A(104.6), t: [['rows ', PL], ['= ', K], ['[', PL], ['"خدمة رائعة"', S], [', ', PL], ['"تأخر الطلب"', S], [']', PL], [' * 50', RED]], hl: f >= A(108.0) ? 'red' : undefined},
        {at: A(104.9), t: [['ds ', PL], ['= ', K], ['…', PL], ['train_test_split', FN], ['(', PL], ['0.2', S], [')', PL]]},
      ]} /></Pop></At>
      <At y={540}><Pop at={A(110.6)} out={A(112.6)} s={0.4} y={0}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 150, color: RED, textShadow: '0 0 40px rgba(255,90,78,.5)', ...ltr}}>×<Count at={A(110.6)} dur={18} to={50} /></div></Pop></At>
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40, ...ltr}}>
        {[['TRAIN', 112.9], ['TEST', 114.4]].map(([n, t]) => <Pop key={n as string} at={A(t as number)}><Card w={400} bad={f >= A(115.0)} style={{textAlign: 'center'}}><Tag size={22} c={n === 'TEST' ? G1 : G2}>{n}</Tag>
          <div style={{marginTop: 12, padding: '8px 0', borderRadius: 12, background: f >= A(115.0) ? 'rgba(255,90,78,.2)' : 'rgba(255,255,255,.04)', fontWeight: 800, fontSize: 38}}>«خدمة رائعة»</div></Card></Pop>)}
      </div>
      {f >= A(115.0) ? <At y={790}><Pop at={A(115.0)} y={0} s={0.2}><Pill c={RED} size={22}>SAME SENTENCE ⇄</Pill></Pop></At> : null}
      <At y={880}><Stamp at={A(121.7)}>هاد غش! · DATA LEAK</Stamp></At>
    </Scene>
    {/* 11 الحل */}
    <Scene a={122.4} b={140.6}>
      <At y={170}><Pop at={A(122.5)}><Pill>✓ THE FIX · 3 WORDS</Pill></Pop></At>
      <div style={{position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, direction: 'rtl'}}>
        {[['مختلفة', 124.8, '🧩'], ['نظيفة', 125.9, '🧹'], ['متنوعة', 126.8, '🌈']].map(([w, t, ic]) => <Pop key={w as string} at={A(t as number)} s={0.5}><Card w={290} hot pad="20px 10px" style={{textAlign: 'center'}}><div style={{fontSize: 50}}>{ic}</div><div style={{fontWeight: 800, fontSize: 48, ...goldTxt}}>{w}</div></Card></Pop>)}
      </div>
      <At y={540}>
        <Pop at={A(127.7)} y={20}><Card w={920} pad="18px 28px" style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl', marginBottom: 18}}><Check /><div style={{fontWeight: 800, fontSize: 38}}>كل جملة مختلفة</div></Card></Pop>
        <Pop at={A(130.8)} y={20}><Card w={920} pad="18px 28px" style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl', marginBottom: 18}}><Check /><div style={{flex: 1, fontWeight: 800, fontSize: 38}}>شيل المكرر قبل ما تقسم</div><Tag size={22} c={MUTE}>drop_duplicates</Tag></Card></Pop>
        <Pop at={A(132.9)} y={20}><Card w={920} pad="18px 28px" style={{direction: 'rtl'}}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Check /><div style={{fontWeight: 800, fontSize: 38}}>نوّع:</div></div>
          <div style={{display: 'flex', gap: 14, marginTop: 12, flexWrap: 'wrap'}}>{[['لهجات', 133.9], ['جمل قصيرة وطويلة', 135.0], ['حالات صعبة', 138.0]].map(([w, t]) => <Pop key={w as string} at={A(t as number)} y={0} s={0.4}><div style={{padding: '6px 22px 10px', borderRadius: 99, border: `2px solid ${G2}`, color: G1, fontWeight: 800, fontSize: 32}}>{w}</div></Pop>)}</div></Card></Pop>
      </At>
    </Scene>
    {/* 12 push_to_hub */}
    <Scene a={140.6} b={154.6}>
      <At y={170}><Pop at={A(140.7)}><Pill>ONE MORE LINE</Pill></Pop></At>
      <At y={270}><Pop at={A(141.0)}><Editor file="day22.py" lines={[{at: A(141.6), t: [['ds.', PL], ['push_to_hub', FN], ['(', PL], ['"mohammed/arabic-sentiment"', S], [')', PL]], hl: 'gold', ok: A(143.6)}]} /></Pop></At>
      <At y={480}><Pop at={A(144.3)}><Card w={900} hot style={{...ltr}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{fontSize: 56}}>🤗</div><div><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: TXT}}>mohammed/arabic-sentiment</div>
          <Tag size={20} c={MUTE}>DATASET · 100 ROWS · UPDATED NOW</Tag></div></div>
        <div style={{marginTop: 18}}><Bar at={A(144.4)} dur={24} w={830} /></div>
      </Card></Pop></At>
      <div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30, ...ltr}}>
        {[['🌍', 'Public', 'للعالم', 149.5], ['🔒', 'Private', 'إلك بس', 153.1]].map(([ic, n, ar, t]) => {const on = f >= A(t as number) && (n === 'Private' || f < A(153.1));
          return <Pop key={n as string} at={A((t as number) - 2.3)}><Card w={420} hot={on} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: on ? 1 : 0.6}}>
            <div style={{fontSize: 50}}>{ic}</div><div style={{flex: 1}}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34}}>{n}</div><div style={{fontWeight: 800, fontSize: 28, color: MUTE, direction: 'rtl', textAlign: 'left'}}>{ar}</div></div>
            <div style={{width: 76, height: 42, borderRadius: 21, background: on ? G2 : '#3a352d', position: 'relative'}}><div style={{position: 'absolute', top: 5, left: on ? 39 : 5, width: 32, height: 32, borderRadius: 16, background: on ? INK : '#8a8276'}} /></div>
          </Card></Pop>;})}
      </div>
    </Scene>
    {/* 13 دورك */}
    <Scene a={154.6} b={167.6}>
      <At y={170}><Pop at={A(154.7)}><Pill>YOUR TURN</Pill></Pop></At>
      <div style={{position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26, direction: 'rtl'}}>
        {[['🛒', 'متجر', 'تعليق زبون + تصنيفه', 155.6, [['«المنتج وصل مكسور»', 'سلبي'], ['«رح أطلب كمان»', 'إيجابي']]], ['🏥', 'عيادة', 'كل سؤال بيتكرر', 160.9, [['«شو مواعيد الدوام؟»', 'مواعيد'], ['«في تأمين؟»', 'تأمين']]]].map(([ic, n, d, t, rows]) => (
          <Pop key={n as string} at={A(t as number)}><Card w={460} style={{direction: 'rtl'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{fontSize: 54}}>{ic}</div><div><div style={{fontWeight: 800, fontSize: 42}}>{n}</div><div style={{fontWeight: 800, fontSize: 24, color: MUTE}}>{d}</div></div></div>
            {(rows as string[][]).map(([q, l], i) => <Pop key={i} at={A((t as number) + 1.2 + i * 0.9)} y={12}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,.04)'}}>
              <div style={{fontWeight: 800, fontSize: 26}}>{q}</div><div style={{padding: '2px 14px 6px', borderRadius: 10, background: l === 'سلبي' ? RED : G2, color: INK, fontWeight: 800, fontSize: 22}}>{l}</div></div></Pop>)}
          </Card></Pop>))}
      </div>
      <At y={720}><Pop at={A(164.6)} s={0.5} y={0}><Card w={900} hot style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center', ...ltr}}>
        <div style={{textAlign: 'center'}}><Tag size={20}>ROWS TODAY</Tag><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 62, color: G1}}><Count at={A(164.7)} dur={50} to={1240} /></div></div>
        <div style={{fontSize: 60, color: G2}}>→</div>
        <div style={{textAlign: 'center'}}><Tag size={20}>TOMORROW</Tag><div style={{fontWeight: 800, fontSize: 56, ...goldTxt}}>💰 فلوس</div></div>
      </Card></Pop></At>
    </Scene>
    {/* 14 سكرين شوت */}
    <Scene a={167.6} b={181.7}>
      {f >= A(167.9) && f < A(167.9) + 8 ? <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [A(167.9), A(167.9) + 8], [0.75, 0], CL)}} /> : null}
      <At y={170}><Pop at={A(167.9)} s={0.4} y={0}><Pill>📸 SCREENSHOT THIS</Pill></Pop></At>
      <At y={290}>
        <Rule at={A(169.5)} n="1" t="كل مثال: نص + جواب واضح" code='{"text": …, "label": …}' />
        <Rule at={A(173.0)} n="2" t="شيل المكرر قبل ما تقسم" code="drop_duplicates() → split" />
        <Rule at={A(176.4)} n="3" t="الامتحان؟ ممنوع النموذج يشوفه وقت التدريب" code="test ≠ train" />
      </At>
    </Scene>
    {/* 15 الختام */}
    <Scene a={181.7} b={195.4}>
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, ...ltr}}>
        {[['Claude', '#D97757'], ['ChatGPT', '#10A37F'], ['Gemini', '#4C7BF4']].map(([n, c], i) => {const go = interpolate(f, [A(182.6) + i * 4, A(183.6) + i * 4], [0, 1], CL);
          return <Pop key={n} at={A(181.8) + i * 3}><div style={{opacity: 1 - go * 0.85, transform: `translateY(${-go * 60}px) scale(${1 - go * 0.2})`, filter: `blur(${go * 4}px)`}}>
            <Card w={260} pad="16px 10px" style={{textAlign: 'center'}}><div style={{fontWeight: 800, fontSize: 36, color: c}}>{n}</div><Tag size={16} c={MUTE}>COMES & GOES</Tag></Card></div></Pop>;})}
      </div>
      <At y={380}><Pop at={A(183.9)} s={0.5}><Card w={700} hot style={{textAlign: 'center'}}><Tag>YOUR DATA · STAYS</Tag><div style={{fontWeight: 800, fontSize: 64, ...goldTxt}}>بياناتك بتضل إلك</div></Card></Pop></At>
      <At y={640}><Pop at={A(185.3)}><Card w={860} style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl'}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 70, height: 70, borderRadius: '50%', objectFit: 'cover'}} />
        <div style={{flex: 1, padding: '12px 22px', borderRadius: 18, background: 'rgba(255,255,255,.06)', fontWeight: 800, fontSize: 44}}>
          {'بيانات'.slice(0, Math.round(interpolate(f, [A(186.5), A(187.4)], [0, 6], CL)))}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: G2}}>|</span></div>
        <div style={{padding: '10px 22px', borderRadius: 14, background: G2, color: INK, fontWeight: 800, fontSize: 30}}>نشر</div>
      </Card></Pop></At>
      <At y={840}><Pop at={A(189.8)}><Pill>TOMORROW · DAY 23 → FINE-TUNE · $0 GPU</Pill></Pop></At>
    </Scene>
    {/* 16 التوقيع */}
    <Scene a={195.4} b={210}>
      <At y={330}><BigWord at={A(195.5)} size={120}>من غزة…</BigWord><BigWord at={A(196.5)} size={140}>للعالم</BigWord></At>
    </Scene>
  </>;
};

export const Studio22: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: INK, fontFamily: 'Cairo', overflow: 'hidden'}}>
    <Room />
    <Presenter />
    <Laptop />
    <Scenes />
    <Captions />
    {/* شعار وعداد */}
    <div style={{position: 'absolute', left: 44, top: 56, display: 'flex', alignItems: 'center', gap: 16}}>
      <Img src={staticFile('avatar.jpg')} style={{width: 86, height: 86, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${G2}`, boxShadow: '0 0 24px rgba(242,196,90,.4)'}} />
    </div>
    <div style={{position: 'absolute', right: 44, top: 76}}><Pill size={22}>DAY 22 / 30</Pill></div>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)', pointerEvents: 'none'}} />
    <Audio src={staticFile('audio/voice/day-22-mix.wav')} />
    {f < 0 ? <div /> : null}
  </AbsoluteFill>;
};
