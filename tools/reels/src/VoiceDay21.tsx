// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, F, Pop, lerp, spr} from './storyKit';

// ريل اليوم 21 — النسخة السينمائية (نفس هوية الكاروسيل v4): مشاهد AI كاملة بالأسود والذهبي،
// حركة كاميرا بطيئة، غبار ذهبي، بطاقات زجاج، وضربات على اللحظات المهمة.
// الأزمنة بثواني التسجيل الأصلي (زي باقي الأيام)، و T(s) = s - t0 جوّا كل مشهد.

export const KIND21: Record<string, Kind> = {hook: 'cine', intro: 'cine', hf: 'cine', pos: 'cine', neg: 'cine', neu: 'cine', scale: 'cine',
  use: 'cine', save: 'cine', cta: 'cine', signature: 'cine', outro: 'dark'} as any;

const G1 = '#FFF1C4', G2 = '#F2C45A', G3 = '#C9A24B';
const C = {pos: '#4ADE80', neg: '#FF5A4E', neu: '#C9C2B4'};
const goldTxt: React.CSSProperties = {background: `linear-gradient(100deg,${G1},${G2} 45%,${G3} 85%)`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 28px rgba(242,196,90,.45)) drop-shadow(0 8px 24px rgba(0,0,0,.8))'};
const sh = '0 8px 30px rgba(0,0,0,.85), 0 0 2px #000';

// ── الخلفية السينمائية: صورة كاملة + زووم بطيء + تظليل + غبار ذهبي + شعاع ضوء ──
const CineBG: React.FC<{src: string; z?: [number, number]; x?: [number, number]; y?: [number, number]; dur?: number; flip?: boolean; blur?: number; dim?: number}> = ({src, z = [1.18, 1.04], x = [0, 0], y = [0, 0], dur = 8, flip, blur = 0, dim = 0}) => {
  const f = useCurrentFrame(); const k = Math.min(1, f / (dur * 30)); const e = Easing.out(Easing.quad)(k);
  const s = z[0] + (z[1] - z[0]) * e;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#050505'}}>
    <Img src={staticFile(`cine21/${src}`)} style={{position: 'absolute', left: -180, top: 0, width: 1440, height: 1920, objectFit: 'cover',
      transform: `translate(${x[0] + (x[1] - x[0]) * e}px,${y[0] + (y[1] - y[0]) * e}px) scale(${s}) ${flip ? 'scaleX(-1)' : ''}`, filter: `contrast(1.08) saturate(1.12) ${blur ? `blur(${blur}px)` : ''} brightness(${1 - dim})`}} />
    <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 50%,transparent 45%,rgba(0,0,0,.75))'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(5,5,5,.85) 0%,rgba(5,5,5,.25) 22%,transparent 40%,transparent 58%,rgba(5,5,5,.8) 74%,rgba(5,5,5,.95) 100%)'}} />
    <Dust />
  </AbsoluteFill>;
};
const Dust: React.FC<{n?: number}> = ({n = 46}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
    {Array.from({length: n}).map((_, i) => {
      const r = (k: string) => random(`d${i}${k}`); const sz = 2 + r('s') * 7; const sp = 0.4 + r('v') * 1.6;
      const yy = ((r('y') * 2100 - f * sp) % 2100 + 2100) % 2100 - 100; const xx = r('x') * 1080 + Math.sin(f / (30 + r('w') * 40) + i) * 24;
      const o = (0.35 + 0.65 * Math.abs(Math.sin(f / (12 + r('f') * 20) + i))) * (sz > 6 ? 0.5 : 1);
      return <div key={i} style={{position: 'absolute', left: xx, top: yy, width: sz, height: sz, borderRadius: '50%', opacity: o,
        background: G2, boxShadow: `0 0 ${sz * 3}px ${sz}px rgba(242,196,90,.55)`, filter: sz > 6 ? 'blur(2px)' : undefined}} />;
    })}
  </AbsoluteFill>;
};
// شعاع ذهبي بيمسح الشاشة (عند الضربات)
const Sweep: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); const p = lerp(f, F(at), F(at) + 16, -0.3, 1.3); if (p <= -0.29 || p >= 1.29) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', background: `linear-gradient(105deg,transparent ${p * 100 - 18}%,rgba(255,225,150,.55) ${p * 100}%,transparent ${p * 100 + 18}%)`}} />;
};
// وميض + اهتزاز
const Hit: React.FC<{at: number; c?: string}> = ({at, c = 'rgba(255,236,190,.55)'}) => {
  const f = useCurrentFrame(); const o = lerp(f, F(at), F(at) + 7, 1, 0); if (f < F(at) || o <= 0) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', background: c, opacity: o * 0.8, mixBlendMode: 'screen'}} />;
};
const Shake: React.FC<{hits: number[]; children: React.ReactNode}> = ({hits, children}) => {
  const f = useCurrentFrame(); let dx = 0, dy = 0;
  for (const h of hits) { const d = f - F(h); if (d >= 0 && d < 10) { const a = (1 - d / 10) * 14; dx += Math.sin(d * 2.7) * a; dy += Math.cos(d * 3.1) * a; } }
  return <AbsoluteFill style={{transform: `translate(${dx}px,${dy}px)`}}>{children}</AbsoluteFill>;
};

// زجاج غامق
const GlassD: React.FC<{w?: number; pad?: string; children: React.ReactNode; glow?: string; r?: number; style?: React.CSSProperties}> = ({w, pad = '24px 32px', children, glow, r = 34, style}) => (
  <div style={{width: w, padding: pad, borderRadius: r, direction: 'rtl', background: 'linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.04))', backdropFilter: 'blur(22px)',
    border: `2px solid ${glow ?? 'rgba(255,230,170,.38)'}`, boxShadow: `0 30px 70px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.25)${glow ? `, 0 0 60px ${glow}66` : ''}`, color: '#fff', ...style}}>{children}</div>
);
// عنوان بيضرب: كبير، بيدخل من حجم أكبر مع تمويه
const Slam: React.FC<{at: number; out?: number; size?: number; gold?: boolean; children: React.ReactNode}> = ({at, out = 9999, size = 120, gold, children}) => {
  const f = useCurrentFrame(); const k = spr(f, F(at), 12, 260); const o = lerp(f, F(out), F(out) + 8);
  if (k < 0.01 || o >= 1) return null;
  return <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: size, lineHeight: 1.15, textAlign: 'center', direction: 'rtl', whiteSpace: 'nowrap',
    transform: `scale(${1.6 - 0.6 * Math.min(1, k)})`, opacity: Math.min(1, k * 2) * (1 - o), filter: `blur(${Math.max(0, 1 - k) * 12}px)`,
    ...(gold ? goldTxt : {color: '#fff', textShadow: sh})}}>{children}</div>;
};
// صندوق ذهبي مايل (زي الكاروسيل)
const GoldBox: React.FC<{at: number; size?: number; children: React.ReactNode; c?: string}> = ({at, size = 84, children, c}) => (
  <Pop at={at} from={0.2} rot={-8}><div style={{display: 'inline-block', fontFamily: 'Cairo', fontWeight: 900, fontSize: size, lineHeight: 1.25, padding: '4px 40px 16px', borderRadius: 26, direction: 'rtl', whiteSpace: 'nowrap',
    background: c ?? `linear-gradient(120deg,#FFE9AE,${G2} 50%,${G3})`, color: c ? '#fff' : INK, transform: 'rotate(-2.5deg)',
    boxShadow: `0 0 70px ${c ?? 'rgba(242,196,90,'}${c ? '88' : '.6)'}, 0 24px 50px rgba(0,0,0,.6)`}}>{children}</div></Pop>
);
const Kick: React.FC<{at: number; en: string; children: React.ReactNode; y?: number}> = ({at, en, children, y = 330}) => (
  <At x={540} y={y}><Pop at={at} y={-30}><div style={{textAlign: 'center'}}>
    <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, letterSpacing: 8, color: G2, ...ltr, textShadow: sh}}>{en}</div>
    <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 76, color: '#fff', textShadow: sh, direction: 'rtl', whiteSpace: 'nowrap'}}>{children}</div>
  </div></Pop></At>
);

const REVIEWS: [string, 'pos' | 'neg' | 'neu'][] = [['الخدمة ممتازة وسريعة 👌', 'pos'], ['تجربة سيئة جدًا ولن أكررها', 'neg'], ['وصل الطلب أمس', 'neu'],
  ['الأكل طيب بس التوصيل تأخر', 'neg'], ['أنصح فيه بقوة 💯', 'pos'], ['ما حدا رد علي 😡', 'neg']];
const Review: React.FC<{t: string; k?: 'pos' | 'neg' | 'neu' | null; w?: number; size?: number}> = ({t, k, w, size = 36}) => (
  <GlassD w={w} pad="16px 24px" glow={k ? C[k] : undefined} r={26}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{fontSize: size * 0.85}}>⭐</span><span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: size, flex: 1, whiteSpace: 'nowrap'}}>{t}</span>
      {k ? <span style={{width: 24, height: 24, borderRadius: 12, background: C[k], boxShadow: `0 0 18px ${C[k]}`, flexShrink: 0}} /> : null}
    </div>
  </GlassD>
);

// ── مشهد اختبار تقييم واحد: التقييم بيطلع ← شعاع بيمسحه ← الحكم مع عدّاد ثقة ──
const Test: React.FC<{T: (s: number) => number; bg: string; t: string; k: 'pos' | 'neg' | 'neu'; tAt: number; kAt: number; pAt: number; pct: number; label: string; en: string; kick: string; kickAt: number; n: string; note?: React.ReactNode; flip?: boolean}> = (p) => {
  const f = useCurrentFrame(); const T = p.T;
  const scan = lerp(f, F(T(p.kAt)) - 20, F(T(p.kAt)), 0, 1); const scanning = f > F(T(p.kAt)) - 20 && f < F(T(p.kAt));
  const n = Math.round(lerp(f, F(T(p.pAt)) - 20, F(T(p.pAt)), 0, p.pct, Easing.out(Easing.cubic)));
  const R = 120, L = 2 * Math.PI * R;
  return <AbsoluteFill>
    <CineBG src={p.bg} z={[1.22, 1.06]} flip={p.flip} />
    <Shake hits={[T(p.kAt)]}>
      <Kick at={T(p.kickAt)} en={`TEST ${p.n}`}>{p.kick}</Kick>
      <At x={540} y={590}><Pop at={T(p.tAt)} y={-80}><div style={{position: 'relative'}}>
        <Review t={p.t} k={f >= F(T(p.kAt)) ? p.k : null} w={860} size={50} />
        {scanning ? <div style={{position: 'absolute', top: -10, bottom: -10, right: `${scan * 100}%`, width: 8, borderRadius: 4, background: G1, boxShadow: `0 0 30px 10px ${G2}`}} /> : null}
      </div></Pop></At>
      <At x={540} y={950}><Pop at={T(p.kAt)} from={0.3} y={50}>
        <GlassD w={860} pad="26px 40px" glow={C[p.k]}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 84, color: C[p.k], textShadow: `0 0 30px ${C[p.k]}88`}}>{p.label}</div>
              <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 28, letterSpacing: 6, opacity: 0.8, ...ltr}}>{p.en}</div></div>
            <svg width={290} height={290} viewBox="-145 -145 290 290">
              <circle r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={22} />
              <circle r={R} fill="none" stroke={C[p.k]} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${(n / 100) * L} ${L}`} transform="rotate(-90)" style={{filter: `drop-shadow(0 0 12px ${C[p.k]})`}} />
              <text y={26} textAnchor="middle" fontFamily="Cairo" fontWeight={900} fontSize={84} fill="#fff">{n}%</text>
            </svg>
          </div>
        </GlassD>
      </Pop></At>
      {p.note}
    </Shake>
    <Hit at={T(p.kAt)} c={`${C[p.k]}55`} /><Sweep at={T(p.kAt)} />
    <Burst at={T(p.kAt) + 0.05} x={540} y={950} c={C[p.k]} n={18} r={420} />
  </AbsoluteFill>;
};

export const S21: Record<string, SceneFC> = {
  // ── الخطّاف ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <CineBG src="hook.jpg" z={[1.35, 1.05]} dur={7.5} />
      <Shake hits={[T(0.9), T(7.19)]}>
        <At x={540} y={330}><Pop at={T(0.15)} y={-40}><GlassD pad="10px 30px" r={40}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 38, color: G2, ...ltr}}>{'</>'} 4 lines of code</div></GlassD></Pop></At>
        <At x={540} y={560}><Slam at={T(0.9)} out={T(3.3)} size={170} gold>بـ4 أسطر</Slam></At>
        <At x={540} y={760}><Slam at={T(2.1)} out={T(3.3)} size={110}>صار عندي نظام…</Slam></At>
        {REVIEWS.map(([t, k], i) => { const at = 3.4 + i * 0.55; const y = lerp(f, F(T(at)) - 6, F(T(at)) + 12, 300, 470 + i * 118, Easing.out(Easing.back(1.4)));
          return f >= F(T(at)) - 6 ? <At key={i} x={i % 2 ? 620 : 460} y={y}><div style={{transform: `rotate(${i % 2 ? 2.5 : -2.5}deg)`}}><Review t={t} k={f >= F(T(at)) + 10 ? k : null} /></div></At> : null; })}
        <At x={540} y={1190}><GoldBox at={T(7.19)} c={C.neg} size={70}>😡 عرفت مين زعلان!</GoldBox></At>
      </Shake>
      <Hit at={T(0.9)} /><Hit at={T(7.19)} c="rgba(255,90,78,.45)" /><Sweep at={T(0.9)} />
      <Burst at={T(7.2)} x={540} y={1190} c={C.neg} n={20} r={440} />
    </AbsoluteFill>;
  },

  // ── التعريف: بطاقة زجاج + شبكة الثلاثين يوم ──
  intro: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const day = 21; const fill = Math.floor(lerp(f, F(T(14.14)), F(T(16.69)), 0, day - 1)); const k = spr(f, F(T(16.69)), 9, 240);
    return <AbsoluteFill>
      <CineBG src="brain2.jpg" z={[1.12, 1.0]} y={[0, -60]} dur={10} dim={0.15} />
      <At x={540} y={560}><Pop at={T(8.12)} y={80} rot={-5}><GlassD w={900} pad="28px 34px">
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Img src={staticFile('avatar.jpg')} style={{width: 190, height: 190, borderRadius: '50%', objectFit: 'cover', border: `5px solid ${G2}`, boxShadow: `0 0 50px ${G2}88`}} />
          <div>
            <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 70, lineHeight: 1.15}}>محمد أبو سعادة</div>
            <Pop at={T(9.99)} y={20}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 38, color: G2, marginTop: 4}}>مهندس ومدرّب ذكاء اصطناعي</div></Pop>
            <Pop at={T(10.4)} y={20}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 24, letterSpacing: 4, opacity: 0.75, marginTop: 8, ...ltr, textAlign: 'right'}}>AI AGENT ENGINEER</div></Pop>
          </div>
        </div>
      </GlassD></Pop></At>
      <At x={540} y={960}><Pop at={T(12.64)} y={120}><GlassD w={900} pad="22px 24px">
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Cairo', fontWeight: 900, fontSize: 38, marginBottom: 14}}>
          <span>سلسلة <span style={ltr}>30</span> يوم</span><span style={{color: G2}}>كل يوم تطبيق <span style={ltr}>AI</span></span></div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(10,1fr)', gap: 9}}>
          {Array.from({length: 30}).map((_, i) => { const done = i < fill; const cur = i === day - 1 && f >= F(T(16.69));
            return <div key={i} style={{height: 58, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cairo', fontWeight: 900, fontSize: 28, ...ltr,
              background: cur ? `linear-gradient(140deg,${G1},${G2})` : done ? 'rgba(242,196,90,.28)' : 'rgba(255,255,255,.06)', color: cur ? INK : done ? G1 : 'rgba(255,255,255,.3)',
              transform: cur ? `scale(${0.6 + 0.6 * Math.min(1.1, k)})` : undefined, boxShadow: cur ? `0 0 40px ${G2}` : undefined}}>{done && !cur ? '✓' : i + 1}</div>; })}
        </div>
      </GlassD></Pop></At>
      <At x={540} y={1200}><GoldBox at={T(16.69)} size={58}>اليوم <span style={ltr}>21</span> · Hugging Face 🤗</GoldBox></At>
      <Hit at={T(16.69)} /><Burst at={T(16.69)} x={540} y={1200} n={16} r={360} />
    </AbsoluteFill>;
  },

  // ── بدون تدريب: نموذج جاهز على Hugging Face ──
  hf: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const x = lerp(f, F(T(20.32)) + 4, F(T(20.32)) + 14);
    return <AbsoluteFill>
      <CineBG src="brain.jpg" z={[1.3, 1.08]} dur={7} />
      <Shake hits={[T(20.32), T(24.98)]}>
        <Kick at={T(19.45)} en="NO TRAINING NEEDED">من غير ما تدرّب نموذج</Kick>
        <At x={540} y={590}><Pop at={T(20.32)} from={0.3}><div style={{position: 'relative', width: 200, height: 200, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(10,10,10,.6)', border: `3px solid ${C.neg}`, boxShadow: `0 0 50px ${C.neg}77`, fontSize: 100}}>🏋️
          <div style={{position: 'absolute', width: 230, height: 14, borderRadius: 7, background: C.neg, transform: `rotate(-45deg) scaleX(${x})`, boxShadow: `0 0 20px ${C.neg}`}} /></div></Pop></At>
        <At x={540} y={900}><Pop at={T(23.54)} y={70}><GlassD w={900} pad="26px 34px" glow="rgba(242,196,90,.7)">
          <div style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'ltr'}}><span style={{fontSize: 90}}>🤗</span>
            <div><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 52}}>Hugging Face</div>
              <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 27, color: G2}}>CAMeL-Lab / bert-base-arabic-camelbert…-sentiment</div></div></div>
          <div style={{display: 'flex', gap: 12, marginTop: 18, direction: 'ltr'}}>{['🇸🇦 Arabic', 'sentiment', 'ready ✓'].map((c, i) =>
            <span key={c} style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 28, borderRadius: 14, padding: '5px 16px', background: i === 2 ? 'rgba(74,222,128,.2)' : 'rgba(255,255,255,.1)', color: i === 2 ? C.pos : '#fff'}}>{c}</span>)}</div>
        </GlassD></Pop></At>
        <At x={540} y={1170}><GoldBox at={T(24.98)} size={64}>مدرّب عالعربي ✓</GoldBox></At>
      </Shake>
      <Sweep at={T(23.54)} /><Hit at={T(24.98)} />
    </AbsoluteFill>;
  },

  pos: ({t0}) => <Test T={(s) => s - t0} bg="laptop.jpg" t="«الخدمة ممتازة وسريعة»" k="pos" tAt={27.6} kAt={30.02} pAt={32.74} pct={99} label="إيجابي 😊" en="POSITIVE" kick="أول تقييم" kickAt={26.24} n="01" />,
  neg: ({t0}) => <Test T={(s) => s - t0} bg="phone.jpg" t="«تجربة سيئة جدًا ولن أكررها»" k="neg" tAt={35.3} kAt={38.0} pAt={38.87} pct={96} label="سلبي 😡" en="NEGATIVE" kick="التقييم الثاني" kickAt={34.1} n="02" />,
  neu: ({t0}) => { const T = (s: number) => s - t0;
    return <Test T={T} bg="bubbles.jpg" t="«وصل الطلب أمس»" k="neu" tAt={42.4} kAt={44.15} pAt={44.9} pct={79} label="محايد 😐" en="NEUTRAL" kick="والثالث" kickAt={41.18} n="03"
      note={<At x={540} y={1190}><Pop at={T(47.23)} y={30}><GlassD pad="12px 34px" r={40}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 50}}>لا مدح 👍 ولا ذم 👎</div></GlassD></Pop></At>} />; },

  // ── ألف تعليق بثواني ──
  scale: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const n = Math.round(lerp(f, F(T(49.3)), F(T(51.0)), 0, 1000, Easing.out(Easing.cubic))); const p = lerp(f, F(T(49.3)), F(T(51.0)), 0, 1);
    const seg: [string, number][] = [[C.pos, 0.55], [C.neg, 0.25], [C.neu, 0.2]]; let acc = 0; const pulse = f >= F(T(52.2)) ? 1 + 0.05 * Math.sin(f / 3) : 1;
    return <AbsoluteFill>
      <CineBG src="pile.jpg" z={[1.08, 1.3]} dur={5} dim={0.2} />
      <Shake hits={[T(52.2)]}>
        <Kick at={T(48.8)} en="AT SCALE">تخيّل… 🤯</Kick>
        <At x={540} y={760}><Pop at={T(49.0)} from={0.4}><svg width={560} height={560} viewBox="-280 -280 560 560" style={{filter: 'drop-shadow(0 0 30px rgba(0,0,0,.8))'}}>
          <circle r={250} fill="rgba(8,8,8,.6)" />
          {seg.map(([c, v], i) => { const a0 = acc * p * Math.PI * 2 - Math.PI / 2; acc += v; const a1 = acc * p * Math.PI * 2 - Math.PI / 2; const r = 220 * (i === 1 ? pulse : 1);
            return <path key={i} d={`M ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r}`} fill="none" stroke={c} strokeWidth={i === 1 && pulse > 1 ? 70 : 54} style={{filter: `drop-shadow(0 0 14px ${c})`}} />; })}
          <text y={20} textAnchor="middle" fontFamily="Cairo" fontWeight={900} fontSize={120} fill={G2}>{n.toLocaleString('en-US')}</text>
          <text y={86} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={40} fill="#fff">تعليق</text>
        </svg></Pop></At>
        <At x={540} y={1110}><Slam at={T(50.41)} size={84} gold>⚡ بثواني</Slam></At>
      </Shake>
      <At x={540} y={1210}><GoldBox at={T(52.2)} c={C.neg} size={52}>🔴 هون المشكلة… قبل ما تكبر</GoldBox></At>
      <Hit at={T(52.2)} c="rgba(255,90,78,.4)" />
    </AbsoluteFill>;
  },

  // ── وين بتفيدك ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const negOn = f >= F(T(61.71));
    const U: [string, string, number][] = [['🛒', 'متجر', 56.11], ['🍽️', 'مطعم', 57.03], ['🏥', 'عيادة', 58.03]];
    return <AbsoluteFill>
      <CineBG src="brain3.jpg" z={[1.25, 1.05]} dur={8} dim={0.25} />
      <Shake hits={[T(61.71)]}>
        <Kick at={T(54.04)} en="REAL USE CASES">وين بتفيدك؟ 📍</Kick>
        {U.map(([ic, ar, at], i) => <At key={i} x={210 + i * 330} y={620}><Pop at={T(at)} from={0.3} y={50}><GlassD w={290} pad="26px 10px" glow={i === 0 ? 'rgba(242,196,90,.7)' : undefined}>
          <div style={{textAlign: 'center'}}><div style={{fontSize: 96}}>{ic}</div><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 50}}>{ar}</div></div></GlassD></Pop></At>)}
        <At x={540} y={900}><Pop at={T(58.91)} y={50}><GlassD w={900} pad="20px 28px">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 42}}>📅 صنّف كل يوم:</span>
            {(['neg', 'neu', 'pos'] as const).map((k) => <span key={k} style={{marginRight: k === 'neg' ? 'auto' : 0, background: C[k], color: k === 'neu' ? INK : '#fff', borderRadius: 14, padding: '6px 18px', fontFamily: 'Cairo', fontWeight: 900, fontSize: 32,
              opacity: negOn && k !== 'neg' ? 0.25 : 1, transform: `scale(${negOn && k === 'neg' ? 1.22 : 1})`, boxShadow: negOn && k === 'neg' ? `0 0 30px ${C.neg}` : undefined}}>{k === 'neg' ? 'سلبي' : k === 'neu' ? 'محايد' : 'إيجابي'}</span>)}
          </div></GlassD></Pop></At>
        <At x={540} y={1150}><GoldBox at={T(61.71)} c={C.neg} size={68}>ابدأ بالسلبي 🔴</GoldBox></At>
      </Shake>
      <Hit at={T(61.71)} c="rgba(255,90,78,.4)" /><Burst at={T(61.75)} x={540} y={1150} c={C.neg} n={18} r={400} />
    </AbsoluteFill>;
  },

  // ── 3 قواعد للحفظ ──
  save: ({t0}) => {
    const T = (s: number) => s - t0;
    const R: [React.ReactNode, number][] = [[<>استعمل نموذج مدرّب على العربي</>, 65.65], [<>إذا الثقة تحت <span style={ltr}>80%</span> راجعه بعينك</>, 70.2], [<>«المحايد» مش دايمًا يعني تمام</>, 74.21]];
    return <AbsoluteFill>
      <CineBG src="brain.jpg" z={[1.15, 1.0]} dur={15} blur={10} dim={0.35} />
      <At x={540} y={380}><Slam at={T(62.59)} size={110}>احفظ</Slam></At>
      <At x={540} y={520}><GoldBox at={T(63.0)} size={96}>3 قواعد</GoldBox></At>
      {R.map(([t, at], i) => <At key={i} x={540} y={740 + i * 180}><Pop at={T(at)} x={i % 2 ? -200 : 200} from={0.6}><GlassD w={920} pad="22px 30px" glow={i === 0 ? 'rgba(242,196,90,.6)' : undefined}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 70, color: G2, ...ltr, textShadow: `0 0 24px ${G2}88`}}>0{i + 1}</span>
          <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 46}}>{t}</span></div></GlassD></Pop></At>)}
      {R.map(([, at], i) => <Sweep key={i} at={T(at)} />)}
      <At x={880} y={1200}><Pop at={T(77.85)} from={0.2} rot={20}><div style={{fontSize: 110, filter: `drop-shadow(0 0 30px ${G2})`}}>🔖</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── الدعوة ──
  cta: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const click = F(T(82.2)) + 10; const pressed = f > click;
    return <AbsoluteFill>
      <CineBG src="hook.jpg" z={[1.05, 1.25]} y={[0, 120]} dur={5} flip dim={0.2} />
      <Shake hits={[T(80.33)]}>
        <At x={540} y={360}><Pop at={T(78.21)} y={-30}><GlassD pad="10px 30px" r={40}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 34, color: G2, ...ltr}}>github.com/… · day-21</div></GlassD></Pop></At>
        <At x={540} y={560}><Slam at={T(79.06)} size={140}>بدك الكود؟</Slam></At>
        <At x={540} y={760}><GoldBox at={T(80.33)} size={110}>اكتب «تصنيف»</GoldBox></At>
        <At x={540} y={950}><Pop at={T(80.9)} y={30}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 52, color: '#fff', textShadow: sh, direction: 'rtl'}}>بالتعليقات… وببعتلك ياه 👇</div></Pop></At>
        <At x={540} y={1160}><Pop at={T(82.2)} from={0.3}><div style={{position: 'relative'}}>
          <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 64, padding: '10px 70px', borderRadius: 60, background: pressed ? 'rgba(255,255,255,.12)' : `linear-gradient(120deg,${G1},${G2},${G3})`, color: pressed ? '#fff' : INK,
            border: `3px solid ${G2}`, transform: `scale(${f > click && f < click + 6 ? 0.9 : 1})`, boxShadow: pressed ? 'none' : `0 0 60px ${G2}99`}}>{pressed ? 'متابَع ✓' : 'تابعني +'}</div>
          <div style={{position: 'absolute', right: -50, bottom: -80, fontSize: 100, transform: `translate(${lerp(f, click - 14, click, 160, 0)}px,${lerp(f, click - 14, click, 160, 0)}px)`}}>👆</div>
        </div></Pop></At>
      </Shake>
      <Hit at={T(80.33)} /><Sweep at={T(80.33)} /><Burst at={T(80.4)} x={540} y={760} n={22} r={460} />
    </AbsoluteFill>;
  },

  // ── التوقيع: من غزة… للعالم ──
  signature: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const g = lerp(f, F(T(83.0)), F(T(86)), 0, 1);
    return <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{background: `radial-gradient(700px 500px at 50% 48%,rgba(242,196,90,${0.12 + 0.18 * g}),transparent 70%)`}} />
      <Dust n={60} />
      <At x={540} y={820}><Slam at={T(83.88)} size={130}>من غزة…</Slam></At>
      <At x={540} y={1000}><Slam at={T(84.47)} size={150} gold>للعالم.</Slam></At>
      <Sweep at={T(84.47)} /><Hit at={T(84.47)} />
    </AbsoluteFill>;
  },
  outro: () => <Sign start={6} />,
};
