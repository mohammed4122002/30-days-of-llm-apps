// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Draw, F, Pop, POSES, RED, SKINS, Say, keyAt, lerp, poseAt} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';
import {Float, GREEN, Glass, GoldBig, Kicker, Lux, Node, SaveBoard, Shine, Stamp} from './storyBeats';

// ريل اليوم 17 (LangGraph: خريطة خطوات) — «المراجِع صلّح الغلط بغلط أكبر»: حلّل ← اكتب ← راجع
// ← المراجع لقط إنه الجواب مش دقيق… وكتب RAG = Ranking, Aggregation, Generation ✗ ← الدرس: المراجع بدّه مصدر.

export const KIND17: Record<string, Kind> = {hook: 'paper', intro: 'paper', map: 'paper', flow: 'paper', review: 'paper', wrong: 'paper', lesson: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const REV = {seed: 'rev', bot: true};

// الخريطة: نقاط العقد
const P: [string, string, number, number][] = [['START', '▶', 540, 560], ['analyze', '🔎', 300, 720], ['draft', '✍️', 780, 880], ['review', '🧐', 300, 1040], ['END', '🏁', 540, 1190]];
const MapView: React.FC<{T: (s: number) => number; draw: number[]; lit?: number; dot?: [number, number] | null}> = ({T, draw, lit = -1, dot}) => (
  <>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {P.slice(1).map((p, i) => <Draw key={i} d={`M${P[i][2]} ${P[i][3]} L${p[2]} ${p[3]}`} at={T(draw[i])} dur={0.5} w={10} />)}
      {dot ? <g><circle cx={dot[0]} cy={dot[1]} r={34} fill="rgba(246,217,138,.45)" /><circle cx={dot[0]} cy={dot[1]} r={18} fill={GOLD_LT} stroke={INK} strokeWidth={4} /></g> : null}
    </svg>
    {P.map(([n, ic, x, y], i) => <At key={n} x={x} y={y}><Pop at={T(i ? draw[i - 1] + 0.3 : draw[0] - 0.3)} from={0.3}><Node label={n} icon={ic} on={lit === i ? 1 : 0} /></Pop></At>)}
  </>
);

export const S17: Record<string, SceneFC> = {
  // ── الخطّاف: ورقة «مراجَعة ✓»… والختم بيتشقق ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const crack = f >= F(T(5.58));
    return <AbsoluteFill>
      <Lux a="#FFE0A6" b="#FFD3CB" />
      <Cam keys={[[0, 1.1, 0, 60], [T(3.5), 1.0, 0, 0], [T(5.5), 1.06, 0, 0]]}>
        <At x={560} y={720}><Pop at={T(0.1)} y={80} rot={-3}><Float><Glass w={640} pad="34px 40px">
          <div style={{fontWeight: 900, fontSize: 44, color: INK}}>📄 الإجابة</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{height: 16, borderRadius: 8, background: i === 2 && crack ? 'rgba(255,107,91,.5)' : '#E9E1D2', margin: '22px 0', width: `${[92, 78, 88, 66, 82][i]}%`}} />)}
        </Glass></Float></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...REV} x={880} y={1250} s={0.5} flip glasses mood={keyAt(f, [[0, 'smug'], [T(5.58), 'shock']])} botEyes={keyAt(f, [[0, 'search'], [T(5.58), 'x']])} pose={poseAt(f, [[0, 'present'], [T(5.5), 'facepalm']])} />
        </svg>
        <At x={560} y={900}><div style={{position: 'relative'}}>
          <Stamp T={T} at={3.55} c={crack ? RED : GREEN} size={74}>{crack ? 'مراجَع ✓…؟' : 'مراجَع ✓'}</Stamp>
          {crack ? <svg width={420} height={160} style={{position: 'absolute', left: 40, top: -20}}><path d="M10 80 L90 60 L130 100 L200 40 L250 110 L320 70 L400 90" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></svg> : null}
        </div></At>
        <At x={540} y={1110}><Pop at={T(5.58)} from={2.2} d={8}><div style={{fontWeight: 900, fontSize: 64, color: RED, direction: 'rtl', filter: 'drop-shadow(0 4px 0 #111)'}}>بغلط أكبر! 😅</div></Pop></At>
      </Cam>
      <Burst at={T(5.6)} x={560} y={900} c={RED} n={16} r={320} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={17} me={6.84} eng={8.74} series={11.3} daily={12.74} today={15.24} theme="#F6EEDC" stamp="LangGraph" />,

  // ── الفكرة: بدل جواب وحدة… خريطة: حلّل، اكتب، راجع ──
  map: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const one = f < F(T(20.7));
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#DCE7FF" />
      <Kicker T={T} at={16.74} en="THE IDEA · LANGGRAPH">الفكرة 💡</Kicker>
      {one ? <At x={540} y={800}><Pop at={T(17.6)} out={T(20.6)}><Glass w={700} pad="26px 30px"><div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{fontSize: 70}}>🤖</span><div><div style={{fontWeight: 900, fontSize: 46, color: INK}}>جواب مرة وحدة</div>
        <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 30, color: '#9C6B1C', ...ltr}}>question → answer</div></div></div></Glass></Pop></At> : null}
      {one ? <At x={540} y={1050}><Pop at={T(19.52)}><Stamp T={T} at={19.52} c={RED} size={52}>✗ مخاطرة</Stamp></Pop></At> : null}
      {!one ? <MapView T={T} draw={[21.0, 22.26, 23.07, 23.88]} lit={keyAt(f, [[0, -1], [T(22.26), 1], [T(23.07), 2], [T(23.88), 3]])} /> : null}
    </AbsoluteFill>;
  },

  // ── كل خطوة إلها شغلة… والخريطة بتقرر مين بعد مين ──
  flow: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const k = lerp(f, F(T(24.6)), F(T(29.6)), 0, 4, Easing.inOut(Easing.quad)); const i = Math.min(3, Math.floor(k)), r = k - i;
    const dot: [number, number] = [P[i][2] + (P[i + 1][2] - P[i][2]) * r, P[i][3] + (P[i + 1][3] - P[i][3]) * r];
    const JOB = ['', 'يفهم السؤال', 'يكتب الجواب', 'يراجع الجواب', ''];
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={24.52} en="ONE NODE · ONE JOB">كل خطوة إلها شغلة وحدة</Kicker>
      <MapView T={T} draw={[-9, -9, -9, -9]} lit={Math.round(k)} dot={dot} />
      {[1, 2, 3].map((n) => <At key={n} x={P[n][2] === 300 ? 760 : 320} y={P[n][3]}><Pop at={T(24.6 + n * 1.25)} from={0.5}><div style={{fontWeight: 800, fontSize: 34, color: '#6b5a3a', background: 'rgba(255,255,255,.8)', borderRadius: 14, padding: '4px 16px', direction: 'rtl'}}>← {JOB[n]}</div></Pop></At>)}
    </AbsoluteFill>;
  },

  // ── سألته: شو فايدة الـ RAG؟ المراجع لقط الغلط ──
  review: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#E6DAFF" />
      <Cam keys={[[0, 1.04, 0, 20], [T(34.6), 1.0, 0, 0], [T(36.7), 1.05, 0, 0]]}>
        <At x={600} y={360}><Pop at={T(30.2)} y={-40}><div style={{background: INK, color: '#fff', borderRadius: '30px 30px 6px 30px', padding: '16px 30px', fontWeight: 800, fontSize: 46, direction: 'rtl', boxShadow: '0 16px 30px rgba(0,0,0,.2)'}}>شو فايدة الـ <span style={{color: GOLD_LT, ...ltr}}>RAG</span>؟</div></Pop></At>
        <At x={600} y={720}><Pop at={T(33.74)} y={50}><Shine T={T} at={34.8}><Glass w={760} pad="26px 32px">
          <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 28, color: '#9C6B1C', ...ltr}}>🧐 review node</div>
          <div style={{fontWeight: 900, fontSize: 48, color: INK, marginTop: 10, background: f >= F(T(34.71)) ? 'linear-gradient(transparent 55%, rgba(246,217,138,.8) 55%)' : 'none', display: 'inline'}}>«الجواب السابق مش دقيق…»</div>
          {f >= F(T(36.74)) ? <div style={{fontWeight: 800, fontSize: 40, color: GREEN, marginTop: 16}}>«وأنا رح أصلّحه» 💪</div> : null}
        </Glass></Shine></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...REV} x={250} y={1260} s={0.58} glasses mood={keyAt(f, [[0, 'think'], [T(34.7), 'smug'], [T(36.7), 'grin']])} botEyes={keyAt(f, [[0, 'search'], [T(36.7), 'happy']])}
            pose={poseAt(f, [[0, 'think'], [T(34.6), 'point'], [T(36.7), 'fist']])} />
        </svg>
        <At x={760} y={1110}><Pop at={T(35.0)} rot={-5}><div style={{fontWeight: 900, fontSize: 44, color: GREEN, direction: 'rtl'}}>لقط الغلط ✓</div></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── وبعدين كتب: RAG = Ranking, Aggregation, Generation ✗ ──
  wrong: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const strike = lerp(f, F(T(42.8)), F(T(43.3)), 0, 1);
    const W: [string, string, number, string, number][] = [['R', 'Ranking', 40.32, 'Retrieval', 43.75], ['A', 'Aggregation', 40.76, 'Augmented', 44.81], ['G', 'Generation', 41.84, 'Generation', 45.72]];
    return <AbsoluteFill>
      <Lux a="#FFD9CF" b="#FFE6B5" />
      <Kicker T={T} at={38.85} en="THE BIGGER MISTAKE">وبعدين كتب… 😬</Kicker>
      {W.map(([L, bad, at, good, at2], i) => <At key={i} x={540} y={560 + i * 200}><Pop at={T(at)} x={300}><Glass w={880} pad="18px 30px" dir="ltr"><div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <GoldBig size={100}>{L}</GoldBig>
        <div style={{position: 'relative', fontFamily: 'Cairo', fontWeight: 800, fontSize: 52, color: strike > 0 ? '#b9a98f' : RED}}>{bad}
          <div style={{position: 'absolute', left: 0, top: '52%', height: 8, borderRadius: 4, width: `${strike * 100}%`, background: RED}} /></div>
        <span style={{marginLeft: 'auto', fontFamily: 'Cairo', fontWeight: 900, fontSize: 52, color: GREEN, opacity: f >= F(T(at2)) ? 1 : 0, transform: `scale(${f >= F(T(at2)) ? 1 : 0.6})`}}>{good} ✓</span>
      </div></Glass></Pop></At>)}
      <At x={540} y={1170}><Pop at={T(43.1)} from={0.3}><div style={{fontWeight: 900, fontSize: 46, color: INK, ...ltr}}>Retrieval-Augmented Generation</div></Pop></At>
      <Burst at={T(42.85)} x={540} y={760} c={RED} />
    </AbsoluteFill>;
  },

  // ── الدرس: المراجع بدّه مصدر… بدونه بتلف وبترجع لنفس الغلط ──
  lesson: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const src = f >= F(T(55.55)); const spin = f >= F(T(51.5)) && !src ? (f - F(T(51.5))) * 9 : 0;
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#DCE7FF" />
      <Kicker T={T} at={46.7} en="THE LESSON">المراجِع بدّه مصدر 📚</Kicker>
      <At x={330} y={720}><Pop at={T(47.6)}><Node label="draft" icon="✍️" /></Pop></At>
      <At x={750} y={720}><Pop at={T(47.9)}><Node label="review" icon="🧐" on={src ? 1 : 0} /></Pop></At>
      <At x={540} y={720}><Pop at={T(51.0)} from={0.3}><div style={{fontSize: 90, transform: `rotate(${spin}deg)`, opacity: src ? 0.25 : 1}}>🔁</div></Pop></At>
      <At x={540} y={900}><Pop at={T(52.9)} out={T(55.4)}><div style={{fontWeight: 900, fontSize: 46, color: RED, direction: 'rtl'}}>بدون مصادر: بتلف وبترجع لنفس الغلط</div></Pop></At>
      {src ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Draw d="M750 1000 L750 780" at={T(55.6)} dur={0.4} w={10} /></svg> : null}
      <At x={750} y={1060}><Pop at={T(55.55)} from={2} d={8}><Node label="sources" icon="📚" on={1} c="#DFF3E4" /></Pop></At>
      <Burst at={T(55.6)} x={750} y={1060} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: أي مهمة إلها خطوات ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const U: [string, string, number][] = [['📊', 'تقرير', 62.13], ['✉️', 'رد على إيميل', 62.65], ['📑', 'تلخيص عقد', 64.23]];
    return <AbsoluteFill>
      <Lux a="#FFE6B5" b="#CDEBDD" />
      <Kicker T={T} at={57.16} en="REAL USE CASES">وين بتفيدك؟ 📍</Kicker>
      <At x={540} y={480}><Pop at={T(58.62)}><div style={{fontWeight: 800, fontSize: 40, color: '#6b5a3a', direction: 'rtl'}}>أي مهمة إلها خطوات 👇</div></Pop></At>
      {U.map(([ic, ar, at], i) => <At key={i} x={540} y={640 + i * 200}><Pop at={T(at)} x={i % 2 ? -400 : 400}><Glass w={860} pad="18px 26px"><div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{fontSize: 60}}>{ic}</span><span style={{fontWeight: 900, fontSize: 46, color: INK}}>{ar}</span>
        <span style={{marginRight: 'auto', display: 'flex', gap: 8, fontWeight: 800, fontSize: 26}}>{['حلّل', 'اكتب', 'راجع'].map((s, j) => <span key={j} style={{background: j === 2 ? GOLD_LT : '#F3EEE4', borderRadius: 10, padding: '4px 12px', color: INK}}>{s}</span>)}</span>
      </div></Glass></Pop></At>)}
    </AbsoluteFill>;
  },

  save: ({t0}) => <SaveBoard T={(s) => s - t0} title={65.2} saved={77.3} rules={[
    [<>كل عقدة إلها شغلة وحدة</>, 67.6], [<>المراجِع بدّه مصدر يقارن عليه</>, 70.84], [<>ارسم الخريطة قبل ما تكتب كود</>, 74.67]]} />,

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={77.97} q={78.76} write={80.17} follow={81.99} char={MO} theme="#F6EEDC"
    question={<>بدك الخريطة؟ اكتب <span style={{color: '#8F6A1F'}}>«خريطة»</span><br />بالتعليقات وببعتلك الكود 👇</>} />,
  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={83.68} b={84.05} />,
  outro: () => <Sign start={6} />,
};
