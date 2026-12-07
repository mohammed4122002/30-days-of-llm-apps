// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Desk, Draw, F, Laptop, Magnifier, Mark, PaperBG, Plant, Pop, POSES, RED, Room, SKINS, Say, Sticker, WindowCity,
  keyAt, lerp, poseAt} from './storyKit';
import {CtaScene, IntroCard, SignatureLight} from './storyScenes';

// ريل اليوم 15 (LangSmith Monitoring: tags + metadata + feedback) — قصة «البوت اللي ما بيشتكي»:
// المحل بيفضى من وراك وإنت شايف «كل إشي تمام ✓» ← البوت تعبان وساكت (3 عدادات) ← ملصقات prod/v2/free على الطلب
// ← 👍 بخيط ذهبي لنفس الطلب ← تجربة حقيقية ← فلتر بـ LangSmith ← بتعرف قبل ما يشتكوا ← 3 قواعد ← «مراقبة».

export const KIND15: Record<string, Kind> = {hook: 'paper', intro: 'paper', silent: 'paper', tags: 'paper', feedback: 'paper', live: 'paper', filter: 'paper',
  use: 'paper', save: 'paper', cta: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const BOT = {seed: 'sup', bot: true};
const C1 = {seed: 'c1', hair: 'hijab', hijabC: '#3D5A80', skin: SKINS[0], shirt: '#F2CC8F', pants: '#3D405B'};
const C2 = {seed: 'c2', hair: 'curly', hairC: '#3b2a1e', skin: SKINS[3], shirt: '#81B29A', pants: '#2d3a55'};
const C3 = {seed: 'c3', hair: 'side', hairC: '#1d1d1d', skin: SKINS[1], shirt: '#E07A5F', pants: '#3D405B', glasses: true};
const GREEN = '#2f8f4e';

// بطاقة طلب (Run) مع ملصقات
const TAGS: [string, string, number][] = [['prod', '#E3EEF8', 24.84], ['v2', '#FFF1C4', 25.53], ['free', '#DFF3E4', 26.21], ['user: free', '#F6E3F3', 27.22]];
const RunCard: React.FC<{T: (s: number) => number; w?: number; tagsAt?: boolean; glow?: number}> = ({T, w = 760, tagsAt = true, glow = 0}) => (
  <div style={{width: w, background: '#fff', border: `6px solid ${INK}`, borderRadius: 30, padding: '22px 30px', boxShadow: `10px 12px 0 ${GOLD_LT}, 0 0 ${60 * glow}px rgba(232,192,102,${glow})`, direction: 'ltr'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 34, color: INK}}>🧾 Run #4821</span>
      <span style={{fontFamily: 'monospace', fontSize: 24, color: '#8c8377'}}>policy-bot</span></div>
    <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: '#5a4b33', direction: 'rtl', margin: '10px 0 14px'}}>«اكتبلي جملة ترحيب لموظف جديد»</div>
    <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', minHeight: 64}}>
      {TAGS.map(([t, bg, at], i) => tagsAt ? <Pop key={i} at={T(at)} from={2.4} d={7} rot={(i % 2 ? 6 : -6)}>
        <span style={{display: 'inline-block', fontFamily: 'monospace', fontWeight: 800, fontSize: 32, background: bg, border: `4px solid ${INK}`, borderRadius: 14, padding: '4px 18px', color: INK, boxShadow: '4px 5px 0 rgba(0,0,0,.18)'}}>🏷 {t}</span></Pop> : null)}
    </div>
  </div>
);
// عدّاد بإبرة
const Gauge: React.FC<{label: string; ar: string; at: number; T: (s: number) => number; x: number}> = ({label, ar, at, T, x}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(T(at)) - 20, F(T(at)) + 10, 0, 1, Easing.out(Easing.back(2)));
  const ang = -70 + k * 135 + Math.sin(f / 3) * 2 * k;
  return <g transform={`translate(${x},520)`}>
    <path d="M-130 0 A130 130 0 0 1 130 0" fill="#fff" stroke={INK} strokeWidth={8} />
    <path d="M-110 0 A110 110 0 0 1 -40 -103" fill="none" stroke="#5BD08A" strokeWidth={22} /><path d="M-40 -103 A110 110 0 0 1 40 -103" fill="none" stroke={GOLD_LT} strokeWidth={22} />
    <path d="M40 -103 A110 110 0 0 1 110 0" fill="none" stroke="#FF6B5B" strokeWidth={22} />
    <g transform={`rotate(${ang})`}><path d="M-8 0 L0 -105 L8 0Z" fill={INK} /></g><circle r={16} fill={INK} />
    <text y={60} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={30} fill={INK}>{label}</text>
    <text y={102} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={32} fill={k > 0.6 ? RED : '#8c8377'}>{ar}</text>
  </g>;
};

export const S15: Record<string, SceneFC> = {
  // ── الخطّاف: الشاشة بتقول «تمام ✓»… والزباين بيطلعوا من الباب ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const out = (i: number) => lerp(f, F(T(0.4 + i * 0.9)), F(T(1.6 + i * 0.9)), 0, 1, Easing.in(Easing.quad));
    const users = Math.round(lerp(f, F(T(0.3)), F(T(3.4)), 120, 73, Easing.linear));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.08, 0, 40], [T(3.2), 1.0, 0, 0]]}>
        <Room id="h15" wall="#EAF3EC" floor="#CDB38A" pattern="stripes" horizon={1250}>
          <rect x={800} y={700} width={220} height={550} rx={10} fill="#B08458" stroke={INK} strokeWidth={8} />
          <rect x={820} y={720} width={180} height={530} fill="#2b2721" opacity={0.85} />
          <text x={910} y={680} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={36} fill={RED}>🚪 خروج</text>
          {[C1, C2, C3].map((c, i) => <Char key={i} {...c} x={lerp(out(i), 0, 1, 560 - i * 60, 940)} y={1270} s={0.55} walk={out(i) > 0 && out(i) < 1 ? 0.5 : 0}
            mood="angry" pose={POSES.idle} opacity={1 - Math.max(0, out(i) - 0.85) * 6.6} />)}
          <Desk x={290} y={1330} w={480} h={250} c="#B08458" />
          <Char {...MO} x={200} y={1250} s={0.62} mood={keyAt(f, [[0, 'happy'], [T(3.26), 'smug']])} pose={POSES.type} />
          <Laptop x={400} y={1080} s={0.95} flip screen={<div style={{height: '100%', background: '#DFF3E4', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontSize: 54, color: GREEN, fontWeight: 800}}>✓</div><div style={{fontWeight: 800, fontSize: 26, color: GREEN}}>كل إشي تمام</div></div>} />
        </Room>
        <At x={540} y={300}><Pop at={T(0.1)} y={-40}><Sticker size={36} bg={INK} color={GOLD_LT}><span style={ltr}>SILENT FAILURE</span></Sticker></Pop></At>
        <At x={720} y={470}><Pop at={T(0.6)} rot={6}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 20, padding: '8px 26px', fontWeight: 800, fontSize: 46, color: users < 100 ? RED : INK, direction: 'ltr', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>👥 {users} ↓</div></Pop></At>
        <At x={540} y={1560}><Pop at={T(2.69)} from={2.2} d={9}><div style={{fontWeight: 800, fontSize: 76, color: RED, direction: 'rtl', transform: 'rotate(-3deg)', background: 'rgba(255,255,255,.9)', borderRadius: 24, padding: '0 30px', filter: 'drop-shadow(0 5px 0 #111)'}}>وإنت مش داري! 🙈</div></Pop></At>
      </Cam>
      <Burst at={T(3.26)} x={540} y={1560} c={RED} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={15} me={4.27} eng={6.27} series={8.35} daily={9.87} today={12.82} theme="#EAF3EC" stamp="المراقبة" />,

  // ── ما بيصرّخ لما يتعب: البوت ساكت والعدّادات بتحمرّ ──
  silent: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const tired = lerp(f, F(T(18.0)), F(T(21.0)), 0, 1, Easing.linear);
    return <AbsoluteFill>
      <PaperBG tint="#FDF0E0" />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Gauge label="LATENCY" ar="بيبطّأ" at={18.43} T={T} x={200} />
        <Gauge label="COST" ar="بيغلى" at={19.37} T={T} x={540} />
        <Gauge label="QUALITY" ar="بتضعف" at={20.36} T={T} x={880} />
        <Char {...BOT} x={540} y={1260} s={0.62 - tired * 0.03} tilt={tired * 8} mood={keyAt(f, [[0, 'neutral'], [T(18.4), 'worried'], [T(20.3), 'sad']])}
          botEyes={keyAt(f, [[0, 'normal'], [T(19.4), 'dots']])} pose={poseAt(f, [[0, 'idle'], [T(19.4), 'facepalm']])} />
        {[0, 1, 2].map((i) => <circle key={i} cx={610 + i * 26} cy={760 + ((f * 3 + i * 40) % 120)} r={9} fill="#7FC8F8" opacity={tired} />)}
      </svg>
      <At x={540} y={220}><Pop at={T(15.95)} y={-40}><Sticker size={54}>🤐 ما بيصرّخ لما يتعب</Sticker></Pop></At>
      <At x={540} y={820}><Pop at={T(17.0)}><Sticker size={30} bg={INK} color={GOLD_LT}><span style={ltr}>SLOWER · PRICIER · WORSE</span></Sticker></Pop></At>
    </AbsoluteFill>;
  },

  // ── الحل: ملصقات على كل طلب ──
  tags: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <At x={540} y={260}><Pop at={T(22.0)} y={-40}><Sticker size={56} bg={GOLD_LT}>💡 الحل: ملصقات على كل طلب</Sticker></Pop></At>
      <At x={540} y={390}><Pop at={T(22.7)}><Sticker size={30} bg={INK} color={GOLD_LT}><span style={ltr}>TAGS · METADATA</span></Sticker></Pop></At>
      <At x={540} y={680}><Pop at={T(22.3)} y={60}><RunCard T={T} /></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char {...MO} x={300} y={1260} s={0.55} mood={keyAt(f, [[0, 'think'], [T(24.8), 'grin']])}
          pose={poseAt(f, [[0, 'idle'], [T(24.6), {L: [-128, -292], R: [200, -640]}], [T(25.4), {L: [-128, -292], R: [240, -600]}], [T(26.1), {L: [-128, -292], R: [200, -660]}], [T(27.4), 'present']], 5)} />
      </svg>
      <At x={790} y={1060}><Pop at={T(27.22)} rot={-6}><Sticker size={36}>+ نوع المستخدم <span style={{...ltr, color: '#8F6A1F'}}>metadata</span></Sticker></Pop></At>
    </AbsoluteFill>;
  },

  // ── 👍 بخيط ذهبي لنفس الطلب بالضبط ──
  feedback: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const press = f >= F(T(30.86)) && f < F(T(31.6));
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={420}><RunCard T={T} w={720} tagsAt={false} glow={f >= F(T(34.0)) ? 0.6 : 0} /></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Draw d="M330 1010 C 300 860, 520 760, 540 560" at={T(32.86)} dur={1.2} w={10} />
        <Char {...C1} x={330} y={1280} s={0.62} mood={keyAt(f, [[0, 'neutral'], [T(30.86), 'happy']])} pose={poseAt(f, [[0, 'phone'], [T(30.6), {L: [-128, -292], R: [150, -520]}]])}
          holdR={<g transform={`scale(${press ? 0.9 : 1})`}><rect x={-44} y={-84} width={88} height={160} rx={16} fill={INK} /><rect x={-38} y={-76} width={76} height={146} rx={10} fill="#F8F5EE" />
            <text x={0} y={-4} textAnchor="middle" fontSize={46}>👍</text><text x={0} y={56} textAnchor="middle" fontSize={30} opacity={0.35}>👎</text></g>} />
      </svg>
      <At x={760} y={1000}><Pop at={T(30.86)} from={2.2} d={8}><div style={{fontSize: 150, filter: 'drop-shadow(0 6px 0 #111)'}}>👍</div></Pop></At>
      <At x={760} y={740}><Pop at={T(32.86)} rot={-6}><Sticker size={36} bg={INK} color={GOLD_LT}><span style={ltr}>FEEDBACK → run_id</span></Sticker></Pop></At>
      <At x={540} y={650}><Pop at={T(34.87)} from={2.4} d={8}><div style={{border: `9px solid ${GREEN}`, color: GREEN, borderRadius: 22, padding: '0 28px', fontWeight: 800, fontSize: 60, background: 'rgba(255,255,255,.95)', transform: 'rotate(-6deg)', ...ltr}}>LINKED ✓</div></Pop></At>
      <Burst at={T(34.9)} x={540} y={650} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── جرّبتها حقيقي ──
  live: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const typed = (s: string, a: number, b: number) => { const ch = Array.from(s); return ch.slice(0, Math.round(lerp(f, F(T(a)), F(T(b)), 0, ch.length, Easing.linear))).join(''); };
    const line = (c: string, txt: React.ReactNode, at: number, rtl = false) => f >= F(T(at)) ? <div style={{color: c, direction: rtl ? 'rtl' : 'ltr', textAlign: rtl ? 'right' : 'left', marginTop: 10}}>{txt}</div> : null;
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <At x={540} y={240}><Pop at={T(35.5)} y={-40}><Sticker size={52}>🧪 جرّبتها حقيقي</Sticker></Pop></At>
      <At x={540} y={700}><Pop at={T(35.7)} y={60}>
        <div style={{width: 900, background: '#14161b', border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `12px 14px 0 ${GOLD_LT}`, overflow: 'hidden', fontFamily: 'monospace', fontSize: 34, fontWeight: 700}}>
          <div style={{display: 'flex', gap: 10, padding: '14px 20px', background: '#23262d'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />)}
            <span style={{color: '#8c8377', marginLeft: 16, fontSize: 24}}>python day-15/app.py</span></div>
          <div style={{padding: '14px 26px 26px', minHeight: 420}}>
            {line('#8c8377', '$ tags=["prod","v2"]  metadata={"user":"free"}', 35.8)}
            {line('#e9e2d4', <span style={{fontFamily: 'Cairo'}}>&gt; {typed('اكتبلي جملة ترحيب لموظف جديد', 37.1, 38.8)}</span>, 37.0, true)}
            {line('#5BD08A', <span style={{fontFamily: 'Cairo'}}>{typed('«مرحباً بك في فريقنا… سعيدين بانضمامك!» 🎉', 38.9, 39.9)}</span>, 38.9, true)}
            {line(GOLD_LT, '👍 feedback sent  score=1', 40.56)}
            {line('#5BD08A', '✓ linked to run 4821', 41.65)}
          </div></div></Pop></At>
      <At x={540} y={1110}><Pop at={T(41.65)} from={2.2} d={9} rot={-4}><Sticker size={44} bg="#DFF3E4">🔗 انربط برقم الطلب</Sticker></Pop></At>
    </AbsoluteFill>;
  },

  // ── فلتر بـ LangSmith: النسخة الثانية بس، المجانيين بس، مين انبسط ومين لا ──
  filter: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const ROWS: [string, string, string][] = [['v1', 'pro', '👍'], ['v2', 'free', '👍'], ['v1', 'free', '👎'], ['v2', 'free', '👎'], ['v2', 'pro', '👍'], ['v2', 'free', '👍'], ['v1', 'pro', '👎']];
    const f1 = f >= F(T(47.15)), f2 = f >= F(T(49.83)), good = f >= F(T(51.55)), bad = f >= F(T(52.48));
    return <AbsoluteFill>
      <PaperBG tint="#F3ECF6" />
      <At x={540} y={220}><Pop at={T(43.85)} y={-40}><Sticker size={50}>🔍 فلتر ← شوف ← صلّح</Sticker></Pop></At>
      <At x={540} y={710}><Pop at={T(44.85)} y={60}>
        <div style={{width: 900, background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `12px 14px 0 ${GOLD_LT}`, overflow: 'hidden', direction: 'ltr'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', background: INK}}>
            <span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 30, color: GOLD_LT}}>🦜 LangSmith</span><span style={{flex: 1}} />
            {[['tags: v2', 47.15], ['user: free', 49.83]].map(([t, at]) => <Pop key={t as string} at={T(at as number)} from={2} d={7}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 26, background: GOLD_LT, color: INK, borderRadius: 12, padding: '4px 14px'}}>⏷ {t}</span></Pop>)}
          </div>
          {ROWS.map(([v, u, fb], i) => {
            const hide = (f1 && v !== 'v2') || (f2 && u !== 'free');
            const hl = !hide && ((good && fb === '👍') ? '#DFF3E4' : (bad && fb === '👎') ? '#FFE3DC' : '#fff');
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: hide ? '0 22px' : '12px 22px', height: hide ? 0 : 70, opacity: hide ? 0 : 1, overflow: 'hidden', background: hl || '#fff', borderTop: '2px solid #eee', fontFamily: 'monospace', fontSize: 30, fontWeight: 700, color: INK}}>
              <span style={{width: 150, color: '#8c8377'}}>run {4815 + i}</span><span style={{width: 90}}>{v}</span><span style={{width: 120}}>{u}</span><span style={{fontSize: 38}}>{fb}</span></div>;
          })}
        </div></Pop></At>
      <At x={290} y={1130}><Pop at={T(51.55)} rot={-6}><Sticker size={40} bg="#DFF3E4">😊 مين انبسط</Sticker></Pop></At>
      <At x={790} y={1130}><Pop at={T(52.48)} rot={6}><Sticker size={40} bg="#FFE3DC">😞 ومين لا</Sticker></Pop></At>
    </AbsoluteFill>;
  },

  // ── وين بتفيدك: بوت خدمة زباين… بتعرف قبل ما يشتكوا ──
  use: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const b1 = lerp(f, F(T(58.3)), F(T(59.3)), 0, 0.48), b2 = lerp(f, F(T(58.5)), F(T(59.6)), 0, 0.86);
    const fixed = f >= F(T(60.71));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(60.6), 1, 0, 0]]}>
        <Room id="use15" wall="#FDF0E0" floor="#CDB38A" pattern="dots" horizon={1250}>
          
          <rect x={80} y={1060} width={460} height={190} rx={14} fill="#B08458" stroke={INK} strokeWidth={6} />
          <text x={310} y={1170} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={44} fill="#fff">خدمة الزباين</text>
          <Char {...BOT} x={310} y={1070} s={0.5} mood={fixed ? 'grin' : 'neutral'} botEyes={fixed ? 'happy' : 'normal'} pose={POSES.wave} />
          <Char {...C2} x={760} y={1270} s={0.6} flip mood={keyAt(f, [[0, 'worried'], [T(60.71), 'happy']])} pose={POSES.idle} />
        </Room>
        <At x={540} y={240}><Pop at={T(54.21)} y={-40}><Sticker size={52} bg={GOLD_LT}>📍 وين بتفيدك؟</Sticker></Pop></At>
        <At x={540} y={520}><Pop at={T(58.26)} y={40}>
          <div style={{width: 620, background: '#fff', border: `6px solid ${INK}`, borderRadius: 26, padding: '20px 28px', boxShadow: `10px 12px 0 ${GOLD_LT}`, direction: 'ltr'}}>
            <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: INK, direction: 'rtl', marginBottom: 10}}>📊 أي نسخة أحسن؟ <span style={{fontSize: 24, color: '#8c8377'}}>(👍 من الزباين)</span></div>
            {[['v1', b1, '#E07A5F'], ['v2', b2, GREEN]].map(([n, k, c]) => <div key={n as string} style={{display: 'flex', alignItems: 'center', gap: 14, margin: '10px 0'}}>
              <span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 32, width: 50}}>{n}</span>
              <div style={{flex: 1, height: 40, background: '#eee', borderRadius: 12, overflow: 'hidden'}}><div style={{width: `${(k as number) * 100}%`, height: '100%', background: c as string}} /></div></div>)}
          </div></Pop></At>
        <Say x={790} y={830} at={T(57.0)} until={T(60.6)} size={36}>😤 البوت مش فاهم!</Say>
        <At x={790} y={830}><Pop at={T(60.71)} from={2.2} d={8} rot={-6}><div style={{border: `8px solid ${GREEN}`, color: GREEN, borderRadius: 20, padding: '0 24px', fontWeight: 800, fontSize: 46, background: 'rgba(255,255,255,.95)', direction: 'rtl'}}>قبل ما يشتكوا ✓</div></Pop></At>
      </Cam>
      <Burst at={T(60.75)} x={790} y={830} c={GREEN} />
    </AbsoluteFill>;
  },

  // ── احفظ: 3 قواعد على لوح ──
  save: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const R: [React.ReactNode, number, string][] = [[<>لزّق <span style={ltr}>tags</span> على كل طلب: النسخة والبيئة</>, 64.97, '#FFF1C4'],
      [<>خزّن نوع المستخدم كـ <span style={ltr}>metadata</span></>, 70.51, '#DFF3E4'], [<>اربط 👍👎 بنفس الطلب</>, 74.51, '#E3EEF8']];
    const saved = f >= F(T(77.2));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.04, 0, 20], [T(74.5), 1, 0, 0], [T(77.1), 1.05, 0, 0]]}>
        <Room id="sv15" wall="#F6EBD6" floor="#CDB38A" pattern="dots" horizon={1250}>
          <rect x={90} y={300} width={900} height={940} rx={18} fill="#C8A27A" stroke="#8a6a46" strokeWidth={16} />
          <g opacity={0.25}>{Array.from({length: 60}).map((_, i) => <circle key={i} cx={110 + random('k5' + i) * 860} cy={320 + random('l5' + i) * 900} r={3} fill="#6b4c2a" />)}</g>
        </Room>
        <At x={540} y={380}><Pop at={T(62.61)} y={-40}><div style={{fontWeight: 800, fontSize: 54, color: INK, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '4px 30px', direction: 'rtl', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>📌 احفظ هاي القواعد الثلاث</div></Pop></At>
        {R.map(([t, at, bg], i) => <At key={i} x={540 + (i - 1) * 40} y={620 + i * 240}><Pop at={T(at)} y={-80} rot={(i - 1) * 10}>
          <div style={{position: 'relative', width: 780, background: bg, border: `5px solid ${INK}`, borderRadius: 10, padding: '26px 30px', boxShadow: '8px 10px 0 rgba(0,0,0,.25)', direction: 'rtl', transform: `rotate(${(i - 1) * -2.5}deg)`}}>
            <div style={{position: 'absolute', top: -22, left: '50%', width: 36, height: 36, borderRadius: '50%', background: RED, border: `4px solid ${INK}`}} />
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 64, color: GOLD}}>0{i + 1}</span>
              <span style={{fontWeight: 800, fontSize: 44, color: INK, lineHeight: 1.3}}>{t}</span></div></div></Pop></At>)}
        <At x={890} y={1310}><Pop at={T(77.2)} from={0.2}><div style={{fontSize: 90, transform: `scale(${saved ? 1 + 0.08 * Math.sin(f / 4) : 1})`, filter: 'drop-shadow(0 0 16px #E8C066)'}}>🔖</div></Pop></At>
      </Cam>
      <Burst at={T(77.25)} x={890} y={1310} />
    </AbsoluteFill>;
  },

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={78.51} q={79.18} write={80.54} follow={82.64} char={MO} theme="#EAF3EC"
    question={<>بدك اللوحة؟ اكتب <span style={{color: '#8F6A1F'}}>«مراقبة»</span><br />بالتعليقات وببعتلك الكود 👇</>} />,

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={84.96} b={85.83} />,
  outro: () => <Sign start={6} />,
};
