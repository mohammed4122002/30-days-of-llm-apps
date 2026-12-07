// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Draw, F, Pop, POSES, RED, SKINS, WallClock, keyAt, lerp, poseAt} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';
import {Float, GREEN, Glass, Kicker, Lux, Node, SaveBoard, Shine, Stamp, Terminal, useTyped} from './storyBeats';

// ريل اليوم 19 (Human-in-the-loop) — «قبل ما يبعت إيميل باسمك»: إيميل بيطير وبيتجمّد ← وكيل بيبعت للمدير غلط
// ← plan → ⏸ → send ← «تأكيد الموعد»: موافق؟ ← Enter ← تم الإرسال ✅ ← بيتذكر وين وقف (checkpointer).

export const KIND19: Record<string, Kind> = {hook: 'paper', intro: 'paper', danger: 'paper', hitl: 'paper', test: 'paper', send: 'paper', memory: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const BOT = {seed: 'mailer', bot: true};
const BOSS = {seed: 'boss', hair: 'bald', skin: SKINS[1], shirt: '#fff', jacket: '#3D405B', tie: RED, pants: '#2d2d3a', glasses: true, mustache: true};

// ظرف إيميل
const Mail: React.FC<{s?: number; c?: string; label?: string}> = ({s = 1, c = '#fff', label}) => (
  <div style={{position: 'relative', width: 220 * s, height: 150 * s, background: c, border: `${6 * s}px solid ${INK}`, borderRadius: 18 * s, boxShadow: '0 20px 40px rgba(0,0,0,.2)'}}>
    <svg width="100%" height="100%" viewBox="0 0 220 150" style={{position: 'absolute', inset: 0}}><path d="M6 8 L110 86 L214 8" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></svg>
    {label ? <div style={{position: 'absolute', bottom: -48 * s, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontWeight: 800, fontSize: 30 * s, color: INK, direction: 'rtl'}}>{label}</div> : null}
  </div>
);

export const S19: Record<string, SceneFC> = {
  // ── الخطّاف: إيميل بيطير لوحده… وبيتجمّد بالهوا ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const fr = F(T(3.95)); const k = lerp(Math.min(f, fr), F(T(0.4)), fr, 0, 1, Easing.out(Easing.quad));
    const frozen = f >= fr;
    return <AbsoluteFill>
      <Lux a="#FFE0A6" b="#CFE0FF" />
      <Cam keys={[[0, 1.06, 0, 30], [T(3.9), 1.0, 0, 0], [T(4.6), 1.08, 0, 0]]}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><path d={`M160 1150 Q 420 ${700} ${200 + k * 560} ${1150 - k * 520}`} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="14 18" opacity={0.6} /></svg>
        <At x={200 + k * 560} y={1150 - k * 520}><div style={{transform: `rotate(${frozen ? 0 : -12 + k * 10}deg)`, filter: frozen ? 'drop-shadow(0 0 30px #7FC8F8)' : 'none'}}><Mail s={1.1} c={frozen ? '#E3F4FF' : '#fff'} label="إلى: المدير 👔" /></div></At>
        {frozen ? <At x={760} y={420}><Pop at={T(3.95)} from={2.2} d={7}><div style={{fontSize: 110}}>⏸️</div></Pop></At> : null}
        <At x={540} y={1150}><Pop at={T(2.33)}><div style={{fontWeight: 900, fontSize: 50, color: INK, direction: 'rtl', background: 'rgba(255,255,255,.9)', borderRadius: 20, padding: '4px 24px'}}>🤖 بيبعت باسمك؟</div></Pop></At>
      </Cam>
      <Burst at={T(3.97)} x={760} y={630} c="#7FC8F8" />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={19} me={5.28} eng={6.41} series={9.27} daily={10.82} today={13.31} theme="#EEF2F8" stamp="Human-in-the-loop" />,

  // ── وكيل بيبعت لحاله… لحد ما يبعت للمدير غلط ──
  danger: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const fly = (i: number) => lerp(f, F(T(15.9 + i * 0.5)), F(T(16.9 + i * 0.5)), 0, 1, Easing.in(Easing.quad));
    const boom = f >= F(T(20.02));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#FFD3CB" />
      <Cam keys={[[0, 1.02, 0, 0], [T(19.9), 1.0, 0, 0], [T(20.9), 1.08, 120, 40]]}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={260} y={1260} s={0.6} mood={boom ? 'shock' : 'grin'} botEyes={boom ? 'x' : 'happy'} pose={boom ? POSES.facepalm : POSES.cheer} />
          <Char {...BOSS} x={820} y={1260} s={0.62} flip mood={keyAt(f, [[0, 'neutral'], [T(20.02), 'shock'], [T(20.88), 'angry']])} pose={boom ? POSES.read : POSES.idle} />
        </svg>
        {!boom ? [0, 1, 2].map((i) => <At key={i} x={300 + fly(i) * 500} y={700 - fly(i) * 300 + i * 60}><div style={{opacity: 1 - fly(i) * 0.7, transform: `rotate(${-10 + i * 8}deg) scale(${0.6})`}}><Mail /></div></At>) : null}
        <At x={540} y={350}><Pop at={T(17.7)} out={T(19.9)}><div style={{fontWeight: 900, fontSize: 60, color: GREEN, direction: 'rtl'}}>حلو… 😎</div></Pop></At>
        <At x={760} y={600}><Pop at={T(20.02)} from={0.3} y={40}><Glass w={560} pad="20px 26px">
          <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 24, color: '#9C6B1C', ...ltr}}>To: boss@company.com</div>
          <div style={{fontWeight: 800, fontSize: 36, color: INK, marginTop: 8}}>«الاجتماع… <span style={{background: 'rgba(255,107,91,.3)', color: RED}}>بكرا الساعة 3 الفجر</span>» 🙃</div></Glass></Pop></At>
        <At x={760} y={860}><Stamp T={T} at={20.88} c={RED} size={52}>✗ للمدير… وغلط!</Stamp></At>
      </Cam>
      <Burst at={T(20.9)} x={760} y={860} c={RED} />
    </AbsoluteFill>;
  },

  // ── علّمته يوقف قبل الخطوة الخطيرة = Human-in-the-loop ──
  hitl: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={21.22} en="PAUSE BEFORE DANGER">يوقف قبل الخطوة الخطيرة</Kicker>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Draw d="M180 640 L900 640" at={T(22.0)} dur={0.8} w={10} /></svg>
      <At x={200} y={640}><Pop at={T(21.4)}><Node label="plan" icon="📝" /></Pop></At>
      <At x={540} y={640}><Pop at={T(22.14)} from={2.2} d={8}><div style={{width: 150, height: 150, background: RED, clipPath: 'polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 64, boxShadow: '0 0 40px rgba(255,107,91,.6)'}}>⏸</div></Pop></At>
      <At x={880} y={640}><Pop at={T(22.75)}><Node label="send" icon="📤" on={0} /></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...MO} x={540} y={1250} s={0.55} mood={keyAt(f, [[0, 'think'], [T(25.2), 'smug']])} pose={poseAt(f, [[0, 'idle'], [T(24.2), 'stop'], [T(25.4), {L: [-128, -292], R: [190, -560]}]])} />
      </svg>
      <At x={790} y={900}><Pop at={T(25.22)} rot={-5}><div style={{fontWeight: 900, fontSize: 48, color: GREEN, direction: 'rtl'}}>👍 أوافق؟</div></Pop></At>
      <At x={540} y={1150}><Pop at={T(27.22)} from={2.2} d={8}><Glass w={760} pad="10px 24px" dark><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 46, color: GOLD_LT, textAlign: 'center', ...ltr}}>Human-in-the-loop 🙋</div></Glass></Pop></At>
      <Burst at={T(27.25)} x={540} y={1150} />
    </AbsoluteFill>;
  },

  // ── جرّبت: «تأكيد الموعد»… موافق؟ ──
  test: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0; const ty = useTyped(T);
    const blink = f >= F(T(34.22)) && Math.floor(f / 8) % 2 === 0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#DCE7FF" />
      <Kicker T={T} at={28.22} en="LIVE TEST">جرّبت 🧪</Kicker>
      <At x={540} y={760}><Pop at={T(29.0)} y={60}><Terminal T={T} title="python day-19/app.py" minH={420} lines={[
        ['#8c8377', '$ task: confirm_appointment', 29.2],
        ['#e9e2d4', <>المهمة: {ty('«تأكيد الموعد»', 30.2, 31.3)}</>, 30.2, true],
        ['#5BD08A', <>✉️ {ty('جهّزت الإيميل: «بأكّد موعدنا يوم الأحد الساعة 10»', 32.95, 34.1)}</>, 32.95, true],
        [GOLD_LT, <span style={{opacity: blink ? 1 : 0.35}}>⏸ سأرسل الإيميل… موافق؟ (y/n) ▌</span>, 34.22, true]]} /></Pop></At>
      <At x={540} y={1160}><Pop at={T(36.37)} from={2.2} d={8}><div style={{fontWeight: 900, fontSize: 80, color: INK, direction: 'rtl'}}>موافق؟ 🤔</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── ضغطت Enter… تم الإرسال ✅ ──
  send: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const press = f >= F(T(37.68)) && f < F(T(38.1)); const k = lerp(f, F(T(38.6)), F(T(39.6)), 0, 1, Easing.in(Easing.quad));
    return <AbsoluteFill>
      <Lux a="#FFE2A0" b="#DFF3E4" />
      <At x={540} y={560}><Pop at={T(37.0)} from={0.4}><div style={{width: 360, height: 150, borderRadius: 30, background: 'linear-gradient(180deg,#fff,#E9E1D2)', border: `6px solid ${INK}`, boxShadow: press ? `0 2px 0 ${INK}` : `0 16px 0 ${INK}`, transform: `translateY(${press ? 14 : 0}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 900, fontSize: 64, color: INK}}>Enter ⏎</div></Pop></At>
      <At x={540 + k * 300} y={880 - k * 420}><div style={{opacity: 1 - k * 0.6, transform: `rotate(${-k * 20}deg) scale(${1 - k * 0.4})`}}><Mail s={1.1} label={k < 0.1 ? 'تأكيد الموعد' : ''} /></div></At>
      <At x={540} y={1090}><Stamp T={T} at={39.4} size={74}>تم الإرسال ✅</Stamp></At>
      <Burst at={T(39.45)} x={540} y={1090} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── والسر: بيتذكر وين وقف حتى بعد ساعة ──
  memory: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#E6DAFF" />
      <Kicker T={T} at={40.82} en="CHECKPOINTER">السر: بيتذكر وين وقف 🧠</Kicker>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><WallClock x={800} y={620} s={1.3} speed={40} /></svg>
      <At x={300} y={620}><Pop at={T(41.5)}><Glass w={380} pad="20px 24px"><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 30, color: INK, ...ltr}}>💾 checkpoint<br /><span style={{color: '#9C6B1C'}}>step: ⏸ approve</span></div></Glass></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...BOT} x={540} y={1260} s={0.55} mood="smug" botEyes={f >= F(T(45.0)) ? 'happy' : 'normal'} pose={POSES.cross} />
      </svg>
      <At x={790} y={950}><Pop at={T(45.32)} from={2} d={8}><div style={{fontWeight: 900, fontSize: 46, color: INK, direction: 'rtl', background: GOLD_LT, borderRadius: 18, padding: '4px 22px'}}>⏰ بعد ساعة… لسا هون!</div></Pop></At>
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: أي خطوة ما بترجع ← استأذن ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const U: [string, string, number][] = [['💳', 'دفع', 49.56], ['🗑️', 'حذف', 50.38], ['✉️', 'إيميل لزبون', 51.55]];
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={45.76} en="REAL USE CASES">وين بتفيدك؟ 📍</Kicker>
      <At x={540} y={490}><Pop at={T(47.52)}><div style={{fontWeight: 800, fontSize: 42, color: '#6b5a3a', direction: 'rtl'}}>أي خطوة ما بترجع 👇</div></Pop></At>
      {U.map(([ic, ar, at], i) => <At key={i} x={540} y={650 + i * 190}><Pop at={T(at)} x={i % 2 ? -400 : 400}><Glass w={820} pad="18px 26px"><div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{fontSize: 60}}>{ic}</span><span style={{fontWeight: 900, fontSize: 48, color: INK}}>{ar}</span>
        <span style={{marginRight: 'auto', fontWeight: 900, fontSize: 34, color: f >= F(T(54.22)) ? '#fff' : '#b9a98f', background: f >= F(T(54.22)) ? GREEN : '#F3EEE4', borderRadius: 14, padding: '6px 18px'}}>✋ موافق؟</span></div></Glass></Pop></At>)}
      <At x={540} y={1160}><Stamp T={T} at={54.22} size={54}>خلّي الوكيل يستأذنك قبلها</Stamp></At>
      <Burst at={T(54.25)} x={540} y={1160} c={GREEN} />
    </AbsoluteFill>;
  },

  save: ({t0}) => <SaveBoard T={(s) => s - t0} title={55.63} saved={73.4} rules={[
    [<>حط إيقاف قبل الخطوات اللي ما بترجع</>, 58.91], [<>استعمل <span style={ltr}>checkpointer</span> عشان يتذكر وين وقف</>, 63.95], [<>خلّيه يعرضلك شو رح يعمل قبل ما توافق</>, 68.25]]} />,

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={74.02} q={74.3} write={75.23} follow={77.59} char={MO} theme="#EEF2F8"
    question={<>بدك الكود؟ اكتب <span style={{color: '#8F6A1F'}}>«إذن»</span><br />بالتعليقات وببعتلك ياه 👇</>} />,
  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={79.85} b={80.17} />,
  outro: () => <Sign start={6} />,
};
