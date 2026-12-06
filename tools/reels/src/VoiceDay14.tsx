// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {AppHead, At, CARD, CommentBox, Counter, Cursor, DIM, Enter, F, Flash, GREEN, Glass, LINE, MONO, ProfileCard, RED, SaveCard, SignatureSignal, Steps3, Sweep, Typed, lerp} from './signalKit';

// ريل اليوم 14 — الأسلوب الجديد «Signal»: «النموذج الأشهر مش دايمًا الأحسن».
// جدول LangSmith واحد بيكمل من «النتيجة» لـ «أبطأ 6 مرات» (استمرارية زي الريلز الترند).

export const KIND14: Record<string, Kind> = {hook: 'map', intro: 'map', exam: 'map', score: 'map', latency: 'map', race: 'map', users: 'map', steps: 'map', use: 'map',
  save: 'map', cta: 'map', signature: 'map', outro: 'dark'} as any;

const Y = 880;   // مركز المسرح

// ── بطاقة نموذج ──
const ModelCard: React.FC<{name: string; sub: string; star?: boolean; w?: number}> = ({name, sub, star, w = 400}) => (
  <Glass w={w} pad={26}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, direction: 'ltr'}}>
      <div style={{width: 72, height: 72, borderRadius: 18, background: star ? 'linear-gradient(150deg,#FFF1C4,#E8C066 50%,#C9A24B)' : '#26221d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: INK}}>{star ? '★' : '◆'}</div>
      <div><div style={{fontWeight: 800, fontSize: 34, color: '#fff'}}>{name}</div><div style={{fontFamily: MONO, fontSize: 20, color: DIM}}>{sub}</div></div>
    </div>
  </Glass>
);

// ── جدول تجارب LangSmith (بيكمل عبر 3 مشاهد) ──
const Table: React.FC<{t0: number; enter?: boolean}> = ({t0, enter}) => {
  const f = useCurrentFrame(); const T = (s: number) => s - t0;
  const bar = lerp(f, F(T(24.57)), F(T(25.6)));
  const latOpen = lerp(f, F(T(30.39)), F(T(30.39)) + 10);
  const qT = lerp(f, F(T(32.56)), F(T(34.24)), 0, 51, Easing.linear);
  const sT = lerp(f, F(T(32.56)), F(T(36.98)), 0, 290, Easing.in(Easing.quad));
  const rows = [['Qwen2.5-3B-Instruct', qT, f >= F(T(34.24))], ['SmolLM2-1.7B-Instruct', sT, f >= F(T(36.98))]];
  const slow = f >= F(T(38.86));
  const body = <Glass w={940} pad={30} glow={f >= F(T(26.98)) && f < F(T(28.5)) ? 1 - lerp(f, F(T(27.6)), F(T(28.5))) : 0}>
    <AppHead title="LangSmith" badge="Experiments" right="rag-golden-v1" icon={<Logo name="langchain" size={40} />} />
    <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1.25fr 1fr', gap: 18, alignItems: 'center', direction: 'ltr', fontFamily: 'Cairo'}}>
      <span style={{fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: DIM}}>MODEL</span>
      <span style={{fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: DIM}}>CORRECTNESS</span>
      <span style={{fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: latOpen > 0 ? GOLD_LT : '#4a443c', padding: '4px 10px', borderRadius: 8, background: latOpen > 0 ? 'rgba(232,192,102,.12)' : 'transparent', border: latOpen > 0 ? `1.5px solid ${GOLD}` : '1.5px dashed #3a352e', textAlign: 'center'}}>LATENCY ⏱</span>
      {rows.map(([name, t, done], i) => <React.Fragment key={i}>
        <span style={{fontWeight: 800, fontSize: 28, color: '#fff', paddingTop: 22}}>{name}</span>
        <div style={{paddingTop: 22}}>
          <div style={{height: 22, borderRadius: 11, background: '#26221d', overflow: 'hidden'}}><div style={{height: '100%', width: `${bar * 62.5}%`, background: 'linear-gradient(90deg,#C9A24B,#FFF1C4)', borderRadius: 11}} /></div>
          <div style={{fontFamily: MONO, fontSize: 26, color: GOLD_LT, marginTop: 6}}>{bar > 0.98 ? '5 / 8' : `${Math.round(bar * 5)} / 8`}</div>
        </div>
        <div style={{paddingTop: 22, textAlign: 'center', opacity: latOpen, filter: `blur(${(1 - latOpen) * 8}px)`}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: f < F(T(32.56)) ? '#5f584e' : i === 0 ? GREEN : (done ? RED : '#e9e2d4')}}>{f < F(T(32.56)) ? '—' : `${Math.round(t)}s`}</span>
          {i === 1 && slow ? <div style={{marginTop: 6, display: 'inline-block', fontWeight: 800, fontSize: 24, color: INK, background: RED, borderRadius: 99, padding: '0 14px', transform: `scale(${Math.min(1, lerp(f, F(T(38.86)), F(T(38.86)) + 8, 0.4, 1))})`}}>5.7× أبطأ</div> : null}
        </div>
      </React.Fragment>)}
    </div>
    {f >= F(T(26.98)) && f < F(T(32.4)) ? <div style={{position: 'absolute', right: 36, top: -26, fontFamily: MONO, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: INK, background: 'linear-gradient(150deg,#FFF1C4,#E8C066)', borderRadius: 12, padding: '4px 18px', transform: `rotate(4deg) scale(${lerp(f, F(T(26.98)), F(T(26.98)) + 8, 1.6, 1)})`}}>DRAW</div> : null}
    <Sweep at={T(24.6)} w={940} h={420} />
  </Glass>;
  return <At x={540} y={Y}><div style={{position: 'relative'}}>{enter ? <Enter at={0.05}>{body}</Enter> : body}</div></At>;
};

export const S14: Record<string, SceneFC> = {
  // ── الخطّاف: الأشهر مش دايمًا الأحسن ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const hit = lerp(f, F(T(2.4)), F(T(2.75)), 0, 1, Easing.in(Easing.cubic));
    const back = lerp(f, F(T(2.75)), F(T(3.3)), 0, 1, Easing.out(Easing.back(2)));
    const dx = 300 - 120 * hit + 40 * back;
    return <AbsoluteFill>
      <At x={540 - dx} y={Y - 60}><Enter at={0.05} y={0}><div style={{transform: `rotate(${-6 + 4 * hit}deg)`}}><ModelCard name="Model A" sub="★ الأشهر · 10M users" star /></div></Enter></At>
      <At x={540 + dx} y={Y + 60}><Enter at={T(1.3)} y={0}><div style={{transform: `rotate(${6 - 4 * hit}deg)`}}><ModelCard name="Model B" sub="أقل شهرة" /></div></Enter></At>
      <At x={540} y={Y + 300}><Enter at={T(4.18)}><Glass w={560} pad={22} glow={1 - lerp(f, F(T(4.6)), F(T(5.6)))}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl'}}><span style={{fontSize: 44}}>📊</span>
          <div><div style={{fontWeight: 800, fontSize: 34, color: '#fff'}}>الدليل: أرقام حقيقية</div><div style={{fontFamily: MONO, fontSize: 20, color: DIM, direction: 'ltr', textAlign: 'right'}}>LangSmith · Experiments</div></div></div>
      </Glass></Enter></At>
      <Flash at={T(2.72)} y="45%" />
    </AbsoluteFill>;
  },

  // ── التعريف: بطاقة البروفايل + متابعة ──
  intro: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <At x={540} y={Y}><Enter at={0.05}><ProfileCard at={0} followAt={T(9.0)} day={14} me={0} /></Enter></At>
      <Cursor keys={[[T(7.6), 900, 1300], [T(8.8), 380, 905], [T(12), 380, 905], [T(13.5), 760, 1110]]} clicks={[T(9.0)]} />
      <Flash at={T(16.6)} y="55%" />
    </AbsoluteFill>;
  },

  // ── نفس الامتحان ونفس الحَكَم ──
  exam: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const split = lerp(f, F(T(19.7)), F(T(20.4)));
    return <AbsoluteFill>
      <At x={540} y={Y - 130}><Enter at={0.05}><Glass w={560} pad={24}>
        <AppHead title="rag-golden-v1" badge="Dataset" right="8 Q" />
        {Array.from({length: 8}).map((_, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0', opacity: lerp(f, F(T(20.88)) + i * 2, F(T(20.88)) + i * 2 + 6, 0.25, 1), direction: 'ltr'}}>
          <span style={{fontFamily: MONO, fontSize: 20, color: GOLD_LT}}>Q{i + 1}</span><div style={{flex: 1, height: 10, borderRadius: 5, background: '#2b2721', width: `${60 + (i * 31) % 35}%`}} /></div>)}
      </Glass></Enter></At>
      {split > 0 ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M540 1060 Q${540 - 200 * split} 1130 ${540 - 250 * split} 1170`} fill="none" stroke={GOLD_LT} strokeWidth={4} strokeDasharray="10 10" />
        <path d={`M540 1060 Q${540 + 200 * split} 1130 ${540 + 250 * split} 1170`} fill="none" stroke={GOLD_LT} strokeWidth={4} strokeDasharray="10 10" />
      </svg> : null}
      <At x={290} y={1215}><Enter at={T(19.71)}><div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#fff', background: CARD, border: `2px solid ${LINE}`, borderRadius: 16, padding: '10px 18px'}}>Qwen2.5-3B</div></Enter></At>
      <At x={790} y={1215}><Enter at={T(20.1)}><div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#fff', background: CARD, border: `2px solid ${LINE}`, borderRadius: 16, padding: '10px 18px'}}>SmolLM2-1.7B</div></Enter></At>
      <At x={540} y={1215}><Enter at={T(22.46)}><div style={{fontWeight: 800, fontSize: 30, color: INK, background: 'linear-gradient(150deg,#FFF1C4,#E8C066)', borderRadius: 99, padding: '8px 24px'}}>⚖️ نفس الحَكَم</div></Enter></At>
    </AbsoluteFill>;
  },

  score: ({t0}) => <AbsoluteFill><Table t0={t0} enter /><Flash at={26.98 - t0} y="46%" /></AbsoluteFill>,
  latency: ({t0}) => <AbsoluteFill><Table t0={t0} /><Cursor keys={[[28.4 - t0, 980, 1250], [29.9 - t0, 860, 790], [31.6 - t0, 860, 790]]} clicks={[30.39 - t0]} /></AbsoluteFill>,
  race: ({t0}) => <AbsoluteFill><Table t0={t0} /><Flash at={37.0 - t0} y="52%" /><Flash at={39.69 - t0} y="52%" /></AbsoluteFill>,

  // ── بتطبيق حقيقي: الزبون بيستنى… بيسكّر وبيروح ──
  users: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const close = lerp(f, F(T(44.9)), F(T(45.5)), 0, 1, Easing.in(Easing.cubic));
    const secs = Math.min(290, Math.max(0, (f - F(T(42.0))) / 30 * 40));
    return <AbsoluteFill>
      <At x={540} y={Y + 60}><Enter at={0.05}><div style={{transform: `scale(${0.78 - close * 0.5}) translateY(${close * 300}px)`, opacity: 1 - close}}>
        <div style={{width: 430, height: 760, borderRadius: 64, background: '#0d0b09', border: '10px solid #2b2721', padding: 18, boxShadow: '0 50px 100px rgba(0,0,0,.7)'}}>
          <div style={{height: '100%', borderRadius: 46, background: CARD, padding: 22, display: 'flex', flexDirection: 'column', gap: 16, direction: 'rtl'}}>
            <div style={{fontWeight: 800, fontSize: 28, color: '#fff', borderBottom: `1px solid ${LINE}`, paddingBottom: 12}}>🤖 مساعد المتجر</div>
            <div style={{alignSelf: 'flex-start', background: GOLD_LT, color: INK, fontWeight: 800, fontSize: 26, borderRadius: 18, padding: '8px 16px'}}>كم سعر التوصيل؟</div>
            <div style={{alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: 10, background: '#26221d', borderRadius: 18, padding: '10px 18px'}}>
              <div style={{width: 30, height: 30, borderRadius: '50%', border: `4px solid ${GOLD_LT}`, borderTopColor: 'transparent', transform: `rotate(${f * 14}deg)`}} />
              <span style={{fontFamily: MONO, fontSize: 24, color: '#e9e2d4'}}>{secs.toFixed(0)}s…</span></div>
          </div>
        </div>
      </div></Enter></At>
      <At x={540} y={Y + 120}><Enter at={T(45.0)}><div style={{fontWeight: 800, fontSize: 46, color: INK, background: RED, borderRadius: 18, padding: '10px 30px'}}>👋 سكّر وراح</div></Enter></At>
    </AbsoluteFill>;
  },

  steps: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill><At x={540} y={Y}><Steps3 items={[['امتحان ثابت', T(49.6)], ['حَكَم واحد', T(50.95)], ['زر «قارن» بـ LangSmith', T(53.28)]]} /></At></AbsoluteFill>;
  },

  // ── وين بتفيدك: قبل ما تدفع اشتراك… امتحن ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const tested = f >= F(T(60.7));
    return <AbsoluteFill>
      <At x={540} y={Y}><Enter at={0.05}><Glass w={760} pad={34}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', direction: 'rtl'}}>
          <span style={{fontWeight: 800, fontSize: 40, color: '#fff'}}>Model X · Pro</span>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: GOLD_LT, ...ltr}}>$20<span style={{fontSize: 22, color: DIM}}>/mo</span></span></div>
        <div style={{fontSize: 26, color: DIM, marginTop: 8, direction: 'rtl'}}>★ الأشهر · الأسرع · الأذكى (حسب الإعلان)</div>
        <div style={{display: 'flex', gap: 16, marginTop: 30, direction: 'rtl'}}>
          <div style={{flex: 1, textAlign: 'center', fontWeight: 800, fontSize: 32, padding: '14px 0', borderRadius: 16, background: '#26221d', color: '#8c8377', textDecoration: tested ? 'line-through' : 'none'}}>اشترك الآن</div>
          <div style={{flex: 1.3, textAlign: 'center', fontWeight: 800, fontSize: 32, padding: '14px 0', borderRadius: 16, background: 'linear-gradient(150deg,#FFF1C4,#E8C066 50%,#C9A24B)', color: INK, boxShadow: tested ? '0 0 40px rgba(232,192,102,.6)' : 'none'}}>امتحنه أول ✓</div>
        </div>
      </Glass></Enter></At>
      <Cursor keys={[[T(57.0), 900, 1250], [T(58.1), 640, 980], [T(59.4), 640, 980], [T(60.3), 380, 980], [T(62.5), 380, 980]]} clicks={[T(60.45)]} />
      {tested ? <At x={540} y={Y + 230}><Enter at={T(60.8)}><div style={{fontWeight: 800, fontSize: 34, color: '#fff', direction: 'rtl'}}>على <span style={{color: GOLD_LT}}>أسئلة شغلك إنت</span></div></Enter></At> : null}
    </AbsoluteFill>;
  },

  save: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill><At x={540} y={Y}><Enter at={0.05}><SaveCard at={0} rules={['امتحن على أسئلتك إنت، مش على الترند', 'قيس الدقة والوقت مع بعض', 'إذا تعادلوا بالدقة… الوقت بيحسم']} ruleAt={[T(66.61), T(71.44), T(75.02)]} /></Enter></At></AbsoluteFill>;
  },

  cta: ({t0}) => {
    const T = (s: number) => s - t0;
    return <AbsoluteFill><At x={540} y={Y}><Enter at={0.05}><CommentBox at={T(81.9)} word="مقارنة" /></Enter></At><Flash at={T(83.2)} y="60%" /></AbsoluteFill>;
  },

  signature: ({t0}) => <SignatureSignal a={87.24 - t0} b={88.18 - t0} />,
  outro: () => <Sign start={6} />,
};
