// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cam, Char, Count, Desk, Draw, F, Laptop, Magnifier, Mark, Monitor, Mug, PaperBG, Plant, Pop, POSES, RED, Room, SKINS, Say, Shelf, Sticker, Term, Term2,
  WallClock, WindowCity, keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';

// ريل اليوم 7 (Embeddings + FAISS) — نسخة القصص اللايت: بحث بيرجع صفر، مسابقة «مين الغريب؟»،
// مدينة المعاني (كل جملة بيت)، عنوان من 768 رقم، والقطة النايمة اللي ما حدا جابها.

export const KIND7L: Record<string, Kind> = {hook: 'paper', intro: 'paper', search: 'paper', game: 'paper', secret: 'paper', map: 'paper', address: 'paper', code: 'paper',
  run: 'paper', golden: 'paper', save: 'paper', ask: 'paper', next: 'paper', signature: 'paper', outro: 'dark'} as any;

const MO = {seed: 'mo', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[2], shirt: '#fff', jacket: INK, pants: '#2d3a55'};
const HOST = {seed: 'host', hair: 'side', hairC: '#3b2a1e', skin: SKINS[1], shirt: '#fff', jacket: '#7A2E8E', tie: GOLD, pants: '#2b2b2b'};
const BOT = {seed: 'bot', bot: true};
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);
const GREEN = '#2f8f4e';

// قطة نايمة (SVG)
const Cat: React.FC<{x: number; y: number; s?: number; sleep?: boolean; c?: string}> = ({x, y, s = 1, sleep = true, c = '#F2A65A'}) => {
  const f = useCurrentFrame(); const br = Math.sin(f / 18) * 3;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={150} ry={18} fill="rgba(70,45,10,.14)" />
    <path d={`M120 -10 Q190 -40 150 -100 Q140 -60 100 -40`} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" />
    <ellipse cx={20} cy={-50 - br} rx={120} ry={56 + br} fill={c} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 40} ${-100 - br} q10 20 0 40`} fill="none" stroke="#D9853A" strokeWidth={8} strokeLinecap="round" />)}
    <g transform={`translate(-95,${-60 - br})`}>
      <path d="M-50 -30 L-40 -90 L-5 -50Z M50 -30 L40 -90 L5 -50Z" fill={c} /><path d="M-40 -40 L-36 -75 L-18 -50Z M40 -40 L36 -75 L18 -50Z" fill="#F7C9A8" />
      <circle cx={0} cy={0} r={58} fill={c} />
      {sleep ? <><path d="M-30 -2 Q-18 8 -6 -2" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M6 -2 Q18 8 30 -2" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /></>
        : <><circle cx={-18} cy={-4} r={8} fill={INK} /><circle cx={18} cy={-4} r={8} fill={INK} /></>}
      <path d="M-6 14 L6 14 L0 22Z" fill="#E07A8A" />
      {[-1, 1].map((d) => [0, 1].map((k) => <line key={d + '' + k} x1={d * 14} y1={20 + k * 8} x2={d * 52} y2={14 + k * 14} stroke="#8a5a2a" strokeWidth={3} />))}
    </g>
    {sleep ? [0, 1, 2].map((i) => { const k = ((f / 40) + i / 3) % 1; return <text key={i} x={-60 + k * 70} y={-170 - k * 110} fontSize={40 + i * 10} fontWeight={800} fill={INK} opacity={1 - k} fontFamily="Cairo">z</text>; }) : null}
  </g>;
};
// بيت بالمدينة (SVG) — الجملة ساكنة فيه
const House: React.FC<{x: number; y: number; c: string; label: string; at: number; glow?: boolean; s?: number}> = ({x, y, c, label, at, glow, s = 1}) => {
  const f = useCurrentFrame(); const k = Math.min(1, spr(f, F(at), 11, 200)); if (k < 0.01) return null;
  return <g transform={`translate(${x},${y + (1 - k) * -120}) scale(${s * (0.5 + 0.5 * k)})`} opacity={k} style={glow ? {filter: 'drop-shadow(0 0 18px rgba(232,192,102,.95))'} : undefined}>
    <ellipse cx={0} cy={6} rx={120} ry={16} fill="rgba(70,45,10,.15)" />
    <rect x={-90} y={-130} width={180} height={130} rx={8} fill="#FFF8EA" stroke={INK} strokeWidth={5} />
    <path d="M-110 -125 L0 -210 L110 -125Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-24} y={-70} width={48} height={70} rx={6} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-74} y={-110} width={36} height={32} rx={4} fill="#BFE3F2" stroke={INK} strokeWidth={3} /><rect x={38} y={-110} width={36} height={32} rx={4} fill="#BFE3F2" stroke={INK} strokeWidth={3} />
    <foreignObject x={-150} y={10} width={300} height={70}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, textAlign: 'center', color: INK, background: '#fff', border: `3px solid ${INK}`, borderRadius: 14, direction: 'rtl', whiteSpace: 'nowrap', padding: '0 10px'}}>{label}</div></foreignObject>
  </g>;
};
// بطاقة جملة
const SentCard: React.FC<{text: string; icon: string; odd?: boolean; c?: string; w?: number}> = ({text, icon, odd, c = '#fff', w = 820}) => (
  <div style={{width: w, display: 'flex', alignItems: 'center', gap: 20, background: odd ? '#FFE3DC' : c, border: `5px solid ${odd ? RED : INK}`, borderRadius: 26, padding: '14px 26px', direction: 'rtl', boxShadow: `8px 9px 0 ${odd ? '#F6C3B8' : GOLD_LT}`}}>
    <span style={{fontSize: 60}}>{icon}</span><span style={{fontWeight: 800, fontSize: 44, color: INK}}>{text}</span></div>
);
// صف حروف (للمقارنة)
const Letters: React.FC<{w: string; c: string; at: number}> = ({w, c, at}) => (
  <div style={{display: 'flex', gap: 10, direction: 'rtl'}}>{w.split('').map((ch, i) => <Pop key={i} at={at + i * 0.07} from={0.2}><div style={{width: 84, height: 96, borderRadius: 16, background: '#fff', border: `5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 56, color: INK}}>{ch}</div></Pop>)}</div>
);

export const S7L: Record<string, SceneFC> = {
  // ── الخطّاف: «مركبة صديقة للبيئة» ← السيارة الكهربائية، ولا كلمة مشتركة! ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const q = 'مركبة صديقة للبيئة'; const n = Math.floor(lerp(f, F(T(0.4)), F(T(2.9)), 0, q.length, Easing.linear));
    const shake = inR(f, T(7.4), T(7.9)) ? Math.sin(f * 3) * 8 : 0;
    return <AbsoluteFill>
      <Cam keys={[[0, 1.1, 0, 120], [T(4.0), 1.0, 0, 0], [T(7.4), 1.0, 0, 0], [T(9.0), 1.05, 0, -20]]}>
        <Room id="h7" wall="#EAF3EC" floor="#D8C3A0" pattern="dots" horizon={1160}>
          <WindowCity x={830} y={330} w={300} h={260} />
          <Plant x={1010} y={1190} s={0.6} />
          <Char {...MO} x={250} y={1300} s={0.9} mood={keyAt(f, [[0, 'happy'], [T(4.06), 'shock'], [T(6.32), 'think'], [T(7.46), 'worried'], [T(9.75), 'smug']])}
            pose={poseAt(f, [[0, 'type'], [T(4.0), 'shrug'], [T(6.3), 'think'], [T(7.46), 'scratch'], [T(9.75), 'point']])} look={0.6} />
        </Room>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px)`}}>
          <At x={620} y={430}><Pop at={T(0.15)} y={60}><div style={{display: 'flex', alignItems: 'center', gap: 16, width: 760, background: '#fff', border: `6px solid ${INK}`, borderRadius: 60, padding: '16px 30px', boxShadow: `10px 12px 0 ${GOLD_LT}`, direction: 'rtl'}}>
            <Icon name="magnifying-glass" size={56} color={INK} /><span style={{fontWeight: 800, fontSize: 50, color: INK}}>{q.slice(0, n)}</span>{n < q.length && f % 30 < 15 ? <span style={{width: 5, height: 54, background: INK}} /> : null}</div></Pop></At>
          <At x={640} y={680}><Pop at={T(4.06)} from={0.2} y={60}><div style={{width: 700, background: '#fff', border: `6px solid ${GREEN}`, borderRadius: 30, padding: '16px 26px', boxShadow: '0 30px 60px rgba(40,30,10,.2)', direction: 'rtl'}}>
            <div style={{fontWeight: 800, fontSize: 28, color: GREEN}}>النتيجة الأولى ✓</div>
            <div style={{fontWeight: 800, fontSize: 54, color: INK}}>🚗⚡ السيارة الكهربائية</div></div></Pop></At>
          <At x={660} y={900}><Pop at={T(6.32)} from={0.2} rot={-8}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#FFE3DC', border: `5px solid ${RED}`, borderRadius: 20, padding: '8px 26px', direction: 'rtl'}}>
            <span style={{fontWeight: 800, fontSize: 44, color: RED}}>كلمات مشتركة:</span><span style={{fontWeight: 800, fontSize: 70, color: RED, ...ltr}}>0</span></div></Pop></At>
          <At x={600} y={1080}><Pop at={T(7.46)} from={2.2} d={9}><div style={{fontWeight: 800, fontSize: 76, color: INK, direction: 'rtl'}}>طيب <Mark at={T(8.4)}>كيف عرف؟</Mark> 🤯</div></Pop></At>
        </div>
      </Cam>
      <Burst at={T(4.1)} x={640} y={680} c={GREEN} />
      <Burst at={T(11.4)} x={540} y={900} c={GOLD} n={18} r={420} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={7} me={14.89} eng={16.05} series={18.17} daily={20.11} today={22.6} theme="#EAF3EC" stamp="مدينة المعاني" />,

  // ── البحث العادي: «مركبة» بملف مليان «سيارة» = صفر ──
  search: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(32.8));
    const n = Math.floor(lerp(f, F(T(28.5)), F(T(29.4)), 0, 5, Easing.linear));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(31.9), 1.08, 0, 40], [T(32.8), 1, 0, 0]]}>
        {!p2 ? <>
          <At x={540} y={400}><Pop at={T(23.7)} y={-40}><Sticker size={52}>🔍 جرّب هلأ: افتح أي ملف</Sticker></Pop></At>
          <At x={540} y={830}><Pop at={T(25.1)} y={80}><div style={{position: 'relative', width: 860, background: '#fff', border: `5px solid ${INK}`, borderRadius: 22, padding: '20px 30px', boxShadow: `12px 14px 0 ${GOLD_LT}`, direction: 'rtl'}}>
            <div style={{fontWeight: 800, fontSize: 32, color: '#8F6A1F', ...ltr, textAlign: 'right'}}>📄 cars.txt</div>
            {['اشتريت سيارة جديدة', 'السيارة الكهربائية بتوفّر', 'سيارة أبوي قديمة', 'موقف السيارات مليان', 'غسلت السيارة امبارح'].map((t, i) => <div key={i} style={{fontSize: 36, color: '#333', marginTop: 10, fontWeight: 400}}>{t.split(/(سيارة|السيارة|السيارات)/).map((p, k) => /سيار/.test(p) ? <b key={k} style={{background: f > F(T(29.89)) ? '#E3EEF8' : 'transparent', borderRadius: 6}}>{p}</b> : p)}</div>)}
            <div style={{position: 'absolute', top: -36, left: 30, display: 'flex', alignItems: 'center', gap: 10, background: INK, borderRadius: 14, padding: '8px 20px', ...ltr}}>
              <span style={{color: GOLD_LT, fontWeight: 800, fontSize: 30}}>Ctrl+F</span><span style={{background: '#fff', borderRadius: 8, padding: '0 14px', fontWeight: 800, fontSize: 32, color: INK, minWidth: 140, direction: 'rtl'}}>{'مركبة'.slice(0, n)}</span>
              <span style={{color: f > F(T(31.94)) ? '#FF8A73' : '#aaa', fontWeight: 800, fontSize: 28}}>{f > F(T(31.94)) ? '0 / 0' : '…'}</span></div>
          </div></Pop></At>
          <At x={540} y={1170}><Pop at={T(31.94)} from={2.4} d={8}><div style={{fontWeight: 800, fontSize: 130, color: RED, direction: 'rtl', filter: 'drop-shadow(0 6px 0 #111)'}}>صفر!</div></Pop></At>
        </> : <>
          <At x={540} y={400}><Pop at={T(32.83)} y={-40}><Sticker size={48}>البحث العادي بيقارن <Mark at={T(34.6)}>الحروف</Mark></Sticker></Pop></At>
          <At x={540} y={640}><Letters w="مركبة" c={RED} at={T(33.4)} /></At>
          <At x={540} y={800}><Letters w="سيارة" c={RED} at={T(33.8)} /></At>
          <At x={540} y={960}><Pop at={T(35.0)} from={0.2}><div style={{fontWeight: 800, fontSize: 56, color: RED, direction: 'rtl'}}>✗ مش نفس الحروف</div></Pop></At>
          <At x={540} y={1150}><Pop at={T(36.64)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#DFF3E4', border: `5px solid ${GREEN}`, borderRadius: 24, padding: '10px 30px', direction: 'rtl'}}>
            <span style={{fontSize: 56}}>🚙 = 🚗</span><span style={{fontWeight: 800, fontSize: 50, color: GREEN}}>بس نفس المعنى!</span></div></Pop></At>
        </>}
      </Cam>
      <Burst at={T(32.0)} x={540} y={1170} c={RED} />
    </AbsoluteFill>;
  },

  // ── مسابقة: مين الغريب؟ ──
  game: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const solved = f >= F(T(54.12)); const p3 = f >= F(T(57.0));
    const cards: [string, string, number, boolean][] = [['السيارة الكهربائية توفر الوقود', '🚗', 44.0, false], ['القطة نايمة على الكنبة', '🐈', 46.69, true], ['المركبات الحديثة أقل تلويثًا', '🚙', 49.54, false]];
    const timer = Math.max(0, 3 - (f - F(T(52.24))) / 30);
    return <AbsoluteFill>
      <Cam keys={[[0, 1.06, 0, 30], [T(41.8), 1, 0, 0], [T(54.1), 1.05, 0, 0], [T(57.0), 1, 0, 0]]}>
        <Room id="g7" wall="#F3ECF6" floor="#7A2E8E" pattern="stripes" horizon={1180}>
          {/* أضواء المسرح */}
          {[160, 540, 920].map((x, i) => <path key={i} d={`M${x} 200 L${x - 200} 1180 L${x + 200} 1180Z`} fill={`rgba(255,226,150,${0.16 + 0.08 * Math.sin(f / 10 + i)})`} />)}
          <rect x={0} y={1180} width={1080} height={30} fill={GOLD} />
          <Char {...HOST} x={170} y={1330} s={0.8} mood={keyAt(f, [[0, 'happy'], [T(52.24), 'smug'], [T(54.12), 'grin']])} talk={inR(f, T(38.2), T(41.0))}
            pose={poseAt(f, [[0, 'wave'], [T(41.8), 'present'], [T(50.79), 'point'], [T(54.12), 'cheer']])} />
          {p3 ? <Char {...BOT} x={930} y={1330} s={0.6} flip mood={keyAt(f, [[0, 'worried'], [T(59.67), 'shock']])} botEyes={keyAt(f, [[0, 'dots'], [T(59.67), 'normal']])} pose={poseAt(f, [[0, 'scratch'], [T(59.67), 'shrug']])} /> : null}
        </Room>
        <At x={540} y={380}><Pop at={T(38.22)} y={-60}><div style={{background: 'linear-gradient(150deg,#FFF1C4,#E8C066)', border: `6px solid ${INK}`, borderRadius: 30, padding: '8px 40px', fontWeight: 800, fontSize: 62, color: INK, direction: 'rtl', boxShadow: `0 10px 0 ${INK}`}}>🎮 مين الغريب؟</div></Pop></At>
        {!p3 ? cards.map(([t, ic, at, odd], i) => <At key={i} x={620} y={560 + i * 150}><Pop at={T(at)} x={400} y={0}><div style={{transform: `scale(${solved && odd ? 1.06 + 0.03 * Math.sin(f / 4) : solved ? 0.95 : 1})`, opacity: solved && !odd ? 0.55 : 1}}>
          <SentCard text={t} icon={ic} odd={solved && odd} w={760} /></div></Pop></At>) : null}
        {!p3 && f >= F(T(52.24)) && !solved ? <At x={540} y={1050}><div style={{width: 130, height: 130, borderRadius: '50%', background: INK, color: GOLD_LT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 70, ...ltr}}>{Math.ceil(timer)}</div></At> : null}
        {!p3 ? <At x={620} y={1060}><Pop at={T(54.12)} from={2.2} d={9}><div style={{fontWeight: 800, fontSize: 90, color: GREEN, direction: 'rtl', filter: 'drop-shadow(0 5px 0 #111)'}}>صح… القطة! 🐈</div></Pop></At> : null}
        {!p3 ? <At x={620} y={1210}><Pop at={T(55.47)} y={30}><Sticker size={44}>إنت عرفتها بثانية ⚡</Sticker></Pop></At> : null}
        {p3 ? <><At x={520} y={680}><Pop at={T(57.14)} y={60}><Sticker size={54} rot={-2}>🎓 واليوم رح نعلّم <Mark at={T(58.6)}>الكمبيوتر</Mark></Sticker></Pop></At>
          <At x={520} y={880}><Pop at={T(59.67)} from={0.2}><div style={{fontWeight: 800, fontSize: 62, color: INK, direction: 'rtl'}}>يعرفها زيّك… <span style={goldText}>السر؟</span> 🤫</div></Pop></At></> : null}
      </Cam>
      {solved && f < F(T(56)) ? <Burst at={T(54.2)} x={620} y={710} c={GOLD} n={18} r={380} /> : null}
    </AbsoluteFill>;
  },

  // ── السر: Embeddings — النص بيصير أرقام ──
  secret: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const open = lerp(f, F(T(61.0)), F(T(61.8)), 0, 1, Easing.out(Easing.back(1.4)));
    const nums = Array.from({length: 14}).map((_, i) => (random('v' + i + Math.floor(f / 4)) * 2 - 1).toFixed(2));
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform="translate(540,1060)">
          <rect x={-220} y={-120} width={440} height={200} rx={20} fill="#8a5a3a" stroke={INK} strokeWidth={6} />
          <rect x={-220} y={-50} width={440} height={30} fill={GOLD} />
          <g transform={`translate(0,-120) rotate(${-open * 40} -220 0)`}><rect x={-230} y={-80} width={460} height={90} rx={30} fill="#9b6a45" stroke={INK} strokeWidth={6} /></g>
          {open > 0.3 ? Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={-130} x2={Math.cos(-Math.PI / 2 + (i - 4) * 0.28) * 600} y2={-130 + Math.sin(-Math.PI / 2 + (i - 4) * 0.28) * 600} stroke={`rgba(255,214,110,${0.5 * open})`} strokeWidth={20} strokeLinecap="round" />) : null}
        </g>
      </svg>
      <At x={540} y={620}><Pop at={T(62.54)} from={0.2} y={120}><Term t="Embeddings" ar="النص ← أرقام (Vectors)" size={110} /></Pop></At>
      {open > 0.5 ? <At x={540} y={880}><div style={{display: 'flex', gap: 8, flexWrap: 'wrap', width: 900, justifyContent: 'center', opacity: open, ...ltr}}>
        {nums.map((v, i) => <span key={i} style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 30, background: '#fff', border: `3px solid ${GOLD}`, borderRadius: 10, padding: '2px 10px', color: INK}}>{v}</span>)}</div></At> : null}
      <At x={540} y={1250}><Pop at={T(60.7)} y={30}><Sticker size={46}>🔐 السر</Sticker></Pop></At>
      <Burst at={T(62.6)} x={540} y={620} />
    </AbsoluteFill>;
  },

  // ── مدينة المعاني: كل جملة بيت، والجيران بنفس الشارع ──
  map: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const dist = f >= F(T(76.86));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.12, 0, -60], [T(67.5), 1, 0, 0], [T(74.1), 1.12, -160, -40], [T(76.8), 1, 0, 0]]}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <rect width={1080} height={1920} fill="#E4EFD9" />
          <g opacity={0.5}>{Array.from({length: 30}).map((_, i) => <circle key={i} cx={random('tx' + i) * 1080} cy={300 + random('ty' + i) * 1100} r={18 + random('tr' + i) * 16} fill="#A9CF8E" />)}</g>
          {/* شوارع */}
          <path d="M-50 760 L1130 760" stroke="#F7F3EA" strokeWidth={90} /><path d="M-50 760 L1130 760" stroke="#D8D0BE" strokeWidth={6} strokeDasharray="40 30" />
          <path d="M760 300 L760 1400" stroke="#F7F3EA" strokeWidth={80} />
          <path d="M-50 1210 L1130 1210" stroke="#F7F3EA" strokeWidth={80} />
          {/* لافتات الأحياء */}
          <g transform="translate(330,420)"><rect x={-170} y={-36} width={340} height={70} rx={14} fill={INK} /><text x={0} y={14} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={34} fill={GOLD_LT}>🚗 حي المواصلات</text></g>
          {f >= F(T(78.97)) ? <g transform="translate(830,870)"><rect x={-170} y={-36} width={340} height={70} rx={14} fill={INK} /><text x={0} y={14} textAnchor="middle" fontFamily="Cairo" fontWeight={800} fontSize={34} fill={GOLD_LT}>🐾 حي الحيوانات</text></g> : null}
          <House x={210} y={700} c="#E07A5F" label="السيارة الكهربائية" at={T(71.25)} glow={f > F(T(74.14))} s={0.9} />
          <House x={500} y={700} c="#3D5A80" label="المركبات الحديثة" at={T(72.0)} glow={f > F(T(74.14))} s={0.9} />
          <House x={880} y={1130} c="#81B29A" label="القطة النايمة" at={T(76.86)} s={0.8} />
          {dist ? <Draw d="M360 760 Q560 1050 800 1060" at={T(77.5)} dur={0.9} c={RED} w={8} dash={false} /> : null}
          {f >= F(T(66.2)) && f < F(T(71.0)) ? <g transform={`translate(540,${880})`}><circle r={60 + 10 * Math.sin(f / 5)} fill="rgba(232,192,102,.35)" /><text y={20} textAnchor="middle" fontSize={70}>🏠</text></g> : null}
        </svg>
        <At x={540} y={300}><Pop at={T(65.57)} y={-40}><Sticker size={52}>🗺️ تخيّل خريطة ضخمة</Sticker></Pop></At>
        <At x={360} y={560}><Pop at={T(75.45)} from={0.2} rot={-6}><Sticker size={42} bg="#DFF3E4">🤝 جيران بنفس الشارع</Sticker></Pop></At>
        {dist ? <At x={470} y={980}><Pop at={T(78.0)} rot={10}><Sticker size={40} bg="#FFE3DC" rot={6}>بعيدة كثير 📏</Sticker></Pop></At> : null}
      </Cam>
    </AbsoluteFill>;
  },

  // ── العنوان: مش رقمين… 768 رقم! ──
  address: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const big = f >= F(T(84.65)); const cnt = Math.round(lerp(f, F(T(84.65)), F(T(86.2)), 2, 768, Easing.out(Easing.cubic)));
    const rows = Array.from({length: 10}).map((_, r) => Array.from({length: 6}).map((_, c) => (random(`a${r}${c}${Math.floor(f / 3)}`) * 2 - 1).toFixed(3)).join('  '));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <At x={540} y={420}><Pop at={T(80.4)} y={-40}><Sticker size={50}>📍 والعنوان…</Sticker></Pop></At>
      {!big ? <At x={540} y={800}><Pop at={T(82.54)} from={0.2}><div style={{background: '#2A6F97', color: '#fff', border: `8px solid #fff`, outline: `5px solid ${INK}`, borderRadius: 20, padding: '20px 40px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,.2)'}}>
        <div style={{fontWeight: 800, fontSize: 40, direction: 'rtl'}}>زي الخرايط اللي بنعرفها</div>
        <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 64, ...ltr}}>31.5° N , 34.4° E</div>
        <div style={{fontWeight: 800, fontSize: 34, direction: 'rtl', opacity: 0.85}}>رقمين بس</div></div></Pop></At>
        : <At x={540} y={850}><div style={{width: 960, background: INK, borderRadius: 26, padding: '22px 26px', border: `6px solid ${GOLD_LT}`, overflow: 'hidden', maxHeight: 560}}>
          {rows.map((r, i) => <div key={i} style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 32, color: i % 2 ? GOLD_LT : '#f3ead2', whiteSpace: 'nowrap', ...ltr}}>{r}</div>)}</div></At>}
      {big ? <At x={540} y={1190}><Pop at={T(84.65)} from={2.2} d={9}><div style={{display: 'flex', alignItems: 'baseline', gap: 20, direction: 'rtl'}}><span style={{fontWeight: 800, fontSize: 150, ...goldText, filter: 'drop-shadow(0 6px 0 #111)', ...ltr}}>{cnt}</span><span style={{fontWeight: 800, fontSize: 70, color: INK}}>رقم!</span></div></Pop></At> : null}
      <Burst at={T(84.7)} x={540} y={1190} />
    </AbsoluteFill>;
  },

  // ── عملي: VS Code ← نموذج Embeddings (100 لغة) ← FAISS ← حفظ ──
  code: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const dl = lerp(f, F(T(91.4)), F(T(93.6)));
    const steps: [number, React.ReactNode][] = [
      [90.01, <><span style={{fontSize: 44}}>🧑‍💻</span><b style={ltr}>VS Code</b></>],
      [91.35, <><span style={{fontSize: 44}}>⬇️</span><span>نموذج <b style={ltr}>Embeddings</b></span><div style={{flex: 1, height: 18, borderRadius: 9, background: '#eee', overflow: 'hidden', marginRight: 10}}><div style={{height: '100%', width: `${dl * 100}%`, background: GOLD_LT}} /></div></>],
      [92.9, <><span style={{fontSize: 44}}>🌍</span><span>بيفهم ~<b style={ltr}>100</b> لغة… ومنهم العربي</span></>],
      [96.14, <><span style={{fontSize: 44}}>📝→📍</span><span>الجمل الثلاث ← عناوين</span></>],
      [99.95, <><Logo name="meta" size={50} color="#0866FF" /><span>بـ <b style={ltr}>Database</b> اسمها <b style={{...ltr, color: '#8F6A1F'}}>FAISS</b></span></>],
      [102.56, <><span style={{fontSize: 44}}>⚡</span><span>أقرب جار بلمح البصر</span></>],
      [104.61, <><span style={{fontSize: 44}}>💾</span><span>بحفظ الخريطة: <b style={ltr}>index/</b></span></>],
    ];
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(100), 1, 0, 60]]}>
        <At x={540} y={390}><Pop at={T(87.4)} y={-40}><Sticker size={56}>💻 يلا عملي!</Sticker></Pop></At>
        <At x={540} y={880}><div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          {steps.map(([at, node], i) => <Pop key={i} at={T(at)} x={-300} y={0}><div style={{display: 'flex', alignItems: 'center', gap: 16, width: 900, background: '#fff', border: `4px solid ${INK}`, borderRadius: 20, padding: '10px 22px', fontWeight: 800, fontSize: 38, color: INK, direction: 'rtl', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>
            <span style={{width: 44, height: 44, borderRadius: '50%', background: INK, color: GOLD_LT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0, ...ltr}}>{i + 1}</span>{node}</div></Pop>)}
        </div></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── التشغيل: أقرب نتيجتين… والقطة ضلّت نايمة ──
  run: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const cat = f >= F(T(122.16));
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <Cam keys={[[0, 1.03, 0, 0], [T(122.1), 1, 0, 0]]}>
        <At x={540} y={390}><Pop at={T(110.0)} y={-40}><Sticker size={52}>▶️ بشغّل وبسأل</Sticker></Pop></At>
        <At x={540} y={cat ? 640 : 760}><Pop at={T(110.4)} y={80}><Term2 w={960} size={38} title="python app.py" lines={[{t: T(110.6), text: '$ python app.py', c: '#8F6A1F'}, {t: T(111.89), text: 'السؤال: مركبة صديقة للبيئة (k=2)', c: '#3D5A80'},
          {t: T(115.25), text: '- السيارة الكهربائية توفر الوقود', c: GREEN}, {t: T(118.02), text: '- المركبات الحديثة أقل تلويثًا', c: GREEN}]} /></Pop></At>
        <At x={860} y={cat ? 470 : 590}><Pop at={T(115.3)} from={0.2} rot={-14}><div style={{width: 110, height: 110, borderRadius: '50%', background: GOLD_LT, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 54, ...ltr}}>✓✓</div></Pop></At>
        {cat ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <g transform="translate(540,1180)"><rect x={-330} y={-60} width={660} height={90} rx={40} fill="#C9654C" /><rect x={-360} y={-140} width={90} height={170} rx={30} fill="#B5533C" /><rect x={270} y={-140} width={90} height={170} rx={30} fill="#B5533C" /></g>
          <Cat x={560} y={1130} s={0.95} />
        </svg> : null}
        {cat ? <At x={540} y={880}><Pop at={T(122.16)} y={30}><Sticker size={50}>🐈 والقطة؟ ضلّت نايمة… ما حدا جابها 😴</Sticker></Pop></At> : null}
      </Cam>
    </AbsoluteFill>;
  },

  // ── الخلاصة ──
  golden: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={380}><Pop at={0.1} y={-40}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 48, padding: '8px 40px', borderRadius: 99}}>✦ الخلاصة ✦</div></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <House x={260} y={820} c="#E07A5F" label="سيارة" at={T(126.0)} s={0.8} />
        <House x={820} y={820} c="#3D5A80" label="مركبة" at={T(126.3)} s={0.8} />
        {f >= F(T(129.84)) ? <g><Draw d="M380 860 L700 860" at={T(129.84)} dur={0.6} c={GOLD} w={12} /><path d="M380 840 L380 880 M700 840 L700 880" stroke={GOLD} strokeWidth={10} /></g> : null}
      </svg>
      <At x={540} y={1050}><Pop at={T(126.94)} y={50}><div style={{fontWeight: 800, fontSize: 60, color: INK, direction: 'rtl'}}>الكمبيوتر ما بيفهم الكلام…</div></Pop></At>
      <At x={540} y={1180}><Pop at={T(128.16)} y={50}><div style={{fontWeight: 800, fontSize: 60, color: INK, direction: 'rtl'}}>بس بيفهم <Mark at={T(130.4)}>المسافة بين المعاني.</Mark></div></Pop></At>
    </AbsoluteFill>;
  },

  // ── خريطة معاني لملفاتنا + GitHub ──
  save: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#EAF3EC" />
      <At x={540} y={420}><Pop at={T(132.95)} y={-40}><Sticker size={48}>🗺️ صار عنّا خريطة معاني لملفاتنا</Sticker></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {[['#E07A5F', 230, 'سياسات'], ['#3D5A80', 540, 'عقود'], ['#81B29A', 850, 'فواتير']].map(([c, x, l], i) => <House key={i} x={x as number} y={820} c={c as string} label={l as string} at={T(133.4 + i * 0.3)} s={0.75} />)}
      </svg>
      <At x={540} y={1110}><Pop at={T(135.24)} y={60}><div style={{display: 'flex', alignItems: 'center', gap: 24, background: INK, borderRadius: 34, padding: '20px 36px', border: `5px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}`, direction: 'rtl'}}>
        <Logo name="github" size={86} />
        <div><div style={{fontWeight: 800, fontSize: 48, color: '#fff'}}>الكود كامل على <span style={{...ltr, ...goldText}}>GitHub</span></div>
          <div style={{fontWeight: 800, fontSize: 34, color: GOLD_LT}}>الرابط بأول تعليق 👇</div></div></div></Pop></At>
    </AbsoluteFill>;
  },

  ask: ({t0}) => <CtaScene T={(s) => s - t0} gh={140.6} q={141.13} write={146.2} follow={147.0} char={MO} theme="#EAF3EC"
    question={<>جرّبت نماذج <span style={{...ltr, color: '#8F6A1F'}}>Embeddings</span> عربية قبل؟<br /><span style={{fontSize: 46}}>أي واحد كان أحسن معك؟</span></>} />,

  next: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <NextScene T={T} at={148.75} day={8} title={<>ملفاتك <Mark at={T(149.2)}>رح تحكي معك</Mark> 💬</>} theme="#FBF0DA">
      <At x={460} y={790}><Pop at={T(147.6)} y={160} rot={-6}><div style={{width: 300, height: 380, background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, boxShadow: `12px 14px 0 ${GOLD_LT}`, padding: 26, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{background: '#E9473B', color: '#fff', fontWeight: 800, fontSize: 30, borderRadius: 10, padding: '0 14px', alignSelf: 'flex-start', ...ltr}}>PDF</div>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{height: 14, borderRadius: 7, background: '#E5DCCB', width: `${90 - (i % 3) * 15}%`}} />)}
        <div style={{display: 'flex', gap: 30, justifyContent: 'center', marginTop: 10}}><div style={{width: 24, height: 24, borderRadius: '50%', background: INK}} /><div style={{width: 24, height: 24, borderRadius: '50%', background: INK}} /></div>
        <div style={{alignSelf: 'center', width: 70, height: 12 + 18 * Math.abs(Math.sin(f / 4)), borderRadius: 20, background: '#5a2318'}} />
      </div></Pop></At>
      <Say x={760} y={640} at={T(148.9)} size={44} tail="left">أهلًا! اسألني 😄</Say>
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={151.6} b={152.93} />,
  outro: () => <Sign start={6} />,
};
