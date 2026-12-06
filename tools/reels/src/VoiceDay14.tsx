// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Count, Desk, Draw, F, Magnifier, Mark, NAVY, PaperBG, Plant, Pop, POSES, RED, Room, SKINS, Say, Sticker, Term, WallClock, WindowCity,
  keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';

// ريل اليوم 14 (LangSmith Experiments) — قصة «البطولة والسباق» بأسلوب اليوم 13 (لايت + شخصيات):
// الأشهر بتاجه ومعجبينه ضد منافس عادي ← نفس الامتحان ونفس الحَكَم ← لوحة نتائج «تعادل!» ← عمود الوقت المخفي
// ← سباق 51 ثانية ضد 290 ← الزبونة بتسكّر وبتروح ← 3 خطوات ← قبل ما تدفع اشتراك ← 3 قواعد على لوح ← «مقارنة».

export const KIND14: Record<string, Kind> = {hook: 'paper', intro: 'paper', exam: 'paper', score: 'paper', latency: 'paper', race: 'paper', users: 'paper', steps: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const A = {seed: 'ma', bot: true};                 // Model A (الأشهر)
const B = {seed: 'mb', bot: true};                 // Model B
const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const USER = {seed: 'usr', hair: 'hijab', hijabC: '#3D5A80', skin: SKINS[0], shirt: '#F2CC8F', pants: '#3D405B'};
const GREEN = '#2f8f4e';
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

// تاج ذهبي فوق راس البوت
const Crown: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-60 0 L-50 -60 L-20 -25 L0 -70 L20 -25 L50 -60 L60 0Z" fill={GOLD_LT} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-50} cy={-62} r={7} fill={RED} /><circle cx={0} cy={-72} r={8} fill="#3D5A80" /><circle cx={50} cy={-62} r={7} fill={RED} /><rect x={-60} y={-6} width={120} height={14} rx={5} fill={GOLD} stroke={INK} strokeWidth={4} /></g>
);
// مطرقة الحَكَم
const Gavel: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = -30}) => (
  <g transform={`scale(${s}) rotate(${rot})`}><rect x={-8} y={-10} width={16} height={120} rx={7} fill="#7a4a2a" /><rect x={-50} y={-50} width={100} height={46} rx={14} fill="#8a5a3a" stroke={INK} strokeWidth={4} /><rect x={-56} y={-46} width={12} height={38} rx={4} fill={GOLD} /><rect x={44} y={-46} width={12} height={38} rx={4} fill={GOLD} /></g>
);
// ورقة امتحان صغيرة على الطاولة
const MiniExam: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-4)`}><rect x={-70} y={-90} width={140} height={110} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-52} y={-70 + i * 22} width={i % 2 ? 80 : 104} height={8} rx={4} fill="#E5DCCB" />)}<text x={0} y={-96} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={26} fill={GOLD}>8 Q</text></g>
);
// لوحة نتائج (ملعب)
const Scoreboard: React.FC<{t0: number; showTime: number; at: number}> = ({t0, showTime, at}) => {
  const f = useCurrentFrame(); const T = (s: number) => s - t0;
  const n = Math.min(5, Math.floor(lerp(f, F(T(24.57)), F(T(25.4)), 0, 5.99, Easing.linear)));
  const reveal = lerp(f, F(T(showTime)), F(T(showTime)) + 14, 0, 1, Easing.out(Easing.cubic));
  const qT = Math.round(lerp(f, F(T(32.56)), F(T(34.24)), 0, 51, Easing.linear)); const sT = Math.round(lerp(f, F(T(32.56)), F(T(36.98)), 0, 290, Easing.in(Easing.quad)));
  const row = (name: string, sec: number, i: number) => <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 22px', borderTop: i ? '3px solid #2b2721' : 'none', direction: 'ltr'}}>
    <span style={{width: 56, height: 56, borderRadius: 14, background: i ? '#3D5A80' : GOLD_LT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 32, color: i ? '#fff' : INK}}>{i ? 'B' : 'A'}</span>
    <span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: '#e9e2d4', flex: 1}}>{name}</span>
    <span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 64, color: GOLD_LT, background: '#000', borderRadius: 10, padding: '0 16px', letterSpacing: 4}}>{f >= F(T(24.57)) ? n : 0}/8</span>
    <div style={{width: 210 * reveal, overflow: 'hidden', opacity: reveal}}>
      <span style={{display: 'inline-block', width: 190, textAlign: 'center', fontFamily: 'monospace', fontWeight: 800, fontSize: 56, borderRadius: 10, padding: '0 10px', background: '#000',
        color: f < F(T(32.56)) ? '#555' : i === 0 ? '#5BD08A' : (f >= F(T(36.98)) ? '#FF6B5B' : '#fff')}}>{f < F(T(32.56)) ? '--' : `${sec}s`}</span></div>
  </div>;
  return <Pop at={at} y={-120}><div style={{width: 960, background: '#141210', border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 14px 0 ${GOLD_LT}, 0 30px 70px rgba(40,30,10,.35)`, overflow: 'hidden'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 22px', background: GOLD_LT, direction: 'rtl'}}>
      <span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: INK}}>🏆 لوحة النتائج</span>
      <span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 24, color: INK, direction: 'ltr'}}>LangSmith · Experiments</span></div>
    <div style={{display: 'flex', justifyContent: 'flex-end', gap: 18, padding: '8px 22px 0', direction: 'ltr', fontFamily: 'monospace', fontSize: 20, color: '#8c8377', letterSpacing: 2}}>
      <span style={{width: 190, textAlign: 'center'}}>CORRECT</span>{reveal > 0.05 ? <span style={{width: 190 * reveal, textAlign: 'center', color: GOLD_LT, overflow: 'hidden', whiteSpace: 'nowrap'}}>⏱ TIME</span> : null}</div>
    {row('Qwen2.5-3B', qT, 0)}{row('SmolLM2-1.7B', sT, 1)}
  </div></Pop>;
};

export const S14: Record<string, SceneFC> = {
  // ── الخطّاف: البطل المشهور بتاجه ومعجبينه… مش دايمًا الأحسن. وعندي الدليل ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const crownFall = lerp(f, F(T(2.7)), F(T(3.5)), 0, 1, Easing.in(Easing.quad));
    const fans = [[120, 'A ⭐'], [330, '❤️ A'], [760, '👑'], [960, 'A!']];
    return <AbsoluteFill>
      <Cam keys={[[0, 1.12, 0, 60], [T(2.6), 1.0, 0, 0], [T(4.1), 1.0, 0, 0], [T(5.2), 1.06, 0, 30]]}>
        <Room id="h14" wall="#F3ECF6" floor="#7A2E8E" pattern="stripes" horizon={1250}>
          {[200, 540, 880].map((x, i) => <path key={i} d={`M${x} 160 L${x - 220} 1250 L${x + 220} 1250Z`} fill={`rgba(255,226,150,${0.16 + 0.07 * Math.sin(f / 9 + i)})`} />)}
          <rect x={0} y={1250} width={1080} height={22} fill={GOLD} />
          <rect x={120} y={1160} width={300} height={90} rx={10} fill={GOLD_LT} stroke={INK} strokeWidth={5} /><text x={270} y={1222} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={44} fill={INK}>الأشهر</text>
          <rect x={660} y={1190} width={300} height={60} rx={10} fill="#E5DCCB" stroke={INK} strokeWidth={5} />
          <Char {...A} x={270} y={1160} s={0.8} mood={keyAt(f, [[0, 'smug'], [T(2.7), 'shock']])} botEyes={keyAt(f, [[0, 'happy'], [T(2.7), 'normal']])} pose={poseAt(f, [[0, 'cheer'], [T(2.7), 'shrug']])} />
          <Crown x={270 + crownFall * 120} y={1160 - 0.8 * 790 + crownFall * 500} s={0.9} rot={crownFall * 150} />
          <Char {...B} x={810} y={1190} s={0.72} flip mood="neutral" pose={POSES.hips} />
          {fans.map(([x, t], i) => <g key={i} transform={`translate(${x},${1830 + Math.sin(f / 4 + i) * 10})`}><rect x={-70} y={-120} width={140} height={70} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><text x={0} y={-74} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={32} fill={INK}>{t}</text><rect x={-4} y={-50} width={8} height={60} fill="#8a6a46" /></g>)}
        </Room>
        <At x={540} y={310}><Pop at={T(0.1)} y={-40}><Sticker size={52}>🏆 بطولة النماذج</Sticker></Pop></At>
        <At x={760} y={440}><Pop at={T(1.3)} rot={-8}><Sticker size={40} bg={GOLD_LT}>⭐ 10M مستخدم</Sticker></Pop></At>
        <At x={540} y={1610}><Pop at={T(2.61)} from={2.2} d={9}><div style={{fontWeight: 800, fontSize: 84, color: RED, direction: 'rtl', transform: 'rotate(-4deg)', filter: 'drop-shadow(0 5px 0 #111)', background: 'rgba(255,255,255,.85)', borderRadius: 24, padding: '0 30px'}}>مش دايمًا الأحسن!</div></Pop></At>
        <At x={760} y={600}><Pop at={T(4.18)} y={60} rot={8}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '12px 26px', boxShadow: `8px 9px 0 ${GOLD_LT}`, direction: 'rtl'}}>
          <span style={{fontSize: 56}}>📁</span><div><div style={{fontWeight: 800, fontSize: 42, color: INK}}>الدليل</div><div style={{fontFamily: 'monospace', fontSize: 22, color: '#8F6A1F', ...ltr}}>LangSmith · 2 experiments</div></div></div></Pop></At>
      </Cam>
      <Burst at={T(2.7)} x={540} y={1610} c={RED} n={16} r={320} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={14} me={6.83} eng={8.44} series={11.17} daily={12.71} today={15.9} theme="#F3ECF6" stamp="بطولة النماذج" />,

  // ── نفس الامتحان، ونفس الحَكَم ──
  exam: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const bang = f >= F(T(22.46)) ? Math.max(0, Math.sin((f - F(T(22.46))) / 3)) : 0;
    return <AbsoluteFill>
      <Cam keys={[[0, 1.06, 0, 30], [T(20.8), 1, 0, 0], [T(22.4), 1.05, 0, -30]]}>
        <Room id="ex14" wall="#EEF2F8" floor="#CDB38A" pattern="stripes" horizon={1150}>
          <rect x={300} y={260} width={480} height={190} rx={12} fill="#2f4a3a" stroke="#8a6a46" strokeWidth={12} />
          <text x={540} y={340} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={44} fill="#f3f3e8">امتحان واحد 📝</text>
          <text x={540} y={410} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={30} fill={GOLD_LT}>rag-golden-v1 · 8 Q</text>
          <Char {...JUDGE14} x={540} y={1090} s={0.55} mood="smug" pose={{L: [-128, -292], R: [150, -560 + bang * 80]}} holdR={<Gavel s={0.9} rot={-40 + bang * 30} />} />
          {[230, 850].map((x, i) => <g key={i}>
            <Char {...(i ? B : A)} x={x} y={1330} s={0.62} flip={i === 1} mood={keyAt(f, [[0, 'neutral'], [T(20.9), 'think']])} botEyes={keyAt(f, [[0, 'normal'], [T(20.9), 'dots']])} pose={POSES.type} />
            <Desk x={x} y={1420} w={360} h={220} c="#B08458" /><MiniExam x={x} y={1210} s={0.9} />
          </g>)}
        </Room>
        <At x={230} y={600}><Pop at={T(18.66)} rot={-6}><Sticker size={40} bg={GOLD_LT}>Model A</Sticker></Pop></At>
        <At x={850} y={600}><Pop at={T(19.0)} rot={6}><Sticker size={40}>Model B</Sticker></Pop></At>
        <At x={540} y={1000}><Pop at={T(21.98)} y={30}><Sticker size={40} rot={-2}>⚖️ نفس الحَكَم</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── لوحة النتائج: 5/8 ضد 5/8… تعادل! ──
  score: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.04, 0, 0], [T(26.9), 1.08, 0, 20]]}>
        <At x={540} y={470}><Scoreboard t0={t0} showTime={9999} at={0.05} /></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...A} x={330} y={1250} s={0.42} mood={f > F(T(26.98)) ? 'grin' : 'neutral'} pose={f > F(T(26.98)) ? {L: [-128, -292], R: [215, -470]} : POSES.idle} />
          <Char {...B} x={750} y={1250} s={0.42} flip mood={f > F(T(26.98)) ? 'grin' : 'neutral'} pose={f > F(T(26.98)) ? {L: [-128, -292], R: [215, -470]} : POSES.idle} />
        </svg>
        <At x={540} y={790}><Pop at={T(26.98)} from={2.4} d={8}><div style={{fontWeight: 800, fontSize: 120, ...goldText, filter: 'drop-shadow(0 6px 0 #111)', direction: 'rtl'}}>تعادل! 🤝</div></Pop></At>
      </Cam>
      <Burst at={T(27.0)} x={540} y={790} />
    </AbsoluteFill>;
  },

  // ── بس استنى… افتح عمود الوقت ──
  latency: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={470}><Scoreboard t0={t0} showTime={30.39} at={-1} /></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...MO} x={260} y={1320} s={0.8} mood={keyAt(f, [[0, 'think'], [T(30.39), 'smug']])} pose={poseAt(f, [[0, 'scratch'], [T(29.6), 'point']])} holdL={<Magnifier s={0.6} rot={-20} />} />
      </svg>
      <At x={760} y={880}><Pop at={T(28.52)} rot={-8}><Sticker size={48}>✋ استنى…</Sticker></Pop></At>
      <At x={780} y={1000}><Pop at={T(30.39)} from={0.2} rot={10}><Sticker size={38} bg={GOLD_LT}>⏱ العمود المخفي</Sticker></Pop></At>
    </AbsoluteFill>;
  },

  // ── السباق: 51 ثانية ضد 290 ──
  race: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const pa = lerp(f, F(T(32.56)), F(T(34.24)), 0, 1, Easing.inOut(Easing.cubic)); const pb = lerp(f, F(T(32.56)), F(T(41.5)), 0, 1, Easing.linear);
    const off = (f * 18) % 200;
    return <AbsoluteFill>
      <PaperBG tint="#E8F5EC" />
      <At x={540} y={460}><Scoreboard t0={t0} showTime={-9} at={-1} /></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect x={0} y={820} width={1080} height={460} fill="#D9785B" />
        {[1050, 1270].map((y) => <rect key={y} x={0} y={y - 4} width={1080} height={8} fill="#fff" />)}
        <rect x={0} y={816} width={1080} height={8} fill="#fff" />
        {Array.from({length: 10}).map((_, i) => <rect key={i} x={960} y={820 + i * 46} width={46} height={46} fill={i % 2 ? '#fff' : INK} />)}
        {Array.from({length: 10}).map((_, i) => <rect key={'b' + i} x={1006} y={820 + i * 46} width={46} height={46} fill={i % 2 ? INK : '#fff'} />)}
        <Char {...A} x={90 + pa * 820} y={1040} s={0.42} walk={pa < 1 ? 1.0 : 0} mood={pa >= 1 ? 'grin' : 'happy'} pose={pa >= 1 ? POSES.cheer : {L: [-110 + Math.sin(f) * 60, -360], R: [110 - Math.sin(f) * 60, -360]}} />
        <Char {...B} x={90 + pb * 820} y={1260} s={0.42} walk={0.4} mood="worried" botEyes="dots" pose={{L: [-110 + Math.sin(f / 2) * 40, -340], R: [110 - Math.sin(f / 2) * 40, -340]}} />
        <text x={70} y={1010} fontFamily="Cairo" fontWeight={800} fontSize={36} fill="#fff">A</text><text x={70} y={1230} fontFamily="Cairo" fontWeight={800} fontSize={36} fill="#fff">B</text>
      </svg>
      <At x={830} y={940}><Pop at={T(34.24)} from={0.2} rot={-8}><Sticker size={44} bg="#DFF3E4">🏁 51 ثانية</Sticker></Pop></At>
      <At x={540} y={1180}><Pop at={T(37.0)} from={0.2} rot={6}><Sticker size={44} bg="#FFE3DC">🐢 290 ثانية!</Sticker></Pop></At>
      <At x={540} y={1350}><Pop at={T(38.86)} from={2.2} d={9}><div style={{fontWeight: 800, fontSize: 78, color: RED, direction: 'rtl', filter: 'drop-shadow(0 5px 0 #111)'}}>أبطأ <span style={ltr}>6</span> مرات تقريبًا!</div></Pop></At>
      <Burst at={T(38.9)} x={540} y={1350} c={RED} />
    </AbsoluteFill>;
  },

  // ── بتطبيق حقيقي: الزبونة بتستنى… بتسكّر وبتروح ──
  users: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const leave = f >= F(T(44.9)); const ux = lerp(f, F(T(45.0)), F(T(46.2)), 560, -380, Easing.in(Easing.cubic));
    const sec = Math.round(Math.max(0, (f - F(T(41.9))) / 30 * 45));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.06, 0, 30], [T(44.8), 1, 0, 0]]}>
        <Room id="us14" wall="#F1F4F8" floor="#D9C3A0" pattern="dots" horizon={1150}>
          <WallClock x={830} y={420} s={0.9} speed={18} />
          <Plant x={110} y={1180} s={0.7} />
          <Char {...USER} x={ux} y={1320} s={0.92} flip={leave} walk={leave ? 0.45 : 0} mood={keyAt(f, [[0, 'neutral'], [T(43.6), 'worried'], [T(44.6), 'angry']])}
            pose={leave ? POSES.idle : poseAt(f, [[0, 'read'], [T(44.6), 'facepalm']])}
            holdR={!leave ? <g transform="rotate(-10)"><rect x={-40} y={-80} width={80} height={140} rx={14} fill={INK} /><rect x={-34} y={-72} width={68} height={124} rx={8} fill="#F8F5EE" />
              <circle cx={0} cy={-10} r={18} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="60 60" transform={`rotate(${f * 12} 0 -10)`} /></g> : null} />
        </Room>
        {!leave ? <At x={820} y={690}><Pop at={T(42.0)}><div style={{fontWeight: 800, fontSize: 70, color: RED, ...ltr}}>⏳ {sec}s</div></Pop></At> : null}
        <Say x={330} y={600} at={T(42.2)} until={T(44.8)} size={40}>كم سعر التوصيل؟ 📦</Say>
        <At x={700} y={900}><Pop at={T(44.95)} rot={-8}><Sticker size={54} bg={RED} color="#fff">سكّرت وراحت! 👋</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── الطريقة: 3 خطوات ──
  steps: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const S3: [string, string, string, number][] = [['📝', 'امتحان ثابت', 'نفس الأسئلة دايمًا', 49.6], ['⚖️', 'حَكَم واحد', 'نفس طريقة التصحيح', 50.95], ['🔍', 'زر «قارن»', 'بـ LangSmith', 53.28]];
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <At x={540} y={400}><Pop at={T(46.69)} y={-40}><Sticker size={54}>🛠️ والطريقة؟ <span style={ltr}>3</span> خطوات</Sticker></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Draw d="M540 640 L540 1240" at={T(49.6)} dur={3.8} w={8} /></svg>
      {S3.map(([ic, t, sub, at], i) => <At key={i} x={540} y={680 + i * 250}><Pop at={T(at)} x={i % 2 ? -300 : 300} y={0}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, width: 760, background: i === 2 ? 'linear-gradient(150deg,#FFF1C4,#E8C066)' : '#fff', border: `6px solid ${INK}`, borderRadius: 30, padding: '18px 30px', boxShadow: `10px 12px 0 ${i === 2 ? INK : GOLD_LT}`, direction: 'rtl', transform: `rotate(${(i - 1) * 2}deg)`}}>
          <span style={{width: 90, height: 90, borderRadius: 24, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52}}>{ic}</span>
          <div><div style={{fontWeight: 800, fontSize: 52, color: INK}}>{t}</div><div style={{fontWeight: 800, fontSize: 30, color: '#6b5a3a'}}>{sub}</div></div>
          <span style={{marginRight: 'auto', fontFamily: 'monospace', fontWeight: 800, fontSize: 56, color: i === 2 ? INK : GOLD}}>0{i + 1}</span></div></Pop></At>)}
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: قبل ما تدفع اشتراك… امتحنه على أسئلة شغلك ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const tested = f >= F(T(60.38));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(60.3), 1, 0, 0]]}>
        <Room id="use14" wall="#FDF0E0" floor="#CDB38A" pattern="stripes" horizon={1150}>
          <Char {...MO} x={250} y={1320} s={0.85} mood={keyAt(f, [[0, 'think'], [T(57.55), 'worried'], [T(60.38), 'grin']])} pose={poseAt(f, [[0, 'think'], [T(57.55), 'stop'], [T(60.38), 'read']])}
            holdL={tested ? <g transform="rotate(-8)"><rect x={-50} y={-70} width={100} height={130} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-36} y={-50 + i * 24} width={72} height={8} rx={4} fill={i === 1 ? GOLD_LT : '#E5DCCB'} />)}</g> : null} />
        </Room>
        <At x={700} y={700}><Pop at={T(55.07)} y={60} rot={4}>
          <div style={{width: 520, background: '#fff', border: `6px solid ${INK}`, borderRadius: 30, padding: '22px 28px', boxShadow: `10px 12px 0 ${GOLD_LT}`, direction: 'rtl', textAlign: 'center'}}>
            <div style={{fontWeight: 800, fontSize: 36, color: INK}}>Model X <span style={{color: GOLD}}>Pro ⭐</span></div>
            <div style={{fontWeight: 800, fontSize: 90, color: INK, ...ltr}}>$20<span style={{fontSize: 32, color: '#8c8377'}}>/شهر</span></div>
            <div style={{fontWeight: 800, fontSize: 36, padding: '8px 0', borderRadius: 16, background: tested ? '#eee' : INK, color: tested ? '#aaa' : GOLD_LT, textDecoration: tested ? 'line-through' : 'none'}}>اشترك الآن</div>
          </div></Pop></At>
        <At x={700} y={1070}><Pop at={T(60.38)} from={2.2} d={9} rot={-8}><div style={{border: `9px solid ${GREEN}`, color: GREEN, borderRadius: 22, padding: '0 30px', fontWeight: 800, fontSize: 62, background: 'rgba(255,255,255,.92)', transform: 'rotate(-6deg)', direction: 'rtl'}}>امتحنه أول ✓</div></Pop></At>
        <At x={700} y={1210}><Pop at={T(61.41)} y={30}><Sticker size={40}>على أسئلة <Mark at={T(62.0)}>شغلك إنت</Mark></Sticker></Pop></At>
      </Cam>
      <Burst at={T(60.4)} x={700} y={1070} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── احفظ: 3 قواعد على لوح ──
  save: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const R: [string, number, string][] = [['امتحن على أسئلتك إنت… مش على الترند', 66.61, '#FFF1C4'], ['قيس الدقة والوقت مع بعض', 71.44, '#DFF3E4'], ['إذا تعادلوا بالدقة… الوقت بيحسم', 75.02, '#E3EEF8']];
    const saved = f >= F(T(79.9));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(75), 1, 0, 0], [T(79.8), 1.05, 0, 0]]}>
        <Room id="sv14" wall="#F6EBD6" floor="#CDB38A" pattern="dots" horizon={1250}>
          <rect x={90} y={300} width={900} height={940} rx={18} fill="#C8A27A" stroke="#8a6a46" strokeWidth={16} />
          <g opacity={0.25}>{Array.from({length: 60}).map((_, i) => <circle key={i} cx={110 + random('k' + i) * 860} cy={320 + random('l' + i) * 900} r={3} fill="#6b4c2a" />)}</g>
        </Room>
        <At x={540} y={380}><Pop at={T(63.51)} y={-40}><div style={{fontWeight: 800, fontSize: 54, color: INK, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '4px 30px', direction: 'rtl', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>📌 احفظ هاي القواعد الثلاث</div></Pop></At>
        {R.map(([t, at, bg], i) => <At key={i} x={540 + (i - 1) * 40} y={620 + i * 240}><Pop at={T(at)} y={-80} rot={(i - 1) * 10}>
          <div style={{position: 'relative', width: 760, background: bg, border: `5px solid ${INK}`, borderRadius: 10, padding: '26px 30px 26px 30px', boxShadow: '8px 10px 0 rgba(0,0,0,.25)', direction: 'rtl', transform: `rotate(${(i - 1) * -2.5}deg)`}}>
            <div style={{position: 'absolute', top: -22, left: '50%', width: 36, height: 36, borderRadius: '50%', background: RED, border: `4px solid ${INK}`}} />
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 64, color: GOLD}}>0{i + 1}</span>
              <span style={{fontWeight: 800, fontSize: 44, color: INK, lineHeight: 1.3}}>{t}</span></div></div></Pop></At>)}
        <At x={890} y={1310}><Pop at={T(79.9)} from={0.2}><div style={{fontSize: 90, transform: `scale(${saved ? 1 + 0.08 * Math.sin(f / 4) : 1})`, filter: 'drop-shadow(0 0 16px #E8C066)'}}>🔖</div></Pop></At>
      </Cam>
      <Burst at={T(79.95)} x={890} y={1310} />
    </AbsoluteFill>;
  },

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={80.92} q={81.88} write={84.28} follow={86.2} char={MO} theme="#F3ECF6"
    question={<>بدك الكود؟ اكتب <span style={{color: '#8F6A1F'}}>«مقارنة»</span><br />بالتعليقات وببعتلك ياه 👇</>} />,

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={87.24} b={88.18} />,
  outro: () => <Sign start={6} />,
};
const JUDGE14 = {seed: 'judge', bot: true};
