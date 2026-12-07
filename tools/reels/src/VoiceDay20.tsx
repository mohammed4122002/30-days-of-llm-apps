// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Draw, F, Pop, POSES, RED, SKINS, Say, keyAt, lerp, poseAt} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';
import {Float, GREEN, Glass, GoldBig, Kicker, Lux, SaveBoard, Shine, Stamp} from './storyBeats';

// ريل اليوم 20 (Multi-Agent) — «فريق 3 وكلاء… والنتيجة فضيحة»: باحث ← كاتب ← محرّر على خط إنتاج
// ← «يبدو إنه LangSmith مش معروف» + كلمة صيني ← الباحث بدون أداة بحث ← أعطِ الباحث أداة.

export const KIND20: Record<string, Kind> = {hook: 'paper', intro: 'paper', pipeline: 'paper', topic: 'paper', result: 'paper', why: 'paper', lesson: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const AG: [string, string, string, string][] = [['🔎', 'باحث', 'researcher', '#E3EEF8'], ['✍️', 'كاتب', 'writer', '#FFF1C4'], ['✂️', 'محرّر', 'editor', '#F6E3F3']];

const AgentCard: React.FC<{i: number; glow?: number; tool?: string; empty?: boolean; w?: number}> = ({i, glow = 0, tool, empty, w = 270}) => {
  const [ic, ar, en, bg] = AG[i];
  return <div style={{width: w, background: `linear-gradient(170deg,#fff,${bg})`, border: `5px solid ${INK}`, borderRadius: 30, padding: '20px 14px', textAlign: 'center', boxShadow: `0 20px 40px rgba(70,50,10,.18), 0 0 ${60 * glow}px rgba(232,192,102,${glow})`, position: 'relative'}}>
    <div style={{fontSize: 74}}>{empty ? '❓' : ic}</div><div style={{fontWeight: 900, fontSize: 42, color: INK}}>{ar}</div>
    <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 22, color: '#9C6B1C', letterSpacing: 2}}>{en}</div>
    {tool ? <div style={{position: 'absolute', top: -26, right: -18, background: GREEN, color: '#fff', borderRadius: 999, padding: '6px 16px', fontWeight: 800, fontSize: 26, border: `4px solid ${INK}`, whiteSpace: 'nowrap'}}>{tool}</div> : null}
  </div>;
};
const Row: React.FC<{T: (s: number) => number; at: number[]; y?: number; glow?: number[]; tools?: (string | undefined)[]; empty0?: boolean; line?: number}> = ({T, at, y = 700, glow = [0, 0, 0], tools = [], empty0, line}) => (
  <>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Draw d={`M180 ${y} L900 ${y}`} at={T(line ?? at[1])} dur={0.8} w={10} /></svg>
    {[0, 1, 2].map((i) => <At key={i} x={180 + i * 360} y={y}><Pop at={T(at[i])} from={0.3} y={40}><AgentCard i={i} glow={glow[i]} tool={tools[i]} empty={i === 0 && empty0} /></Pop></At>)}
  </>
);

export const S20: Record<string, SceneFC> = {
  // ── الخطّاف: فريق 3 وكلاء… والنتيجة فضيحة ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE0A6" b="#E6DAFF" />
      <Cam keys={[[0, 1.08, 0, 40], [T(4.7), 1.0, 0, 0], [T(5.4), 1.05, 0, 30]]}>
        <Row T={T} at={[0.65, 1.28, 1.57]} y={560} line={1.6} glow={[0.4, 0.4, 0.4]} />
        <At x={540} y={950}><Pop at={T(2.84)} y={60}><Glass w={700} pad="22px 30px"><div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{background: '#0A66C2', color: '#fff', borderRadius: 10, padding: '2px 12px', fontWeight: 900, fontSize: 34, ...ltr}}>in</span><span style={{fontWeight: 900, fontSize: 40, color: INK}}>بوست لينكدإن</span></div>
          {[0, 1, 2].map((i) => <div key={i} style={{height: 14, borderRadius: 7, background: '#E9E1D2', margin: '16px 0 0', width: `${[90, 76, 84][i]}%`}} />)}</Glass></Pop></At>
        <At x={560} y={1010}><Stamp T={T} at={4.86} c={RED} size={84}>فضيحة 😅</Stamp></At>
      </Cam>
      <Burst at={T(4.9)} x={560} y={1010} c={RED} n={18} r={340} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={20} me={5.67} eng={7.45} series={10.24} daily={11.53} today={14.01} theme="#F3ECF6" stamp="Multi-Agent" />,

  // ── خط إنتاج: باحث ← كاتب ← محرّر ──
  pipeline: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const px = lerp(f, F(T(17.5)), F(T(22.5)), 180, 900, Easing.inOut(Easing.quad));
    const stage = px < 360 ? 0 : px < 720 ? 1 : 2;
    const DOC = ['📋 5 حقائق', '📝 مسودة البوست', '✨ بوست أقوى وأقصر'];
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#DCE7FF" />
      <Kicker T={T} at={15.64} en="THE PIPELINE">خط الإنتاج 🏭</Kicker>
      <Row T={T} at={[15.64, 19.28, 20.92]} y={640} line={15.9} glow={[0, 1, 2].map((i) => i === stage && f >= F(T(17.4)) ? 0.8 : 0)} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect x={80} y={930} width={920} height={40} rx={20} fill="#3a3631" />
        {Array.from({length: 23}).map((_, i) => <circle key={i} cx={100 + ((i * 40 + f * 4) % 920)} cy={950} r={7} fill="#8c8377" />)}
      </svg>
      {f >= F(T(17.46)) ? <At x={px} y={870}><Glass w={330} pad="14px 18px"><div style={{fontWeight: 900, fontSize: 32, color: INK, textAlign: 'center', whiteSpace: 'nowrap'}}>{DOC[stage]}</div></Glass></At> : null}
      <At x={540} y={1110}><Pop at={T(21.96)} from={0.4}><div style={{fontWeight: 800, fontSize: 40, color: '#6b5a3a', direction: 'rtl'}}>المحرّر بيقوّي وبيقصّر ✂️</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── الموضوع: LangSmith ──
  topic: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE2A0" b="#CFE0FF" />
      <Kicker T={T} at={23.36} en="THE TOPIC">الموضوع</Kicker>
      <At x={540} y={720}><Pop at={T(25.06)} from={0.3}><Float><Shine T={T} at={25.5} r={40}><Glass w={760} pad="40px 40px" dark r={40}>
        <div style={{textAlign: 'center'}}><div style={{fontSize: 90}}>🦜🛠️</div><GoldBig size={120}>LangSmith</GoldBig></div></Glass></Shine></Float></Pop></At>
      <At x={540} y={1080}><Pop at={T(27.64)}><div style={{fontWeight: 900, fontSize: 44, color: INK, direction: 'rtl', background: GOLD_LT, borderRadius: 18, padding: '6px 26px'}}>استعملناها أسبوع كامل 📅</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── النتيجة: «يبدو إنه LangSmith مش معروف…» + كلمة صيني ──
  result: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const shake = f >= F(T(37.39)) ? Math.sin(f * 1.6) * 6 : 0; const hl = f >= F(T(32.71));
    return <AbsoluteFill>
      <Lux a="#FFD9CF" b="#FFE6B5" />
      <Kicker T={T} at={29.2} en="THE OUTPUT">النتيجة؟ 👀</Kicker>
      <At x={540} y={760}><Pop at={T(30.9)} y={60}><Glass w={880} pad="30px 34px">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><span style={{fontSize: 44}}>✂️</span><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 28, color: '#9C6B1C', ...ltr}}>editor → final post</span></div>
        <div style={{fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.6, marginTop: 14}}>
          <span style={{background: hl ? 'rgba(255,107,91,.28)' : 'none', borderBottom: hl ? `5px solid ${RED}` : 'none'}}>«يبدو إنه <span style={ltr}>LangSmith</span> مش معروف بشكل واسع»</span>
          {f >= F(T(37.39)) ? <span style={{display: 'inline-block', margin: '0 12px', transform: `translateX(${shake}px) rotate(${shake}deg)`, background: RED, color: '#fff', borderRadius: 12, padding: '0 14px', fontSize: 44}}>中文?!</span> : null}
        </div></Glass></Pop></At>
      <At x={300} y={1100}><Stamp T={T} at={34.12} c={RED} size={44}>✗ معلومة غلط</Stamp></At>
      <At x={780} y={1100}><Stamp T={T} at={37.39} c={RED} size={44} rot={6}>🀄 كلمة صيني!</Stamp></At>
      <Burst at={T(37.4)} x={780} y={760} c={RED} />
    </AbsoluteFill>;
  },

  // ── ليش؟ الباحث ما معه أداة بحث… بيجمع من راسه ──
  why: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#E6DAFF" />
      <Kicker T={T} at={39.71} en="ROOT CAUSE">ليش؟ 🤔</Kicker>
      <At x={540} y={640}><Pop at={T(41.39)} from={0.3}><div style={{transform: `scale(1.3)`}}><AgentCard i={0} empty={f >= F(T(42.4))} /></div></Pop></At>
      <At x={540} y={920}><Pop at={T(42.4)} from={2} d={8}><Glass w={620} pad="12px 24px"><div style={{fontWeight: 900, fontSize: 44, color: RED, textAlign: 'center'}}>🚫🔎 ما معه أداة بحث</div></Glass></Pop></At>
      {[0, 1, 2, 3].map((i) => <At key={i} x={300 + i * 160} y={430 - (i % 2) * 40}><Pop at={T(45.14 + i * 0.12)} from={0.3}><Float seed={i}><div style={{fontSize: 70, fontWeight: 900, color: '#9C6B1C'}}>?</div></Float></Pop></At>)}
      <At x={540} y={1110}><Pop at={T(45.14)}><div style={{fontWeight: 900, fontSize: 46, color: INK, direction: 'rtl'}}>«حقائق» من راسه… وراسه ما بيعرف 🤷</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── الدرس: فريق قوي بدون معلومات صح = غلط مرتّب ← أعطِ الباحث أداة ──
  lesson: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const fixed = f >= F(T(54.42));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b={fixed ? '#DFF3E4' : '#FFD9CF'} />
      <Kicker T={T} at={47.42} en="THE LESSON">الدرس 💡</Kicker>
      <At x={540} y={500}><Pop at={T(49.8)} out={T(52.4)}><div style={{fontWeight: 900, fontSize: 46, color: INK, direction: 'rtl', textAlign: 'center'}}>فريق قوي بدون معلومات صح<br /><span style={{color: RED}}>= غلط… بشكل مرتّب 🎀</span></div></Pop></At>
      <Row T={T} at={[47.6, 47.8, 48.0]} y={760} line={47.6} glow={fixed ? [0.9, 0.9, 0.9] : [0, 0, 0]} tools={[f >= F(T(54.42)) ? '+ 🔎 بحث' : undefined]} />
      <At x={540} y={1090}><Pop at={T(52.51)} y={40}><Glass w={760} pad="14px 26px" dark><div style={{fontWeight: 900, fontSize: 44, color: GOLD_LT, textAlign: 'center', direction: 'rtl'}}>أعطِ الباحث أداة بحث أو ملفات 🔎📁</div></Glass></Pop></At>
      <Burst at={T(54.45)} x={180} y={700} />
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: كل وكيل بدّه أداة أو مصدر ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={56.05} en="BEFORE YOU BUILD A TEAM">وين بتفيدك؟ 📍</Kicker>
      <At x={540} y={500}><Pop at={T(59.65)}><div style={{fontWeight: 800, fontSize: 42, color: '#6b5a3a', direction: 'rtl'}}>تأكد إنه كل وكيل معه 👇</div></Pop></At>
      <Row T={T} at={[57.9, 58.2, 58.5]} y={780} line={58.0} tools={[f >= F(T(60.99)) ? '🔎 بحث' : undefined, f >= F(T(61.83)) ? '📁 ملفات' : undefined, f >= F(T(62.83)) ? '📚 مصدر' : undefined]}
        glow={[60.99, 61.83, 62.83].map((t) => f >= F(T(t)) ? 0.7 : 0)} />
      <At x={540} y={1100}><Stamp T={T} at={63.33} size={50}>كل وكيل: أداة أو مصدر ✓</Stamp></At>
    </AbsoluteFill>;
  },

  save: ({t0}) => <SaveBoard T={(s) => s - t0} title={64.47} saved={80.25} rules={[
    [<>الباحث بدّه بحث أو ملفات</>, 67.03], [<>المحرّر ما بيصلّح معلومات غلط</>, 72.29], [<>اختبر كل وكيل لحاله قبل الفريق</>, 77.72]]} />,

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={80.69} q={81.54} write={83.65} follow={85.57} char={MO} theme="#F3ECF6"
    question={<>بدك تبني فريقك؟ اكتب <span style={{color: '#8F6A1F'}}>«فريق»</span><br />بالتعليقات وببعتلك الكود 👇</>} />,
  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={86.69} b={87.15} />,
  outro: () => <Sign start={6} />,
};
