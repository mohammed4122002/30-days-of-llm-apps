// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Chair, Char, Count, Desk, Draw, F, Laptop, Magnifier, Mark, Monitor, Mug, PaperBG, Plant, Pop, POSES, RED, Room, SKINS, Say, Shelf, Sticker, Term, Term2,
  Trophy, WallClock, WindowCity, keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';

// ريل اليوم 8 (RAG: جاوب من الدليل وبس، وإلا «ما بعرف») — نسخة القصص اللايت:
// البوت الصادق، الطالب اللي ما درس، بوت الـ HR والـ40 يوم، الجواب بالصيني، ومنتج مش لعبة.

export const KIND8L: Record<string, Kind> = {hook: 'paper', intro: 'paper', hallu: 'paper', forty: 'paper', rag: 'paper', code: 'paper', chinese: 'paper', result: 'paper',
  tips: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const BOT = {seed: 'bot', bot: true};
const EMP = {seed: 'emp', hair: 'curly', hairC: '#3b2414', skin: SKINS[1], shirt: '#81B29A', pants: '#2d3a55', badge: true};
const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const BOSS = {seed: 'boss', hair: 'bald', hairC: '#9a8f80', glasses: true, mustache: true, skin: SKINS[1], shirt: '#fff', jacket: '#2E3B55', tie: RED, pants: '#2E3B55'};
const STU = {seed: 'stu', hair: 'side', hairC: '#2b1d14', skin: SKINS[2], shirt: '#F2CC8F', pants: '#3D405B'};
const GREEN = '#2f8f4e';
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

// صفحة من دليل الموظف
const Handbook: React.FC<{hl?: number; hlAt?: number; w?: number; rows?: [string, string][]}> = ({hl = -1, hlAt = 0, w = 640, rows = [['الإجازة السنوية', 'يستحق الموظف إجازة سنوية مدتها واحد وعشرون يومًا مدفوعة الأجر…'], ['ساعات العمل', 'يبدأ الدوام الساعة الثامنة صباحًا…']]}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(hlAt), F(hlAt) + 12);
  return <div style={{width: w, background: '#fff', border: `5px solid ${INK}`, borderRadius: 20, overflow: 'hidden', boxShadow: `10px 12px 0 ${GOLD_LT}, 0 30px 60px rgba(40,30,10,.2)`}}>
    <div style={{background: '#3D5A80', color: '#fff', fontWeight: 800, fontSize: 32, padding: '8px 22px', direction: 'rtl'}}>📘 دليل الموظف</div>
    <div style={{padding: '16px 24px', direction: 'rtl'}}>
      {rows.map(([t, b], i) => <div key={i} style={{marginBottom: 12}}>
        <div style={{fontWeight: 800, fontSize: 30, color: INK}}>{t}</div>
        <div style={{position: 'relative', fontSize: 26, color: '#333', lineHeight: 1.5}}>{i === hl ? <span style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${k * 100}%`, background: 'rgba(232,192,102,.55)', borderRadius: 6}} /> : null}<span style={{position: 'relative'}}>{b}</span></div>
      </div>)}
    </div>
  </div>;
};
// بطاقة تعليمات
const Rules: React.FC<{addAt?: number; w?: number}> = ({addAt = 9999, w = 860}) => {
  const f = useCurrentFrame(); const add = f >= F(addAt); const k = lerp(f, F(addAt), F(addAt) + 10, 0, 1, Easing.out(Easing.back(2)));
  return <div style={{width: w, background: '#FFF8E6', border: `6px solid ${INK}`, borderRadius: 26, padding: '16px 26px', boxShadow: `10px 12px 0 ${GOLD_LT}`, direction: 'rtl'}}>
    <div style={{fontWeight: 800, fontSize: 30, color: '#8F6A1F'}}>📜 التعليمات</div>
    <div style={{fontWeight: 800, fontSize: 42, color: INK, lineHeight: 1.5}}>
      {add ? <span style={{display: 'inline-block', background: GOLD_LT, borderRadius: 10, padding: '0 10px', transform: `scale(${0.4 + 0.6 * k})`}}>جاوب بالعربي وباختصار،</span> : null} جاوب <Mark at={9999}>بس من هون</Mark>.<br />وإذا الجواب مش موجود… قل: <span style={{color: GREEN}}>«ما بعرف»</span>
    </div>
  </div>;
};

export const S8L: Record<string, SceneFC> = {
  // ── الخطّاف: كم راتب المدير العام؟ ← ما بعرف. أحلى جواب! ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const best = f >= F(T(5.5));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.08, 0, 60], [T(3.9), 1.0, 0, 0], [T(5.5), 1.0, 0, 0], [T(8.6), 1.06, 0, -30]]}>
        <Room id="h8" wall="#EEF2F8" floor="#D8C3A0" pattern="dots" horizon={1160}>
          <WindowCity x={540} y={300} w={320} h={240} />
          <Char {...EMP} x={230} y={1300} s={0.85} mood={keyAt(f, [[0, 'smug'], [T(3.97), 'shock'], [T(5.5), 'happy']])} talk={inR(f, T(0.13), T(3.6))}
            pose={poseAt(f, [[0, 'present'], [T(3.97), 'shrug'], [T(5.5), 'clap']])} />
          <Char {...BOT} x={820} y={1300} s={0.85} flip mood={keyAt(f, [[0, 'neutral'], [T(3.97), 'happy']])} botEyes={keyAt(f, [[0, 'dots'], [T(3.9), 'normal'], [T(5.5), 'happy']])} talk={inR(f, T(3.97), T(5.0))}
            pose={poseAt(f, [[0, 'think'], [T(3.97), 'shrug'], [T(5.5), 'cheer']])} />
        </Room>
        <Say x={330} y={620} at={T(0.5)} until={T(5.3)} size={46} tail="left">كم راتب المدير العام؟ 💰</Say>
        <Say x={760} y={600} at={T(3.97)} size={60} tail="right" bg="#DFF3E4">ما بعرف. 🙂</Say>
        <At x={540} y={880}><Pop at={T(5.54)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: INK, borderRadius: 30, padding: '10px 34px', border: `6px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}`, direction: 'rtl'}}>
          <svg width={80} height={100} viewBox="-70 -170 140 180"><Trophy /></svg><span style={{fontWeight: 800, fontSize: 56, ...goldText}}>أحلى جواب!</span></div></Pop></At>
        <At x={540} y={1060}><Pop at={T(8.61)} from={2.4} d={8}><div style={{fontWeight: 800, fontSize: 96, color: INK, filter: `drop-shadow(0 6px 0 ${GOLD_LT})`}}>ليش؟ 🤔</div></Pop></At>
      </Cam>
      <Burst at={T(5.6)} x={540} y={880} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={8} me={9.53} eng={11.21} series={13.6} daily={15.03} today={17.6} theme="#EEF2F8" stamp="صادق ولا مخترع؟" />,

  // ── الهلوسة: النموذج بيخترع… زي الطالب اللي ما درس ──
  hallu: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(25.6));
    const scrib = Math.floor(lerp(f, F(T(27.3)), F(T(30.6)), 0, 6.99, Easing.linear));
    return <AbsoluteFill>
      {!p2 ? <>
        <PaperBG tint="#FFEDE8" />
        <Cam keys={[[0, 1.03, 0, 0], [T(23.2), 1.06, 0, 20]]}>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <Char {...BOT} x={540} y={1300} s={0.9} mood={keyAt(f, [[0, 'neutral'], [T(22.4), 'smug']])} botEyes="normal" pose={poseAt(f, [[0, 'shrug'], [T(22.4), 'present'], [T(23.25), 'hips']])} talk={inR(f, T(22.4), T(25.5))} />
          </svg>
          <At x={540} y={400}><Pop at={T(19.92)} y={-40}><Sticker size={50} bg="#FFE3DC">⚠️ النماذج عندها عادة سيئة</Sticker></Pop></At>
          {[['الجواب 47 يوم! ✨', 250, 600, 22.42], ['أكيد 100% 😎', 820, 640, 23.25], ['حسب المصادر… 🤥', 300, 820, 24.0]].map(([t, x, y, at], i) => <Say key={i} x={x as number} y={y as number} at={T(at as number)} size={40} tail={i % 2 ? 'left' : 'right'}>{t}</Say>)}
          <At x={540} y={1110}><Pop at={T(22.42)} from={0.2} rot={-6}><Sticker size={48} rot={-3}>ما بتعرف؟ <Mark at={T(22.8)}>بتخترع!</Mark></Sticker></Pop></At>
        </Cam>
      </> : <>
        <Cam keys={[[0, 1.06, 0, 30], [T(29.4), 1.0, 0, 0], [T(33.3), 1.06, 0, -20]]}>
          <Room id="ex" wall="#F3ECF6" floor="#CDB38A" pattern="stripes" horizon={1140}>
            <WallClock x={820} y={380} s={0.9} speed={10} />
            <rect x={80} y={290} width={480} height={260} rx={12} fill="#2f4a3a" stroke="#8a6a46" strokeWidth={12} />
            <text x={320} y={440} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={56} fill="#f3f3e8">امتحان 📝</text>
            <Char {...STU} x={420} y={1300} s={0.9} seated={false} mood={keyAt(f, [[0, 'worried'], [T(28.5), 'smug']])} pose={POSES.type} />
            <Desk x={520} y={1370} w={640} h={260} c="#B08458" />
            {[0, 1, 2].map((i) => <circle key={i} cx={350 + i * 40} cy={540 - ((f * 2 + i * 30) % 60)} r={10} fill="#9fd0f5" opacity={0.7} />)}
          </Room>
          <At x={700} y={860}><Pop at={T(27.25)} y={60} rot={6}><div style={{width: 440, background: '#fff', border: `4px solid ${INK}`, borderRadius: 12, padding: '14px 20px', direction: 'rtl', transform: 'rotate(4deg)'}}>
            <div style={{fontWeight: 800, fontSize: 30, color: INK}}>الاسم: …… س١: …</div>
            {['المعادلة = 42 بالتأكيد', 'لأن الشمس كبيرة', 'وبالتالي الجواب صح', 'كما قال العلماء', 'إلخ… إلخ…', '✓✓✓'].slice(0, scrib).map((t, i) => <div key={i} style={{fontFamily: 'Cairo', fontSize: 26, color: '#3D5A80', transform: `rotate(${(i % 2 ? 1 : -1) * 2}deg)`}}>{t}</div>)}
          </div></Pop></At>
          <At x={300} y={560}><Pop at={T(25.66)} y={-40}><Sticker size={44}>🎒 الطالب اللي ما درس</Sticker></Pop></At>
          <At x={720} y={1180}><Pop at={T(29.49)} rot={-8}><Sticker size={40} bg="#FFE3DC">عشان ما يسلّمها فاضية 😅</Sticker></Pop></At>
          <At x={540} y={640}><Pop at={T(33.38)} from={0.2}><Term t="Hallucination" ar="الهلوسة" size={92} /></Pop></At>
        </Cam>
      </>}
      <Burst at={T(33.4)} x={540} y={640} c={RED} />
    </AbsoluteFill>;
  },

  // ── بوت الـ HR: «إلك 40 يوم إجازة» والدليل بيقول 21… مين بيدفع الثمن؟ ──
  forty: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const pay = f >= F(T(41.6));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(38.7), 1, 0, 0], [T(41.6), 1.04, 0, 0]]}>
        <Room id="hr" wall="#E6F2EC" floor="#D8C3A0" pattern="dots" horizon={1150}>
          <Shelf x={540} y={420} w={300} />
          <Char {...BOT} x={260} y={1300} s={0.8} mood={keyAt(f, [[0, 'smug'], [T(41.6), 'shock']])} pose={poseAt(f, [[0, 'present'], [T(41.6), 'shrug']])} talk={inR(f, T(35.8), T(38.6))} />
          {pay ? <Char {...BOSS} x={540} y={1300} s={0.8} mood="angry" pose={POSES.point} talk={inR(f, T(41.6), T(43.4))} /> : null}
          <Char {...EMP} x={830} y={1300} s={0.8} flip mood={keyAt(f, [[0, 'grin'], [T(40.07), 'shock'], [T(41.6), 'sad']])} pose={poseAt(f, [[0, 'cheer'], [T(40.07), 'facepalm']])}
            holdL={f < F(T(40.0)) ? <g transform="rotate(-20)"><rect x={-40} y={-30} width={80} height={60} rx={10} fill="#7A2E8E" /><rect x={-14} y={-42} width={28} height={14} rx={4} fill="none" stroke="#7A2E8E" strokeWidth={6} /></g> : null} />
        </Room>
        <Say x={360} y={620} at={T(35.8)} until={T(41.4)} size={46} tail="left">إلك <b style={{color: RED}}>40</b> يوم إجازة! 🏖️</Say>
        <At x={560} y={740}><Pop at={T(38.77)} out={T(41.5)} y={80} rot={-4}><Handbook hl={0} hlAt={T(40.07)} w={560} /></Pop></At>
        {pay ? <At x={540} y={500}><Pop at={T(41.62)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#FFE3DC', border: `6px solid ${RED}`, borderRadius: 26, padding: '10px 30px', direction: 'rtl'}}>
          <span style={{fontSize: 60}}>💸</span><span style={{fontWeight: 800, fontSize: 52, color: RED}}>مين رح يدفع الثمن؟</span></div></Pop></At> : null}
      </Cam>
    </AbsoluteFill>;
  },

  // ── RAG: السؤال ← خريطة المعاني ← أقرب فقرتين ← النموذج + تعليمات صارمة ──
  rag: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(54.2));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(54.2), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(43.79)} y={-60}><Term t="RAG" full="Retrieval-Augmented Generation" ar="جاوب من ملفاتك" size={96} /></Pop></At>
        {!p2 ? <>
          <At x={540} y={700}><Pop at={T(45.83)} x={300} y={0}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 26, padding: '10px 28px', fontWeight: 800, fontSize: 44, color: INK, direction: 'rtl', boxShadow: `8px 9px 0 ${GOLD_LT}`}}>❓ كم يوم الإجازة السنوية؟</div></Pop></At>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Draw d="M540 760 L540 840" at={T(46.6)} dur={0.3} /></svg>
          <At x={540} y={950}><Pop at={T(46.79)} from={0.2}><div style={{width: 560, height: 180, borderRadius: 26, background: '#E4EFD9', border: `5px solid ${INK}`, position: 'relative', overflow: 'hidden'}}>
            <div style={{position: 'absolute', top: 70, left: 0, right: 0, height: 40, background: '#F7F3EA'}} />
            {[[80, '🏠'], [200, '🏠'], [330, '🏡'], [460, '🏠']].map(([x, e], i) => <div key={i} style={{position: 'absolute', left: x as number, top: i % 2 ? 110 : 10, fontSize: 50, filter: i < 2 && f > F(T(49.8)) ? 'drop-shadow(0 0 12px #E8C066)' : undefined}}>{e}</div>)}
            <div style={{position: 'absolute', bottom: 6, right: 14, fontWeight: 800, fontSize: 24, color: INK}}>🗺️ خريطة المعاني (امبارح)</div></div></Pop></At>
          {[0, 1].map((i) => <At key={i} x={i ? 760 : 320} y={1210}><Pop at={T(49.83 + i * 0.4)} y={60}><div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#FFF1C4', border: `4px solid ${INK}`, borderRadius: 18, padding: '8px 18px', fontWeight: 800, fontSize: 32, direction: 'rtl'}}>
            <span style={{...ltr, background: INK, color: GOLD_LT, borderRadius: 8, padding: '0 10px'}}>{i + 1}</span>{i ? 'ساعات العمل…' : 'الإجازة السنوية…'}</div></Pop></At>)}
        </> : <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <Char {...BOT} x={220} y={1300} s={0.62} mood={keyAt(f, [[0, 'neutral'], [T(62.2), 'happy']])} botEyes={keyAt(f, [[0, 'normal'], [T(57.4), 'search']])} pose={POSES.read} />
          </svg>
          <At x={650} y={760}><Pop at={T(54.32)} y={60} rot={4}><Handbook w={540} /></Pop></At>
          <At x={600} y={1160}><Pop at={T(57.42)} from={0.2}><Rules w={760} /></Pop></At>
          <At x={830} y={1300}><Pop at={T(62.23)} from={2} d={9} rot={-10}><Sticker size={46} bg="#DFF3E4">ما بعرف = صادق ✓</Sticker></Pop></At>
        </>}
      </Cam>
    </AbsoluteFill>;
  },

  // ── عملي: كل القطع بسطر واحد، ونموذج صغير ومجاني ──
  code: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const parts: [string, string, number][] = [['❓', 'السؤال', 70.5], ['🔎', 'البحث', 71.2], ['📜', 'التعليمات', 72.01], ['🤖', 'النموذج', 72.63], ['✅', 'الجواب', 73.5]];
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.03, 0, 0], [T(74.3), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(63.03)} y={-40}><Sticker size={54}>💻 يلا نطبّق عملي!</Sticker></Pop></At>
        <At x={540} y={620}><Pop at={T(66.91)} y={40}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 22, background: INK, color: '#f3ead2', borderRadius: 18, padding: '14px 22px', border: `4px solid ${GOLD_LT}`, ...ltr}}>
          rag = {'{'}<span style={{color: GOLD_LT}}>"context"</span>: retriever | fmt, ...{'}'} <span style={{color: GOLD_LT}}>| prompt | llm | parser</span></div></Pop></At>
        <At x={540} y={830}><div style={{display: 'flex', alignItems: 'center', gap: 8, direction: 'rtl'}}>
          {parts.map(([ic, t, at], i) => <React.Fragment key={i}>
            {i > 0 ? <Pop at={T(at) - 0.1}><span style={{fontWeight: 800, fontSize: 46, color: GOLD, ...ltr}}>|</span></Pop> : null}
            <Pop at={T(at)} from={0.2}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#fff', border: `4px solid ${INK}`, borderRadius: 18, padding: '8px 12px', boxShadow: `5px 6px 0 ${GOLD_LT}`}}>
              <span style={{fontSize: 46}}>{ic}</span><span style={{fontWeight: 800, fontSize: 26, color: INK}}>{t}</span></div></Pop>
          </React.Fragment>)}
        </div></At>
        <At x={840} y={500}><Pop at={T(68.93)} rot={-6}><Sticker size={40}>بسطر واحد ✨</Sticker></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {f >= F(T(74.3)) ? <><Desk x={540} y={1320} w={560} h={150} c="#E9D6B0" /><Laptop x={540} y={1170} s={0.9} screen={<div style={{height: '100%', background: '#11161f', color: GOLD_LT, fontFamily: 'monospace', fontWeight: 800, fontSize: 22, padding: 12, direction: 'ltr'}}>model: Qwen2.5-3B<br />price: $0 🆓<br />device: 💻 local</div>} /></> : null}
        </svg>
        <At x={850} y={1060}><Pop at={T(76.51)} rot={10}><Sticker size={40} bg="#DFF3E4" rot={5}>صغير ومجاني 🆓</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── أول تشغيل: جاوب بالصيني! ← درس: النموذج الصغير بدّه وضوح ──
  chinese: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const fix = f >= F(T(88.6));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(82.3), 1.08, 0, 0], [T(85.3), 1, 0, 0]]}>
        <Room id="cn" wall="#FDF0E0" floor="#D8C3A0" pattern="dots" horizon={1160}>
          <Char {...MO} x={230} y={1300} s={0.85} mood={keyAt(f, [[0, 'neutral'], [T(82.35), 'shock'], [T(83.31), 'grin'], [T(85.33), 'think'], [T(89.69), 'happy']])}
            pose={poseAt(f, [[0, 'type'], [T(82.35), 'shrug'], [T(83.31), 'clap'], [T(85.33), 'think'], [T(89.69), 'point']])} jump={inR(f, T(83.3), T(85.0)) ? Math.abs(Math.sin(f / 3)) * 18 : 0} />
          <Char {...BOT} x={830} y={1300} s={0.85} flip mood={keyAt(f, [[0, 'happy'], [T(83.31), 'smug']])} talk={inR(f, T(81.21), T(83.0))} pose={poseAt(f, [[0, 'present'], [T(83.3), 'shrug']])} />
        </Room>
        <At x={540} y={400}><Pop at={T(79.64)} out={T(85.2)} y={-40}><Sticker size={50}>▶️ أول تشغيل</Sticker></Pop></At>
        <Say x={760} y={560} at={T(81.21)} until={T(88.4)} size={52} tail="right">年假是二十一天 🀄</Say>
        <At x={330} y={560}><Pop at={T(82.35)} from={2.2} d={9} out={T(85.2)}><div style={{fontWeight: 800, fontSize: 80, color: RED, transform: 'rotate(-8deg)', direction: 'rtl'}}>بالصيني! 😂</div></Pop></At>
        {f >= F(T(85.3)) ? <At x={540} y={420}><Pop at={T(85.33)} y={-40}><Sticker size={42}>💡 النموذج الصغير لازم تقلّه كل إشي <Mark at={T(88.6)}>بوضوح</Mark></Sticker></Pop></At> : null}
        {fix ? <At x={540} y={880}><Pop at={T(89.0)} y={60}><Rules w={860} addAt={T(91.12)} /></Pop></At> : null}
      </Cam>
      <Burst at={T(82.4)} x={330} y={560} c={RED} />
    </AbsoluteFill>;
  },

  // ── النتيجة: 21 يوم من الدليل… وراتب المدير؟ «لا أعرف» ✓ ──
  result: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#EAF3EC" />
      <Cam keys={[[0, 1.03, 0, 0], [T(105.1), 1.04, 0, 20], [T(108), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(94.43)} y={-40}><Sticker size={52}>▶️ بشغّل مرة ثانية</Sticker></Pop></At>
        <At x={540} y={760}><Pop at={T(95.0)} y={80}><Term2 w={970} size={34} title="python app.py" lines={[{t: T(95.2), text: '$ python app.py', c: '#8F6A1F'}, {t: T(95.93), text: 'س: كم يوم الإجازة السنوية؟', c: '#3D5A80'},
          {t: T(99.05), text: 'ج: الإجازة السنوية مدتها واحد وعشرون يومًا مدفوعة الأجر…', c: GREEN}, {t: T(102.64), text: 'س: كم راتب المدير العام؟', c: '#3D5A80'}, {t: T(105.14), text: 'ج: لا أعرف', c: GREEN}]} /></Pop></At>
        <At x={240} y={1060}><Pop at={T(101.23)} rot={-10}><Sticker size={40}>📘 من الدليل ✓</Sticker></Pop></At>
        <At x={780} y={1070}><Pop at={T(105.14)} from={2.2} d={9} rot={-10}><div style={{border: `9px solid ${GREEN}`, color: GREEN, borderRadius: 22, padding: '0 30px', fontWeight: 800, fontSize: 64, background: 'rgba(255,255,255,.92)', transform: 'rotate(-6deg)'}}>صادق ✓</div></Pop></At>
        <At x={540} y={1240}><div style={{display: 'flex', gap: 18, direction: 'rtl'}}>
          <Pop at={T(106.23)} y={30}><Sticker size={34} rot={-2}>💰 الراتب مش بالدليل أصلًا</Sticker></Pop>
          <Pop at={T(108.97)} y={30}><Sticker size={34} rot={2} bg="#DFF3E4">ما اخترع 🚫🤥</Sticker></Pop>
        </div></At>
      </Cam>
      <Burst at={T(105.2)} x={780} y={1070} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── نصيحة من ذهب: اختبر بنوعين أسئلة ← منتج مش لعبة ──
  tips: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const pass = f >= F(T(121.28)); const prod = f >= F(T(122.31));
    const card = (ic: string, t: string, at: number) => <Pop at={T(at)} y={60}><div style={{width: 420, background: '#fff', border: `5px solid ${INK}`, borderRadius: 26, padding: '18px 20px', textAlign: 'center', direction: 'rtl', boxShadow: `8px 9px 0 ${GOLD_LT}`, position: 'relative'}}>
      <div style={{fontSize: 70}}>{ic}</div><div style={{fontWeight: 800, fontSize: 38, color: INK}}>{t}</div>
      {pass ? <div style={{position: 'absolute', top: -26, left: -20, width: 70, height: 70, borderRadius: '50%', background: GREEN, color: '#fff', fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div> : null}</div></Pop>;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.03, 0, 0], [T(122.3), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(111.7)} y={-40}><div style={{background: 'linear-gradient(150deg,#FFF1C4,#E8C066)', border: `6px solid ${INK}`, borderRadius: 30, padding: '8px 40px', fontWeight: 800, fontSize: 56, color: INK, direction: 'rtl'}}>💎 نصيحة من ذهب</div></Pop></At>
        <At x={540} y={540}><Pop at={T(115.26)} y={30}><Sticker size={40}>اختبر البوت بنوعين أسئلة</Sticker></Pop></At>
        <At x={290} y={800}>{card('📘', 'جوابها بالملف', 117.1)}</At>
        <At x={790} y={800}>{card('🕳️', 'جوابها مش موجود', 120.06)}</At>
        {prod ? <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <g transform="translate(300,1180)" opacity={0.6}><circle r={60} fill="#F6C344" /><circle cx={-40} cy={-60} r={30} fill="#F6C344" /><circle cx={40} cy={-60} r={30} fill="#F6C344" /><circle cx={-20} cy={-8} r={7} fill={INK} /><circle cx={20} cy={-8} r={7} fill={INK} /><ellipse cx={0} cy={16} rx={14} ry={9} fill="#8a5a2a" /></g>
            <path d="M380 1180 L460 1180" stroke={RED} strokeWidth={10} /><path d="M380 1150 L460 1210 M460 1150 L380 1210" stroke={RED} strokeWidth={10} strokeLinecap="round" />
            <g transform="translate(760,1180)"><rect x={-110} y={-90} width={220} height={170} rx={14} fill="#3D5A80" stroke={INK} strokeWidth={6} /><rect x={-14} y={-90} width={28} height={170} fill={GOLD_LT} /><rect x={-110} y={-14} width={220} height={28} fill={GOLD_LT} />
              <path d="M0 -90 Q-60 -150 -50 -100 Q-30 -80 0 -90 Q30 -80 50 -100 Q60 -150 0 -90" fill={GOLD} /></g>
          </svg>
          <At x={300} y={1300}><Pop at={T(122.5)}><span style={{fontWeight: 800, fontSize: 36, color: '#777'}}>لعبة 🧸</span></Pop></At>
          <At x={760} y={1300}><Pop at={T(122.8)} from={0.2}><span style={{fontWeight: 800, fontSize: 44, color: INK}}>منتج 🎁</span></Pop></At>
        </> : null}
      </Cam>
      <Burst at={T(124.04)} x={760} y={1180} />
    </AbsoluteFill>;
  },

  // ── الدعوة + تشويقة بكرة ──
  cta: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    if (f < F(T(135.69))) return <CtaScene T={T} gh={125.85} q={128.68} write={134.21} follow={135.2} char={EMP} theme="#EEF2F8"
      question={<>شو أغرب جواب اخترعه<br />نموذج <span style={{...ltr, color: '#8F6A1F'}}>AI</span> قدامك؟ 🤥</>} />;
    return <NextScene T={T} at={137.07} day={9} title={<>الجواب كان بالملف… <Mark at={T(139.2)}>بس البوت ما لقاه!</Mark> ليش؟</>} theme="#FDF0E0">
      <At x={540} y={760}><Pop at={T(135.8)} y={160} rot={-4}><div style={{position: 'relative', width: 600, background: '#fff', border: `5px solid ${INK}`, borderRadius: 22, padding: '18px 26px', direction: 'rtl', boxShadow: `10px 12px 0 ${GOLD_LT}`}}>
        <div style={{fontWeight: 800, fontSize: 30, color: '#8F6A1F', ...ltr, textAlign: 'right'}}>📄 invoices.txt</div>
        <div style={{fontWeight: 800, fontSize: 40, color: INK, marginTop: 10}}>رقم الفاتورة <span style={{...ltr, background: GOLD_LT, borderRadius: 8, padding: '0 8px'}}>INV-2041</span> مدفوع</div>
        <div style={{position: 'absolute', bottom: -60, left: -30}}><Sticker size={40} bg="#FFE3DC">🤖 ما لقيت! 🤷</Sticker></div></div></Pop></At>
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={144.6} b={146.31} />,
  outro: () => <Sign start={6} />,
};
