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

export const G1 = '#FFF1C4', G2 = '#F2C45A', G3 = '#C9A24B';
export const C = {pos: '#4ADE80', neg: '#FF5A4E', neu: '#C9C2B4'};
export const goldTxt: React.CSSProperties = {background: `linear-gradient(100deg,${G1},${G2} 45%,${G3} 85%)`, WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 0 28px rgba(242,196,90,.45)) drop-shadow(0 8px 24px rgba(0,0,0,.8))'};
export const sh = '0 8px 30px rgba(0,0,0,.85), 0 0 2px #000';

// ── الخلفية السينمائية: صورة كاملة + زووم بطيء + تظليل + غبار ذهبي + شعاع ضوء ──
export const CineBG: React.FC<{src: string; z?: [number, number]; x?: [number, number]; y?: [number, number]; dur?: number; flip?: boolean; blur?: number; dim?: number}> = ({src, z = [1.1, 1.0], x = [0, 0], y = [0, 0], dur = 8, flip, blur = 0, dim = 0}) => {
  const f = useCurrentFrame(); const k = Math.min(1, f / (dur * 30)); const e = Easing.out(Easing.quad)(k);
  const s = z[0] + (z[1] - z[0]) * e;
  const fin = Math.min(1, f / 10);
  return <AbsoluteFill style={{overflow: 'hidden', background: '#050505'}}>
    <Img src={staticFile(src.includes('/') ? src : `cine21/${src}`)} style={{position: 'absolute', left: -180, top: 0, width: 1440, height: 1920, objectFit: 'cover',
      transform: `translate(${x[0] + (x[1] - x[0]) * e}px,${y[0] + (y[1] - y[0]) * e}px) scale(${s}) ${flip ? 'scaleX(-1)' : ''}`, opacity: fin, filter: `brightness(${1.14 - dim}) saturate(.88) contrast(.96) ${blur ? `blur(${blur}px)` : ''}`}} />
    <AbsoluteFill style={{background: 'radial-gradient(130% 90% at 50% 50%,transparent 60%,rgba(0,0,0,.35))'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(5,5,5,.55) 0%,transparent 16%,transparent 66%,rgba(5,5,5,.55) 82%,rgba(5,5,5,.8) 100%)'}} />
    <Dust />
  </AbsoluteFill>;
};
export const Dust: React.FC<{n?: number}> = ({n = 16}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
    {Array.from({length: n}).map((_, i) => {
      const r = (k: string) => random(`d${i}${k}`); const sz = 2 + r('s') * 5; const sp = 0.3 + r('v') * 0.8;
      const yy = ((r('y') * 2100 - f * sp) % 2100 + 2100) % 2100 - 100; const xx = r('x') * 1080 + Math.sin(f / (30 + r('w') * 40) + i) * 24;
      const o = (0.2 + 0.4 * Math.abs(Math.sin(f / (20 + r('f') * 30) + i))) * (sz > 6 ? 0.5 : 1);
      return <div key={i} style={{position: 'absolute', left: xx, top: yy, width: sz, height: sz, borderRadius: '50%', opacity: o,
        background: G2, boxShadow: `0 0 ${sz * 3}px ${sz}px rgba(242,196,90,.55)`, filter: sz > 6 ? 'blur(2px)' : undefined}} />;
    })}
  </AbsoluteFill>;
};
// شعاع ذهبي بيمسح الشاشة (عند الضربات)
export const Sweep: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); const p = lerp(f, F(at), F(at) + 16, -0.3, 1.3); if (p <= -0.29 || p >= 1.29) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', background: `linear-gradient(105deg,transparent ${p * 100 - 18}%,rgba(255,225,150,.55) ${p * 100}%,transparent ${p * 100 + 18}%)`}} />;
};
// وميض + اهتزاز
export const Hit: React.FC<{at: number; c?: string}> = ({at, c = 'rgba(255,236,190,.55)'}) => {
  const f = useCurrentFrame(); const o = lerp(f, F(at), F(at) + 7, 1, 0); if (f < F(at) || o <= 0) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', background: c, opacity: o * 0.8, mixBlendMode: 'screen'}} />;
};
export const Shake: React.FC<{hits: number[]; children: React.ReactNode}> = ({hits, children}) => {
  const f = useCurrentFrame(); let dx = 0, dy = 0;
  for (const h of hits) { const d = f - F(h); if (d >= 0 && d < 10) { const a = (1 - d / 10) * 14; dx += Math.sin(d * 2.7) * a; dy += Math.cos(d * 3.1) * a; } }
  return <AbsoluteFill style={{transform: `translate(${dx}px,${dy}px)`}}>{children}</AbsoluteFill>;
};

// زجاج غامق
export const GlassD: React.FC<{w?: number; pad?: string; children: React.ReactNode; glow?: string; r?: number; style?: React.CSSProperties}> = ({w, pad = '24px 32px', children, glow, r = 34, style}) => (
  <div style={{width: w, padding: pad, borderRadius: r, direction: 'rtl', background: 'linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.04))', backdropFilter: 'blur(22px)',
    border: `2px solid ${glow ?? 'rgba(255,230,170,.38)'}`, boxShadow: `0 30px 70px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.25)${glow ? `, 0 0 60px ${glow}66` : ''}`, color: '#fff', ...style}}>{children}</div>
);
// عنوان بيضرب: كبير، بيدخل من حجم أكبر مع تمويه
export const Slam: React.FC<{at: number; out?: number; size?: number; gold?: boolean; children: React.ReactNode}> = ({at, out = 9999, size = 120, gold, children}) => {
  const f = useCurrentFrame(); const k = spr(f, F(at), 12, 260); const o = lerp(f, F(out), F(out) + 8);
  if (k < 0.01 || o >= 1) return null;
  return <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: size, lineHeight: 1.15, textAlign: 'center', direction: 'rtl', whiteSpace: 'nowrap',
    transform: `scale(${1.6 - 0.6 * Math.min(1, k)})`, opacity: Math.min(1, k * 2) * (1 - o), filter: `blur(${Math.max(0, 1 - k) * 12}px)`,
    ...(gold ? goldTxt : {color: '#fff', textShadow: sh})}}>{children}</div>;
};
// صندوق ذهبي مايل (زي الكاروسيل)
export const GoldBox: React.FC<{at: number; size?: number; children: React.ReactNode; c?: string}> = ({at, size = 84, children, c}) => (
  <Pop at={at} from={0.2} rot={-8}><div style={{display: 'inline-block', fontFamily: 'Cairo', fontWeight: 900, fontSize: size, lineHeight: 1.25, padding: '4px 40px 16px', borderRadius: 26, direction: 'rtl', whiteSpace: 'nowrap',
    background: c ?? `linear-gradient(120deg,#FFE9AE,${G2} 50%,${G3})`, color: c ? '#fff' : INK, transform: 'rotate(-2.5deg)',
    boxShadow: `0 0 70px ${c ?? 'rgba(242,196,90,'}${c ? '88' : '.6)'}, 0 24px 50px rgba(0,0,0,.6)`}}>{children}</div></Pop>
);
export const Kick: React.FC<{at: number; en: string; children: React.ReactNode; y?: number}> = ({at, en, children, y = 330}) => (
  <At x={540} y={y}><Pop at={at} y={-30}><div style={{textAlign: 'center'}}>
    <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, letterSpacing: 8, color: G2, ...ltr, textShadow: sh}}>{en}</div>
    <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 76, color: '#fff', textShadow: sh, direction: 'rtl', whiteSpace: 'nowrap'}}>{children}</div>
  </div></Pop></At>
);

const REVIEWS: [string, 'pos' | 'neg' | 'neu'][] = [['الخدمة ممتازة وسريعة 👌', 'pos'], ['تجربة سيئة جدًا ولن أكررها', 'neg'], ['وصل الطلب أمس', 'neu'],
  ['الأكل طيب بس التوصيل تأخر', 'neg'], ['أنصح فيه بقوة 💯', 'pos'], ['ما حدا رد علي 😡', 'neg']];
export const Review: React.FC<{t: string; k?: 'pos' | 'neg' | 'neu' | null; w?: number; size?: number}> = ({t, k, w, size = 36}) => (
  <GlassD w={w} pad="16px 24px" glow={k ? C[k] : undefined} r={26}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <span style={{fontSize: size * 0.85}}>⭐</span><span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: size, flex: 1, whiteSpace: 'nowrap'}}>{t}</span>
      {k ? <span style={{width: 24, height: 24, borderRadius: 12, background: C[k], boxShadow: `0 0 18px ${C[k]}`, flexShrink: 0}} /> : null}
    </div>
  </GlassD>
);

// ── مشهد اختبار: بطاقة وحدة… التقييم فوق، والنتيجة بتطلع تحته ──
export const Test: React.FC<{T: (s: number) => number; bg: string; t: string; k: 'pos' | 'neg' | 'neu'; tAt: number; kAt: number; pAt: number; pct: number; label: string; n: string}> = (p) => {
  const f = useCurrentFrame(); const T = p.T; const on = f >= F(T(p.kAt));
  const n = Math.round(lerp(f, F(T(p.kAt)), F(T(p.pAt)), 0, p.pct, Easing.out(Easing.cubic)));
  const res = spr(f, F(T(p.kAt)), 14, 200);
  return <AbsoluteFill>
    <CineBG src={p.bg} z={[1.1, 1.0]} dim={0.1} />
    <At x={540} y={760}><Pop at={T(p.tAt)} y={50} from={0.85}><GlassD w={900} pad="34px 40px" glow={on ? C[p.k] : undefined}>
      <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, letterSpacing: 6, color: G2, ...ltr, textAlign: 'right'}}>REVIEW {p.n}</div>
      <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 60, marginTop: 8}}>{p.t}</div>
      <div style={{height: on ? 2 : 0, background: 'rgba(255,255,255,.15)', margin: '26px 0'}} />
      {on ? <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: Math.min(1, res * 1.5), transform: `translateY(${(1 - Math.min(1, res)) * 20}px)`}}>
        <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 90, color: C[p.k]}}>{p.label}</span>
        <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 110, color: '#fff', ...ltr}}>{n}%</span>
      </div> : null}
    </GlassD></Pop></At>
  </AbsoluteFill>;
};

export const S21: Record<string, SceneFC> = {
  // ── الخطّاف: جملة وحدة كبيرة… وبعدها حكم واحد ──
  hook: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <CineBG src="hook.jpg" z={[1.15, 1.0]} dur={7.5} />
      <At x={540} y={700}><Slam at={T(0.9)} out={T(4.4)} size={190} gold>بـ4 أسطر</Slam></At>
      <At x={540} y={700}><Pop at={T(4.6)} out={T(6.9)} from={0.6}><Review t="«ما حدا رد علي»" size={54} /></Pop></At>
      <At x={540} y={760}><GoldBox at={T(7.19)} c={C.neg} size={84}>😡 زبون زعلان</GoldBox></At>
      <Hit at={T(0.9)} />
    </AbsoluteFill>;
  },

  // ── التعريف: بطاقة وحدة ──
  intro: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <CineBG src="brain2.jpg" z={[1.08, 1.0]} dur={10} dim={0.1} />
      <At x={540} y={720}><Pop at={T(8.12)} y={60}><GlassD w={880} pad="34px 36px">
        <div style={{display: 'flex', alignItems: 'center', gap: 32}}>
          <Img src={staticFile('avatar.jpg')} style={{width: 200, height: 200, borderRadius: '50%', objectFit: 'cover', border: `5px solid ${G2}`}} />
          <div>
            <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 72, lineHeight: 1.15}}>محمد أبو سعادة</div>
            <Pop at={T(9.99)} y={20}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 38, color: G2, marginTop: 6}}>مهندس ومدرّب ذكاء اصطناعي</div></Pop>
          </div>
        </div>
      </GlassD></Pop></At>
      <At x={540} y={1010}><GoldBox at={T(16.69)} size={64}>اليوم <span style={ltr}>21</span> من <span style={ltr}>30</span></GoldBox></At>
    </AbsoluteFill>;
  },

  // ── نموذج جاهز ──
  hf: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <CineBG src="brain.jpg" z={[1.12, 1.0]} dur={7} dim={0.1} />
      <At x={540} y={760}><Pop at={T(21.0)} y={60}><GlassD w={860} pad="34px 36px">
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 110}}>🤗</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 76, ...ltr}}>Hugging Face</div>
          <Pop at={T(24.0)} y={20}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 44, color: G2, marginTop: 6}}>نموذج جاهز · بيفهم عربي</div></Pop>
        </div>
      </GlassD></Pop></At>
    </AbsoluteFill>;
  },

  pos: ({t0}) => <Test T={(s) => s - t0} bg="laptop.jpg" t="«الخدمة ممتازة وسريعة»" k="pos" tAt={27.6} kAt={30.02} pAt={32.74} pct={99} label="إيجابي" n="01" />,
  neg: ({t0}) => <Test T={(s) => s - t0} bg="phone.jpg" t="«تجربة سيئة جدًا ولن أكررها»" k="neg" tAt={35.3} kAt={38.0} pAt={38.87} pct={96} label="سلبي" n="02" />,
  neu: ({t0}) => <Test T={(s) => s - t0} bg="bubbles.jpg" t="«وصل الطلب أمس»" k="neu" tAt={42.4} kAt={44.15} pAt={44.9} pct={79} label="محايد" n="03" />,

  // ── ألف تعليق: رقم واحد كبير ──
  scale: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const n = Math.round(lerp(f, F(T(49.3)), F(T(51.0)), 0, 1000, Easing.out(Easing.cubic)));
    return <AbsoluteFill>
      <CineBG src="pile.jpg" z={[1.0, 1.12]} dur={5} dim={0.1} />
      <At x={540} y={740}><Pop at={T(49.0)} from={0.6}><GlassD pad="20px 60px" style={{background: 'rgba(10,10,10,.55)'}}><div style={{textAlign: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 230, lineHeight: 1, ...goldTxt, ...ltr}}>{n.toLocaleString('en-US')}</div>
        <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 64, color: '#fff', textShadow: sh, marginTop: 10}}>تعليق… بثواني ⚡</div>
      </div></GlassD></Pop></At>
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: 3 أيقونات بسطر ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const negOn = f >= F(T(61.71));
    const U: [string, string, number][] = [['🛒', 'متجر', 56.11], ['🍽️', 'مطعم', 57.03], ['🏥', 'عيادة', 58.03]];
    return <AbsoluteFill>
      <CineBG src="brain3.jpg" z={[1.1, 1.0]} dur={8} dim={0.1} />
      {U.map(([ic, ar, at], i) => <At key={i} x={210 + i * 330} y={720}><Pop at={T(at)} from={0.5} y={40}><div style={{opacity: negOn ? 0.3 : 1}}><GlassD w={280} pad="30px 10px">
        <div style={{textAlign: 'center'}}><div style={{fontSize: 100}}>{ic}</div><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 52}}>{ar}</div></div></GlassD></div></Pop></At>)}
      <At x={540} y={1000}><GoldBox at={T(61.71)} c={C.neg} size={72}>ابدأ بالسلبي</GoldBox></At>
    </AbsoluteFill>;
  },

  // ── 3 قواعد: وحدة وحدة، والقديمة بتخفت ──
  save: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const R: [React.ReactNode, number][] = [[<>استعمل نموذج مدرّب على العربي</>, 65.65], [<>الثقة تحت <span style={ltr}>80%</span>؟ راجعه بعينك</>, 70.2], [<>«المحايد» مش دايمًا تمام</>, 74.21]];
    const cur = R.reduce((a, [, at], i) => (f >= F(T(at)) ? i : a), -1);
    return <AbsoluteFill>
      <CineBG src="brain.jpg" z={[1.1, 1.0]} dur={15} blur={14} dim={0.1} />
      <At x={540} y={420}><GoldBox at={T(62.59)} size={90}>احفظ 3 قواعد</GoldBox></At>
      {R.map(([t, at], i) => <At key={i} x={540} y={640 + i * 170}><Pop at={T(at)} y={40} from={0.8}><div style={{opacity: i === cur ? 1 : 0.4, transition: 'none'}}><GlassD w={900} pad="22px 30px" glow={i === cur ? 'rgba(242,196,90,.6)' : undefined}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 60, color: G2, ...ltr}}>0{i + 1}</span>
          <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 46}}>{t}</span></div></GlassD></div></Pop></At>)}
    </AbsoluteFill>;
  },

  // ── الدعوة: جملة وحدة + زر ──
  cta: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const click = F(T(82.2)) + 10; const pressed = f > click;
    return <AbsoluteFill>
      <CineBG src="hook.jpg" z={[1.0, 1.1]} dur={5} flip dim={0.1} />
      <At x={540} y={560}><Slam at={T(79.06)} size={120}>بدك الكود؟</Slam></At>
      <At x={540} y={760}><GoldBox at={T(80.33)} size={110}>اكتب «تصنيف»</GoldBox></At>
      <At x={540} y={1020}><Pop at={T(82.2)} from={0.5}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 58, padding: '10px 64px', borderRadius: 60,
        background: pressed ? 'rgba(255,255,255,.12)' : `linear-gradient(120deg,${G1},${G2},${G3})`, color: pressed ? '#fff' : INK, border: `3px solid ${G2}`}}>{pressed ? 'متابَع ✓' : 'تابعني +'}</div></Pop></At>
      <Hit at={T(80.33)} />
    </AbsoluteFill>;
  },

  // ── التوقيع ──
  signature: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{background: 'radial-gradient(700px 500px at 50% 48%,rgba(242,196,90,.18),transparent 70%)'}} />
      <At x={540} y={820}><Slam at={T(83.88)} size={130}>من غزة…</Slam></At>
      <At x={540} y={1000}><Slam at={T(84.47)} size={150} gold>للعالم.</Slam></At>
    </AbsoluteFill>;
  },
  outro: () => <Sign start={6} />,
};
