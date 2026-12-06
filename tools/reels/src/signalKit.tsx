// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {clamp, sp} from './EnergyReel';
import {FPS, ltr} from './voiceKit';

// ════════════════════════════════════════════════════════════════════
//  عدّة «Signal» (الأسلوب الجديد من اليوم 14): أسود فخم بوهج ذهبي، إطار رفيع بزوايا +،
//  شريط HUD فوق، العنوان فوق هو الكابشن (كلمة كلمة)، وبالنص واجهة حقيقية وحدة مع مؤشر «أنت».
// ════════════════════════════════════════════════════════════════════

export let SPEED = 1;
export const setSpeed = (k: number) => { SPEED = k || 1; };
export const F = (s: number) => (s * FPS) / SPEED;   // الأزمنة بالكود بثواني التسجيل الأصلي
export const BG0 = '#0A0908';
export const CARD = '#15120F';
export const LINE = 'rgba(255,255,255,.09)';
export const DIM = '#8C8377';
export const RED = '#FF6B5B';
export const GREEN = '#5BD08A';
export const MONO = '"DejaVu Sans Mono", ui-monospace, monospace';
export const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
export const lerp = (f: number, a: number, b: number, from = 0, to = 1, e = ease) => interpolate(f, [a, b], [from, to], {...clamp, easing: e});

// ── الخلفية: أسود + وهج ذهبي بيتنفّس + حبيبات ──
export const SignalBG: React.FC<{glowY?: number; hue?: string}> = ({glowY = 52, hue = '232,192,102'}) => {
  const f = useCurrentFrame(); const b = 0.16 + 0.04 * Math.sin(f / 40);
  return <AbsoluteFill style={{background: BG0}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 760px 900px at 50% ${glowY}%, rgba(${hue},${b}) 0%, rgba(${hue},.05) 45%, transparent 75%)`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.6) 100%)'}} />
  </AbsoluteFill>;
};

// ── الإطار والـ HUD ──
export const Frame: React.FC<{left: string; right: string; accent: string}> = ({left, right, accent}) => {
  const cross = (x: number, y: number) => <g key={x + '' + y} stroke="rgba(255,255,255,.28)" strokeWidth={2}><line x1={x - 14} y1={y} x2={x + 14} y2={y} /><line x1={x} y1={y - 14} x2={x} y2={y + 14} /></g>;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <line x1={60} y1={200} x2={1020} y2={200} stroke={LINE} strokeWidth={2} />
      <line x1={60} y1={1290} x2={1020} y2={1290} stroke={LINE} strokeWidth={2} />
      {[[60, 200], [1020, 200], [60, 1290], [1020, 1290]].map(([x, y]) => cross(x, y))}
    </svg>
    <div style={{position: 'absolute', top: 236, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#cfc6b8', direction: 'ltr'}}>
      <span><span style={{color: GOLD_LT}}>✳</span> {left}</span>
      <span>{right.split('·')[0]}·<span style={{color: GOLD_LT}}>{right.split('·')[1] ?? ''}</span></span>
    </div>
  </AbsoluteFill>;
};

// ── العنوان (= الكابشن): الجملة الحالية، والكلمات بتضوي وقت ما تنحكى ──
type Page = {s: number; e: number; w: [string, number][]};
export const Headline: React.FC<{pages: Page[]; now: number; golds: string[]; kicker?: string; top?: number}> = ({pages, now, golds, kicker, top = 290}) => {
  // نجمع الصفحات لجمل: كسر عند علامة ترقيم أو فجوة > 0.6 أو > 8 كلمات
  const sents: {s: number; e: number; w: [string, number][]}[] = [];
  let cur: any = null;
  for (const p of pages) {
    if (!cur || p.s - cur.e > 0.6 || cur.w.length + p.w.length > 8) { cur = {s: p.s, e: p.e, w: [...p.w]}; sents.push(cur); }
    else { cur.w.push(...p.w); cur.e = p.e; }
    if (/[.!؟?…:]$/.test(p.w[p.w.length - 1][0])) cur = null;
  }
  const _i = 0;
  const i = sents.findIndex((x, k) => now >= x.s - 0.08 && now < (sents[k + 1]?.s ?? x.e + 0.8) - 0.04);
  if (i < 0) return null;
  const S = sents[i]; const nextS = sents[i + 1]?.s ?? S.e + 0.8;
  const inK = lerp((now - S.s + 0.08) * FPS, 0, 7); const outK = lerp((now - (nextS - 0.16)) * FPS, 0, 5);
  const k = inK * (1 - outK);
  const kick = kicker ? kicker.split('·') : null;
  return <div style={{position: 'absolute', top, left: 70, right: 70, textAlign: 'center', fontFamily: 'Cairo'}}>
    {kick ? <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: '#b9b0a2', marginBottom: 14, direction: 'ltr'}}>{kick[0].trim()}{kick[1] ? <> · <span style={{color: GOLD_LT}}>{kick[1].trim()}</span></> : null}</div> : null}
    <div dir="rtl" style={{fontWeight: 800, fontSize: 74, lineHeight: 1.28, opacity: k, filter: `blur(${(1 - k) * 12}px)`, transform: `translateY(${(1 - inK) * 18}px)`}}>
      {S.w.map(([w, t], j) => {
        const said = now >= t - 0.04; const latin = /[A-Za-z0-9]/.test(w);
        const gold = latin || golds.some((g) => w.replace(/[؟!.،…«»]/g, '').includes(g));
        const wk = lerp((now - t) * FPS, -1, 5); const nt = S.w[j + 1]?.[1] ?? S.e; const act = now >= t && now < nt; const pk = act ? Math.sin(Math.min(1, (now - t) * FPS / 6) * Math.PI) : 0;
        return <span key={j} style={{display: 'inline-block', margin: '0 10px', direction: latin ? 'ltr' : 'rtl', unicodeBidi: 'isolate',
          color: gold ? GOLD_LT : '#fff', opacity: said ? 0.35 + 0.65 * wk : 0.22, transform: `scale(${1 + 0.14 * pk}) translateY(${-6 * pk}px)`, filter: said ? `blur(${(1 - wk) * 6}px)` : 'none',
          textShadow: gold && said ? '0 0 30px rgba(232,192,102,.45)' : 'none'}}>{w}</span>;
      })}
    </div>
  </div>;
};

// ── دخول/خروج مشهد بالبلَر ──
export const Enter: React.FC<{at?: number; out?: number; children: React.ReactNode; y?: number; scale?: number; style?: React.CSSProperties; dur?: number}> = ({at = 0, out = 9999, children, y = 30, scale = 0.96, style, dur = 10}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(at), F(at) + dur); const o = lerp(f, F(out), F(out) + 8);
  if (k <= 0 || o >= 1) return null;
  return <div style={{opacity: k * (1 - o), filter: `blur(${(1 - k) * 14 + o * 14}px)`, transform: `translateY(${(1 - k) * y}px) scale(${scale + (1 - scale) * k - o * 0.04})`, ...style}}>{children}</div>;
};
export const At: React.FC<{x: number; y: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', width: 'max-content', ...style}}>{children}</div>
);

// ── بطاقة زجاجية داكنة ──
export const Glass: React.FC<{w: number; children: React.ReactNode; glow?: number; style?: React.CSSProperties; pad?: number}> = ({w, children, glow = 0, style, pad = 28}) => (
  <div style={{width: w, background: `linear-gradient(160deg, #1B1814 0%, ${CARD} 60%, #100E0C 100%)`, borderRadius: 30, padding: pad,
    border: `2px solid ${glow > 0 ? `rgba(232,192,102,${0.35 + 0.6 * glow})` : LINE}`,
    boxShadow: `0 40px 80px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.06)${glow > 0 ? `, 0 0 ${40 * glow}px rgba(232,192,102,${0.35 * glow})` : ''}`, fontFamily: 'Cairo', ...style}}>{children}</div>
);
// رأس بطاقة بأسلوب تطبيق
export const AppHead: React.FC<{title: string; badge?: string; right?: string; icon?: React.ReactNode}> = ({title, badge, right, icon}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 18, marginBottom: 18, borderBottom: `1px solid ${LINE}`, direction: 'ltr'}}>
    {icon ?? <span style={{color: GOLD_LT, fontSize: 30}}>✳</span>}
    <span style={{fontWeight: 800, fontSize: 30, color: '#fff'}}>{title}</span>
    {badge ? <span style={{fontSize: 20, fontWeight: 800, color: GOLD_LT, border: `1.5px solid ${GOLD}`, borderRadius: 99, padding: '0 12px'}}>{badge}</span> : null}
    {right ? <span style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: DIM}}>{right}</span> : null}
  </div>
);

// ── مؤشر الماوس مع «أنت»، بيتحرك بين نقاط وبيضغط ──
export const Cursor: React.FC<{keys: [number, number, number][]; clicks?: number[]; label?: string}> = ({keys, clicks = [], label = 'أنت'}) => {
  const f = useCurrentFrame();
  if (f < F(keys[0][0]) - 4) return null;
  let x = keys[0][1], y = keys[0][2];
  for (let i = 1; i < keys.length; i++) {
    const [t, kx, ky] = keys[i]; const [pt, px, py] = keys[i - 1];
    if (f >= F(pt)) { const k = lerp(f, F(pt), F(t), 0, 1, Easing.bezier(0.6, 0, 0.2, 1)); x = px + (kx - px) * k; y = py + (ky - py) * k; }
  }
  const c = clicks.map((t) => (f - F(t)) / 12).find((d) => d >= 0 && d < 1);
  const press = c !== undefined ? 1 - Math.sin(Math.min(1, c * 2) * Math.PI) * 0.15 : 1;
  return <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none', zIndex: 50}}>
    {c !== undefined ? <div style={{position: 'absolute', left: -40 * c - 6, top: -40 * c - 6, width: 12 + 80 * c, height: 12 + 80 * c, borderRadius: '50%', border: `3px solid ${GOLD_LT}`, opacity: 1 - c}} /> : null}
    <svg width={44} height={52} viewBox="0 0 22 26" style={{transform: `scale(${press})`, transformOrigin: '0 0', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.6))'}}><path d="M2 2 L2 21 L7 16 L10.5 24 L14 22.5 L10.5 15 L18 15 Z" fill="#fff" stroke="#111" strokeWidth={1.5} strokeLinejoin="round" /></svg>
    <div style={{position: 'absolute', left: 26, top: 46, background: '#fff', color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 22, padding: '0 12px', borderRadius: 10, whiteSpace: 'nowrap'}}>{label}</div>
  </div>;
};

// ── كتابة حرف حرف ──
export const Typed: React.FC<{text: string; at: number; cps?: number; style?: React.CSSProperties; caret?: boolean}> = ({text, at, cps = 18, style, caret = true}) => {
  const f = useCurrentFrame(); const chars = Array.from(text); const n = Math.max(0, Math.min(chars.length, Math.floor(((f - F(at)) / FPS) * cps)));
  return <span style={style}>{chars.slice(0, n).join('')}{caret && n < chars.length && f >= F(at) && f % 20 < 12 ? <span style={{display: 'inline-block', width: 4, height: '1em', background: GOLD_LT, verticalAlign: 'middle', marginInline: 3}} /> : null}</span>;
};
// ── عدّاد ──
export const Counter: React.FC<{from?: number; to: number; at: number; dur?: number; dec?: number; suffix?: string; style?: React.CSSProperties}> = ({from = 0, to, at, dur = 1.2, dec = 0, suffix = '', style}) => {
  const f = useCurrentFrame(); const v = lerp(f, F(at), F(at + dur), from, to, Easing.out(Easing.cubic));
  return <span style={{...ltr, fontVariantNumeric: 'tabular-nums', ...style}}>{v.toFixed(dec)}{suffix}</span>;
};
// ── وميض ذهبي على لحظة قوية ──
export const Flash: React.FC<{at: number; y?: string}> = ({at, y = '50%'}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(at), F(at) + 14); if (k <= 0 || k >= 1) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(circle at 50% ${y}, rgba(255,230,160,${0.5 * (1 - k)}) 0%, transparent ${30 + 50 * k}%)`}} />;
};
// ── لمعة بتمر على بطاقة ──
export const Sweep: React.FC<{at: number; w?: number; h?: number}> = ({at, w = 900, h = 600}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(at), F(at) + 18, 0, 1, Easing.inOut(Easing.cubic)); if (k <= 0 || k >= 1) return null;
  return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 30, pointerEvents: 'none'}}><div style={{position: 'absolute', top: -h, bottom: -h, width: 160, left: -200 + k * (w + 400), transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(255,240,200,.16), transparent)'}} /></div>;
};

// ── بطاقة البروفايل (التعريف) + زر متابعة بينضغط ──
export const ProfileCard: React.FC<{at: number; followAt: number; day: number; me: number}> = ({at, followAt, day}) => {
  const f = useCurrentFrame(); const followed = f >= F(followAt) + 6;
  return <Glass w={860} glow={lerp(f, F(followAt), F(followAt) + 10) * (1 - lerp(f, F(followAt) + 20, F(followAt) + 40))}>
    <div style={{display: 'flex', alignItems: 'center', gap: 26, direction: 'rtl'}}>
      <div style={{padding: 5, borderRadius: '50%', background: 'linear-gradient(135deg,#FFF1C4,#E8C066,#8F6A1F)'}}><Img src={staticFile('avatar.jpg')} style={{width: 150, height: 150, borderRadius: '50%', objectFit: 'cover', border: `5px solid ${CARD}`, display: 'block'}} /></div>
      <div style={{flex: 1}}>
        <div style={{fontWeight: 800, fontSize: 30, color: '#fff', ...ltr, textAlign: 'right'}}>eng_mohammed_saada</div>
        <div style={{fontWeight: 800, fontSize: 40, color: '#fff', marginTop: 4}}>محمد أبو سعادة</div>
        <div style={{fontSize: 26, color: '#cfc6b8'}}>مهندس ومدرّب ذكاء اصطناعي · <span style={{color: GOLD_LT}}>30 يوم · 30 تطبيق AI</span></div>
      </div>
    </div>
    <div style={{marginTop: 22, display: 'flex', gap: 14, direction: 'rtl'}}>
      <div style={{flex: 1, textAlign: 'center', fontWeight: 800, fontSize: 30, padding: '10px 0', borderRadius: 14, background: followed ? '#2a2520' : 'linear-gradient(150deg,#FFF1C4,#E8C066 50%,#C9A24B)', color: followed ? '#fff' : INK, border: followed ? `1px solid ${LINE}` : 'none'}}>{followed ? 'تتابعه ✓' : 'متابعة'}</div>
      <div style={{flex: 1, textAlign: 'center', fontWeight: 800, fontSize: 30, padding: '10px 0', borderRadius: 14, background: '#2a2520', color: '#fff'}}>رسالة</div>
    </div>
    <div style={{marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8, direction: 'rtl'}}>
      {Array.from({length: 30}).map((_, i) => { const cur = i === day - 1; const done = i < day - 1;
        return <div key={i} style={{height: 46, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 20, fontWeight: 700,
          background: cur ? 'linear-gradient(150deg,#FFF1C4,#E8C066)' : done ? 'rgba(232,192,102,.16)' : 'rgba(255,255,255,.04)', color: cur ? INK : done ? GOLD_LT : '#5f584e',
          boxShadow: cur ? `0 0 ${20 + 10 * Math.sin(f / 6)}px rgba(232,192,102,.7)` : 'none'}}>{done ? '✓' : i + 1}</div>; })}
    </div>
  </Glass>;
};

// ── صندوق التعليقات (CTA) ──
export const CommentBox: React.FC<{at: number; word: string; emoji?: string}> = ({at, word, emoji = '🔥'}) => {
  const f = useCurrentFrame();
  const others = [['أ', '#7A8CFF', word + ' 🙏'], ['س', '#E07A5F', word]];
  return <Glass w={820} pad={0}>
    <div style={{padding: '22px 28px', textAlign: 'center', fontWeight: 800, fontSize: 32, color: '#fff', borderBottom: `1px solid ${LINE}`}}>التعليقات</div>
    <div style={{padding: '24px 30px', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 230, direction: 'rtl'}}>
      {others.map(([a, c, t], i) => f >= F(at + 0.9 + i * 0.5) ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: lerp(f, F(at + 0.9 + i * 0.5), F(at + 0.9 + i * 0.5) + 8)}}>
        <div style={{width: 52, height: 52, borderRadius: '50%', background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26, color: '#fff'}}>{a}</div>
        <span style={{fontWeight: 800, fontSize: 34, color: '#e9e2d4'}}>{t}</span></div> : null)}
    </div>
    <div style={{margin: '0 22px 22px', display: 'flex', alignItems: 'center', gap: 14, background: '#0f0d0b', border: `2px solid rgba(232,192,102,.6)`, borderRadius: 99, padding: '10px 14px 10px 24px', direction: 'rtl'}}>
      <div style={{width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,#FFF1C4,#E8C066)'}} />
      <span style={{flex: 1, fontWeight: 800, fontSize: 38, color: '#fff'}}><Typed text={word + ' ' + emoji} at={at + 0.2} cps={6} /></span>
      <div style={{width: 58, height: 58, borderRadius: '50%', background: GOLD_LT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: INK}}>➤</div>
    </div>
  </Glass>;
};

// ── بطاقة «احفظ» (Cheat sheet) ──
export const SaveCard: React.FC<{at: number; rules: string[]; ruleAt: number[]; title?: string}> = ({at, rules, ruleAt, title = 'احفظها'}) => {
  const f = useCurrentFrame(); const saved = f >= F(ruleAt[ruleAt.length - 1] + 1.2);
  return <Glass w={880} glow={saved ? 1 - lerp(f, F(ruleAt[ruleAt.length - 1] + 1.6), F(ruleAt[ruleAt.length - 1] + 2.4)) : 0}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, direction: 'rtl'}}>
      <span style={{fontWeight: 800, fontSize: 36, color: GOLD_LT}}>✦ {title}</span>
      <span style={{fontSize: 40, transform: `scale(${saved ? 1.15 : 1})`, filter: saved ? 'drop-shadow(0 0 12px #E8C066)' : 'none'}}>{saved ? '🔖' : '📑'}</span>
    </div>
    {rules.map((r, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 0', borderTop: i ? `1px solid ${LINE}` : 'none', direction: 'rtl',
      opacity: lerp(f, F(ruleAt[i]), F(ruleAt[i]) + 8, 0.15, 1), filter: `blur(${(1 - lerp(f, F(ruleAt[i]), F(ruleAt[i]) + 8)) * 4}px)`}}>
      <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, ...goldText}}>0{i + 1}</span>
      <span style={{fontWeight: 800, fontSize: 38, color: '#fff'}}>{r}</span></div>)}
  </Glass>;
};

// ── خطوات مرقّمة (01 02 03) بأسلوب بطاقات منحرفة ──
export const Steps3: React.FC<{items: [string, number][]; active?: number}> = ({items}) => {
  const f = useCurrentFrame();
  return <div style={{display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center', transform: 'rotate(-4deg)'}}>
    {items.map(([t, at], i) => { const k = lerp(f, F(at), F(at) + 10); const on = i === items.length - 1 && f >= F(at);
      return <div key={i} style={{opacity: k, transform: `translateX(${(1 - k) * 80 + i * -26}px)`, filter: `blur(${(1 - k) * 8}px)`, display: 'flex', alignItems: 'center', gap: 20, width: 620, padding: '18px 30px', borderRadius: 99,
        background: on ? 'linear-gradient(150deg,#FFF1C4,#E8C066 50%,#C9A24B)' : CARD, border: on ? 'none' : `2px solid ${LINE}`, direction: 'rtl', boxShadow: on ? '0 0 40px rgba(232,192,102,.5)' : 'none'}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: on ? INK : GOLD_LT}}>0{i + 1}</span>
        <span style={{fontWeight: 800, fontSize: 40, color: on ? INK : '#fff'}}>{t}</span></div>; })}
  </div>;
};

// ── التوقيع (Signal): كرة خطوط ذهبية ودبوس غزة ──
export const SignatureSignal: React.FC<{a: number; b: number}> = ({a, b}) => {
  const f = useCurrentFrame(); const reach = lerp(f, F(b), F(b + 0.9));
  return <>
    <At x={540} y={760}><Enter at={a}><div style={{position: 'relative', width: 520, height: 520}}>
      <svg viewBox="-250 -250 500 500" width={520} height={520} style={{position: 'absolute', inset: 0}}>
        <circle r="215" fill="none" stroke={GOLD} strokeWidth="3" opacity=".8" />
        {[-140, -70, 0, 70, 140].map((y) => <ellipse key={y} cx="0" cy={y} rx={Math.sqrt(215 * 215 - y * y)} ry={12} fill="none" stroke={GOLD} strokeWidth="1.6" opacity=".55" />)}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} rx={215 * Math.abs(Math.cos(f / 30 + (i * Math.PI) / 4))} ry="215" fill="none" stroke={GOLD} strokeWidth="1.6" opacity=".55" />)}
      </svg>
      {reach > 0 ? [0, 1, 2].map((i) => { const k = (reach * 1.5 + i / 3) % 1; return <div key={i} style={{position: 'absolute', left: 300 - k * 280, top: 190 - k * 280, width: k * 560, height: k * 560, borderRadius: '50%', border: `3px solid ${GOLD_LT}`, opacity: 1 - k}} />; }) : null}
      <div style={{position: 'absolute', left: 270, top: 140, textAlign: 'center'}}>
        <svg width="64" height="86" viewBox="0 0 90 120"><path d="M45 115 C45 115 5 70 5 42 A40 40 0 1 1 85 42 C85 70 45 115 45 115Z" fill={GOLD_LT} /><circle cx="45" cy="42" r="15" fill={BG0} /></svg>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: '#fff'}}>غزة</div></div>
    </div></Enter></At>
    <At x={540} y={1130}><Enter at={a}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 96, color: '#fff', direction: 'rtl', textAlign: 'center'}}>من غزة… <span style={{...goldText, filter: `drop-shadow(0 0 20px rgba(232,192,102,${0.5 * reach}))`}}>{f >= F(b) ? 'للعالم' : ''}</span></div></Enter></At>
  </>;
};
