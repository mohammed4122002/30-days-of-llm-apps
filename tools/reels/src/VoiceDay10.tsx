// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Chat, Desk, Draw, F, Laptop, Magnifier, Mark, Monitor, Mug, PaperBG, Plane, Plant, Pop, POSES, RED, Room, SKINS, Say, Shelf, Sticker, Term, Term2, TEAL,
  WallClock, WindowCity, keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';
import {BlackBox} from './storyKit';

// ريل اليوم 10 (Citations: كل جواب مع مصدره) — قصة «إشاعة الواتساب: 40 يوم إجازة».
// لايت مود: مكتب مفتوح بألوان نعناعية، موظفين مرسومين، جوال، تذكرة لندن، ودليل الموظف.

export const KIND10: Record<string, Kind> = {hook: 'paper', intro: 'paper', bots: 'paper', pros: 'paper', uni: 'paper', student: 'paper', idea: 'paper', demo: 'paper',
  imagine: 'paper', golden: 'paper', cta: 'paper', next: 'paper', signature: 'paper', outro: 'dark'} as any;

const GREEN = '#1f7a5a';
const E1 = {seed: 'e1', hair: 'short', mustache: true, skin: SKINS[2], shirt: '#F2CC8F', pants: '#3D405B'};                       // أبو خالد
const E2 = {seed: 'e2', hair: 'hijab', hijabC: '#E07A5F', skin: SKINS[0], shirt: '#F4F1DE', pants: '#3D405B'};                  // سارة
const E3 = {seed: 'e3', hair: 'curly', skin: SKINS[1], hairC: '#3b2414', shirt: '#81B29A', pants: '#2d3a55'};                  // رامي (التذكرة)
const E4 = {seed: 'e4', hair: 'long', hairC: '#6b3f22', skin: SKINS[1], shirt: '#3D5A80', pants: '#2b2b2b'};                    // لينا
const BOT = {seed: 'bot', bot: true};
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

const Office: React.FC<{f: number; moods: any[]; poses: any[]; jump?: boolean; children?: React.ReactNode; ramiX?: number; ramiWalk?: boolean}> = ({f, moods, poses, jump, children, ramiX = 760, ramiWalk}) => (
  <Room id="of" wall="#E6F2EC" floor="#D8C3A0" pattern="dots" horizon={1100}>
    <WindowCity x={300} y={330} w={340} h={260} />
    <WallClock x={720} y={420} s={0.8} speed={2} />
    <Shelf x={900} y={600} w={260} />
    <Plant x={1000} y={1120} s={0.7} />
    {/* صف مكاتب خلفي */}
    <Char {...E1} x={220} y={1180} s={0.6} mood={moods[0]} pose={poses[0]} jump={jump ? Math.abs(Math.sin(f / 4)) * 40 : 0} />
    <Char {...E2} x={500} y={1180} s={0.6} mood={moods[1]} pose={poses[1]} jump={jump ? Math.abs(Math.sin(f / 4 + 1)) * 40 : 0} />
    <Desk x={360} y={1240} w={700} h={210} c="#E9D6B0" />
    <Laptop x={220} y={1030} s={0.55} /><Laptop x={500} y={1030} s={0.55} /><Mug x={640} y={1030} s={0.6} />
    <Char {...E4} x={880} y={1330} s={0.7} flip mood={moods[3]} pose={poses[3]} jump={jump ? Math.abs(Math.sin(f / 4 + 2)) * 40 : 0} />
    <Char {...E3} x={ramiX} y={1420} s={0.78} mood={moods[2]} pose={poses[2]} walk={ramiWalk ? 0.4 : 0} jump={jump && !ramiWalk ? Math.abs(Math.sin(f / 4 + 3)) * 40 : 0} />
    {children}
  </Room>
);

const Ticket: React.FC<{rip?: number}> = ({rip = 0}) => (
  <div style={{position: 'relative', width: 420, height: 170}}>
    {[0, 1].map((h) => <div key={h} style={{position: 'absolute', top: 0, left: h ? 210 : 0, width: 210, height: 170, overflow: 'hidden', transform: `translate(${(h ? 1 : -1) * rip * 60}px,${rip * 40}px) rotate(${(h ? 1 : -1) * rip * 18}deg)`}}>
      <div style={{position: 'absolute', left: h ? -210 : 0, top: 0, width: 420, height: 170, background: '#fff', borderRadius: 20, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 26px', ...ltr}}>
        <div style={{fontSize: 70}}>✈️</div>
        <div><div style={{fontWeight: 800, fontSize: 26, color: '#8F6A1F'}}>BOARDING PASS</div><div style={{fontWeight: 800, fontSize: 52, color: INK, lineHeight: 1.1}}>GZA → LON</div><div style={{fontWeight: 800, fontSize: 22, color: '#777'}}>SEAT 12A · 40 DAYS</div></div>
      </div>
    </div>)}
  </div>
);

// صفحة PDF من دليل الموظف
const PdfPage: React.FC<{page: number; rows: [string, string][]; hl: number; hlAt: number; w?: number}> = ({page, rows, hl, hlAt, w = 820}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(hlAt), F(hlAt) + 14);
  return <div style={{width: w, background: '#fff', border: `5px solid ${INK}`, borderRadius: 20, boxShadow: `12px 14px 0 ${GOLD_LT}, 0 40px 70px rgba(40,30,10,.25)`, overflow: 'hidden'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#E9473B', color: '#fff', padding: '10px 24px', fontWeight: 800, fontSize: 30}}>
      <span style={ltr}>PDF</span><span style={{direction: 'rtl'}}>دليل_الموظف.pdf — صفحة <span style={ltr}>{page}</span></span>
    </div>
    <div style={{padding: '20px 30px', direction: 'rtl'}}>
      {rows.map(([t, b], i) => <div key={i} style={{marginBottom: 16}}>
        <div style={{fontWeight: 800, fontSize: 32, color: INK}}>{t}</div>
        <div style={{position: 'relative', fontWeight: 400, fontSize: 28, color: '#333', lineHeight: 1.55}}>
          {i === hl ? <span style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${k * 100}%`, background: 'rgba(232,192,102,.55)', borderRadius: 6}} /> : null}
          <span style={{position: 'relative'}}>{b}</span></div>
      </div>)}
    </div>
  </div>;
};

export const S10: Record<string, SceneFC> = {
  // ── الخطّاف: رسالة واتساب، المكتب بيصدّق، تذكرة لندن… وطلعت إشاعة ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const office = f >= F(T(5.2)); const busted = f >= F(T(10.32));
    const moods = busted ? ['shock', 'sad', 'shock', 'worried'] : ['grin', 'grin', 'grin', 'happy'];
    const poses = busted ? [POSES.facepalm, POSES.shrug, POSES.facepalm, POSES.cross] : [POSES.cheer, POSES.cheer, poseAt(f, [[0, 'cheer'], [T(7.0), 'hold']]), POSES.clap];
    const ramiX = lerp(f, F(T(7.0)), F(T(8.0)), 760, 600, Easing.out(Easing.cubic));
    const planeX = lerp(f, F(T(8.0)), F(T(9.4)), -400, 1500, Easing.inOut(Easing.cubic));
    const rip = busted ? Math.min(1, spr(f, F(T(10.4)), 10, 160)) : 0;
    return <AbsoluteFill>
      <PaperBG tint="#E6F2EC" />
      {office ? <Cam keys={[[0, 1.02, 0, 0], [T(7.0), 1.06, -40, 40], [T(10.3), 1.02, 0, 0], [T(12.6), 1.0, 0, 0]]}>
        <Office f={f} moods={moods} poses={poses} jump={!busted && f < F(T(7.0))} ramiX={ramiX} ramiWalk={inR(f, T(7.0), T(8.0))}>
          <g transform={`translate(${planeX},360) scale(.35) rotate(-6)`}><Plane x={0} y={0} /></g>
        </Office>
        {/* فقاعات تنبيه فوق الموظفين */}
        {!busted ? [[220, 600], [500, 600], [880, 690]].map(([x, y], i) => <At key={i} x={x} y={y}><Pop at={T(5.3 + i * 0.15)} from={0.1}><div style={{background: GREEN, color: '#fff', borderRadius: 20, padding: '6px 18px', fontWeight: 800, fontSize: 36, transform: `rotate(${(i - 1) * 6}deg)`}}>📱 40 يوم!</div></Pop></At>) : null}
        <At x={600} y={690}><Pop at={T(7.6)} y={60} rot={-10}><Ticket rip={rip} /></Pop></At>
        <At x={330} y={400}><Pop at={T(8.6)} rot={8}><Sticker size={44} rot={-4}>حجز على لندن 🇬🇧</Sticker></Pop></At>
        {/* ختم إشاعة */}
        <At x={540} y={560}><Pop at={T(10.32)} from={2.6} d={8}><div style={{border: `12px solid ${RED}`, color: RED, borderRadius: 30, padding: '0 50px', fontWeight: 800, fontSize: 150, transform: 'rotate(-10deg)', background: 'rgba(255,255,255,.88)', lineHeight: 1.3}}>إشاعة!</div></Pop></At>
        <At x={540} y={1180}><Pop at={T(10.98)} out={T(12.5)} y={40}><Sticker size={56} rot={2}>ليش صدّقناها؟ 🤔</Sticker></Pop></At>
        <At x={540} y={1080}><Pop at={T(12.66)} from={0.2}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, background: INK, borderRadius: 34, padding: '14px 44px', border: `6px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}`}}>
            <svg width={120} height={140} viewBox="-60 -110 120 180"><Magnifier s={0.9} rot={-25} /></svg>
            <div style={{fontWeight: 800, fontSize: 92, direction: 'rtl', ...goldText}}>مين قال؟</div></div></Pop></At>
      </Cam> : null}
      {/* الجوال الكبير بالبداية */}
      {!office || f < F(T(5.9)) ? <At x={540} y={790}><div style={{transform: `scale(${1 - lerp(f, F(T(5.1)), F(T(5.9))) * 0.7}) translate(${lerp(f, F(T(5.1)), F(T(5.9))) * -500}px,${lerp(f, F(T(5.1)), F(T(5.9))) * -500}px)`, opacity: 1 - lerp(f, F(T(5.5)), F(T(5.9)))}}>
        <Pop at={0} y={300} rot={-8}><div style={{transform: `rotate(${Math.sin(f * 1.8) * (f < F(T(1.2)) ? 3 : 0)}deg)`}}>
          <Chat title="مجموعة الشغل 👔" w={600} h={940} msgs={[{t: 0.2, text: 'صباح الخير يا شباب ☀️', name: 'لينا'}, {t: T(1.2), text: <>🎉 الشركة رح تعطي الموظفين <b style={{fontSize: 44, color: RED}}>40</b> يوم إجازة!!</>, name: 'أبو خالد'}, {t: T(4.6), text: '😍😍😍', name: 'سارة'}]} />
        </div></Pop>
      </div></At> : null}
      {!office ? <At x={880} y={1060}><Pop at={T(3.79)} from={2} d={9} rot={20}><div style={{fontWeight: 800, fontSize: 200, lineHeight: 1, ...goldText, filter: 'drop-shadow(0 8px 0 #111)', ...ltr}}>40</div><div style={{fontWeight: 800, fontSize: 50, color: INK, textAlign: 'center'}}>يوم!</div></Pop></At> : null}
      <Burst at={T(3.9)} x={880} y={1060} />
      <Burst at={T(10.4)} x={540} y={560} c={RED} n={16} r={330} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={10} me={15.03} eng={16.53} series={18.83} daily={20.13} today={22.83} theme="#E6F2EC" stamp="مين قال؟" />,

  // ── البوتات بتحكي بثقة… بس من وين؟ ──
  bots: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const q = f >= F(T(28.16));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.04, 0, 30], [T(28.1), 1, 0, 0], [T(29.8), 1.06, 0, -30]]}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <rect x={160} y={1180} width={760} height={60} rx={20} fill="#C9A24B" /><rect x={200} y={1230} width={680} height={40} rx={12} fill="#8F6A1F" />
          <Char {...BOT} x={540} y={1190} s={0.95} mood={keyAt(f, [[0, 'smug'], [T(28.2), 'shock'], [T(29.75), 'worried']])} botEyes={keyAt(f, [[0, 'normal'], [T(28.82), 'dots']])}
            pose={poseAt(f, [[0, 'hips'], [T(26.9), 'present'], [T(28.2), 'stop'], [T(29.75), 'shrug']])} talk={inR(f, T(26.0), T(28.1))} />
        </svg>
        <At x={540} y={400}><Pop at={T(25.0)} out={T(28.0)} y={-40}><Sticker size={52}>🤖 البوتات… نفس الإشي بالضبط</Sticker></Pop></At>
        <Say x={790} y={560} at={T(26.96)} until={T(28.15)} size={44} tail="left">الجواب أكيد 100% 😎</Say>
        <At x={540} y={400}><Pop at={T(28.16)} from={0.2} rot={-14}><div style={{fontWeight: 800, fontSize: 60, color: INK, background: '#fff', border: `5px solid ${INK}`, borderRadius: 30, padding: '10px 30px', direction: 'rtl', transform: 'rotate(-5deg)'}}>من وين جبت الحكي؟</div></Pop></At>
        {q ? ['؟', '؟', '؟'].map((c, i) => <At key={i} x={300 + i * 240} y={760 - (i % 2) * 60}><Pop at={T(28.4 + i * 0.15)} from={0.1}><div style={{fontWeight: 800, fontSize: 120, color: i === 1 ? RED : GOLD, transform: `rotate(${(i - 1) * 15}deg) translateY(${Math.sin(f / 6 + i) * 10}px)`}}>{c}</div></Pop></At>) : null}
        <At x={540} y={1110}><Pop at={T(29.75)} y={40}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#FFE3DC', border: `5px solid ${RED}`, borderRadius: 18, padding: '6px 26px', direction: 'rtl'}}>
          <span style={{fontWeight: 800, fontSize: 40, color: RED}}>المصدر:</span><span style={{fontWeight: 800, fontSize: 40, color: INK}}>ما حدا بيعرف 🤷</span></div></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── محامي، دكتور، HR: جواب بدون مصدر = رسالة بدون مرسل ──
  pros: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const P = [
      {c: {seed: 'law', hair: 'side', hairC: '#2b1d14', skin: SKINS[1], shirt: '#fff', jacket: '#2E3B55', tie: '#8F6A1F', pants: '#2E3B55'}, at: 32.55, label: '⚖️ محامي', prop: <g transform="rotate(10)"><rect x={-40} y={-56} width={80} height={100} rx={6} fill="#7a2b1f" /><rect x={-32} y={-48} width={64} height={84} rx={3} fill="#a8432f" /><rect x={-20} y={-30} width={40} height={8} fill={GOLD_LT} /></g>},
      {c: {seed: 'doc', hair: 'hijab', hijabC: '#2A9D8F', skin: SKINS[0], shirt: '#fff', jacket: '#ffffff', pants: '#5b6b7a', badge: true}, at: 33.27, label: '🩺 دكتورة', prop: null},
      {c: {seed: 'hr', hair: 'short', hairC: '#3b2a1e', skin: SKINS[2], shirt: '#F2CC8F', pants: '#3D405B', glasses: true}, at: 33.86, label: '🗂️ موارد بشرية', prop: <g><rect x={-50} y={-40} width={100} height={76} rx={6} fill={GOLD} /><rect x={-50} y={-48} width={46} height={14} rx={4} fill={GOLD} /></g>},
    ];
    const bad = f >= F(T(35.11)); const chat = f >= F(T(36.59));
    return <AbsoluteFill>
      <PaperBG tint="#F6EBD6" />
      <Cam keys={[[0, 1.05, 0, 30], [T(34), 1, 0, 0], [T(36.5), 1.03, 0, -10]]}>
        <At x={540} y={380}><Pop at={T(31.22)} y={-40}><Sticker size={54}>💼 بالشغل الحقيقي</Sticker></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {P.map((p, i) => f >= F(T(p.at)) - 6 ? <g key={i} opacity={Math.min(1, spr(f, F(T(p.at)), 12, 200))}>
            <Char {...p.c} x={200 + i * 340} y={1250 - (1 - Math.min(1, spr(f, F(T(p.at)), 12, 200))) * 80} s={0.72} mood={bad ? 'angry' : 'neutral'}
              pose={bad ? POSES.stop : poseAt(f, [[0, 'idle'], [T(p.at) + 0.3, 'hold']])} holdR={!bad ? p.prop : null} />
            {i === 1 ? <g transform={`translate(${200 + i * 340},${1250 - 0.72 * 470})`}><path d="M-30 0 Q-30 60 0 70 Q30 60 30 0" fill="none" stroke="#555" strokeWidth={7} /><circle cx={0} cy={74} r={12} fill="#999" /></g> : null}
          </g> : null)}
        </svg>
        {P.map((p, i) => <At key={i} x={200 + i * 340} y={1310}><Pop at={T(p.at)} y={30}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 34, padding: '4px 18px', borderRadius: 14, direction: 'rtl'}}>{p.label}</div></Pop></At>)}
        {bad ? <At x={540} y={540}><Pop at={T(35.11)} from={0.2}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, background: '#fff', border: `6px solid ${RED}`, borderRadius: 30, padding: '14px 36px', direction: 'rtl', boxShadow: '0 20px 40px rgba(0,0,0,.15)'}}>
            <span style={{fontSize: 70, color: RED, fontWeight: 800}}>✗</span><span style={{fontWeight: 800, fontSize: 58, color: INK}}>جواب بدون مصدر</span></div></Pop></At> : null}
        {chat ? <At x={540} y={730}><Pop at={T(36.59)} y={60} rot={-5}>
          <div style={{width: 640, background: '#fff', borderRadius: 26, padding: '14px 24px', border: `4px solid ${INK}`, direction: 'rtl', boxShadow: `8px 9px 0 ${GOLD_LT}`}}>
            <div style={{fontWeight: 800, fontSize: 30, color: RED}}>مرسل مجهول ❓ <span style={{...ltr, color: '#999'}}>+?? ??? ????</span></div>
            <div style={{fontWeight: 800, fontSize: 40, color: INK}}>صدّقني، الخبر مؤكد 💯</div>
          </div></Pop></At> : null}
      </Cam>
    </AbsoluteFill>;
  },

  // ── الجامعة: معلومة بدون مرجع = شطب بالأحمر ──
  uni: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const PROF = {seed: 'prof', hair: 'bald', hairC: '#bbb', glasses: true, beard: false, mustache: true, skin: SKINS[1], shirt: '#fff', jacket: '#6D597A', tie: GOLD, pants: '#3a3a3a'};
    return <AbsoluteFill>
      <Cam keys={[[0, 1.06, 0, 40], [T(42), 1, 0, 0], [T(45.3), 1.1, 120, -40]]}>
        <Room id="un" wall="#EFE7F3" floor="#CDB38A" pattern="stripes" horizon={1120}>
          <rect x={80} y={280} width={560} height={330} rx={14} fill="#2f4a3a" stroke="#8a6a46" strokeWidth={14} />
          <foreignObject x={100} y={300} width={520} height={290}><div style={{fontFamily: 'Cairo', color: '#f3f3e8', fontWeight: 800, fontSize: 40, direction: 'rtl', padding: 10, lineHeight: 1.5}}>البحث العلمي 📚<br /><span style={{fontSize: 30, opacity: 0.85}}>كل معلومة ← مرجع<span style={ltr}> [1]</span></span></div></foreignObject>
          <Char {...PROF} x={760} y={1260} s={0.9} flip mood={keyAt(f, [[0, 'neutral'], [T(44.27), 'angry']])} pose={poseAt(f, [[0, 'hips'], [T(41.9), 'read'], [T(45.4), {L: [-62, -470], R: [140, -470]}]])} />
          <Desk x={560} y={1340} w={760} h={240} c="#B08458" />
        </Room>
        <At x={420} y={880}><Pop at={T(41.99)} y={80} rot={-6}>
          <div style={{width: 520, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: '18px 26px', direction: 'rtl', transform: 'rotate(-4deg)', boxShadow: '0 20px 40px rgba(0,0,0,.18)'}}>
            <div style={{fontWeight: 800, fontSize: 32, color: INK}}>بحث التخرج</div>
            {['النماذج اللغوية تتعلم من البيانات', 'أشهر نموذج هو الأفضل دائمًا', 'التقييم ضروري قبل النشر'].map((t, i) => <div key={i} style={{position: 'relative', fontSize: 26, fontWeight: 400, color: '#333', marginTop: 10}}>
              {t}{i !== 1 ? <span style={{color: '#2f8f4e', fontWeight: 800, ...ltr}}> [{i + 1}]</span> : null}
              {i === 1 ? <svg width={480} height={40} style={{position: 'absolute', right: -10, top: 2, overflow: 'visible'}}><path d="M0 22 L470 16" stroke={RED} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${lerp(f, F(T(45.57)), F(T(46.1)))} 1`} /></svg> : null}
            </div>)}
          </div></Pop></At>
        <At x={600} y={1030}><Pop at={T(45.9)} rot={-16}><Sticker size={44} bg={RED} color="#fff">بدون مرجع ✗</Sticker></Pop></At>
        <At x={540} y={380}><Pop at={T(39.25)} y={-40}><Sticker size={52}>🎓 تذكّر البحث بالجامعة؟</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── البوت طالب ماجستير شاطر: بيكتب مراجعه (Citations) ──
  student: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const n = Math.floor(lerp(f, F(T(48.5)), F(T(51.2)), 0, 3.99, Easing.linear));
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.04, 0, 20], [T(50.5), 1, 0, 0]]}>
        <At x={540} y={390}><Pop at={T(48.47)} y={-60}><Term t="Citations" ar="البوت بيذكر مصادره" size={100} /></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={280} y={1270} s={0.85} mood={f > F(T(51.7)) ? 'grin' : 'happy'} pose={poseAt(f, [[0, 'wave'], [T(48.4), 'type'], [T(51.7), 'cheer']])} />
          <g transform={`translate(280,${1270 - 0.85 * 760})`}><path d="M-120 -20 L0 -70 L120 -20 L0 30Z" fill={INK} /><rect x={-50} y={-10} width={100} height={36} fill={INK} /><line x1={100} y1={-24} x2={110} y2={50} stroke={GOLD_LT} strokeWidth={6} /><circle cx={110} cy={56} r={10} fill={GOLD_LT} /></g>
        </svg>
        <At x={720} y={830}><Pop at={T(47.6)} y={80} rot={5}>
          <div style={{width: 520, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '20px 26px', direction: 'rtl', boxShadow: `10px 12px 0 ${GOLD_LT}`}}>
            <div style={{fontWeight: 800, fontSize: 34, color: INK}}>الجواب:</div>
            <div style={{fontSize: 30, color: '#333', marginTop: 6}}>المنتج بيرجع خلال <span style={ltr}>14</span> يوم {n >= 1 ? <b style={{color: GREEN, ...ltr}}>[1]</b> : null}</div>
            <div style={{height: 3, background: '#eee', margin: '14px 0'}} />
            <div style={{fontWeight: 800, fontSize: 28, color: '#8F6A1F'}}>المصادر:</div>
            {n >= 2 ? <div style={{fontSize: 26, color: '#333', ...ltr, textAlign: 'right'}}>[1] دليل_الموظف.pdf — p.2</div> : null}
            {n >= 3 ? <div style={{fontSize: 26, color: '#333', ...ltr, textAlign: 'right'}}>[2] دليل_الموظف.pdf — p.3</div> : null}
          </div></Pop></At>
        <At x={720} y={1170}><Pop at={T(50.57)} rot={-10}><Sticker size={46} rot={-3}>🎓 زي طالب الماجستير الشاطر</Sticker></Pop></At>
      </Cam>
      <Burst at={T(51.8)} x={280} y={700} />
    </AbsoluteFill>;
  },

  // ── الفكرة: نرقّم القطع، والنموذج بيذكر الرقم، ونرجّع اسم الملف والصفحة ──
  idea: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const box = (c: string, bg = '#fff', bd = INK) => ({background: bg, border: `5px solid ${bd}`, borderRadius: 24, padding: '12px 24px', fontWeight: 800, color: INK, direction: 'rtl' as const, boxShadow: `8px 9px 0 ${c}`});
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(66.2), 1, 0, 0]]}>
        <At x={540} y={380}><Pop at={T(53.72)} y={-40}><Sticker size={56}>💡 الفكرة بسيطة</Sticker></Pop></At>
        {/* ملف ← باحث ← قطع مرقّمة */}
        <At x={230} y={560}><Pop at={T(54.92)} x={-200} y={0}><div style={{...box(GOLD_LT), fontSize: 36, textAlign: 'center'}}><div style={{fontSize: 70}}>📕</div><span style={ltr}>PDF</span></div></Pop></At>
        <svg width={1080} height={2400} style={{position: 'absolute', inset: 0}}>
          <Draw d="M330 560 L460 560" at={T(55.6)} dur={0.4} /><Draw d="M620 560 L700 500 M620 560 L700 630" at={T(57.0)} dur={0.4} />
          <Draw d="M540 690 L540 770" at={T(59.6)} dur={0.3} /><Draw d="M540 1000 L540 1060" at={T(64.6)} dur={0.3} />
        </svg>
        <At x={540} y={560}><Pop at={T(56.22)} from={0.2}><div style={{...box(GOLD_LT, INK, GOLD_LT), color: GOLD_LT, fontSize: 34, textAlign: 'center'}}>🔎<br /><span style={ltr}>Retriever</span></div></Pop></At>
        {[0, 1].map((i) => <At key={i} x={860} y={490 + i * 140}><Pop at={T(57.6 + i * 0.5)} x={200} y={0}><div style={{...box(GOLD), fontSize: 30, width: 300, display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{background: GOLD_LT, borderRadius: 10, padding: '0 12px', fontSize: 40, ...ltr}}>[{i + 1}]</span><span>{i ? 'الإجازة المرضية…' : 'سياسة الاسترجاع…'}</span></div></Pop></At>)}
        {/* البرومبت */}
        <At x={540} y={880}><Pop at={T(59.7)} y={60}><div style={{...box(GOLD_LT, '#FFF8E6'), width: 860, fontSize: 40, lineHeight: 1.45}}>
          <div style={{fontSize: 28, color: '#8F6A1F', ...ltr, textAlign: 'right'}}>Prompt ✍️</div>
          «جاوب <Mark at={T(61.9)}>باختصار</Mark>، واذكر <Mark at={T(63.5)}>رقم المصدر</Mark> بين قوسين <span style={{...ltr, color: GREEN}}>[1]</span>»</div></Pop></At>
        {/* الجواب + المصادر */}
        <At x={540} y={1170}><Pop at={T(64.7)} y={80}><div style={{...box(GOLD_LT), width: 860, fontSize: 36}}>
          <div>الجواب … <span style={{...ltr, color: GREEN}}>[1]</span></div>
          <div style={{height: 3, background: '#eee', margin: '10px 0'}} />
          <div style={{display: 'flex', gap: 16, alignItems: 'center', opacity: lerp(f, F(T(66.24)), F(T(66.7)))}}><span>📎</span><span style={{fontSize: 32}}>اسم الملف: <b style={ltr}>دليل_الموظف.pdf</b></span></div>
          <div style={{display: 'flex', gap: 16, alignItems: 'center', opacity: lerp(f, F(T(68.2)), F(T(68.7)))}}><span>📄</span><span style={{fontSize: 32}}>رقم الصفحة: <b style={ltr}>2</b></span></div>
        </div></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── التجربة: السؤال، الجواب الحقيقي مع [1]، والمصادر، وفتح الصفحة ──
  demo: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const open = f >= F(T(83.8));
    return <AbsoluteFill>
      <PaperBG tint="#F6EBD6" />
      <Cam keys={[[0, 1.04, 0, 0], [T(74.8), 1, 0, 0], [T(83.8), 1.0, 0, 0], [T(86.1), 1.06, 0, -20]]}>
        <At x={540} y={390}><Pop at={T(69.26)} y={-40}><Sticker size={56}>🧪 يلا نجرب</Sticker></Pop></At>
        <At x={540} y={open ? 560 : 800}><div style={{transition: 'none', transform: `scale(${open ? 0.8 : 1})`}}><Pop at={T(70.5)} y={80}>
          <Term2 w={980} size={33} title="python app.py" lines={[{t: T(70.7), text: '$ python app.py', c: '#8F6A1F'}, {t: T(72.34), text: 'السؤال: متى يمكنني استرجاع المنتج؟', c: '#3D5A80'},
            {t: T(74.88), text: 'الجواب: يمكنك استرجاع المنتج خلال أربعة عشر يومًا من تاريخ الشراء، وفقًا لسياسة الاسترجاع المذكورة في المصدر [1].', c: INK},
            {t: T(80.1), text: 'المصادر:', c: '#8F6A1F'}, {t: T(82.0), text: '[1] دليل_الموظف.pdf — صفحة 2', c: GREEN}, {t: T(82.6), text: '[2] دليل_الموظف.pdf — صفحة 3', c: '#777'}]} />
        </Pop></div></At>
        {open ? <At x={560} y={1090}><Pop at={T(83.91)} y={200} rot={4}><PdfPage page={2} hl={1} hlAt={T(85.2)} rows={[['الإجازة المرضية', 'يحق للموظف إجازة مرضية مدفوعة حتى أربعة عشر يومًا في السنة…'], ['سياسة الاسترجاع', 'يمكن للعميل استرجاع المنتج خلال أربعة عشر يومًا من تاريخ الشراء، بشرط أن يكون المنتج بحالته الأصلية ومعه الفاتورة.']]} /></Pop></At> : null}
        <At x={860} y={1200}><Pop at={T(86.16)} from={2.2} d={9} rot={-12}><div style={{border: `9px solid #2f8f4e`, color: '#2f8f4e', borderRadius: 22, padding: '0 30px', fontWeight: 800, fontSize: 70, background: 'rgba(255,255,255,.9)', transform: 'rotate(-8deg)'}}>بالحرف ✓</div></Pop></At>
      </Cam>
      <Burst at={T(79.5)} x={760} y={900} c={GREEN} n={10} r={160} />
      <Burst at={T(86.2)} x={860} y={1290} c="#2f8f4e" />
    </AbsoluteFill>;
  },

  // ── تخيّل لو رسالة الواتساب فيها مصدر ──
  imagine: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const truth = f >= F(T(98.36)); const botPart = f >= F(T(101.0));
    return <AbsoluteFill>
      <PaperBG tint="#E6F2EC" />
      <Cam keys={[[0, 1.04, 0, 20], [T(96.3), 1, 0, 0], [T(101), 1, 0, 0]]}>
        {!botPart ? <>
          <At x={300} y={760}><Pop at={T(90.06)} y={200} rot={-6}><div style={{transform: 'scale(.62) rotate(-4deg)'}}>
            <Chat title="مجموعة الشغل 👔" w={600} h={1000} msgs={[{t: T(90.5), text: <>🎉 الشركة رح تعطي 40 يوم إجازة!!<div style={{marginTop: 10, background: '#F3F7F5', borderRadius: 14, padding: '8px 12px', border: `3px solid ${GREEN}`, fontSize: 26}}>📎 المصدر: دليل_الموظف.pdf — صفحة <span style={ltr}>1</span></div></>, name: 'أبو خالد'}]} />
          </div></Pop></At>
          <At x={780} y={560}><Pop at={T(93.38)} rot={12}><Sticker size={44} bg="#DFF3E4" rot={5}>📎 فيها المصدر!</Sticker></Pop></At>
          <At x={720} y={980}><Pop at={T(96.32)} y={120} rot={6}><div style={{transform: 'scale(.72)'}}><PdfPage page={1} hl={1} hlAt={T(98.4)} w={620} rows={[['ساعات العمل', 'يبدأ الدوام الساعة الثامنة صباحًا…'], ['الإجازة السنوية', 'يستحق الموظف إجازة سنوية مدتها واحد وعشرون يومًا مدفوعة الأجر…']]} /></div></Pop></At>
          {truth ? <At x={720} y={1260}><Pop at={T(98.9)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 24, direction: 'rtl'}}>
            <span style={{fontWeight: 800, fontSize: 90, color: RED, textDecoration: 'line-through', ...ltr}}>40</span><span style={{fontSize: 60}}>←</span><span style={{fontWeight: 800, fontSize: 110, ...goldText, filter: 'drop-shadow(0 5px 0 #111)', ...ltr}}>21</span><span style={{fontWeight: 800, fontSize: 50, color: INK}}>يوم</span></div></Pop></At> : null}
          <At x={300} y={1260}><Pop at={T(99.82)} rot={-10}><Sticker size={44} rot={-4}>⏱️ الحقيقة بثانية</Sticker></Pop></At>
        </> : <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <Char {...BOT} x={260} y={1280} s={0.85} mood="grin" pose={poseAt(f, [[0, 'present'], [T(104.3), 'cheer']])} talk={inR(f, T(101.2), T(103.9))} />
          </svg>
          <At x={700} y={760}><Pop at={T(101.2)} y={60}><div style={{width: 560, background: '#fff', border: `5px solid ${INK}`, borderRadius: 26, padding: '18px 26px', direction: 'rtl', boxShadow: `10px 12px 0 ${GOLD_LT}`}}>
            <div style={{fontWeight: 800, fontSize: 38, color: INK}}>كل جواب 🤝 دليله</div>
            <div style={{fontSize: 30, color: '#333', marginTop: 8}}>… <b style={{color: GREEN, ...ltr}}>[1]</b></div>
            <div style={{marginTop: 10, background: '#F3F7F5', borderRadius: 14, padding: '6px 12px', border: `3px solid ${GREEN}`, fontSize: 26, fontWeight: 800}}>📎 دليل_الموظف.pdf — صفحة <span style={ltr}>2</span></div>
          </div></Pop></At>
          <At x={560} y={1110}><Pop at={T(104.31)} from={0.2} rot={-8}><Sticker size={44} bg="#DFF3E4">كل جواب لازم يكون معه دليله ✓</Sticker></Pop></At>
        </>}
      </Cam>
    </AbsoluteFill>;
  },

  // ── الخلاصة: إشاعة ↔ معلومة ──
  golden: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const card = (good: boolean) => <div style={{width: 440, background: '#fff', border: `7px solid ${good ? '#2f8f4e' : RED}`, borderRadius: 34, padding: '26px 24px', textAlign: 'center', direction: 'rtl', boxShadow: `12px 14px 0 ${good ? '#BFE5C9' : '#F6C3B8'}`}}>
      <div style={{fontSize: 110}}>{good ? '📄' : '💬'}</div>
      <div style={{fontWeight: 800, fontSize: 40, color: '#555'}}>جواب {good ? 'مع' : 'بدون'} مصدر</div>
      <div style={{fontSize: 50}}>⬇</div>
      <div style={{fontWeight: 800, fontSize: 76, color: good ? '#2f8f4e' : RED}}>{good ? 'معلومة' : 'إشاعة'}</div>
    </div>;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={380}><Pop at={0.1} y={-40}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 48, padding: '8px 40px', borderRadius: 99}}>✦ الخلاصة ✦</div></Pop></At>
      <At x={290} y={830}><Pop at={T(107.3)} x={-300} y={0} rot={-10}><div style={{transform: 'rotate(-3deg)'}}>{card(false)}</div></Pop></At>
      <At x={790} y={830}><Pop at={T(109.8)} x={300} y={0} rot={10}><div style={{transform: 'rotate(3deg)'}}>{card(true)}</div></Pop></At>
      <Burst at={T(111.6)} x={790} y={830} c="#2f8f4e" />
    </AbsoluteFill>;
  },

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={114.32} q={119.31} write={125.67} follow={127.3} char={E3} theme="#E6F2EC"
    question={<>شو أغرب إشاعة وصلتك وصدّقتها؟ 😅<br /><span style={{fontSize: 44}}>وبتثق بجواب <span style={{...ltr, color: '#8F6A1F'}}>AI</span> بدون مصدر؟</span></>} />,

  next: ({t0}) => {
    const T = (s: number) => s - t0;
    return <NextScene T={T} at={129.88} day={11} title={<>نفتح <Mark at={T(130.4)}>الصندوق الأسود</Mark> ونشوف جوّا عقل البوت</>} theme="#FDF0E0">
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><g transform="translate(540,800)"><BlackBox s={1.6} glow open={0} /></g></svg>
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={132.9} b={134.23} />,
  outro: () => <Sign start={6} />,
};
