// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Chair, Char, Count, Desk, Draw, F, Laptop, Magnifier, Mark, NAVY, PaperBG, Plant, Pop, POSES, RED, Room, SKINS, Say, Shelf, Sticker, Term, Term2,
  Trophy, WallClock, WindowCity, keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';
import K from './voiceDay13k.json';

// ريل اليوم 13 (LLM-as-a-Judge) — قصة «الأستاذ ومساعده»: 500 ورقة، مساعد بيصحّح، طالب معصّب «جوابي صح وحاطّلي صفر!»
// والأستاذ طلع نموذج AI. الحَكَم بيصحّح 4/8… والمفاجأة إنه الحَكَم نفسه بيغلط. الحل: صحّح المصحّح.

export const KIND13: Record<string, Kind> = {hook: 'paper', intro: 'paper', problem: 'paper', judge: 'paper', run: 'paper', shock: 'paper', teacher: 'paper', golden: 'paper',
  cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const PROF = {seed: 'prof', hair: 'bald', hairC: '#bbb', glasses: true, mustache: true, skin: SKINS[1], shirt: '#fff', jacket: '#6D597A', tie: GOLD, pants: '#3a3a3a'};
const STU = {seed: 'stu', hair: 'curly', hairC: '#3b2414', skin: SKINS[2], shirt: '#E07A5F', pants: '#2d3a55'};
const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const BOT = {seed: 'bot', bot: true};
const JUDGE = {seed: 'judge', bot: true};
const GREEN = '#2f8f4e';
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

// كومة أوراق (SVG)
const Stack: React.FC<{x: number; y: number; n: number; s?: number}> = ({x, y, n, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({length: n}).map((_, i) => <rect key={i} x={-90 + (random('st' + i) - 0.5) * 16} y={-14 - i * 14} width={180} height={16} rx={3} fill={i % 2 ? '#fff' : '#F7F2E7'} stroke="#d4c49a" strokeWidth={2} />)}
  </g>
);
// ختم صغير طاير (1 أخضر / 0 أحمر)
const Mini: React.FC<{v: 0 | 1; size?: number}> = ({v, size = 70}) => (
  <div style={{width: size, height: size, borderRadius: 14, border: `6px solid ${v ? GREEN : RED}`, color: v ? GREEN : RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: size * 0.7, background: 'rgba(255,255,255,.92)', transform: 'rotate(-8deg)', ...ltr}}>{v}</div>
);
// مطرقة القاضي
const Gavel: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = -30}) => (
  <g transform={`scale(${s}) rotate(${rot})`}><rect x={-8} y={-10} width={16} height={120} rx={7} fill="#7a4a2a" /><rect x={-50} y={-50} width={100} height={46} rx={14} fill="#8a5a3a" stroke={INK} strokeWidth={4} /><rect x={-56} y={-46} width={12} height={38} rx={4} fill={GOLD} /><rect x={44} y={-46} width={12} height={38} rx={4} fill={GOLD} /></g>
);
// ورقة جواب مع ختم الحَكَم
const AnswerCard: React.FC<{q: string; a: React.ReactNode; verdict: 0 | 1; vAt: number; truth: 0 | 1; tAt: number; w?: number}> = ({q, a, verdict, vAt, truth, tAt, w = 900}) => {
  const f = useCurrentFrame(); const k = spr(f, F(vAt), 9, 260); const t = f >= F(tAt);
  return <div style={{position: 'relative', width: w, background: '#fff', border: `5px solid ${INK}`, borderRadius: 24, padding: '18px 28px', direction: 'rtl', boxShadow: `12px 14px 0 ${GOLD_LT}`}}>
    <div style={{fontWeight: 800, fontSize: 40, color: '#3D5A80'}}>❓ {q}</div>
    <div style={{fontSize: 34, color: '#333', marginTop: 10, lineHeight: 1.5}}>🤖 {a}</div>
    {t ? <div style={{marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 10, background: truth ? '#DFF3E4' : '#FFE3DC', borderRadius: 14, padding: '4px 18px', fontWeight: 800, fontSize: 34, color: truth ? GREEN : RED}}>{truth ? 'الحقيقة: الجواب صح ✓' : 'الحقيقة: نص الجواب غلط ✗'}</div> : null}
    {k > 0.01 ? <div style={{position: 'absolute', left: -20, top: -40, transform: `scale(${2.4 - 1.4 * Math.min(1, k)})`, opacity: Math.min(1, k * 2)}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Mini v={verdict} size={120} /><div style={{fontWeight: 800, fontSize: 26, color: INK, background: GOLD_LT, borderRadius: 10, padding: '0 10px', marginTop: 6}}>⚖️ الحَكَم</div></div></div> : null}
  </div>;
};

export const S13: Record<string, SceneFC> = {
  // ── الخطّاف: 500 ورقة، مساعد بيصحّح، طالب معصّب… والأستاذ طلع AI ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const night = f < F(T(K.h_morning)); const assist = f >= F(T(K.h_assist)); const student = f >= F(T(K.h_student)); const ai = f >= F(T(K.h_ai));
    const stackN = Math.round(lerp(f, 0, F(T(K.h_assist)), 26, 30)) - Math.round(lerp(f, F(T(K.h_assist)), F(T(K.h_morning)), 0, 22));
    const sx = lerp(f, F(T(K.h_student)) - 2, F(T(K.h_student)) + 12, 1300, 820, Easing.out(Easing.cubic));
    const flyers = assist && night ? Array.from({length: 6}).map((_, i) => { const ph = ((f - F(T(K.h_assist))) / 9 + i / 6) % 1; return {x: 640 + ph * 360, y: 900 - Math.sin(ph * Math.PI) * 300, v: (random('fv' + i + Math.floor((f - F(T(K.h_assist))) / 9)) > 0.5 ? 1 : 0) as 0 | 1, o: 1 - ph}; }) : [];
    return <AbsoluteFill>
      <Cam keys={[[0, 1.12, 0, 80], [T(K.h_assist), 1.0, 0, 0], [T(K.h_student), 1.0, 0, 0], [T(K.h_zero), 1.1, 140, -20], [T(K.h_reveal), 1.0, 0, 0], [T(K.h_ai), 1.08, -120, 0]]}>
        <Room id="h13" wall={night ? '#2E3350' : '#F3ECF6'} floor={night ? '#6b5a48' : '#CDB38A'} pattern="stripes" horizon={1150}>
          <WindowCity x={820} y={300} w={300} h={260} night={night} />
          <WallClock x={250} y={380} s={0.9} speed={night ? 30 : 1} />
          {night ? <g><path d="M300 600 L120 1150 L480 1150Z" fill="rgba(255,226,150,.18)" /><circle cx={300} cy={600} r={26} fill="#FFE596" /></g> : null}
          {!ai ? <Char {...PROF} x={300} y={1300} s={0.9} mood={keyAt(f, [[0, 'worried'], [T(K.h_assist), 'happy'], [T(K.h_student), 'shock'], [T(K.h_reveal), 'neutral']])}
            pose={poseAt(f, [[0, 'scratch'], [T(K.h_assist), 'present'], [T(K.h_student), 'stop']])} />
            : <Char {...BOT} x={300} y={1300} s={0.9} mood="shock" botEyes="normal" pose={POSES.shrug} />}
          <Desk x={420} y={1380} w={640} h={260} c="#8a6a46" />
          <Stack x={480} y={1120} n={Math.max(4, stackN)} />
          {assist && night ? <Char {...BOT} seed="asst" x={720} y={1300} s={0.75} flip mood="happy" botEyes="happy" pose={{L: [-60 + Math.sin(f * 1.4) * 40, -420], R: [80, -470 + Math.abs(Math.sin(f * 1.4)) * 60]}} /> : null}
          {student ? <Char {...STU} x={sx} y={1300} s={0.85} flip mood="angry" talk={inR(f, T(K.h_student), T(K.h_reveal) - 0.2)} pose={poseAt(f, [[0, 'idle'], [T(K.h_student) + 0.4, 'fist']])}
            holdR={<g transform="rotate(10)"><rect x={-60} y={-80} width={120} height={150} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><text x={0} y={40} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={110} fill={RED}>0</text></g>} /> : null}
        </Room>
        {flyers.map((p, i) => <At key={i} x={p.x} y={p.y}><div style={{opacity: p.o, transform: `rotate(${(i - 3) * 12}deg)`}}><Mini v={p.v} size={60} /></div></At>)}
        <At x={540} y={360}><Pop at={T(K.h_teacher)} out={T(K.h_assist)} y={-40}><Sticker size={50}>📚 <span style={ltr}>500</span> ورقة… والنتايج الصبح!</Sticker></Pop></At>
        <At x={700} y={600}><Pop at={T(K.h_assist)} out={T(K.h_morning)} rot={10}><Sticker size={44} bg="#DFF3E4">🤖 مساعد بيصحّح</Sticker></Pop></At>
        {student ? <Say x={680} y={600} at={T(K.h_student)} until={T(K.h_reveal)} size={46} tail="right" bg="#FFE3DC">أستاذ! جوابي صح…<br />و<b style={{color: RED}}>حاطّلي صفر!</b> 😡</Say> : null}
        <At x={540} y={360}><Pop at={T(K.h_ai)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: INK, borderRadius: 30, padding: '10px 34px', border: `6px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}`, direction: 'rtl'}}>
          <span style={{fontWeight: 800, fontSize: 52, color: '#fff'}}>الأستاذ =</span><span style={{fontWeight: 800, fontSize: 60, ...goldText}}>نموذج <span style={ltr}>AI</span> 🤖</span></div></Pop></At>
      </Cam>
      <Burst at={T(K.h_zero)} x={820} y={760} c={RED} n={16} r={300} />
      <Burst at={T(K.h_ai)} x={300} y={800} c={GOLD} n={18} r={360} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={13} me={K.i_me} eng={K.i_eng} series={K.i_series} daily={K.i_daily} today={K.i_today} theme="#F3ECF6" stamp="مين بيصحّح المصحّح؟" />,

  // ── المشكلة: 8 أسئلة… مين بدو يصحّح؟ 100 جواب = يوم كامل، وكل تغيير = من أول ──
  problem: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const n = Math.round(lerp(f, F(T(K.p_100)), F(T(K.p_100) + 1.2), 8, 100, Easing.out(Easing.cubic)));
    const reset = f >= F(T(K.p_again));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(K.p_change), 1, 0, 0], [T(K.p_again), 1.06, 0, 20]]}>
        <At x={540} y={400}><Pop at={T(K.p_exam)} y={-40}><Sticker size={48}>📝 امبارح: امتحان من <span style={ltr}>8</span> أسئلة ذهبية</Sticker></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...MO} x={250} y={1300} s={0.85} mood={keyAt(f, [[0, 'happy'], [T(K.p_who), 'think'], [T(K.p_day), 'worried'], [T(K.p_again), 'angry']])}
            pose={poseAt(f, [[0, 'present'], [T(K.p_who), 'think'], [T(K.p_day), 'facepalm'], [T(K.p_again), 'shrug']])} />
          <Stack x={720} y={1240} n={Math.min(48, Math.round(n / 2.2))} s={1.2} />
        </svg>
        <At x={720} y={640}><Pop at={T(K.p_who)} from={0.2}><div style={{fontWeight: 800, fontSize: 76, color: INK, direction: 'rtl'}}>مين بدّه يصحّح؟ 🤔</div></Pop></At>
        <At x={760} y={800}><Pop at={T(K.p_100)} from={0.2}><div style={{display: 'flex', alignItems: 'baseline', gap: 14, direction: 'rtl'}}><span style={{fontWeight: 800, fontSize: 110, ...goldText, filter: 'drop-shadow(0 5px 0 #111)', ...ltr}}>{n}</span><span style={{fontWeight: 800, fontSize: 44, color: INK}}>جواب</span></div></Pop></At>
        <At x={760} y={950}><Pop at={T(K.p_day)} rot={-8}><Sticker size={44} bg="#FFE3DC">⏰ = يوم كامل!</Sticker></Pop></At>
        {reset ? <At x={720} y={1080}><Pop at={T(K.p_again)} from={2} d={9}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: RED, color: '#fff', borderRadius: 26, padding: '6px 30px', fontWeight: 800, fontSize: 56, direction: 'rtl'}}><span style={{display: 'inline-block', transform: `rotate(${f * 8}deg)`}}>↻</span> من أول!</div></Pop></At> : null}
      </Cam>
    </AbsoluteFill>;
  },

  // ── الحَكَم: سؤال + جواب نموذجي + جواب البوت ← متفقين؟ 1 أو 0 = LLM-as-a-Judge ──
  judge: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const items: [string, string, number][] = [['❓', 'السؤال', K.j_q], ['📗', 'الجواب النموذجي', K.j_ref], ['🤖', 'جواب البوت', K.j_bot]];
    const bang = f >= F(T(K.j_10)) ? Math.max(0, Math.sin((f - F(T(K.j_10))) / 3)) : 0;
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(K.j_three), 1, 0, 0], [T(K.j_term), 1.04, 0, -20]]}>
        <Room id="jd" wall="#F6EBD6" floor="#8a5a3a" pattern="stripes" horizon={1170}>
          <rect x={180} y={300} width={720} height={60} rx={12} fill="#8a5a3a" />
          <text x={540} y={345} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={40} fill={GOLD_LT}>⚖️ محكمة التصحيح</text>
          <Char {...JUDGE} x={540} y={1260} s={0.7} mood={keyAt(f, [[0, 'smug'], [T(K.j_ask), 'neutral']])} botEyes={keyAt(f, [[0, 'normal'], [T(K.j_three), 'search'], [T(K.j_10), 'normal']])}
            pose={{L: [-128, -292], R: [150, -560 + bang * 80]}} holdR={<Gavel s={0.9} rot={-40 + bang * 30} />} />
          <path d="M290 1260 L790 1260 L760 1170 L320 1170Z" fill="#6e4b2a" /><rect x={300} y={1140} width={480} height={40} rx={8} fill="#8a5a3a" />
          <g transform="translate(540,900)"><path d="M-150 -120 L0 -170 L150 -120 L150 -100 L-150 -100Z" fill={INK} opacity={0} /></g>
        </Room>
        <At x={540} y={460}><Pop at={T(K.j_assist)} out={T(K.j_three)} y={-40}><Sticker size={46}>🤖 نموذج ثاني… شغلته يصحّح بس</Sticker></Pop></At>
        {items.map(([ic, t, at], i) => <At key={i} x={[230, 540, 850][i]} y={500}><Pop at={T(at)} out={T(K.j_term)} y={-200} rot={(i - 1) * 12}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: '#fff', border: `5px solid ${INK}`, borderRadius: 22, padding: '10px 18px', boxShadow: `6px 7px 0 ${GOLD_LT}`, transform: `rotate(${(i - 1) * 4}deg)`}}>
          <span style={{fontSize: 56}}>{ic}</span><span style={{fontWeight: 800, fontSize: 32, color: INK, whiteSpace: 'nowrap', direction: 'rtl'}}>{t}</span></div></Pop></At>)}
        <At x={540} y={660}><Pop at={T(K.j_ask)} out={T(K.j_term)} from={0.2}><div style={{fontWeight: 800, fontSize: 70, color: INK, direction: 'rtl', background: '#FFF8E6', border: `5px solid ${INK}`, borderRadius: 26, padding: '4px 30px'}}>متفقين؟ 🤝</div></Pop></At>
        <At x={190} y={830}><Pop at={T(K.j_10)} from={0.2} rot={-14}><Mini v={1} size={130} /></Pop></At>
        <At x={890} y={830}><Pop at={T(K.j_10) + 0.5} from={0.2} rot={14}><Mini v={0} size={130} /></Pop></At>
        <At x={540} y={540}><Pop at={T(K.j_term)} from={0.2}><Term t="LLM-as-a-Judge" ar="النموذج الحَكَم" size={82} /></Pop></At>
      </Cam>
      <Burst at={T(K.j_term)} x={540} y={540} />
    </AbsoluteFill>;
  },

  // ── التصحيح: 8 أوراق، ختم ورا ختم… النتيجة 4 / 8 ──
  run: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const v: (0 | 1)[] = [0, 0, 0, 1, 1, 1, 0, 1];
    const done = f >= F(T(K.r_res));
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.03, 0, 0], [T(K.r_res), 1.06, 0, 40], [T(K.r_weak), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(K.r_go)} y={-40}><Sticker size={54}>🧪 يلا عملي!</Sticker></Pop></At>
        <At x={540} y={760}><div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 200px)', gap: 22, direction: 'rtl'}}>
          {v.map((x, i) => { const at = K.r_grade + i * ((K.r_res - K.r_grade - 0.2) / 8); return <Pop key={i} at={T(K.r_bot) + i * 0.08} from={0.4}><div style={{position: 'relative', height: 230, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: 14, boxShadow: `5px 6px 0 ${GOLD_LT}`}}>
            <div style={{fontWeight: 800, fontSize: 26, color: '#8F6A1F', ...ltr, textAlign: 'right'}}>Q{i + 1}</div>
            {[0, 1, 2, 3].map((k) => <div key={k} style={{height: 10, borderRadius: 5, background: '#E5DCCB', marginTop: 12, width: `${90 - (k * 17) % 40}%`}} />)}
            {f >= F(T(at)) ? <div style={{position: 'absolute', right: 30, bottom: 20, transform: `scale(${2 - Math.min(1, spr(f, F(T(at)), 9, 260))})`}}><Mini v={x} size={84} /></div> : null}
          </div></Pop>; })}
        </div></At>
        <At x={540} y={1130}><Pop at={T(K.r_res)} from={2.4} d={8}><div style={{display: 'flex', alignItems: 'baseline', gap: 18, direction: 'rtl'}}><span style={{fontWeight: 800, fontSize: 60, color: INK}}>النتيجة:</span><span style={{fontWeight: 800, fontSize: 150, color: RED, filter: 'drop-shadow(0 6px 0 #111)', ...ltr}}>4 / 8</span></div></Pop></At>
        <At x={540} y={1265}><Pop at={T(K.r_weak)} y={30}><Sticker size={42} bg="#FFE3DC">😞 خلص… البوت ضعيف؟</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── الصدمة: الحَكَم نفسه بيغلط ──
  shock: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(K.s_leave)); const end = f >= F(T(K.s_judgewrong));
    return <AbsoluteFill>
      <PaperBG tint={p2 ? '#FFEDE8' : '#EEF2F8'} />
      <Cam keys={[[0, 1.03, 0, 0], [T(K.s_zero), 1.06, 0, 30], [T(K.s_leave), 1, 0, 0], [T(K.s_one), 1.06, 0, 30], [T(K.s_judgewrong), 1, 0, 0]]}>
        <At x={540} y={390}><Pop at={T(K.s_open)} out={T(K.s_judgewrong)} y={-40}><Sticker size={46}>🔍 فتحت الأوراق وحدة وحدة…</Sticker></Pop></At>
        {!end ? <At x={560} y={800}>{!p2
          ? <Pop at={T(K.s_ret)} y={80}><AnswerCard q="ما سياسة الاسترجاع؟" a="يمكن للعميل استرجاع المنتج خلال أربعة عشر يومًا…" truth={1} tAt={T(K.s_ret) + 1.2} verdict={0} vAt={T(K.s_zero)} /></Pop>
          : <Pop at={T(K.s_leave)} y={80}><AnswerCard q="كم مدة الإجازة السنوية؟" a={<>واحدة وعشرون يومًا… وتزيد إلى <span style={{background: '#FFD6CC', textDecoration: `underline wavy ${RED}`}}>ثلاثة وعشرين</span> <span style={{color: GREEN, fontWeight: 800}}>(الصح: 30)</span></>} truth={0} tAt={T(K.s_leave) + 1.4} verdict={1} vAt={T(K.s_one)} /></Pop>}</At>
          : <>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
              <Char {...JUDGE} x={540} y={1300} s={0.78} mood="shock" botEyes="x" pose={POSES.facepalm} holdL={<Gavel s={0.8} rot={70} />} />
            </svg>
            <At x={540} y={500}><Pop at={T(K.s_judgewrong)} from={2.2} d={9}><div style={{fontWeight: 800, fontSize: 84, color: RED, direction: 'rtl', textAlign: 'center', filter: 'drop-shadow(0 5px 0 #111)'}}>الحَكَم نفسه<br />كان بيغلط! 😱</div></Pop></At>
          </>}
        {!end && !p2 ? <At x={850} y={1140}><Pop at={T(K.s_zero)} rot={-12}><Sticker size={42} bg={RED} color="#fff">صح… وأخد صفر!</Sticker></Pop></At> : null}
        {!end && p2 ? <At x={850} y={1160}><Pop at={T(K.s_one)} rot={-12}><Sticker size={42} bg={RED} color="#fff">غلط… وأخد واحد!</Sticker></Pop></At> : null}
      </Cam>
      <Burst at={T(K.s_zero)} x={250} y={700} c={RED} />
      <Burst at={T(K.s_one)} x={250} y={700} c={RED} />
      <Burst at={T(K.s_judgewrong)} x={540} y={500} c={RED} n={18} r={380} />
    </AbsoluteFill>;
  },

  // ── الأستاذ الشاطر: بيسحب 10 أوراق عشوائية وبيصحّحهم بنفسه ← وأنا هيك مع البوت ──
  teacher: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(K.t_me));
    const pulled = Math.floor(lerp(f, F(T(K.t_ten)), F(T(K.t_ten) + 1.6), 0, 10.99, Easing.linear));
    return <AbsoluteFill>
      {!p2 ? <Cam keys={[[0, 1.04, 0, 20], [T(K.t_self), 1.08, -80, 0], [T(K.t_err), 1, 0, 0]]}>
        <Room id="tc" wall="#F3ECF6" floor="#CDB38A" pattern="stripes" horizon={1150}>
          <WallClock x={860} y={380} s={0.8} speed={1} />
          <Char {...PROF} x={330} y={1300} s={0.9} mood={keyAt(f, [[0, 'smug'], [T(K.t_ten), 'happy'], [T(K.t_self), 'think'], [T(K.t_err), 'smug']])}
            pose={poseAt(f, [[0, 'hips'], [T(K.t_ten), 'present'], [T(K.t_self), 'read']])} holdL={f >= F(T(K.t_self)) ? <Magnifier s={0.6} rot={-20} /> : null} />
          <Desk x={540} y={1380} w={760} h={240} c="#8a6a46" />
          <Stack x={800} y={1140} n={24} />
          {f >= F(T(K.t_err)) ? <Char {...BOT} seed="asst" x={880} y={1300} s={0.6} flip mood="happy" botEyes="happy" pose={POSES.cheer} /> : null}
        </Room>
        <At x={540} y={380}><Pop at={T(K.t_q)} y={-40}><Sticker size={50}>🧑‍🏫 طب شو عمل الأستاذ الشاطر؟</Sticker></Pop></At>
        <At x={720} y={640}><div style={{display: 'flex', flexWrap: 'wrap', width: 500, gap: 8, justifyContent: 'center', direction: 'rtl'}}>
          {Array.from({length: 10}).map((_, i) => i < pulled ? <div key={i} style={{width: 90, height: 112, background: '#fff', border: `3px solid ${INK}`, borderRadius: 8, transform: `rotate(${(random('pr' + i) - 0.5) * 16}deg)`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6}}>
            {f >= F(T(K.t_self)) + i * 3 ? <span style={{fontWeight: 800, fontSize: 40, color: i === 6 ? RED : GREEN}}>{i === 6 ? '✗' : '✓'}</span> : <span style={{fontSize: 30}}>🎲</span>}</div> : null)}
        </div></At>
        <At x={720} y={470}><Pop at={T(K.t_ten)} rot={-6}><Sticker size={40}>🎲 <span style={ltr}>10</span> أوراق عشوائية</Sticker></Pop></At>
        <At x={560} y={1010}><Pop at={T(K.t_err)} rot={8}><Sticker size={34} bg="#DFF3E4">لقى غلط؟ ← تدريب… أو مساعد أشطر 💪</Sticker></Pop></At>
      </Cam> : <Cam keys={[[0, 1.03, 0, 0], [T(K.t_small), 1, 0, 0], [T(K.t_strong), 1.05, 0, -20]]}>
        <Room id="tm" wall="#EAF3EC" floor="#D8C3A0" pattern="dots" horizon={1150}>
          <Char {...MO} x={260} y={1300} s={0.85} mood={keyAt(f, [[0, 'smug'], [T(K.t_sample), 'think'], [T(K.t_strong), 'grin']])} pose={poseAt(f, [[0, 'present'], [T(K.t_sample), 'read'], [T(K.t_strong), 'point']])}
            holdL={inR(f, T(K.t_sample), T(K.t_small)) ? <Magnifier s={0.6} rot={-20} /> : null} />
          {f >= F(T(K.t_small)) ? <><Desk x={700} y={1380} w={520} h={200} c="#E9D6B0" /><Laptop x={700} y={1180} s={0.9} screen={<div style={{height: '100%', background: '#11161f', color: GOLD_LT, fontFamily: 'monospace', fontWeight: 800, fontSize: 22, padding: 12, direction: 'ltr'}}>judge: Qwen2.5-3B<br />device: 💻 local<br /><span style={{color: '#FF8A73'}}>accuracy: ??</span></div>} /></> : null}
          {f >= F(T(K.t_strong)) ? <g><Char {...JUDGE} seed="big" x={880} y={1050} s={0.55} mood="smug" botEyes="happy" pose={POSES.cheer} /><path d="M830 380 L850 330 L880 370 L910 330 L930 380Z" fill={GOLD_LT} stroke={INK} strokeWidth={4} /></g> : null}
        </Room>
        <At x={540} y={380}><Pop at={T(K.t_me)} y={-40}><Sticker size={48}>🤖 وأنا هيك بعمل مع البوت</Sticker></Pop></At>
        {f < F(T(K.t_small)) ? <At x={700} y={800}><Pop at={T(K.t_sample)} y={60}><div style={{display: 'flex', gap: 12}}>{[1, 0, 1].map((v, i) => <div key={i} style={{width: 120, height: 150, background: '#fff', border: `4px solid ${INK}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${(i - 1) * 8}deg)`}}><Mini v={v as 0 | 1} size={64} /></div>)}</div></Pop></At> : null}
        {f < F(T(K.t_small)) ? <At x={700} y={1010}><Pop at={T(K.t_sample) + 0.4} rot={-6}><Sticker size={38}>👀 عينة بعيني</Sticker></Pop></At> : null}
        <At x={880} y={1230}><Pop at={T(K.t_strong)} rot={10}><Sticker size={40} bg={INK} color={GOLD_LT}>👑 حَكَم أقوى</Sticker></Pop></At>
      </Cam>}
    </AbsoluteFill>;
  },

  // ── الخلاصة ──
  golden: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={380}><Pop at={0.1} y={-40}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 48, padding: '8px 40px', borderRadius: 99}}>✦ الخلاصة ✦</div></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...JUDGE} x={330} y={980} s={0.5} mood="smug" pose={POSES.idle} holdR={<Gavel s={0.8} />} />
        {f >= F(T(K.g2)) ? <Char {...MO} x={760} y={980} s={0.5} flip mood="grin" pose={POSES.read} holdL={<Magnifier s={0.7} rot={-20} />} /> : null}
      </svg>
      <At x={540} y={1060}><Pop at={T(K.g1)} y={50}><div style={{fontWeight: 800, fontSize: 70, color: INK, direction: 'rtl'}}>خلّي النموذج يصحّح…</div></Pop></At>
      <At x={540} y={1200}><Pop at={T(K.g2)} y={50}><div style={{fontWeight: 800, fontSize: 70, color: INK, direction: 'rtl'}}>بس إنت، <Mark at={T(K.g2) + 0.4}>صحّح المصحّح.</Mark></div></Pop></At>
    </AbsoluteFill>;
  },

  // ── الدعوة + تشويقة بكرة ──
  cta: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    if (f < F(T(K.c_next))) return <CtaScene T={T} gh={K.c_gh} q={K.c_q} write={K.c_write} follow={K.c_follow} char={MO} theme="#F3ECF6"
      question={<>بتثق بنموذج يصحّح شغل نموذج ثاني؟<br /><span style={{fontSize: 46}}>ولا بتراجع وراه؟ 🤔</span></>} />;
    return <NextScene T={T} at={K.c_next + 0.3} day={14} title={<>نفس العلامة بالضبط… <Mark at={K.c_next + 1.5 - t0}>بس واحد فضح حاله بالوقت!</Mark></>} theme="#EEF2F8">
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...BOT} seed="ca" x={330} y={1040} s={0.55} mood="smug" pose={POSES.hips} />
        <Char {...BOT} seed="cb" x={750} y={1040} s={0.55} flip mood="worried" botEyes="dots" pose={POSES.hold} />
      </svg>
      {[330, 750].map((x, i) => <At key={i} x={x} y={500}><Pop at={T(K.c_next) + 0.4 + i * 0.3} from={0.2}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, padding: '6px 24px', fontWeight: 800, fontSize: 48, color: INK, ...ltr}}>5/8 {i ? '⏱ ?' : '⏱ ?'}</div></Pop></At>)}
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={K.sig_a} b={K.sig_b} />,
  outro: () => <Sign start={6} />,
};
