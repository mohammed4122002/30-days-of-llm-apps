// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, F, Pop, RED, SKINS, lerp} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';
import {Float, GREEN, Glass, GoldBig, Kicker, Lux, SaveBoard, Shine, Stamp} from './storyBeats';

// ريل اليوم 21 (تصنيف المشاعر بالعربي من Hugging Face) — «بـ 4 أسطر… بتعرف مين زعلان»:
// سيل تقييمات بتتلوّن ← نموذج جاهز (CAMeLBERT) ← إيجابي 99% ← سلبي 96% ← محايد ← ألف تعليق بثواني ← ابدأ بالسلبي.

export const KIND21: Record<string, Kind> = {hook: 'paper', intro: 'paper', hf: 'paper', pos: 'paper', neg: 'paper', neu: 'paper', scale: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const GREY = '#8c8a86';
const C = {pos: GREEN, neg: RED, neu: GREY};
const REVIEWS: [string, 'pos' | 'neg' | 'neu'][] = [['الخدمة ممتازة وسريعة 👌', 'pos'], ['تجربة سيئة جدًا ولن أكررها', 'neg'], ['وصل الطلب أمس', 'neu'], ['الأكل طيب بس التوصيل تأخر', 'neg'],
  ['أنصح فيه بقوة 💯', 'pos'], ['المنتج متل الوصف', 'neu'], ['ما حدا رد علي 😡', 'neg'], ['تعامل راقي جدًا', 'pos']];

const ReviewCard: React.FC<{t: string; k?: 'pos' | 'neg' | 'neu' | null; w?: number; size?: number}> = ({t, k, w = 560, size = 36}) => (
  <div style={{width: w, background: k ? `linear-gradient(170deg,#fff, ${k === 'pos' ? '#DFF3E4' : k === 'neg' ? '#FFE3DC' : '#EEEDEA'})` : '#fff', border: `5px solid ${k ? C[k] : INK}`, borderRadius: 26, padding: '16px 22px',
    boxShadow: '0 18px 36px rgba(70,50,10,.16)', direction: 'rtl', display: 'flex', alignItems: 'center', gap: 14}}>
    <span style={{fontSize: size * 0.9}}>⭐</span><span style={{fontWeight: 800, fontSize: size, color: INK, flex: 1}}>{t}</span>
    {k ? <span style={{width: 26, height: 26, borderRadius: 13, background: C[k], flexShrink: 0}} /> : null}
  </div>
);
// صندوق تصنيف + عدّاد ثقة
const Verdict: React.FC<{T: (s: number) => number; k: 'pos' | 'neg' | 'neu'; label: string; en: string; at: number; pctAt: number; pct: number}> = ({T, k, label, en, at, pctAt, pct}) => {
  const f = useCurrentFrame(); const n = Math.round(lerp(f, F(T(pctAt)) - 18, F(T(pctAt)), 0, pct, Easing.out(Easing.cubic)));
  return <Pop at={T(at)} from={0.3} y={40}><div style={{width: 640, background: C[k], borderRadius: 36, padding: '26px 34px', color: '#fff', boxShadow: `0 30px 60px ${C[k]}55`, direction: 'rtl', border: `5px solid ${INK}`}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div><div style={{fontWeight: 900, fontSize: 62}}>{label}</div><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, letterSpacing: 4, opacity: 0.85, ...ltr}}>{en}</div></div>
      <div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 96, ...ltr}}>{n}%</div></div>
    <div style={{height: 18, background: 'rgba(255,255,255,.3)', borderRadius: 9, marginTop: 14, overflow: 'hidden'}}><div style={{width: `${n}%`, height: '100%', background: '#fff', borderRadius: 9}} /></div>
  </div></Pop>;
};
const OneReview: React.FC<{T: (s: number) => number; t: string; k: 'pos' | 'neg' | 'neu'; tAt: number; kAt: number; label: string; en: string; pAt: number; pct: number; kick: string; kickAt: number; note?: React.ReactNode}> = (p) => {
  const f = useCurrentFrame(); const T = p.T; const fly = lerp(f, F(T(p.kAt)) - 12, F(T(p.kAt)), 0, 1, Easing.in(Easing.cubic));
  return <AbsoluteFill>
    <Lux a="#FFE6B5" b={p.k === 'pos' ? '#DFF3E4' : p.k === 'neg' ? '#FFD9CF' : '#E8E6E1'} />
    <Kicker T={T} at={p.kickAt} en="TEST">{p.kick}</Kicker>
    <At x={540} y={560 + fly * 180}><Pop at={T(p.tAt)} y={-60}><div style={{transform: `scale(${1 - fly * 0.25})`, opacity: 1 - fly * 0.4}}><ReviewCard t={p.t} k={f >= F(T(p.kAt)) ? p.k : null} w={760} size={46} /></div></Pop></At>
    <At x={540} y={950}><Verdict T={T} k={p.k} label={p.label} en={p.en} at={p.kAt} pctAt={p.pAt} pct={p.pct} /></At>
    {p.note}
    <Burst at={T(p.kAt) + 0.05} x={540} y={950} c={C[p.k]} />
  </AbsoluteFill>;
};

export const S21: Record<string, SceneFC> = {
  // ── الخطّاف: سيل تقييمات… كل وحدة بتاخد لون ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE0A6" b="#DFF3E4" />
      <Cam keys={[[0, 1.06, 0, 30], [T(7.0), 1.0, 0, 0], [T(7.6), 1.06, 0, 20]]}>
        <At x={540} y={300}><Pop at={T(0.15)} y={-40}><Glass w={560} pad="12px 24px" dark><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 40, color: GOLD_LT, textAlign: 'center', ...ltr}}>{'</>'} 4 lines of code</div></Glass></Pop></At>
        {REVIEWS.slice(0, 6).map(([t, k], i) => { const at = 3.4 + i * 0.55; const y = lerp(f, F(T(at)) - 6, F(T(at)) + 10, 330, 480 + i * 120, Easing.out(Easing.cubic));
          return f >= F(T(at)) - 6 ? <At key={i} x={i % 2 ? 620 : 460} y={y}><div style={{transform: `rotate(${i % 2 ? 2 : -2}deg)`}}><ReviewCard t={t} k={f >= F(T(at)) + 8 ? k : null} /></div></At> : null; })}
        <At x={540} y={1210}><Stamp T={T} at={7.19} c={RED} size={60}>😡 عرفت مين زعلان!</Stamp></At>
      </Cam>
      <Burst at={T(7.2)} x={540} y={1210} c={RED} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={21} me={8.12} eng={9.99} series={12.64} daily={14.14} today={16.69} theme="#EAF3EC" stamp="Hugging Face" />,

  // ── من غير تدريب: نموذج جاهز على Hugging Face مدرّب عالعربي ──
  hf: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE2A0" b="#FFF1C4" />
      <Kicker T={T} at={19.45} en="NO TRAINING NEEDED">من غير ما تدرّب ولا نموذج</Kicker>
      <At x={540} y={560}><Pop at={T(20.32)} from={0.4}><div style={{position: 'relative', fontSize: 110}}>🏋️<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 170, color: RED, fontWeight: 900}}>✗</div></div></Pop></At>
      <At x={540} y={880}><Pop at={T(23.54)} y={60}><Shine T={T} at={25.0}><Glass w={800} pad="26px 32px">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, direction: 'ltr'}}><span style={{fontSize: 80}}>🤗</span>
          <div><div style={{fontWeight: 900, fontSize: 46, color: INK}}>Hugging Face</div><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 28, color: '#9C6B1C'}}>CAMeL-Lab / bert-base-arabic-camelbert…-sentiment</div></div></div>
        <div style={{display: 'flex', gap: 10, marginTop: 16, direction: 'ltr'}}>{['🇸🇦 Arabic', 'sentiment', 'ready ✓'].map((c, i) => <span key={c} style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, background: i === 2 ? '#DFF3E4' : '#F3EEE4', borderRadius: 12, padding: '4px 14px', color: i === 2 ? GREEN : INK}}>{c}</span>)}</div>
      </Glass></Shine></Pop></At>
      <At x={540} y={1130}><Stamp T={T} at={24.98} size={50}>مدرّب عالعربي ✓</Stamp></At>
    </AbsoluteFill>;
  },

  pos: ({t0}) => <OneReview T={(s) => s - t0} t="الخدمة ممتازة وسريعة" k="pos" tAt={27.6} kAt={30.02} label="إيجابي 😊" en="POSITIVE" pAt={32.74} pct={99} kick="أول تقييم" kickAt={26.24} />,
  neg: ({t0}) => <OneReview T={(s) => s - t0} t="تجربة سيئة جدًا ولن أكررها" k="neg" tAt={35.3} kAt={38.0} label="سلبي 😡" en="NEGATIVE" pAt={38.87} pct={96} kick="الثاني" kickAt={34.1} />,
  neu: ({t0}) => {
    const T = (s: number) => s - t0;
    return <OneReview T={T} t="وصل الطلب أمس" k="neu" tAt={42.4} kAt={44.15} label="محايد 😐" en="NEUTRAL" pAt={44.9} pct={79} kick="والثالث" kickAt={41.18}
      note={<At x={540} y={1170}><Pop at={T(47.23)}><div style={{fontWeight: 900, fontSize: 44, color: INK, direction: 'rtl'}}>لا مدح 👍 ولا ذم 👎</div></Pop></At>} />;
  },

  // ── ألف تعليق بثواني ──
  scale: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const n = Math.round(lerp(f, F(T(49.3)), F(T(51.0)), 0, 1000, Easing.out(Easing.cubic)));
    const p = lerp(f, F(T(49.3)), F(T(51.0)), 0, 1); const pulse = f >= F(T(52.2)) ? 1 + 0.06 * Math.sin(f / 3) : 1;
    const seg = [[GREEN, 0.55], [RED, 0.25], [GREY, 0.2]]; let acc = 0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#E6DAFF" />
      <Kicker T={T} at={48.8} en="AT SCALE">تخيّل… 🤯</Kicker>
      <At x={540} y={720}><Pop at={T(49.0)} from={0.4}><svg width={460} height={460} viewBox="-230 -230 460 460">
        {seg.map(([c, v], i) => { const a0 = acc * p * Math.PI * 2 - Math.PI / 2; acc += v as number; const a1 = acc * p * Math.PI * 2 - Math.PI / 2; const r = i === 1 ? 190 * pulse : 190;
          return <path key={i} d={`M ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r}`} fill="none" stroke={c as string} strokeWidth={i === 1 && pulse > 1 ? 80 : 64} />; })}
        <text y={10} textAnchor="middle" fontFamily="Cairo" fontWeight={900} fontSize={84} fill={INK}>{n.toLocaleString('en-US')}</text>
        <text y={64} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={34} fill="#6b5a3a">تعليق</text>
      </svg></Pop></At>
      <At x={540} y={1030}><Pop at={T(50.41)}><div style={{fontWeight: 900, fontSize: 50, color: INK, direction: 'rtl'}}>⚡ بثواني</div></Pop></At>
      <At x={540} y={1150}><Stamp T={T} at={52.2} c={RED} size={46}>🔴 هون المشكلة… قبل ما تكبر</Stamp></At>
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: متجر، مطعم، عيادة… ابدأ بالسلبي ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const U: [string, string, number][] = [['🛒', 'متجر', 56.11], ['🍽️', 'مطعم', 57.03], ['🏥', 'عيادة', 58.03]];
    const neg = f >= F(T(61.71));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={54.04} en="REAL USE CASES">وين بتفيدك؟ 📍</Kicker>
      {U.map(([ic, ar, at], i) => <At key={i} x={220 + i * 320} y={560}><Pop at={T(at)} from={0.3} y={40}><Glass w={270} pad="20px 10px"><div style={{textAlign: 'center'}}><div style={{fontSize: 80}}>{ic}</div><div style={{fontWeight: 900, fontSize: 44, color: INK}}>{ar}</div></div></Glass></Pop></At>)}
      <At x={540} y={830}><Pop at={T(58.91)} y={40}><Glass w={860} pad="18px 26px"><div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <span style={{fontWeight: 900, fontSize: 40, color: INK}}>📅 صنّف كل يوم:</span>
        {(['neg', 'neu', 'pos'] as const).map((k) => <span key={k} style={{marginRight: k === 'neg' ? 'auto' : 0, background: C[k], color: '#fff', borderRadius: 14, padding: '6px 18px', fontWeight: 900, fontSize: 32, opacity: neg && k !== 'neg' ? 0.25 : 1, transform: `scale(${neg && k === 'neg' ? 1.2 : 1})`}}>{k === 'neg' ? 'سلبي' : k === 'neu' ? 'محايد' : 'إيجابي'}</span>)}
      </div></Glass></Pop></At>
      <At x={540} y={1110}><Stamp T={T} at={61.71} c={RED} size={58}>ابدأ بالسلبي 🔴</Stamp></At>
      <Burst at={T(61.75)} x={540} y={1110} c={RED} />
    </AbsoluteFill>;
  },

  save: ({t0}) => <SaveBoard T={(s) => s - t0} title={62.59} saved={77.85} rules={[
    [<>استعمل نموذج مدرّب على العربي</>, 65.65], [<>إذا الثقة تحت <span style={ltr}>80%</span> راجعه بعينك</>, 70.2], [<>المحايد مش دايمًا يعني تمام</>, 74.21]]} />,

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={78.21} q={79.06} write={80.33} follow={82.2} char={MO} theme="#EAF3EC"
    question={<>بدك الكود؟ اكتب <span style={{color: '#8F6A1F'}}>«تصنيف»</span><br />بالتعليقات وببعتلك ياه 👇</>} />,
  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={83.88} b={84.47} />,
  outro: () => <Sign start={6} />,
};
