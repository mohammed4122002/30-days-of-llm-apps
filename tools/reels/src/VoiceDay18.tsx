// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Draw, F, Pop, POSES, RED, SKINS, keyAt, lerp, poseAt} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';
import {Float, GREEN, Glass, GoldBig, Kicker, Lux, Node, SaveBoard, Shine, Stamp} from './storyBeats';

// ريل اليوم 18 (Router) — «البوت صار يعرف لحاله وين يدوّر»: مفترق طرق 📁 docs / 💬 general
// ← «مرحبا» ما بدها دليل الموظف ← خطوة route بالأول ← «مرحبا» ← general ← «الإجازة المرضية» ← docs ← 14 يوم.

export const KIND18: Record<string, Kind> = {hook: 'paper', intro: 'paper', why: 'paper', router: 'paper', hello: 'paper', sick: 'paper', result: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const BOT = {seed: 'router', bot: true};
const BLUE = '#3D7BD9';

// مفترق الطرق: من تحت (540,1240) للمفرق (540,860) ثم 📁 docs يسار (250,560) و 💬 general يمين (830,560)
const PT = {base: [540, 1240], fork: [540, 860], docs: [250, 560], gen: [830, 560]};
const along = (k: number, side: 'docs' | 'gen'): [number, number] => {
  const a = PT.base, b = PT.fork, c = PT[side];
  return k < 0.5 ? [a[0] + (b[0] - a[0]) * k * 2, a[1] + (b[1] - a[1]) * k * 2] : [b[0] + (c[0] - b[0]) * (k - 0.5) * 2, b[1] + (c[1] - b[1]) * (k - 0.5) * 2];
};
const Cross: React.FC<{T: (s: number) => number; lit?: 'docs' | 'gen' | null; ball?: [number, number] | null; label?: string; at?: number}> = ({T, lit, ball, label, at = 0}) => {
  const f = useCurrentFrame();
  const sign = (x: number, y: number, ic: string, t: string, on: boolean, c: string) => <At x={x} y={y}><Pop at={T(at)} from={0.4} y={-40}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, background: on ? c : '#fff', color: on ? '#fff' : INK, border: `6px solid ${INK}`, borderRadius: 22, padding: '10px 26px', fontFamily: 'monospace', fontWeight: 800, fontSize: 44,
      boxShadow: on ? `0 0 50px ${c}, 8px 9px 0 ${INK}` : '8px 9px 0 rgba(0,0,0,.2)', transform: `scale(${on ? 1.08 : 1})`}}><span style={{fontSize: 50}}>{ic}</span>{t}</div></Pop></At>;
  return <>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {(['docs', 'gen'] as const).map((s) => <path key={s} d={`M${PT.base[0]} ${PT.base[1]} L${PT.fork[0]} ${PT.fork[1]} L${PT[s][0]} ${PT[s][1] + 60}`} fill="none" stroke={lit === s ? (s === 'docs' ? GOLD_LT : '#B9D4FF') : '#E6DCC9'} strokeWidth={70} strokeLinejoin="round" strokeLinecap="round" />)}
      {(['docs', 'gen'] as const).map((s) => <path key={'d' + s} d={`M${PT.base[0]} ${PT.base[1]} L${PT.fork[0]} ${PT.fork[1]} L${PT[s][0]} ${PT[s][1] + 60}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="26 26" strokeDashoffset={-f * 3} />)}
      {ball ? <g><circle cx={ball[0]} cy={ball[1]} r={48} fill="rgba(246,217,138,.45)" /><circle cx={ball[0]} cy={ball[1]} r={28} fill={GOLD_LT} stroke={INK} strokeWidth={5} /><text x={ball[0]} y={ball[1] + 10} textAnchor="middle" fontSize={28}>❓</text></g> : null}
    </svg>
    {sign(250, 500, '📁', 'docs', lit === 'docs', GOLD)}{sign(830, 500, '💬', 'general', lit === 'gen', BLUE)}
    {label ? <At x={ball ? ball[0] : 540} y={(ball ? ball[1] : 1240) - 90}><div style={{background: INK, color: '#fff', borderRadius: 22, padding: '8px 22px', fontWeight: 800, fontSize: 34, direction: 'rtl', whiteSpace: 'nowrap'}}>{label}</div></At> : null}
  </>;
};

export const S18: Record<string, SceneFC> = {
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const k1 = lerp(f, F(T(1.0)), F(T(3.2)), 0, 1, Easing.inOut(Easing.cubic)), k2 = lerp(f, F(T(4.0)), F(T(5.9)), 0, 1, Easing.inOut(Easing.cubic));
    const second = f >= F(T(4.0));
    return <AbsoluteFill>
      <Lux a="#FFE0A6" b="#CFE0FF" />
      <Cam keys={[[0, 1.1, 0, 80], [T(2.8), 1.0, 0, 0], [T(5.5), 1.03, 0, 0]]}>
        <Cross T={T} at={0.2} lit={second ? (k2 > 0.9 ? 'gen' : null) : (k1 > 0.9 ? 'docs' : null)} ball={second ? along(k2, 'gen') : along(k1, 'docs')} />
        <At x={540} y={1110}><Pop at={T(0.2)} y={40}><div style={{fontWeight: 900, fontSize: 46, color: INK, background: 'rgba(255,255,255,.9)', borderRadius: 20, padding: '6px 24px', direction: 'rtl'}}>🤖 بيعرف لحاله وين يروح</div></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={18} me={6.43} eng={8.43} series={10.79} daily={12.43} today={14.43} theme="#EEF2F8" stamp="Router" />,

  // ── مش كل سؤال بدّه بحث: «مرحبا» والباب بيتسكّر بوجهها ──
  why: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const shut = lerp(f, F(T(22.4)), F(T(22.8)), 0, 1, Easing.in(Easing.cubic));
    const bx = lerp(f, F(T(20.2)), F(T(22.3)), 160, 420, Easing.inOut(Easing.cubic)) - (shut > 0 ? lerp(f, F(T(22.6)), F(T(23.3)), 0, 120, Easing.out(Easing.back(2))) : 0);
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#E6DAFF" />
      <Kicker T={T} at={16.43} en="WHY?">ليش؟ مش كل سؤال بدّه بحث</Kicker>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect x={560} y={500} width={420} height={680} rx={16} fill="#8a6a46" stroke={INK} strokeWidth={8} />
        {Array.from({length: 5}).map((_, r) => Array.from({length: 4}).map((_, c) => <rect key={r + '' + c} x={585 + c * 98} y={530 + r * 128} width={82} height={108} rx={6} fill={['#E8C066', '#E3EEF8', '#DFF3E4', '#F6E3F3'][(r + c) % 4]} stroke={INK} strokeWidth={3} />))}
        <text x={770} y={480} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={38} fill={INK}>📚 دليل الموظف (كل الملفات)</text>
        <g transform={`translate(560,500) scale(${1 - shut * 0.0001},1)`}><rect x={-14} y={0} width={14 + 420 * shut} height={680} fill="#B08458" stroke={INK} strokeWidth={8} /></g>
      </svg>
      <At x={bx} y={840}><Pop at={T(20.11)} from={0.3}><div style={{background: '#fff', border: `6px solid ${INK}`, borderRadius: 30, padding: '14px 26px', fontWeight: 900, fontSize: 44, color: INK, direction: 'rtl', whiteSpace: 'nowrap', boxShadow: `8px 9px 0 ${GOLD_LT}`}}>مرحبا 👋 كيفك؟</div></Pop></At>
      <At x={770} y={1080}><Stamp T={T} at={22.6} c={RED} size={46}>ما بدها دليل الموظف!</Stamp></At>
      <Burst at={T(22.65)} x={770} y={840} c={RED} />
    </AbsoluteFill>;
  },

  // ── خطوة بتصنّف السؤال بالأول = Router ──
  router: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CFE0FF" />
      <Kicker T={T} at={24.07} en="CLASSIFY FIRST">خطوة بالأول بتصنّف السؤال</Kicker>
      <At x={540} y={560}><Pop at={T(24.5)}><Node label="question" icon="❓" /></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Draw d="M540 610 L540 700" at={T(25.0)} dur={0.3} w={10} />
        <Draw d="M540 820 L280 990" at={T(26.95)} dur={0.4} w={10} c={GOLD} />
        <Draw d="M540 820 L800 990" at={T(27.97)} dur={0.4} w={10} c={BLUE} />
      </svg>
      <At x={540} y={760}><Pop at={T(25.28)} from={0.3}><Float><Node label="route" icon="🔀" on={1} /></Float></Pop></At>
      <At x={280} y={1040}><Pop at={T(26.95)} from={2} d={8}><Node label="docs" icon="📁" on={1} /></Pop></At>
      <At x={800} y={1040}><Pop at={T(27.97)} from={2} d={8}><Node label="general" icon="💬" on={1} c="#B9D4FF" /></Pop></At>
      <At x={540} y={1180}><Pop at={T(29.52)} from={2.2} d={8}><Glass w={480} pad="10px 24px" dark><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 52, color: GOLD_LT, textAlign: 'center', ...ltr}}>= Router</div></Glass></Pop></At>
      <Burst at={T(29.55)} x={540} y={1180} />
    </AbsoluteFill>;
  },

  // ── «مرحبا، كيفك؟» ← general ← ردّ بلطف ──
  hello: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const k = lerp(f, F(T(32.4)), F(T(34.6)), 0, 1, Easing.inOut(Easing.cubic));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CFE0FF" />
      <Kicker T={T} at={31.15} en="TEST 1">جرّبت 🧪</Kicker>
      <Cross T={T} at={-1} lit={k > 0.95 ? 'gen' : null} ball={along(k, 'gen')} label="«مرحبا، كيفك؟»" />
      <At x={800} y={330 + 400}><Pop at={T(35.09)} y={30}><div style={{background: BLUE, color: '#fff', borderRadius: '30px 30px 30px 6px', padding: '14px 26px', fontWeight: 900, fontSize: 40, direction: 'rtl', whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(61,123,217,.35)'}}>😊 ردّ بلطف</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── «كم يوم الإجازة المرضية؟» ← docs ← 14 يوم ──
  sick: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const k = lerp(f, F(T(39.4)), F(T(40.7)), 0, 1, Easing.inOut(Easing.cubic)); const open = f >= F(T(40.84));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#DFF3E4" />
      <Kicker T={T} at={36.37} en="TEST 2">وسألته…</Kicker>
      {!open ? <Cross T={T} at={-1} lit={k > 0.95 ? 'docs' : null} ball={along(k, 'docs')} label="«كم يوم الإجازة المرضية؟»" /> : null}
      {open ? <At x={540} y={740}><Pop at={T(40.84)} from={0.4}><Shine T={T} at={42.4}><Glass w={800} pad="28px 34px">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}><span style={{fontSize: 60}}>📘</span><span style={{fontWeight: 900, fontSize: 44, color: INK}}>دليل الموظف</span>
          <span style={{marginRight: 'auto', fontFamily: 'monospace', fontWeight: 800, fontSize: 26, color: '#9C6B1C', ...ltr}}>docs › leave.md</span></div>
        <div style={{marginTop: 20, fontSize: 38, fontWeight: 800, color: '#6b5a3a'}}>الإجازة المرضية: <span style={{background: f >= F(T(42.5)) ? 'rgba(91,208,138,.35)' : 'none', color: INK, borderRadius: 8, padding: '0 8px'}}>14 يوم</span> بالسنة</div>
      </Glass></Shine></Pop></At> : null}
      <At x={540} y={1080}><Stamp T={T} at={42.5} size={80}>14 يوم ✓</Stamp></At>
      <Burst at={T(42.55)} x={540} y={1080} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── أسرع، أرخص، وكل سؤال للمكان الصح ──
  result: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const R: [string, string, string, number][] = [['⚡', 'أسرع', 'FASTER', 44.84], ['💰', 'أرخص', 'CHEAPER', 45.66], ['🎯', 'المكان الصح', 'ON TARGET', 47.56]];
    return <AbsoluteFill>
      <Lux a="#FFE2A0" b="#DFF3E4" />
      <Kicker T={T} at={43.23} en="THE RESULT">النتيجة 🏆</Kicker>
      {R.map(([ic, ar, en, at], i) => <At key={i} x={540} y={580 + i * 210}><Pop at={T(at)} from={0.3} x={i % 2 ? -300 : 300}><Shine T={T} at={at + 0.3}><Glass w={760} pad="20px 30px"><div style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <span style={{fontSize: 74}}>{ic}</span><span style={{fontWeight: 900, fontSize: 60, color: INK}}>{ar}</span>
        <span style={{marginRight: 'auto', fontFamily: 'monospace', fontWeight: 800, fontSize: 26, letterSpacing: 3, color: '#9C6B1C'}}>{en}</span></div></Glass></Shine></Pop></At>)}
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: ما يفتح كل الملفات عشان «مرحبا» ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const cost = Math.round(lerp(f, F(T(53.5)), F(T(55.5)), 0, 1000)); const saved = f >= F(T(57.24));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={48.45} en="REAL USE CASE">وين بتفيدك؟ 📍</Kicker>
      <At x={540} y={520}><Pop at={T(50.62)}><div style={{fontWeight: 900, fontSize: 46, color: INK, direction: 'rtl'}}>🏢 بوت شركتك بيوفّر <span style={{color: '#9C6B1C'}}>وقت</span> و<span style={{color: GREEN}}>فلوس</span></div></Pop></At>
      <At x={540} y={800}><Pop at={T(53.53)} y={40}><Glass w={820} pad="24px 30px"><div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 34px)', gap: 6}}>{Array.from({length: 24}).map((_, i) => <div key={i} style={{width: 34, height: 44, borderRadius: 5, background: i < Math.round(cost / 1000 * 24) && !saved ? '#FFD3CB' : '#F3EEE4', border: `2px solid ${INK}`}} />)}</div>
        <div><div style={{fontWeight: 900, fontSize: 40, color: saved ? '#b9a98f' : RED, textDecoration: saved ? 'line-through' : 'none'}}>يفتح {cost} ملف</div>
          <div style={{fontWeight: 800, fontSize: 34, color: '#6b5a3a'}}>عشان «مرحبا»؟ 🤦</div></div></div></Glass></Pop></At>
      <At x={540} y={1100}><Stamp T={T} at={57.24} size={54}>🔀 Router: ولا ملف ✓</Stamp></At>
      <Burst at={T(57.3)} x={540} y={1100} c={GREEN} />
    </AbsoluteFill>;
  },

  save: ({t0}) => <SaveBoard T={(s) => s - t0} title={58.08} saved={71.9} rules={[
    [<>صنّف السؤال قبل ما تبحث</>, 60.29], [<>خلّي التصنيف كلمة وحدة: <span style={ltr}>docs</span> أو <span style={ltr}>general</span></>, 63.19], [<>راقب الأسئلة اللي بتروح للمكان الغلط</>, 68.06]]} />,

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={72.4} q={72.53} write={73.46} follow={75.09} char={MO} theme="#EEF2F8"
    question={<>بدك الراوتر؟ اكتب <span style={{color: '#8F6A1F'}}>«راوتر»</span><br />بالتعليقات وببعتلك الكود 👇</>} />,
  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={76.97} b={77.85} />,
  outro: () => <Sign start={6} />,
};
