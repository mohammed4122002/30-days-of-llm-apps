// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, F, Magnifier, Pop, POSES, RED, SKINS, Say, keyAt, lerp, poseAt} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';
import {Float, GREEN, Glass, GoldBig, Kicker, Lux, SaveBoard, Shine, Stamp, Terminal} from './storyBeats';

// ريل اليوم 16 (أول Agent بأداة) — «أعطيته آلة حاسبة… وغلط!»: الوكيل فهم لحاله إنه بدّه الآلة
// ← بس نسخ 678 بدل 5678 ← 836,652 ✗ مقابل 7,006,652 ✓ ← الأداة ما بتغلط، اللي بيستعملها ← افتح الـ tool call.

export const KIND16: Record<string, Kind> = {hook: 'paper', intro: 'paper', question: 'paper', agent: 'paper', copy: 'paper', result: 'paper', lesson: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const BOT = {seed: 'agent', bot: true};

// آلة حاسبة راقية
const Calc: React.FC<{show: string; glow?: number; w?: number; face?: string}> = ({show, glow = 0, w = 300, face}) => (
  <div style={{width: w, background: 'linear-gradient(160deg,#2a2723,#141210)', borderRadius: 40, padding: 22, border: `3px solid ${GOLD}`, boxShadow: `0 30px 60px rgba(0,0,0,.3), 0 0 ${80 * glow}px rgba(232,192,102,${glow})`}}>
    <div style={{background: '#DDE8C8', borderRadius: 16, padding: '12px 16px', textAlign: 'right', fontFamily: 'monospace', fontWeight: 800, fontSize: w * 0.13, color: '#22301a', direction: 'ltr', minHeight: w * 0.17, whiteSpace: 'nowrap', overflow: 'hidden'}}>{face ?? show}</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginTop: 16}}>
      {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'].map((k) => <div key={k} style={{height: w * 0.15, borderRadius: 14, background: '÷×−+='.includes(k) ? 'linear-gradient(180deg,#F6D98A,#C9973A)' : '#3a3631', color: '÷×−+='.includes(k) ? INK : '#eee', fontWeight: 800, fontSize: w * 0.09, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k}</div>)}
    </div></div>
);

export const S16: Record<string, SceneFC> = {
  // ── الخطّاف: أعطيته آلة حاسبة… وغلط ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE0A6" b="#D8E6FF" />
      <Cam keys={[[0, 1.1, 0, 60], [T(2.3), 1.0, 0, 0], [T(3.1), 1.05, 0, 0]]}>
        <At x={540} y={330}><Pop at={T(0.05)} y={-50}><Glass w={760} pad="20px 28px"><div style={{display: 'flex', justifyContent: 'flex-start'}}>
          <span style={{background: INK, color: '#fff', borderRadius: 26, padding: '12px 26px', fontSize: 44, fontWeight: 800, ...ltr}}>1234 × 5678 = ?</span></div></Glass></Pop></At>
        <At x={760} y={820}><Pop at={T(0.7)} rot={8}><Float><Calc show={f >= F(T(1.7)) ? '836652' : '1234×678'} glow={f >= F(T(0.9)) && f < F(T(2.3)) ? 0.7 : 0} /></Float></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={300} y={1250} s={0.62} mood={keyAt(f, [[0, 'smug'], [T(2.4), 'shock']])} botEyes={keyAt(f, [[0, 'happy'], [T(2.4), 'x']])} pose={poseAt(f, [[0, 'present'], [T(2.4), 'facepalm']])} />
        </svg>
        <At x={560} y={1080}><Stamp T={T} at={2.4} c={RED} size={84}>✗ وغلط!</Stamp></At>
      </Cam>
      <Burst at={T(2.45)} x={560} y={1080} c={RED} n={18} r={340} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={16} me={3.33} eng={6.44} series={9.03} daily={10.68} today={13.25} theme="#F6EEDC" stamp="أول Agent" />,

  // ── السؤال: 1234 × 5678 ──
  question: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#E6DAFF" />
      <Cam keys={[[0, 1.0, 0, 0], [T(21.5), 1.08, 0, 30]]}>
        <Kicker T={T} at={15.76} en="THE QUESTION">السؤال 🤔</Kicker>
        <At x={540} y={560}><Pop at={T(17.07)} from={0.3} y={40}><GoldBig size={210}>1,234</GoldBig></Pop></At>
        <At x={540} y={790}><Pop at={T(18.78)} from={3} d={7}><GoldBig size={170} c={INK}>×</GoldBig></Pop></At>
        <At x={540} y={1020}><Pop at={T(19.98)} from={0.3} y={40}><GoldBig size={210}>5,678</GoldBig></Pop></At>
        <At x={540} y={1210}><Pop at={T(20.9)} from={0.4}><div style={{fontWeight: 900, fontSize: 90, color: '#9C6B1C', ...ltr}}>= ?</div></Pop></At>
      </Cam>
      <Burst at={T(18.8)} x={540} y={790} />
    </AbsoluteFill>;
  },

  // ── الوكيل قرر لحاله يستعمل الآلة ──
  agent: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const lit = lerp(f, F(T(26.4)), F(T(27.2)), 0, 1);
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Cam keys={[[0, 1.04, 0, 20], [T(26.4), 1.0, 0, 0], [T(29.3), 1.05, 0, -20]]}>
        <Kicker T={T} at={22.4} en="TOOL CALLING">قرر لحاله يستعمل أداة</Kicker>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={290} y={1260} s={0.66} mood={keyAt(f, [[0, 'think'], [T(26.4), 'grin']])} botEyes={keyAt(f, [[0, 'search'], [T(26.4), 'happy']])}
            pose={poseAt(f, [[0, 'think'], [T(26.3), 'point']])} />
        </svg>
        <Say x={360} y={560} at={T(25.04)} size={40} think>هاد حساب… بدّي الآلة الحاسبة 🧮</Say>
        <At x={790} y={860}><Pop at={T(26.3)} rot={6} from={0.3}><Float seed={2}><Calc show="" face={lit > 0.5 ? 'READY' : ''} glow={lit * 0.8} w={270} /></Float></Pop></At>
        <At x={540} y={1150}><Pop at={T(29.4)} from={2.2} d={8}><Glass w={560} pad="14px 26px" dark><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 50, color: GOLD_LT, textAlign: 'center', ...ltr}}>🤖 = Agent</div></Glass></Pop></At>
      </Cam>
      <Burst at={T(29.45)} x={540} y={1150} />
    </AbsoluteFill>;
  },

  // ── فتحت شو بعت للآلة… نسخ 678 بدل 5678 ──
  copy: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const red = f >= F(T(34.2)); const miss = f >= F(T(37.36));
    const zoom = lerp(f, F(T(34.0)), F(T(34.6)), 1, 1.12, Easing.out(Easing.back(2)));
    return <AbsoluteFill>
      <Lux a="#FFDCC8" b="#E2E8F5" />
      <Kicker T={T} at={30.11} en="WRONG INPUT">بس لما فتحت شو بعت… 🔍</Kicker>
      <At x={540} y={700}><Pop at={T(31.26)} y={60}><div style={{transform: `scale(${zoom})`}}><Terminal T={T} title="tool_call → calc" minH={280} lines={[
        ['#8c8377', '# Agent → calculator', 31.3],
        ['#e9e2d4', <span>calc(<span style={{color: GOLD_LT}}>{'{'}</span>"expr": <span style={{color: '#fff'}}>"1234 * {miss ? <span style={{color: '#5BD08A', background: 'rgba(91,208,138,.2)', borderRadius: 6, padding: '0 4px'}}>5</span> : null}<span style={{color: red ? '#FF6B5B' : '#fff', background: red ? 'rgba(255,107,91,.18)' : 'none', borderRadius: 6, padding: '0 4px'}}>678</span>"</span><span style={{color: GOLD_LT}}>{'}'}</span>)</span>, 32.0],
        ['#FF6B5B', miss ? '✗ dropped a digit: 5678 → 678' : '', 37.36]]} /></div></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...MO} x={220} y={1290} s={0.6} mood={keyAt(f, [[0, 'think'], [T(34.2), 'shock'], [T(37.4), 'angry']])} pose={POSES.hold} holdR={<Magnifier s={0.75} rot={-30} />} />
      </svg>
      <At x={760} y={1080}><Pop at={T(37.36)} from={2.2} d={8} rot={-5}><Glass w={480} pad="14px 22px"><div style={{fontWeight: 800, fontSize: 42, color: INK, textAlign: 'center'}}>كتب <span style={{color: RED, ...ltr}}>678</span> بدل <span style={{color: GREEN, ...ltr}}>5678</span>!</div></Glass></Pop></At>
      <Burst at={T(34.25)} x={640} y={740} c={RED} />
    </AbsoluteFill>;
  },

  // ── النتيجة: 836,652 ✗ والصح 7,006,652 ──
  result: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const n1 = Math.round(lerp(f, F(T(41.6)), F(T(42.8)), 0, 836652, Easing.out(Easing.cubic)));
    const n2 = Math.round(lerp(f, F(T(45.6)), F(T(46.4)), 0, 7006652, Easing.out(Easing.cubic)));
    const row = (n: number, c: string, mark: string, lbl: string) => <Glass w={880} pad="26px 34px"><div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <span style={{fontWeight: 800, fontSize: 40, color: '#6b5a3a'}}>{lbl}</span><span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 104, color: c, ...ltr}}>{n.toLocaleString('en-US')} {mark}</span></div></Glass>;
    return <AbsoluteFill>
      <Lux a="#FFD9CF" b="#D6F0DE" />
      <Cam keys={[[0, 1.02, 0, 0], [T(45.6), 1.0, 0, 40], [T(46.5), 1.06, 0, 40]]}>
        <Kicker T={T} at={39.67} en="THE RESULT">فطلع الجواب…</Kicker>
        <At x={540} y={620}><Pop at={T(41.6)} x={300}>{row(n1, RED, '✗', 'الوكيل')}</Pop></At>
        <At x={540} y={900}><Pop at={T(45.6)} x={-300}><Shine T={T} at={46.0}>{row(n2, GREEN, '✓', 'الصح')}</Shine></Pop></At>
        <At x={540} y={1140}><Pop at={T(45.9)} from={0.3}><div style={{fontWeight: 900, fontSize: 50, color: INK, direction: 'rtl'}}>فرق أكثر من <span style={{color: RED, ...ltr}}>6</span> ملايين! 😱</div></Pop></At>
      </Cam>
      <Burst at={T(45.8)} x={540} y={900} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── الدرس: الأداة ما بتغلط… اللي بيغلط اللي بيستعملها ──
  lesson: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#DCE7FF" />
      <Kicker T={T} at={46.72} en="THE LESSON">الدرس 💡</Kicker>
      <At x={300} y={680}><Pop at={T(48.36)} rot={-5}><Float><Calc show="1234×5678" face="7006652" w={260} glow={0.4} /></Float></Pop></At>
      <At x={300} y={1010}><Pop at={T(49.0)}><div style={{fontWeight: 900, fontSize: 46, color: GREEN, direction: 'rtl'}}>الأداة ✓</div></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...BOT} x={790} y={1000} s={0.5} flip mood={f >= F(T(50.08)) ? 'sad' : 'neutral'} botEyes={f >= F(T(50.08)) ? 'x' : 'normal'} pose={f >= F(T(50.08)) ? POSES.shrug : POSES.idle} />
      </svg>
      <At x={790} y={1050}><Pop at={T(50.08)}><div style={{fontWeight: 900, fontSize: 40, color: RED, direction: 'rtl', whiteSpace: 'nowrap'}}>اللي بيستعملها ✗</div></Pop></At>
      <At x={540} y={1170}><Pop at={T(53.44)} y={40}><Glass w={860} pad="16px 26px" dark><div style={{display: 'flex', alignItems: 'center', gap: 18, direction: 'rtl'}}>
        <span style={{fontSize: 50}}>🔍</span><span style={{fontWeight: 800, fontSize: 40, color: '#fff'}}>افتح شو بعت الوكيل للأداة</span>
        <span style={{marginRight: 'auto', fontFamily: 'monospace', fontWeight: 800, fontSize: 24, color: INK, background: GOLD_LT, borderRadius: 12, padding: '4px 12px', ...ltr}}>LangSmith Trace</span></div></Glass></Pop></At>
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: حجز، دفع، إيميل… الغلط بالمدخلات ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const bad = f >= F(T(63.47));
    const U: [string, string, string, string, number][] = [['📅', 'حجز', 'date', '"2025-13-40"', 60.48], ['💳', 'دفع', 'amount', '"100" ← بدل 1000', 61.0], ['✉️', 'إيميل', 'to', '"ahmad@gmial.com"', 61.66]];
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={55.55} en="REAL USE CASES">وين بتفيدك؟ 📍</Kicker>
      {U.map(([ic, ar, k, v, at], i) => <At key={i} x={540} y={540 + i * 200}><Pop at={T(at)} x={i % 2 ? -400 : 400}>
        <Glass w={860} pad="18px 26px"><div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <span style={{fontSize: 60}}>{ic}</span><span style={{fontWeight: 900, fontSize: 46, color: INK, width: 130}}>{ar}</span>
          <span style={{marginRight: 'auto', fontFamily: 'monospace', fontWeight: 800, fontSize: 30, color: bad ? RED : INK, background: bad ? 'rgba(255,107,91,.12)' : '#F3EEE4', border: `3px solid ${bad ? RED : '#e5dccb'}`, borderRadius: 12, padding: '6px 14px', ...ltr}}>{k}: {v}</span>
        </div></Glass></Pop></At>)}
      <At x={540} y={1150}><Stamp T={T} at={63.47} c={RED} size={52}>الغلط بالمدخلات… مش بالأداة</Stamp></At>
      <Burst at={T(63.5)} x={540} y={1150} c={RED} />
    </AbsoluteFill>;
  },

  save: ({t0}) => <SaveBoard T={(s) => s - t0} title={65.55} saved={79.3} rules={[
    [<>افتح الـ <span style={ltr}>tool call</span> وشوف المدخلات</>, 68.63], [<>اختبر بأرقام وأسماء طويلة</>, 72.03], [<>النموذج الصغير بينسخ غلط أكثر</>, 75.92]]} />,

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={79.92} q={80.42} write={82.62} follow={84.52} char={MO} theme="#F6EEDC"
    question={<>بدك تبني وكيلك الأول؟ اكتب <span style={{color: '#8F6A1F'}}>«وكيل»</span><br />بالتعليقات وببعتلك الكود 👇</>} />,
  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={87.14} b={87.9} />,
  outro: () => <Sign start={6} />,
};
