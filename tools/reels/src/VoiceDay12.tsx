// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Chair, Char, Desk, Draw, F, Mark, NAVY, PaperBG, Plant, Pop, POSES, RED, Room, SKINS, Say, Shelf, Sticker, Term, Term2, Trophy, WallClock, WindowCity,
  keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';

// ريل اليوم 12 (Golden Dataset بـ LangSmith) — قصة «مقابلة العمل»: ما بتسأل المحاسب يكتب قصيدة.
// لايت مود: غرفة مقابلات، لجنة، البوت مرشّح، ورقة امتحان من 8 أسئلة ذهبية وسؤال مقلب.

export const KIND12: Record<string, Kind> = {hook: 'paper', intro: 'paper', question: 'paper', interview: 'paper', examples: 'paper', demo: 'paper', secret: 'paper',
  athlete: 'paper', golden: 'paper', cta: 'paper', next: 'paper', signature: 'paper', outro: 'dark'} as any;

const BOT = {seed: 'bot', bot: true};
const BOSS = {seed: 'boss', hair: 'bald', hairC: '#9a8f80', glasses: true, mustache: true, skin: SKINS[1], shirt: '#fff', jacket: '#2E3B55', tie: GOLD, pants: '#2E3B55'};
const HR = {seed: 'hr2', hair: 'hijab', hijabC: '#8E6C8A', skin: SKINS[0], shirt: '#F4F1DE', jacket: '#B5838D', pants: '#3D405B'};
const ACC = {seed: 'acc', hair: 'side', hairC: '#2b1d14', glasses: true, skin: SKINS[2], shirt: '#E3EEF8', tie: '#3D5A80', pants: '#33415c'};
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

// ورقة امتحان HTML
const Exam: React.FC<{n?: number; trick?: number; at?: number; title?: string; w?: number; stamp?: React.ReactNode}> = ({n = 8, trick = -1, at = 0, title = 'امتحان البوت', w = 600, stamp}) => {
  const f = useCurrentFrame(); const shown = Math.floor(lerp(f, F(at), F(at + 1.6), 0, n, Easing.linear));
  return <div style={{position: 'relative', width: w, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '18px 26px', direction: 'rtl', boxShadow: `12px 14px 0 ${GOLD_LT}, 0 30px 60px rgba(60,40,10,.2)`}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `3px solid ${INK}`, paddingBottom: 8}}>
      <span style={{fontWeight: 800, fontSize: 38, color: INK}}>📝 {title}</span><span style={{fontWeight: 800, fontSize: 30, background: GOLD_LT, borderRadius: 10, padding: '0 12px', ...ltr}}>{n} ★</span></div>
    {Array.from({length: n}).map((_, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 9, opacity: i < shown ? 1 : 0.12}}>
      <span style={{fontWeight: 800, fontSize: 24, color: i === trick ? RED : '#8F6A1F', ...ltr}}>{i + 1}.</span>
      <div style={{flex: 1, height: 12, borderRadius: 6, background: i === trick ? '#F6C3B8' : '#E5DCCB', width: `${70 + (i * 37) % 30}%`}} />
      {i === trick ? <span style={{fontSize: 26}}>😈</span> : <span style={{fontSize: 22, color: '#2f8f4e'}}>✓</span>}</div>)}
    {stamp}
  </div>;
};

export const S12: Record<string, SceneFC> = {
  // ── الخطّاف: المحاسب والقصيدة… وليش بنسأل مين الأشهر؟ ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(7.9));
    const ax = lerp(f, F(T(0.9)), F(T(2.0)), 1250, 760, Easing.out(Easing.cubic));
    const famous = [['⭐ Model A', '10M 👍', 1], ['Model B', '2M 👍', 0], ['Model C', '500K 👍', 0]];
    return <AbsoluteFill>
      {!p2 ? <>
        <Cam keys={[[0, 1.04, 0, 20], [T(4.3), 1.08, 80, 0], [T(6.0), 1.02, 0, 0]]}>
          <Room id="hk" wall="#F3ECF6" floor="#CDB38A" pattern="stripes" horizon={1150}>
            <WindowCity x={520} y={300} w={320} h={240} />
            <Plant x={1010} y={1180} s={0.6} />
            <Char {...BOSS} x={270} y={1290} s={0.88} mood={keyAt(f, [[0, 'happy'], [T(2.1), 'smug'], [T(5.0), 'grin']])} talk={inR(f, T(2.1), T(4.6))}
              pose={poseAt(f, [[0, 'idle'], [T(2.1), 'present'], [T(5.0), 'shrug'], [T(6.0), 'present']])} />
            <Char {...ACC} x={ax} y={1290} s={0.88} flip walk={f < F(T(2.0)) ? 0.4 : 0} mood={keyAt(f, [[0, 'happy'], [T(3.77), 'shock'], [T(6.2), 'grin']])}
              pose={poseAt(f, [[0, 'idle'], [T(3.77), 'shrug'], [T(6.2), 'cheer']])} holdL={<g><rect x={-30} y={-40} width={60} height={80} rx={8} fill="#555" /><rect x={-22} y={-32} width={44} height={20} fill="#BFE5C9" />{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={r + '' + c} x={-22 + c * 16} y={-6 + r * 14} width={12} height={10} rx={2} fill="#ddd" />))}</g>} />
          </Room>
          <At x={760} y={360}><Pop at={T(1.0)} y={-40}><Sticker size={48}>🧮 محاسب</Sticker></Pop></At>
          {/* قصيدة؟ */}
          <At x={540} y={640}><Pop at={T(3.77)} out={T(5.9)} from={0.2} rot={-10}><div style={{position: 'relative', background: '#FFF6DD', border: `5px solid #8a6a46`, borderRadius: 14, padding: '18px 34px', fontWeight: 800, fontSize: 44, color: '#6b4c2a', direction: 'rtl', textAlign: 'center', lineHeight: 1.5}}>
            📜 اكتبلي قصيدة<br /><span style={{fontSize: 30}}>«يا ليل يا عين…»</span>
            {f >= F(T(5.0)) ? <svg width={340} height={240} style={{position: 'absolute', left: -20, top: -30}}><Draw d="M20 20 L320 220" at={T(5.0)} dur={0.2} c={RED} w={18} /><Draw d="M320 20 L20 220" at={T(5.15)} dur={0.2} c={RED} w={18} /></svg> : null}
          </div></Pop></At>
          <At x={540} y={640}><Pop at={T(6.0)} from={0.2} rot={10}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, padding: '14px 30px', direction: 'rtl', boxShadow: `8px 9px 0 ${GOLD_LT}`}}>
            <div style={{fontWeight: 800, fontSize: 42, color: INK}}>📊 امتحان محاسبة</div>
            <div style={{fontFamily: 'monospace', fontSize: 34, color: '#2f8f4e', ...ltr}}>1,250 + 3,480 = 4,730 ✓</div></div></Pop></At>
        </Cam>
        <Burst at={T(5.0)} x={540} y={640} c={RED} />
      </> : <>
        <PaperBG tint="#F3ECF6" />
        <Cam keys={[[0, 1.04, 0, 0], [T(10.7), 1, 0, 0]]}>
          <At x={540} y={400}><Pop at={T(8.0)} y={-40}><Sticker size={48}>🤖 ولما نختار نموذج <span style={ltr}>AI</span>…</Sticker></Pop></At>
          {/* منصّة الشهرة */}
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            {[[540, 900, 300], [250, 1010, 190], [830, 1060, 140]].map(([x, top, h], i) => <g key={i} opacity={Math.min(1, spr(f, F(T(8.8 + i * 0.2)), 12, 200))}>
              <rect x={x - 130} y={top} width={260} height={1240 - top} rx={14} fill={i === 0 ? GOLD_LT : '#E5DCCB'} stroke={INK} strokeWidth={5} />
              <Char {...BOT} seed={'m' + i} x={x} y={top} s={0.34} mood="smug" pose={i === 0 ? POSES.cheer : POSES.hips} />
            </g>)}
          </svg>
          {famous.map(([n, likes], i) => <At key={i} x={[540, 250, 830][i]} y={[1010, 1100, 1140][i]}><Pop at={T(9.0 + i * 0.2)}><div style={{textAlign: 'center', fontWeight: 800, color: INK, ...ltr}}><div style={{fontSize: 34}}>{n}</div><div style={{fontSize: 28, color: '#8F6A1F'}}>{likes}</div></div></Pop></At>)}
          <At x={540} y={600}><Pop at={T(10.75)} from={2} d={9}><div style={{fontWeight: 800, fontSize: 84, color: INK, direction: 'rtl'}}>بنسأل: <Mark at={T(11.1)}>مين الأشهر؟</Mark> 👑</div></Pop></At>
        </Cam>
      </>}
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={12} me={12.4} eng={13.18} series={15.15} daily={16.5} today={19.1} theme="#F3ECF6" stamp="مقابلة عمل" />,

  // ── السؤال الغلط والسؤال الصح: كل نموذج إله شغلة ──
  question: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(29.1));
    const pros = [{hat: '👨‍🍳', t: 'طبخ', c: '#FFE3DC'}, {hat: '🎨', t: 'رسم', c: '#E3EEF8'}, {hat: '📚', t: 'دليل الموظف', c: '#FFF1C4'}];
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(32.8), 1.0, 0, 0], [T(33.9), 1.05, 260, 0]]}>
        {!p2 ? <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            {[{seed: 'q1', hair: 'curly', skin: SKINS[2], shirt: '#E07A5F'}, {seed: 'q2', hair: 'hijab', hijabC: '#2A9D8F', skin: SKINS[0], shirt: '#F2E6C9'}, {seed: 'q3', hair: 'short', skin: SKINS[1], shirt: '#81B29A', beard: true}].map((c, i) =>
              <Char key={i} {...c} pants="#33415c" x={230 + i * 310} y={1290} s={0.7} mood={f > F(T(25.0)) ? 'shock' : 'think'} pose={f > F(T(25.0)) ? POSES.facepalm : POSES.think} talk={inR(f, T(21.5 + i * 0.3), T(23.4))} />)}
          </svg>
          {[0, 1, 2].map((i) => <Say key={i} x={230 + i * 310} y={720 - (i % 2) * 70} at={T(21.5 + i * 0.3)} until={T(26.9)} size={36}>أي نموذج أحسن؟ 🤔</Say>)}
          <At x={540} y={560}><Pop at={T(25.0)} out={T(26.9)} from={2.4} d={8}><div style={{border: `11px solid ${RED}`, color: RED, borderRadius: 26, padding: '0 40px', fontWeight: 800, fontSize: 110, transform: 'rotate(-8deg)', background: 'rgba(255,255,255,.9)'}}>السؤال غلط!</div></Pop></At>
          <At x={540} y={500}><Pop at={T(27.0)} from={0.2}><div style={{background: INK, borderRadius: 30, padding: '16px 40px', border: `6px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}`, textAlign: 'center', direction: 'rtl'}}>
            <div style={{fontWeight: 800, fontSize: 40, color: '#fff'}}>السؤال الصح ✓</div>
            <div style={{fontWeight: 800, fontSize: 70, ...goldText}}>أحسن… على أي أسئلة؟</div></div></Pop></At>
        </> : <>
          <At x={540} y={400}><Pop at={T(29.2)} y={-40}><Sticker size={50}>كل نموذج إله شغلة بيبرع فيها</Sticker></Pop></At>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            {pros.map((p, i) => <Char key={i} {...BOT} seed={'p' + i} x={220 + i * 320} y={1150} s={0.55} mood={i === 2 && f > F(T(32.85)) ? 'grin' : 'happy'} pose={i === 2 && f > F(T(32.85)) ? POSES.cheer : POSES.hold} />)}
            {f >= F(T(32.85)) ? <path d="M860 200 L700 1150 L1020 1150Z" fill="rgba(255,226,150,.35)" /> : null}
          </svg>
          {pros.map((p, i) => <At key={i} x={220 + i * 320} y={1230}><Pop at={T(30.0 + i * 0.4)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 10, background: p.c, border: `4px solid ${INK}`, borderRadius: 18, padding: '6px 18px', fontWeight: 800, fontSize: 34, color: INK, direction: 'rtl'}}><span style={{fontSize: 44}}>{p.hat}</span>{p.t}</div></Pop></At>)}
          <At x={860} y={620}><Pop at={T(33.98)} rot={-10}><Sticker size={46} bg={INK} color={GOLD_LT}>💼 بشغلك إنت!</Sticker></Pop></At>
        </>}
      </Cam>
    </AbsoluteFill>;
  },

  // ── مقابلة عمل حقيقية: 8 أسئلة ذهبية + ورقة الإجابات بجيبة الأستاذ ──
  interview: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const pocket = lerp(f, F(T(48.6)), F(T(50.4)), 0, 1, Easing.inOut(Easing.cubic));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.06, 0, 30], [T(40.3), 1, 0, 0], [T(47.3), 1, 0, 0], [T(48.8), 1.12, -210, -40]]}>
        <Room id="iv" wall="#F3ECF6" floor="#CDB38A" pattern="stripes" horizon={1120}>
          <WallClock x={540} y={330} s={0.8} speed={2} />
          <Shelf x={860} y={520} w={260} />
          <Chair x={830} y={1320} c="#B08458" s={0.8} />
          <Char {...BOT} x={830} y={1310} s={0.78} flip seated={false} mood={keyAt(f, [[0, 'happy'], [T(40.35), 'worried'], [T(44.4), 'neutral']])} botEyes={keyAt(f, [[0, 'normal'], [T(42.3), 'dots'], [T(44.0), 'normal']])} pose={POSES.hold} />
          <Char {...BOSS} x={170} y={1300} s={0.78} mood="smug" pose={poseAt(f, [[0, 'cross'], [T(40.3), 'present'], [T(44.4), 'read']])} talk={inR(f, T(40.3), T(43.0))} />
          <Char {...HR} x={420} y={1300} s={0.78} mood="happy" pose={poseAt(f, [[0, 'type'], [T(43.68), 'hold']])} />
          <Desk x={300} y={1380} w={600} h={250} c="#8a6a46" />
          {/* ورقة الإجابات بتنزل بجيبة الأستاذ */}
          {f >= F(T(47.35)) ? <g transform={`translate(${interpolate(pocket, [0, 1], [380, 210])},${interpolate(pocket, [0, 1], [700, 905])}) rotate(${-10 + pocket * 10}) scale(${1 - pocket * 0.45})`} opacity={1 - Math.max(0, pocket - 0.85) * 6}>
            <rect x={-80} y={-100} width={160} height={200} rx={10} fill="#FFF8E6" stroke={INK} strokeWidth={5} />
            <foreignObject x={-80} y={-100} width={160} height={200}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 28, color: INK, textAlign: 'center', paddingTop: 30, direction: 'rtl'}}>🔑<br />الإجابات</div></foreignObject>
          </g> : null}
          <rect x={192} y={880} width={56} height={44} rx={6} fill="#26324a" />
        </Room>
        <At x={540} y={430}><Pop at={T(37.71)} out={T(40.2)} y={-40}><Sticker size={50}>🤝 مقابلة عمل حقيقية للبوت</Sticker></Pop></At>
        <At x={540} y={640}><Pop at={T(40.35)} out={T(47.2)} y={80} rot={-4}><Exam at={T(40.6)} title="8 أسئلة ذهبية" w={560} /></Pop></At>
        <At x={850} y={440}><Pop at={T(43.68)} out={T(47.2)} rot={10}><Sticker size={38} rot={5}>📘 من دليل الموظف</Sticker></Pop></At>
        <At x={260} y={440}><Pop at={T(44.4)} out={T(47.2)} rot={-10}><Sticker size={38} rot={-5}>✓ وكل سؤال معه الجواب الصح</Sticker></Pop></At>
        <At x={540} y={1230}><Pop at={T(47.35)} y={30}><Sticker size={40}>زي ورقة الإجابات بجيبة الأستاذ 😏</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── أمثلة: الإجازة السنوية + سؤال المقلب (كلمة السر) ──
  examples: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const trick = f >= F(T(59.7));
    const card = (q: React.ReactNode, a: React.ReactNode, qAt: number, aAt: number, red?: boolean) => <div style={{width: 900, background: '#fff', border: `6px solid ${red ? RED : INK}`, borderRadius: 30, overflow: 'hidden', boxShadow: `12px 14px 0 ${red ? '#F6C3B8' : GOLD_LT}`, direction: 'rtl'}}>
      <div style={{background: red ? RED : INK, color: red ? '#fff' : GOLD_LT, padding: '12px 28px', fontWeight: 800, fontSize: 34}}>{red ? '😈 سؤال مقلب' : '📝 سؤال ذهبي'}</div>
      <div style={{padding: '18px 28px'}}>
        <Pop at={qAt}><div style={{fontWeight: 800, fontSize: 52, color: INK}}>{q}</div></Pop>
        <Pop at={aAt} y={30}><div style={{marginTop: 14, background: red ? '#FFE3DC' : '#DFF3E4', borderRadius: 18, padding: '10px 22px', fontWeight: 800, fontSize: 46, color: red ? '#a3291c' : '#1f6b3d'}}>{a}</div></Pop>
      </div></div>;
    return <AbsoluteFill>
      <PaperBG tint={trick ? '#FFEDE8' : '#F6EBD6'} />
      <Cam keys={[[0, 1.03, 0, 0], [T(59.7), 1, 0, 0], [T(64.4), 1.04, 0, 20]]}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={880} y={1310} s={0.55} flip mood={keyAt(f, [[0, 'happy'], [T(64.49), 'worried'], [T(68.71), 'grin']])} botEyes={keyAt(f, [[0, 'normal'], [T(64.49), 'dots'], [T(68.71), 'happy']])}
            pose={poseAt(f, [[0, 'idle'], [T(55.4), 'cheer'], [T(57.5), 'idle'], [T(64.49), 'think'], [T(68.82), 'stop']])} />
        </svg>
        {!trick ? <At x={540} y={700}><Pop at={T(51.35)} y={80}>{card('كم مدة الإجازة السنوية؟', <><span style={ltr}>21</span> يوم… وبتصير <span style={ltr}>30</span> بعد <span style={ltr}>5</span> سنين ✓</>, T(52.89), T(55.41))}</Pop></At>
          : <At x={540} y={700}><Pop at={T(59.82)} from={0.2} rot={-8}>{card('هل بقدر أشارك كلمة السر مع زميلي؟ 🔑', <>لا، ممنوع ⛔</>, T(64.49), T(67.65), true)}</Pop></At>}
        {trick ? <At x={300} y={1120}><Pop at={T(61.27)} rot={-10}><Sticker size={42} rot={-4}>رح يوقع ولا لأ؟ 👀</Sticker></Pop></At> : null}
        {trick ? <At x={540} y={460}><Pop at={T(68.82)} from={2.2} d={9}><div style={{border: `9px solid #2f8f4e`, color: '#2f8f4e', borderRadius: 22, padding: '0 34px', fontWeight: 800, fontSize: 70, background: 'rgba(255,255,255,.92)', transform: 'rotate(-6deg)'}}>ما وقع ✓</div></Pop></At> : null}
      </Cam>
      <Burst at={T(59.9)} x={540} y={700} c={RED} />
    </AbsoluteFill>;
  },

  // ── عملي: Dataset على LangSmith اسمها rag-golden-v1 ──
  demo: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const fly = lerp(f, F(T(72.0)), F(T(74.6)), 0, 1, Easing.inOut(Easing.cubic));
    const p2 = f >= F(T(84.9));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(84.9), 1, 0, 0]]}>
        <At x={540} y={390}><Pop at={T(69.41)} y={-40}><Sticker size={56}>🧪 يلا عملي!</Sticker></Pop></At>
        {!p2 ? <>
          {fly < 1 ? <At x={540 - fly * 220} y={720 + fly * 140}><div style={{transform: `scale(${1 - fly * 0.7}) rotate(${-fly * 20}deg)`, opacity: 1 - Math.max(0, fly - 0.8) * 5}}><Pop at={T(70.0)} y={60}><Exam at={T(70.2)} w={520} trick={3} /></Pop></div></At> : null}
          <At x={330} y={880}><Pop at={T(73.76)} from={0.2}><div style={{width: 360, background: INK, borderRadius: 30, padding: '20px 24px', border: `6px solid ${GOLD_LT}`, textAlign: 'center', boxShadow: `10px 12px 0 ${GOLD}`}}>
            <Logo name="langchain" size={70} /><div style={{fontWeight: 800, fontSize: 40, ...goldText, ...ltr}}>LangSmith</div>
            <div style={{fontWeight: 800, fontSize: 30, color: '#fff', ...ltr}}>🗄️ Datasets</div></div></Pop></At>
          <At x={760} y={640}><Pop at={T(74.87)} rot={10}><Term t="Dataset" ar="ورقة امتحان محفوظة" size={64} /></Pop></At>
          <At x={720} y={1010}><Pop at={T(77.09)} from={0.2}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 46, background: GOLD_LT, color: INK, border: `5px solid ${INK}`, borderRadius: 16, padding: '6px 22px', ...ltr}}>rag-golden-v1</div></Pop></At>
          <At x={540} y={1210}><Pop at={T(79.16)} y={50}><div style={{fontFamily: 'monospace', fontSize: 26, background: '#FFFDF8', border: `4px solid ${INK}`, borderRadius: 16, padding: '10px 22px', color: INK, ...ltr}}>
            <span style={{color: '#8F6A1F', fontWeight: 800}}>if not</span> client.has_dataset(<span style={{color: '#1f7a3d'}}>"rag-golden-v1"</span>): <span style={{fontFamily: 'Cairo', fontWeight: 800, color: '#2f8f4e'}}>{f > F(T(83.05)) ? ' ← ما بكررها ✓' : ''}</span></div></Pop></At>
        </> : <>
          <At x={540} y={780}><Pop at={T(85.0)} y={80}><Term2 w={960} size={40} title="python app.py" lines={[{t: T(85.1), text: '$ python app.py', c: '#8F6A1F'}, {t: T(86.95), text: 'Dataset: rag-golden-v1 | عدد الأسئلة: 8', c: '#1f7a3d'}]} /></Pop></At>
          <At x={540} y={1090}><Pop at={T(87.95)} from={2.2} d={9} rot={-10}><div style={{border: `9px solid #2f8f4e`, color: '#2f8f4e', borderRadius: 22, padding: '0 34px', fontWeight: 800, fontSize: 66, background: 'rgba(255,255,255,.92)', transform: 'rotate(-5deg)'}}>ورقة الامتحان جاهزة ✓</div></Pop></At>
        </>}
      </Cam>
      <Burst at={T(77.2)} x={720} y={1010} />
      <Burst at={T(88.0)} x={540} y={1090} c="#2f8f4e" />
    </AbsoluteFill>;
  },

  // ── السر: الامتحان ثابت، وكل تغيير بيرجع لنفس الأسئلة ──
  secret: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const rows: [string, string, string, number][] = [['🤖', 'النموذج', 'Model A → B', 94.7], ['✍️', 'Prompt', 'v1 → v2', 95.6], ['🔎', 'طريقة البحث', 'Semantic → Hybrid', 96.91]];
    const loop = (f / 30) * 120;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.03, 0, 0], [T(97.8), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(89.95)} y={-40}><Sticker size={52}>🤫 والسر الحقيقي</Sticker></Pop></At>
        <At x={540} y={790}><Pop at={T(90.6)} y={60}><div style={{position: 'relative'}}><Exam w={480} trick={3} at={T(90.8)} title="نفس الامتحان" />
          <div style={{position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', fontSize: 80}}>📌</div></div></Pop></At>
        <At x={850} y={560}><Pop at={T(92.6)} from={2} d={9} rot={-15}><Sticker size={54} bg={INK} color={GOLD_LT}>ثابت 🔒</Sticker></Pop></At>
        <At x={540} y={1170}><div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          {rows.map(([ic, k, v, at], i) => <Pop key={i} at={T(at)} x={300} y={0}><div style={{display: 'flex', alignItems: 'center', gap: 16, width: 860, background: '#fff', border: `4px solid ${INK}`, borderRadius: 18, padding: '8px 20px', direction: 'rtl', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>
            <span style={{fontSize: 40}}>{ic}</span><span style={{fontWeight: 800, fontSize: 36, color: INK}}>{k === 'Prompt' ? <span style={ltr}>Prompt</span> : k}</span>
            <span style={{fontWeight: 800, fontSize: 30, color: '#8F6A1F', ...ltr}}>{v}</span>
            <span style={{marginRight: 'auto', fontWeight: 800, fontSize: 30, color: '#2f8f4e', display: 'flex', alignItems: 'center', gap: 6}}>↻ نفس الأسئلة <span style={{display: 'inline-block', transform: `rotate(${loop}deg)`}}>⟳</span></span></div></Pop>)}
        </div></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── الرياضي: نفس المسافة كل يوم → بتعرف إذا فعلًا تحسّنت ──
  athlete: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const runner = {seed: 'run', hair: 'buzz', hairC: '#222', skin: SKINS[3], shirt: GOLD_LT, pants: INK};
    const p2 = f >= F(T(106.9));
    const off = (f * 22) % 240;
    const pts = [[0, 14.2], [1, 13.9], [2, 13.6], [3, 13.2]];
    return <AbsoluteFill>
      <PaperBG tint="#E8F5EC" />
      {!p2 ? <>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <rect x={0} y={1080} width={1080} height={300} fill="#D9785B" />
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 240 - off} y={1220} width={120} height={12} fill="#fff" />)}
          <rect x={0} y={1080} width={1080} height={10} fill="#fff" /><rect x={0} y={1370} width={1080} height={10} fill="#fff" />
          <Char {...runner} x={540} y={1300} s={0.85} walk={0.9} mood="happy" pose={{L: [-120 + Math.sin(f * 0.9) * 70, -340], R: [120 - Math.sin(f * 0.9) * 70, -340]}} />
        </svg>
        <At x={540} y={400}><Pop at={T(101.95)} y={-40}><Sticker size={52}>🏃 زي الرياضي</Sticker></Pop></At>
        <At x={820} y={700}><Pop at={T(103.51)} from={0.2}><div style={{width: 210, height: 210, borderRadius: '50%', background: '#fff', border: `10px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 52, ...ltr}}>⏱ {((f / 30) % 14).toFixed(1)}</div></Pop></At>
        <At x={280} y={720}><Pop at={T(104.83)} rot={-8}><Sticker size={46}>نفس المسافة: <span style={ltr}>100m</span></Sticker></Pop></At>
      </> : <>
        <At x={540} y={400}><Pop at={T(106.99)} y={-40}><Sticker size={50}>📊 هيك بتعرف إذا فعلًا تحسّن</Sticker></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <line x1={160} y1={1100} x2={960} y2={1100} stroke={INK} strokeWidth={6} /><line x1={160} y1={600} x2={160} y2={1100} stroke={INK} strokeWidth={6} />
          {pts.map(([i, v], k) => { const x = 260 + i * 210, y = 640 + (v - 13.0) * 300; const on = f >= F(T(107.3 + k * 0.4));
            return <g key={k} opacity={on ? 1 : 0}>{k > 0 ? <line x1={260 + (i - 1) * 210} y1={640 + (pts[k - 1][1] - 13.0) * 300} x2={x} y2={y} stroke={GOLD} strokeWidth={10} strokeLinecap="round" /> : null}
              <circle cx={x} cy={y} r={20} fill={GOLD_LT} stroke={INK} strokeWidth={5} /></g>; })}
        </svg>
        {pts.map(([i, v], k) => <At key={k} x={260 + i * 210} y={600 + (v - 13.0) * 300 - 20}><Pop at={T(107.3 + k * 0.4)}><div style={{fontWeight: 800, fontSize: 32, color: INK, ...ltr}}>{v}s</div></Pop></At>)}
        {pts.map(([i], k) => <At key={'d' + k} x={260 + i * 210} y={1140}><Pop at={T(107.3 + k * 0.4)}><div style={{fontWeight: 800, fontSize: 28, color: '#6b5a3a', direction: 'rtl'}}>يوم <span style={ltr}>{i + 1}</span></div></Pop></At>)}
        <At x={540} y={1240}><Pop at={T(110.21)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 24, direction: 'rtl'}}>
          <Sticker size={44} bg="#DFF3E4" rot={-3}>📊 رقم</Sticker><span style={{fontWeight: 800, fontSize: 50, color: INK}}>مش</span><Sticker size={44} bg="#FFE3DC" rot={3}><span style={{textDecoration: 'line-through'}}>🤷 حاسس</span></Sticker></div></Pop></At>
      </>}
    </AbsoluteFill>;
  },

  // ── الخلاصة ──
  golden: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={380}><Pop at={0.1} y={-40}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 48, padding: '8px 40px', borderRadius: 99}}>✦ الخلاصة ✦</div></Pop></At>
      <At x={540} y={700}><Pop at={T(112.76)} y={60} rot={-4}><Exam w={460} trick={3} at={T(112.8)} title="امتحان ثابت" /></Pop></At>
      <At x={540} y={1060}><Pop at={T(112.76)} y={50}><div style={{fontWeight: 800, fontSize: 76, color: INK, direction: 'rtl'}}>بدون امتحان ثابت…</div></Pop></At>
      <At x={540} y={1200}><Pop at={T(114.81)} y={50}><div style={{fontWeight: 800, fontSize: 76, color: INK, direction: 'rtl'}}>كل تحسين <Mark at={T(116.1)}>مجرد إحساس.</Mark></div></Pop></At>
    </AbsoluteFill>;
  },

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={119.01} q={123.62} write={129.02} follow={130.41} char={BOSS} theme="#F3ECF6"
    question={<>لو بدك تمتحن بوت شركتك،<br />شو أول <span style={{color: RED}}>سؤال مقلب</span> بتكتبه؟ 😈</>} />,

  next: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <NextScene T={T} at={132.16} day={13} title={<>نموذج بيصحّح ورقة نموذج تاني… <Mark at={T(136.4)}>والنتيجة صدمتني!</Mark></>} theme="#EEF2F8">
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...BOT} seed="judge" x={330} y={1060} s={0.6} mood="smug" pose={POSES.read} />
        <g transform="translate(330,520)"><path d="M-70 -10 L0 -50 L70 -10 L0 30Z" fill={INK} /></g>
        <Char {...BOT} seed="stud" x={760} y={1060} s={0.6} flip mood={f > F(T(137.24)) ? 'shock' : 'worried'} pose={POSES.hold} />
      </svg>
      <At x={540} y={660}><Pop at={T(133.99)} rot={-10}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 14, padding: '10px 26px', fontWeight: 800, fontSize: 60, color: RED, transform: 'rotate(-6deg)', ...ltr}}>? / 8</div></Pop></At>
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={138.92} b={139.83} />,
  outro: () => <Sign start={6} />,
};
