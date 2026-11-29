// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, Burst, Cabinet, Cam, Char, Chair, Chat, Cloud, Count, Desk, DeskPhone, Draw, F, Folder, Handset, Headline, Magnifier, Mark, Monitor, Mug, NAVY, PaperBG, Panel, Plant, Pop, POSES, RED, Room, RoomG,
  SKINS, Say, Shelf, Sticker, Term, Term2, WallClock, WindowCity, keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';

// ريل اليوم 9 (Hybrid Search = BM25 + Semantic + MMR) — قصة «الزبون والفاتورة، والمحقق وشريكه الأرشيفجي».
// لايت مود كامل: كل مشهد بيرسم غرفته، والشخصيات مرسومة بهيكل (storyKit).

export const KIND9: Record<string, Kind> = {hook: 'paper', intro: 'paper', meaning: 'paper', detective: 'paper', archivist: 'paper', split: 'paper', mmr: 'paper', result: 'paper',
  golden: 'paper', cta: 'paper', next: 'paper', signature: 'paper', outro: 'dark'} as any;

const CUST = {seed: 'cust', hair: 'short', mustache: true, skin: SKINS[2], hairC: '#2b1d14', shirt: '#3D7DCA', pants: '#2d3a55'};
const DET = {seed: 'det', hair: 'short', hairC: '#3b2a1e', hat: 'fedora', skin: SKINS[1], shirt: '#fff', jacket: '#B08458', tie: '#7a2b1f', pants: '#4a3a2c'};
const ARC = {seed: 'arc', hair: 'bald', hairC: '#cfc8bb', glasses: true, mustache: true, skin: SKINS[0], shirt: '#F2E6C9', jacket: '#5E7D6B', pants: '#4b4b4b'};
const BOT = {seed: 'bot', bot: true};
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

// ورقة ملف HTML بسطور (والسطر المهم ممكن ينعلّم)
const FileCard: React.FC<{title: string; rows: string[]; hl?: number; circleAt?: number; w?: number}> = ({title, rows, hl = -1, circleAt = 9999, w = 760}) => {
  const f = useCurrentFrame(); const c = lerp(f, F(circleAt), F(circleAt) + 12);
  return <div style={{width: w, background: '#fff', borderRadius: 24, border: `5px solid ${INK}`, boxShadow: `12px 14px 0 ${GOLD_LT}, 0 40px 80px rgba(60,40,10,.25)`, overflow: 'hidden'}}>
    <div style={{background: '#F3E8D2', padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: `4px solid ${INK}`, ...ltr}}>
      <Icon name="file-text" size={44} color={INK} /><span style={{fontWeight: 800, fontSize: 36, color: INK}}>{title}</span>
    </div>
    <div style={{padding: '20px 30px', display: 'flex', flexDirection: 'column', gap: 14}}>
      {rows.map((r, i) => <div key={i} style={{position: 'relative', fontWeight: 800, fontSize: 40, color: INK, direction: 'rtl', padding: '6px 14px', borderRadius: 12, background: i === hl && c > 0 ? 'rgba(232,192,102,.35)' : 'transparent'}}>
        {r.split(/(INV-2041|24\/7|14)/).map((p, k) => /INV-2041|24\/7|^14$/.test(p) ? <span key={k} style={{...ltr, display: 'inline-block', position: 'relative'}}>{p}
          {i === hl && p === 'INV-2041' && c > 0 ? <svg width={300} height={110} style={{position: 'absolute', left: -50, top: -22, overflow: 'visible'}}><ellipse cx={150} cy={55} rx={140} ry={46} fill="none" stroke={RED} strokeWidth={7} pathLength={1} strokeDasharray={`${c} 1`} transform="rotate(-4 150 55)" /></svg> : null}</span> : <span key={k}>{p}</span>)}
      </div>)}
    </div>
  </div>;
};

// شاشة البحث على المونيتور
const SearchScreen: React.FC<{q: string; typeAt: number; res?: number; resAt?: number}> = ({q, typeAt, res, resAt = 9999}) => {
  const f = useCurrentFrame(); const n = Math.floor(lerp(f, F(typeAt), F(typeAt) + 16, 0, q.length, Easing.linear)); const done = f >= F(resAt);
  return <div style={{padding: 16, fontFamily: 'Cairo'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: `3px solid ${INK}`, borderRadius: 40, padding: '6px 16px', ...ltr}}>
      <Icon name="magnifying-glass" size={30} color={INK} /><span style={{fontWeight: 800, fontSize: 30, color: INK}}>{q.slice(0, n)}</span>
    </div>
    {done ? <div style={{marginTop: 26, textAlign: 'center', fontWeight: 800, fontSize: 44, color: res ? '#2f8f4e' : RED, direction: 'rtl'}}>{res ? `${res} نتيجة ✓` : <><span style={ltr}>0</span> نتائج ✗</>}</div>
      : n > 0 ? <div style={{marginTop: 30, display: 'flex', justifyContent: 'center', gap: 12}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 20, height: 20, borderRadius: '50%', background: GOLD, opacity: (Math.floor(f / 5) % 3) === i ? 1 : 0.3}} />)}</div> : null}
  </div>;
};

// غرفة الزبون (داخل لوحة)
const CustRoom: React.FC<{mood: any; talk: boolean; pose: any}> = ({mood, talk, pose}) => (
  <RoomG id="cr" wall="#E3EEF2" floor="#D9C3A0" pattern="stripes" horizon={1150}>
    <WindowCity x={260} y={560} w={300} h={260} />
    <Plant x={140} y={1180} s={0.9} />
    <g transform="translate(180,1150)"><rect x={-120} y={-160} width={420} height={160} rx={40} fill="#E07A5F" /><rect x={-140} y={-110} width={460} height={110} rx={30} fill="#C9654C" /></g>
    <Char {...CUST} x={640} y={1300} s={1} mood={mood} talk={talk} pose={pose} holdR={<g transform="rotate(-25)"><rect x={-26} y={-50} width={52} height={96} rx={10} fill={INK} /><rect x={-21} y={-44} width={42} height={82} rx={6} fill="#9cc5dd" /></g>} />
  </RoomG>
);
// مكتب البوت (داخل لوحة)
const BotOffice: React.FC<{f: number; mood: any; eyes: any; pose: any; talk: boolean; ring: boolean; lifted: boolean; screen: React.ReactNode; hold?: React.ReactNode}> = ({mood, eyes, pose, talk, ring, lifted, screen, hold}) => (
  <RoomG id="bo" wall="#F6EBD6" floor="#E2C9A0" horizon={1000}>
    <WallClock x={180} y={560} s={0.8} speed={3} />
    <Shelf x={840} y={560} w={300} />
    <Char {...BOT} x={420} y={1250} s={1} mood={mood} botEyes={eyes} pose={pose} talk={talk} seated holdR={hold} />
    <Desk x={540} y={1250} w={1000} h={330} />
    <Monitor x={790} y={920} s={0.9} screen={screen} />
    <DeskPhone x={160} y={920} s={0.9} ring={ring} lifted={lifted} />
    <Mug x={560} y={920} s={0.9} />
  </RoomG>
);

export const S9: Record<string, SceneFC> = {
  // ── الخطّاف: الزبون بيتصل، البوت ما بيلاقي، والرقم مكتوب بالحرف ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const custMood = keyAt(f, [[0, 'neutral'], [T(2.0), 'smug'], [T(10.4), 'angry'], [T(13.6), 'shock']]);
    const botMood = keyAt(f, [[0, 'happy'], [T(8.4), 'neutral'], [T(10.17), 'sad'], [T(13.6), 'shock']]);
    const botEyes = keyAt(f, [[0, 'normal'], [T(8.44), 'search'], [T(10.17), 'normal']]);
    const botPose = poseAt(f, [[0, 'type'], [T(1.7), 'phone'], [T(8.4), 'type'], [T(10.17), 'shrug']]);
    const shake = inR(f, T(13.6), T(14.2)) ? Math.sin(f * 3) * 10 : 0;
    const docK = spr(f, F(T(11.48)), 12, 170); const docOut = lerp(f, F(T(13.55)), F(T(14.0)));
    return <AbsoluteFill>
      <PaperBG tint="#F6EBD6" />
      <Cam keys={[[0, 1.06, 0, 20], [T(8), 1, 0, 0], [T(13.6), 1, 0, 0], [T(15), 1.04, 0, 0]]}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake}px)`}}>
          <Pop at={0.02} y={-200} rot={-4} d={13}>
            <Panel x={50} y={250} w={980} h={500} vb={[120, 520, 880, 449]} rot={-1.5} label="الزبون"
              html={<Say x={300} y={240} at={T(2.0)} until={T(10.0)} size={42} tail="right">فاتورتي <span style={ltr}>INV-2041</span>…<br />دفعتها ولا لأ؟</Say>}>
              <CustRoom mood={custMood} talk={inR(f, T(2.0), T(8.4))} pose={poseAt(f, [[0, 'phone'], [T(10.4), {L: [-112, -336], R: [62, -606]}]])} />
            </Panel>
          </Pop>
          <Pop at={T(0.82)} y={200} rot={4} d={13}>
            <Panel x={50} y={790} w={980} h={470} vb={[60, 480, 960, 460]} rot={1.2} label="الشركة"
              html={<><Say x={300} y={150} at={T(10.17)} until={T(13.5)} size={46} tail="right" bg="#FFE3DC">ما لقيت إشي! 🤷</Say></>}>
              <BotOffice f={f} mood={botMood} eyes={botEyes} pose={botPose} talk={inR(f, T(10.17), T(11.4))} ring={f < F(T(1.7))} lifted={f >= F(T(1.7))}
                hold={inR(f, T(1.7), T(8.4)) ? <Handset s={0.8} /> : null}
                screen={<SearchScreen q="INV-2041" typeAt={T(8.6)} resAt={T(10.1)} />} />
            </Panel>
          </Pop>
        </div>
        {/* الملف: الرقم مكتوب بالحرف */}
        {docK > 0.01 && docOut < 1 ? <At x={540} y={760}><div style={{transform: `scale(${(0.3 + 0.7 * Math.min(1, docK)) * (1 - docOut * 0.6)}) rotate(${(1 - Math.min(1, docK)) * 12 - 2}deg)`, opacity: 1 - docOut}}>
          <FileCard title="invoices.txt" rows={['سياسة الاسترجاع 14 يومًا', 'رقم الفاتورة INV-2041 مدفوع', 'الدعم الفني متاح 24/7']} hl={1} circleAt={T(12.4)} />
        </div></At> : null}
        <At x={760} y={1010}><Pop at={T(13.0)} out={T(13.55)} rot={-20}><Sticker size={70} rot={-8} bg={RED} color="#fff">بالحرف!</Sticker></Pop></At>
        {/* شو اللي صار؟ */}
        <At x={540} y={760}><Pop at={T(13.62)} from={2.2} d={9}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontWeight: 800, fontSize: 340, lineHeight: 1, ...goldText, filter: 'drop-shadow(0 10px 0 #111)'}}>؟</div>
            <div style={{background: INK, color: '#fff', fontWeight: 800, fontSize: 70, padding: '8px 40px', borderRadius: 24, direction: 'rtl', transform: 'rotate(-3deg)'}}>شو اللي صار؟</div>
          </div>
        </Pop></At>
        <At x={540} y={1180}><Pop at={T(14.97)} y={40}><Sticker size={54} rot={3}>الجواب رح <span style={{color: RED}}>يصدمك</span> 😳</Sticker></Pop></At>
      </Cam>
      <Burst at={T(13.62)} x={540} y={700} c={INK} />
      <Burst at={T(15.68)} x={540} y={1180} c={RED} n={10} r={200} />
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={9} me={17.38} eng={19.11} series={21.7} daily={23.38} today={26.12} theme="#F1E4CF" stamp="قضية الفاتورة" />,

  // ── البحث بالمعنى: عبقري بالأفكار، بس الرقم بالنسبة إله شكل غريب ──
  meaning: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const pose = poseAt(f, [[0, 'wave'], [T(31.0), 'idle'], [T(34.42), 'think'], [T(36.3), 'point'], [T(39.35), 'think'], [T(44.47), 'scratch'], [T(46.3), 'shrug']]);
    const mood = keyAt(f, [[0, 'happy'], [T(33.86), 'grin'], [T(38.52), 'neutral'], [T(41.0), 'worried'], [T(46.3), 'sad']]);
    const eyes = keyAt(f, [[0, 'normal'], [T(33.86), 'happy'], [T(38.0), 'normal'], [T(42.88), 'dots'], [T(46.3), 'normal']]);
    // بطاقتين "سيارة" و"مركبة" بيلتقوا
    const meet = lerp(f, F(T(37.6)), F(T(38.2)), 0, 1, Easing.out(Easing.back(1.6)));
    const cardsOut = lerp(f, F(T(38.6)), F(T(39.2)));
    const inv = spr(f, F(T(40.3)), 8, 200); const glitch = lerp(f, F(T(44.4)), F(T(45.6)));
    const inv1 = 'INV-2041'; const sym = '#@%&*§¤∆◊≈';
    const invTxt = inv1.split('').map((c, i) => (glitch > 0 && random(`g${i}${Math.floor(f / 3)}`) < glitch * 0.85 ? sym[Math.floor(random(`s${i}${Math.floor(f / 3)}`) * sym.length)] : c)).join('');
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.04, 0, 0], [T(36), 1, 0, 0], [T(40.3), 1, 0, 0], [T(44.4), 1.08, 60, -40], [T(47), 1.08, 60, -40]]}>
        <At x={540} y={390}><Pop at={T(30.55)} y={-60}><Term t="Semantic Search" ar="البحث بالمعنى" size={74} /></Pop></At>
        <At x={900} y={480}><Pop at={T(31.68)} rot={20}><Sticker size={36} rot={6}>من اليوم <span style={ltr}>7</span></Sticker></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={250} y={1260} s={0.85} pose={pose} mood={mood} botEyes={eyes} look={0.6} />
          {meet > 0.2 && cardsOut < 1 ? <g opacity={1 - cardsOut}><Draw d="M610 780 L870 780" at={T(37.7)} dur={0.4} w={10} /></g> : null}
        </svg>
        {/* سيارة ↔ مركبة */}
        <div style={{opacity: 1 - cardsOut}}>
          <At x={610 - (1 - meet) * 0 + (1 - meet) * -60} y={780}><Pop at={T(36.36)} x={300} y={0} rot={-15}>
            <div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 30, padding: '16px 30px', fontWeight: 800, fontSize: 60, color: INK, boxShadow: `8px 9px 0 ${GOLD_LT}`, direction: 'rtl'}}>🚗 سيارة</div></Pop></At>
          <At x={880 + (1 - meet) * 80} y={780}><Pop at={T(37.08)} x={200} y={-200} rot={15}>
            <div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 30, padding: '16px 30px', fontWeight: 800, fontSize: 60, color: INK, boxShadow: `8px 9px 0 ${GOLD_LT}`, direction: 'rtl'}}>🚙 مركبة</div></Pop></At>
          <At x={745} y={920}><Pop at={T(37.67)} from={0.1}><Sticker size={48} bg="#DFF3E4">نفس المعنى ✓</Sticker></Pop></At>
        </div>
        {/* رقم الفاتورة: شكل غريب */}
        {inv > 0.01 ? <At x={730} y={760}><div style={{transform: `translateY(${(1 - Math.min(1, inv)) * -500}px) rotate(${(glitch > 0 ? Math.sin(f * 1.7) * 6 * glitch : 0) - 3}deg) scale(${0.8 + 0.2 * Math.min(1, inv)})`}}>
          <div style={{background: INK, borderRadius: 28, padding: '22px 44px', border: `6px solid ${glitch > 0.3 ? RED : GOLD_LT}`, boxShadow: `10px 12px 0 ${glitch > 0.3 ? '#f3b3a6' : GOLD}`}}>
            <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 96, color: glitch > 0.3 ? '#ffb4a6' : GOLD_LT, letterSpacing: 4, ...ltr}}>{invTxt}</div>
          </div></div></At> : null}
        <At x={730} y={950}><Pop at={T(44.47)} rot={10}><Sticker size={50} rot={-3}>مجرد شكل غريب 🤨</Sticker></Pop></At>
        <At x={420} y={560}><Pop at={T(46.3)} from={2} d={9}><div style={{fontWeight: 800, fontSize: 200, color: RED, transform: 'rotate(-10deg)', lineHeight: 1}}>؟؟</div></Pop></At>
      </Cam>
      <Burst at={T(40.6)} x={730} y={760} c={GOLD} />
    </AbsoluteFill>;
  },

  // ── المحقق: بيفهم القصص، بس ما بيحفظ أرقام اللوحات ──
  detective: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const x = lerp(f, F(T(47.3)), F(T(48.9)), 1250, 720, Easing.out(Easing.cubic)); const walking = f < F(T(48.9));
    const pose = poseAt(f, [[0, 'idle'], [T(49.0), 'hips'], [T(50.5), 'pointUp'], [T(52.89), 'scratch'], [T(54.86), {L: [-128, -292], R: [-250, -620]}], [T(57.3), 'facepalm'], [T(59.43), 'shrug'], [T(60.86), 'point']]);
    const mood = keyAt(f, [[0, 'smug'], [T(50.5), 'happy'], [T(52.89), 'worried'], [T(54.86), 'smug'], [T(57.3), 'sad'], [T(59.43), 'think'], [T(60.86), 'happy']]);
    const carX = lerp(f, F(T(57.4)), F(T(58.4)), 1300, -500, Easing.in(Easing.cubic));
    const door = lerp(f, F(T(60.9)), F(T(61.6)));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.1, 60, 40], [T(49), 1, 0, 0], [T(54.8), 1.06, -60, -30], [T(57.2), 1, 0, 0], [T(60.8), 1.05, 80, 0]]}>
        <Room id="dt" wall="#F1E4CF" floor="#CFA97A" pattern="stripes" horizon={1170}>
          {/* لوحة القضية */}
          <g transform="translate(70,330)">
            <rect x={0} y={0} width={560} height={420} rx={16} fill="#C8A27A" stroke="#8a6a46" strokeWidth={14} />
            <g opacity={0.25}>{Array.from({length: 40}).map((_, i) => <circle key={i} cx={20 + random('k' + i) * 520} cy={20 + random('l' + i) * 380} r={3} fill="#6b4c2a" />)}</g>
            <Draw d="M120 110 L300 90" at={T(50.6)} c={RED} w={5} dur={0.4} /><Draw d="M300 90 L450 200" at={T(50.9)} c={RED} w={5} dur={0.4} /><Draw d="M120 110 L200 300" at={T(51.2)} c={RED} w={5} dur={0.4} /><Draw d="M200 300 L450 200" at={T(51.5)} c={RED} w={5} dur={0.4} />
            {[[120, 110, 'الدافع؟'], [300, 90, 'القصة'], [450, 200, 'الشاهد'], [200, 300, 'الحرامي']].map(([px, py, t], i) => <g key={i} transform={`translate(${px},${py}) rotate(${(i % 2 ? 4 : -5)})`}>
              <rect x={-70} y={-48} width={140} height={96} fill={i === 3 ? '#fff' : '#FFF4C2'} stroke="#d9c79a" strokeWidth={2} />
              {i === 3 ? <g transform="translate(0,46) scale(0.11)"><Char x={0} y={0} seed="th" hair="buzz" hairC="#222" shirt="#333" pants="#222" mood="smug" shadow={false} /></g>
                : <foreignObject x={-70} y={-30} width={140} height={60}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 28, textAlign: 'center', color: INK, direction: 'rtl'}}>{t}</div></foreignObject>}
              <circle cx={0} cy={-44} r={9} fill={RED} />
            </g>)}
            {f >= F(T(55.4)) ? <ellipse cx={200} cy={300} rx={95} ry={70} fill="none" stroke="#2f8f4e" strokeWidth={8} pathLength={1} strokeDasharray={`${lerp(f, F(T(55.4)), F(T(55.9)))} 1`} /> : null}
          </g>
          <WindowCity x={880} y={360} w={260} h={300} />
          <Plant x={980} y={1200} s={0.7} />
          {/* سيارة الحرامي */}
          <g transform={`translate(${carX},1330)`}>
            <path d="M-220 0 L-220 -70 Q-200 -110 -150 -115 L-90 -170 L90 -170 L150 -115 Q210 -110 220 -70 L220 0Z" fill={RED} />
            <rect x={-80} y={-160} width={70} height={50} rx={6} fill="#cfe6f2" /><rect x={0} y={-160} width={80} height={50} rx={6} fill="#cfe6f2" />
            <circle cx={-130} cy={0} r={42} fill={INK} /><circle cx={130} cy={0} r={42} fill={INK} /><circle cx={-130} cy={0} r={16} fill="#999" /><circle cx={130} cy={0} r={16} fill="#999" />
            <rect x={160} y={-60} width={70} height={34} rx={5} fill="#fff" stroke={INK} strokeWidth={3} />
            {[0, 1, 2].map((i) => <line key={i} x1={260 + i * 40} y1={-120 + i * 40} x2={420 + i * 60} y2={-120 + i * 40} stroke="rgba(0,0,0,.25)" strokeWidth={8} strokeLinecap="round" />)}
          </g>
          {/* الباب والشريك */}
          <g transform="translate(1000,1170)">
            <rect x={-130} y={-560} width={240} height={560} fill="#FFF3C9" />
            <g transform={`translate(-130,0) scale(${1 - door * 0.85},1)`}><rect x={0} y={-560} width={240} height={560} fill="#8a6a46" /><circle cx={200} cy={-280} r={12} fill={GOLD_LT} /></g>
            {door > 0.3 ? <g opacity={door}><Char x={0} y={0} s={0.7} seed="sil" hair="bald" hairC="#333" glasses mustache skin="#333" shirt="#333" jacket="#333" pants="#333" shadow={false} /></g> : null}
          </g>
          <Char {...DET} x={x} y={1290} s={0.95} flip={x > 800 && walking} walk={walking ? 0.35 : 0} pose={pose} mood={mood} look={-0.6}
            holdL={f < F(T(52.8)) ? <Magnifier s={0.55} rot={-20} /> : null} />
          {/* لمبة الفكرة */}
          {f >= F(T(49.15)) && f < F(T(52.8)) ? <g transform={`translate(${x},${1290 - 0.95 * 860}) scale(${Math.min(1, spr(f, F(T(49.15)), 9, 240))})`} style={{filter: 'drop-shadow(0 0 20px #FFD978)'}}>
            <circle r={44} fill="#FFE596" stroke={INK} strokeWidth={5} /><rect x={-18} y={38} width={36} height={24} rx={5} fill="#999" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={-62} x2={0} y2={-80} stroke={GOLD} strokeWidth={6} strokeLinecap="round" transform={`rotate(${-60 + i * 30})`} />)}
          </g> : null}
        </Room>
        <At x={360} y={260}><Pop at={T(48.27)} y={-60}><Sticker size={52} rot={-3}>🕵️ المحقق = <span style={ltr}>Semantic</span></Sticker></Pop></At>
        <At x={360} y={830}><Pop at={T(52.89)} out={T(57.2)} rot={-10}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, padding: '6px 22px', direction: 'rtl'}}>
          <span style={{fontWeight: 800, fontSize: 38, color: INK}}>رقم اللوحة:</span><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 50, color: RED, ...ltr}}>??-???</span></div></Pop></At>
        <At x={540} y={1040}><Pop at={T(57.74)} out={T(59.3)} y={40}><Sticker size={54} bg="#FFE3DC" rot={2}>بس ما بيعرف وين سيارته! 🚗💨</Sticker></Pop></At>
        <At x={540} y={1040}><Pop at={T(59.43)} y={40}><Sticker size={60} rot={-2}>فشو بنعمل؟ 🤔</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── الأرشيفجي (BM25) + المصافحة = البحث الهجين ──
  archivist: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const team = lerp(f, F(T(74.7)), F(T(75.6)), 0, 1, Easing.inOut(Easing.cubic));
    const ax = 560 + team * 160; const dx = lerp(f, F(T(74.86)), F(T(76.0)), -300, 380, Easing.out(Easing.cubic));
    const shake = f >= F(T(77.86));
    const apose = poseAt(f, [[0, 'wave'], [T(64.0), 'idle'], [T(66.86), 'shrug'], [T(68.6), 'point'], [T(70.86), 'present'], [T(74.8), 'hips'], [T(77.86), {L: [-128, -292], R: [178, -470]}], [T(79.8), 'cheer']], 8);
    const dpose = poseAt(f, [[0, 'idle'], [T(76.0), 'hips'], [T(77.86), {L: [-128, -292], R: [178, -470]}], [T(79.8), 'cheer']], 8);
    const amood = keyAt(f, [[0, 'happy'], [T(66.86), 'neutral'], [T(67.99), 'smug'], [T(77.86), 'grin']]);
    const open = lerp(f, F(T(68.4)), F(T(69.0)), 0, 1, Easing.out(Easing.back(1.4)));
    const lit = Math.floor(lerp(f, F(T(71.2)), F(T(74.0)), 0, 4.99, Easing.linear));
    const book = lerp(f, F(T(67.0)), F(T(68.3)));
    return <AbsoluteFill>
      <Cam keys={[[0, 1.1, 0, 60], [T(64), 1, 0, 0], [T(68.3), 1.07, -40, 20], [T(74.7), 1, 0, 0], [T(79.8), 1.04, 0, -30]]}>
        <Room id="ar" wall="#E8EFE4" floor="#CDB38A" pattern="dots" horizon={1170}>
          {[150, 390, 690, 930].map((cx, i) => <g key={i} style={{filter: i < lit ? 'drop-shadow(0 0 16px rgba(232,192,102,.95))' : undefined}}>
            <Cabinet x={cx} y={1200} s={0.78} open={i === 1 ? open : 0} labels={[['A–F', 'G–M', 'N–Z'], ['INV-1', 'INV-2', 'INV-3'], ['سياسات', 'دعم', 'عقود'], ['2023', '2024', '2025']][i]} c={i === 1 ? '#A9B4BF' : '#9AA5B1'} /></g>)}
          {/* الكتاب (قصة) بيطير وبيرتد */}
          {book > 0 && book < 1 ? <g transform={`translate(${200 + book * 340},${500 + Math.sin(book * Math.PI) * -200 + book * 600}) rotate(${book * 400})`}><rect x={-60} y={-44} width={120} height={88} rx={8} fill="#E07A5F" /><rect x={-50} y={-36} width={100} height={72} rx={4} fill="#fff" /><line x1={0} y1={-36} x2={0} y2={36} stroke="#E07A5F" strokeWidth={4} /></g> : null}
          <Char {...DET} x={dx} y={1300} s={0.92} pose={dpose} mood={shake ? 'grin' : 'happy'} />
          <Char {...ARC} x={ax} y={1300} s={0.92} flip={team > 0.5} pose={apose} mood={amood} talk={false}
            holdR={inR(f, T(68.6), T(74.6)) ? null : null} />
          {shake && f < F(T(79.7)) ? <g transform="translate(540,868)"><circle r={30 + 10 * Math.sin(f / 2)} fill="rgba(255,214,110,.5)" /></g> : null}
        </Room>
        <At x={540} y={400}><Pop at={T(64.05)} y={-80}><Term t="BM25" full="Best Matching 25" ar="الأرشيفجي: بيدوّر بالحرف" size={100} /></Pop></At>
        <At x={420} y={700}><Pop at={T(66.86)} out={T(68.3)} rot={-8}><Sticker size={48} bg="#FFE3DC">ولا بيفهم قصة 🙅</Sticker></Pop></At>
        {/* الملف المطلوب طالع من الدرج */}
        <At x={390} y={700}><Pop at={T(68.9)} out={T(74.5)} y={160}><div style={{transform: `translateY(${Math.sin(f / 9) * 8}px)`}}>
          <div style={{background: GOLD_LT, border: `5px solid ${INK}`, borderRadius: 18, padding: '10px 30px', fontFamily: 'monospace', fontWeight: 800, fontSize: 58, color: INK, boxShadow: '0 0 40px rgba(255,214,110,.9)', ...ltr}}>INV-2041 ✓</div>
        </div></Pop></At>
        <At x={760} y={760}><Pop at={T(70.86)} out={T(74.5)} rot={8}><Sticker size={44} rot={4}>حافظ كل ملف وين 🗂️</Sticker></Pop></At>
        <At x={300} y={560}><Pop at={T(74.86)} out={T(79.7)} y={-40}><Sticker size={46} rot={-4}>🕵️ بيفهم</Sticker></Pop></At>
        <At x={780} y={560}><Pop at={T(76.07)} out={T(79.7)} y={-40}><Sticker size={46} rot={4}>🗂️ بيحفظ</Sticker></Pop></At>
        <At x={540} y={620}><Pop at={T(79.86)} from={0.1} d={10}><Term t="Hybrid Search" ar="البحث الهجين" size={92} /></Pop></At>
      </Cam>
      <Burst at={T(77.9)} x={540} y={870} c={GOLD} />
      <Burst at={T(80.0)} x={540} y={620} c={GOLD} n={18} r={360} />
    </AbsoluteFill>;
  },

  // ── تقسيم الشغل: ميزان 60/40 ──
  split: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const tilt = interpolate(f, [F(T(85.9)), F(T(86.6)), F(T(87.9)), F(T(88.6))], [0, -14, -14, -7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
    const rad = (tilt * Math.PI) / 180; const L = [540 - 330 * Math.cos(rad), 560 - 330 * Math.sin(rad)]; const R = [540 + 330 * Math.cos(rad), 560 + 330 * Math.sin(rad)];
    return <AbsoluteFill>
      <PaperBG tint="#F6EBD6" />
      <Cam keys={[[0, 1.05, 0, 30], [T(86), 1, 0, 0]]}>
        <At x={540} y={330}><Pop at={0.1} y={-50}><Headline at={0.1} size={78}>قسّمت الشغل <Mark at={T(84.94)}>بالعدل</Mark> ⚖️</Headline></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <rect x={525} y={560} width={30} height={620} rx={10} fill={INK} /><path d="M400 1200 L680 1200 L620 1160 L460 1160Z" fill={INK} />
          <g transform={`rotate(${tilt} 540 560)`}><rect x={200} y={548} width={680} height={24} rx={12} fill={GOLD} /></g>
          <circle cx={540} cy={560} r={26} fill={GOLD_LT} stroke={INK} strokeWidth={6} />
          {[L, R].map(([px, py], i) => <g key={i}>
            <line x1={px} y1={py} x2={px - 110} y2={py + 260} stroke={INK} strokeWidth={4} /><line x1={px} y1={py} x2={px + 110} y2={py + 260} stroke={INK} strokeWidth={4} />
            <path d={`M${px - 150} ${py + 260} Q${px} ${py + 340} ${px + 150} ${py + 260}Z`} fill={i === 0 ? '#F3D9A4' : '#D8E4EC'} stroke={INK} strokeWidth={5} />
            <g transform={`translate(${px},${py + 262})`}><Char {...(i === 0 ? DET : ARC)} x={0} y={0} s={0.3} shadow={false} mood="happy" pose={f > F(T(i === 0 ? 86.18 : 88.06)) ? POSES.cheer : POSES.idle} /></g>
          </g>)}
        </svg>
        <At x={L[0]} y={L[1] + 400}><Pop at={T(86.18)} from={2} d={9}><div style={{textAlign: 'center'}}><div style={{fontWeight: 800, fontSize: 110, ...goldText, filter: 'drop-shadow(0 5px 0 #111)', ...ltr}}>60%</div><div style={{fontWeight: 800, fontSize: 44, color: INK}}>للمعنى</div></div></Pop></At>
        <At x={R[0]} y={R[1] + 400}><Pop at={T(88.06)} from={2} d={9}><div style={{textAlign: 'center'}}><div style={{fontWeight: 800, fontSize: 110, color: INK, ...ltr}}>40%</div><div style={{fontWeight: 800, fontSize: 44, color: INK}}>للكلمات</div></div></Pop></At>
        <At x={540} y={1250}><Pop at={T(86.8)} y={40}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 34, background: INK, color: GOLD_LT, padding: '10px 26px', borderRadius: 16, ...ltr}}>EnsembleRetriever(weights=[0.4, 0.6])</div></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── MMR: نتائج متنوعة، زي أصحابك والمطعم ──
  mmr: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const phase2 = f >= F(T(99.5)); const out1 = lerp(f, F(T(99.3)), F(T(99.8)));
    const same = f < F(T(97.68));
    const cards = same ? [['📄', 'سياسة الاسترجاع 14 يوم', '#fff'], ['📄', 'سياسة الاسترجاع 14 يوم', '#fff'], ['📄', 'سياسة الاسترجاع 14 يوم', '#fff']]
      : [['🧾', 'رقم الفاتورة', '#FFF1C4'], ['↩️', 'سياسة الاسترجاع', '#DFF3E4'], ['🛠️', 'الدعم الفني', '#E3EEF8']];
    const ans = f < F(T(103.9)) ? ['مشاوي', 'مشاوي', 'مشاوي'] : ['مشاوي', 'بيتزا', 'فلافل'];
    const FR = [{seed: 'f1', hair: 'hijab', hijabC: '#2A9D8F', skin: SKINS[0], shirt: '#F2E6C9', pants: '#3d3357'}, {seed: 'f2', hair: 'curly', skin: SKINS[2], shirt: '#E07A5F', pants: '#2d3a55'}, {seed: 'f3', hair: 'side', hairC: '#5a3b22', skin: SKINS[1], shirt: '#81B29A', pants: '#33415c', glasses: true}];
    return <AbsoluteFill>
      <PaperBG tint={phase2 ? '#FDF0E0' : '#EEF2F8'} />
      <Cam keys={[[0, 1.04, 0, 20], [T(93), 1, 0, 0], [T(99.6), 1.02, 0, 0], [T(103.3), 1.06, 0, -20]]}>
        <At x={540} y={400}><Pop at={T(91.44)} y={-60}><Term t="MMR" full="Maximal Marginal Relevance" ar="نتائج متنوعة" size={96} /></Pop></At>
        {!phase2 || out1 < 1 ? <div style={{opacity: 1 - out1}}>
          {cards.map(([ic, txt, bg], i) => <At key={i} x={540} y={680 + i * 150}><Pop at={T(i < 3 ? 94.78 + i * 0.18 : 0)} x={i % 2 ? 300 : -300} y={0}>
            <div style={{width: 760, display: 'flex', alignItems: 'center', gap: 20, background: bg, border: `5px solid ${INK}`, borderRadius: 26, padding: '14px 28px', direction: 'rtl', boxShadow: `8px 9px 0 ${same ? '#e9d7b4' : GOLD_LT}`,
              transform: `rotate(${same ? (i - 1) * 2 : 0}deg) scale(${!same ? 1 + 0.06 * Math.sin(Math.min(1, spr(f, F(T(97.68)) + i * 3, 9, 240)) * Math.PI) : 1})`}}>
              <span style={{fontSize: 56}}>{ic}</span><span style={{fontWeight: 800, fontSize: 48, color: INK}}>{txt}</span>
              <span style={{marginRight: 'auto', fontWeight: 800, fontSize: 50, color: same ? RED : '#2f8f4e'}}>{same ? (f > F(T(96.49)) ? '✗' : '') : '✓'}</span></div></Pop></At>)}
          <At x={760} y={1150}><Pop at={T(96.49)} out={T(97.6)} rot={-12}><Sticker size={52} bg={RED} color="#fff">نفس الحكي!</Sticker></Pop></At>
          <At x={760} y={1150}><Pop at={T(98.9)} rot={12}><Sticker size={52} bg="#DFF3E4">متنوعة ✓</Sticker></Pop></At>
        </div> : null}
        {phase2 ? <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <ellipse cx={540} cy={1290} rx={520} ry={30} fill="rgba(70,45,10,.08)" />
            <Char seed="mo" hair="short" beard skin={SKINS[1]} hairC="#2b1d14" shirt="#fff" jacket={INK} x={150} y={1290} s={0.62} pose={poseAt(f, [[0, 'idle'], [T(101.0), 'shrug']])} mood="happy" talk={inR(f, T(100.3), T(101.8))} />
            {FR.map((c, i) => <Char key={i} {...c} x={440 + i * 220} y={1290} s={0.62} flip pose={poseAt(f, [[0, 'idle'], [T(102.0 + i * 0.15), 'point']])} mood={f > F(T(103.9)) ? 'grin' : 'happy'} talk={inR(f, T(102.0 + i * 0.2), T(103.0 + i * 0.2))} />)}
          </svg>
          <Say x={190} y={640} at={T(100.37)} size={40} tail="down">وين ناكل؟ 🍽️</Say>
          {FR.map((_, i) => <Say key={i} x={440 + i * 220} y={760 - (i % 2) * 70} at={T(102.0 + i * 0.2)} size={38} tail="down" bg={f > F(T(103.9)) ? ['#FFF1C4', '#DFF3E4', '#E3EEF8'][i] : '#fff'}>{ans[i]}</Say>)}
          {f >= F(T(103.3)) && f < F(T(103.9)) ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Draw d="M330 560 L980 760" at={T(103.3)} dur={0.25} c={RED} w={16} /></svg> : null}
        </> : null}
      </Cam>
    </AbsoluteFill>;
  },

  // ── النتيجة: نرجع للزبون — INV-2041 مدفوع، القضية انحلّت ──
  result: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const pA = f < F(T(115.6)); const custMood = keyAt(f, [[0, 'worried'], [T(121.3), 'happy'], [T(124.15), 'grin']]);
    return <AbsoluteFill>
      <PaperBG tint="#F6EBD6" />
      <Cam keys={[[0, 1.04, 0, 0], [T(106.9), 1, 0, 0], [T(117.4), 1.04, 0, 30], [T(124), 1, 0, 0]]}>
        <Pop at={0.05} y={-200} rot={-3}>
          <Panel x={80} y={240} w={920} h={330} vb={[260, 500, 800, 287]} rot={-1} label="الزبون">
            <CustRoom mood={custMood} talk={false} pose={f > F(T(124.15)) ? POSES.cheer : POSES.phone} />
          </Panel>
        </Pop>
        <At x={560} y={330}><Pop at={T(124.67)} from={0.2} rot={-12}><Sticker size={50} bg="#DFF3E4" rot={-6}>انبسط! 😄</Sticker></Pop></At>
        {pA ? <>
          <At x={540} y={660}><Pop at={T(106.92)} y={-30}><Sticker size={42} rot={0}><Icon name="file-text" size={44} color={INK} />ثلاث جمل بالملف</Sticker></Pop></At>
          {['رقم الفاتورة INV-2041 مدفوع', 'سياسة الاسترجاع 14 يومًا', 'الدعم الفني متاح 24/7'].map((t, i) => <At key={i} x={540} y={800 + i * 120}>
            <Pop at={T([108.22, 109.19, 110.39][i])} x={i % 2 ? -400 : 400} y={0} out={T(111.2)}>
              <div style={{width: 820, background: '#fff', border: `4px solid ${INK}`, borderRadius: 20, padding: '12px 24px', fontWeight: 800, fontSize: 42, color: INK, direction: 'rtl', boxShadow: `6px 7px 0 ${GOLD_LT}`}}>
                {t.split(/(INV-2041|24\/7|14)/).map((p, k) => /INV|24|14/.test(p) ? <span key={k} style={ltr}>{p}</span> : p)}</div></Pop></At>)}
          <At x={540} y={900}><Pop at={T(111.35)} y={60}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 820, background: '#fff', border: `6px solid ${INK}`, borderRadius: 60, padding: '18px 34px', boxShadow: `10px 12px 0 ${GOLD_LT}`, ...ltr}}>
              <Icon name="magnifying-glass" size={64} color={INK} />
              <span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 64, color: INK}}>{'INV-2041'.slice(0, Math.floor(lerp(f, F(T(112.9)), F(T(113.9)), 0, 8, Easing.linear)))}</span>
              {f % 30 < 15 ? <span style={{width: 6, height: 60, background: INK}} /> : null}
            </div></Pop></At>
          <At x={540} y={1080}><Pop at={T(113.3)} rot={6}><Sticker size={40} rot={-2}>نفس سؤال الزبون</Sticker></Pop></At>
        </> : <>
          <At x={540} y={880}><Pop at={T(115.7)} y={80}>
            <Term2 w={960} title="python app.py" size={40} lines={[{t: T(115.9), text: '$ python app.py', c: '#8F6A1F'}, {t: T(117.4), text: '1 رقم الفاتورة INV-2041 مدفوع', c: '#1f7a3d'}, {t: T(119.6), text: '2 سياسة الاسترجاع 14 يومًا'}, {t: T(120.3), text: '3 الدعم الفني متاح 24/7'}]} />
          </Pop></At>
          <At x={880} y={700}><Pop at={T(118.37)} from={0.1} rot={-20}><div style={{width: 120, height: 120, borderRadius: '50%', background: GOLD_LT, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 64, ...ltr}}>#1</div></Pop></At>
          <At x={540} y={1215}><Pop at={T(123.1)} from={2.2} d={9} rot={-10}>
            <div style={{border: `10px solid #2f8f4e`, color: '#2f8f4e', borderRadius: 26, padding: '6px 40px', fontWeight: 800, fontSize: 72, transform: 'rotate(-6deg)', background: 'rgba(255,255,255,.85)', direction: 'rtl', whiteSpace: 'nowrap'}}>القضية انحلّت ✓ <span style={{...ltr, fontSize: 40}}>CASE CLOSED</span></div>
          </Pop></At>
          {f >= F(T(125.18)) ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <Char {...DET} x={110} y={1330} s={0.4} pose={POSES.cheer} mood="grin" jump={Math.abs(Math.sin(f / 5)) * 40} />
            <Char {...ARC} x={970} y={1330} s={0.4} flip pose={POSES.cheer} mood="grin" jump={Math.abs(Math.sin(f / 5 + 1)) * 40} />
          </svg> : null}
        </>}
      </Cam>
      <Burst at={T(117.5)} x={540} y={880} c={GOLD} />
      <Burst at={T(123.2)} x={540} y={1180} c="#2f8f4e" n={16} r={320} />
    </AbsoluteFill>;
  },

  // ── الخلاصة الذهبية ──
  golden: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const join = lerp(f, F(T(133.1)), F(T(133.8)), 0, 1, Easing.out(Easing.back(1.5)));
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={330}><Pop at={0.1} y={-40}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 48, padding: '8px 40px', borderRadius: 99}}>✦ الخلاصة ✦</div></Pop></At>
      {[0, 1].map((i) => <At key={i} x={540 + (i ? 1 : -1) * (230 - join * 60)} y={700}><Pop at={T(i ? 132.09 : 130.31)} from={0.2} y={60}>
        <div style={{width: 330, height: 330, borderRadius: '50%', background: '#fff', border: `8px solid ${INK}`, overflow: 'hidden', boxShadow: `10px 12px 0 ${GOLD_LT}`}}>
          <svg width={330} height={330} viewBox="-250 -820 500 500"><Char {...(i ? ARC : DET)} x={0} y={0} s={1} shadow={false} mood="happy" pose={POSES.idle} /></svg>
        </div>
        <div style={{textAlign: 'center', marginTop: 16, fontWeight: 800, fontSize: 56, color: INK}}>{i ? 'وواحد بيحفظ…' : 'واحد بيفهم…'}</div>
      </Pop></At>)}
      <At x={540} y={1110}><Pop at={T(133.15)} y={60}><div style={{fontWeight: 800, fontSize: 80, color: INK, direction: 'rtl', textAlign: 'center', lineHeight: 1.3}}>ومع بعض،<br /><Mark at={T(134.3)}>ما بيضيع منهم إشي.</Mark></div></Pop></At>
      <Burst at={T(133.5)} x={540} y={700} c={GOLD} n={16} r={300} />
    </AbsoluteFill>;
  },

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={136.34} q={139.09} write={141.97} follow={143.45} char={DET} question={<>إنت، استخدمت <span style={{...ltr, color: '#8F6A1F'}}>Hybrid Search</span><br />بمشروع قبل؟</>} />,

  next: ({t0}) => {
    const T = (s: number) => s - t0;
    return <NextScene T={T} at={147.12} day={10} title={<>ليش كل جواب لازم ييجي <Mark at={T(150.2)}>مع دليله</Mark>؟</>}>
      <At x={540} y={770}><Pop at={T(144.71)} y={200} rot={-6}><div style={{transform: 'scale(.64) rotate(-3deg)'}}>
        <Chat title="مجموعة الشغل 👔" msgs={[{t: T(145.17), text: '🎉 الشركة رح تعطي 40 يوم إجازة!!', name: 'أبو خالد'}, {t: T(146.0), text: 'جد؟؟ 😱', name: 'سارة'}, {t: T(146.6), text: 'حجزت تذاكر سفر ✈️', name: 'رامي'}]} />
      </div></Pop></At>
      <At x={830} y={520}><Pop at={T(146.02)} rot={20}><Sticker size={44} bg={RED} color="#fff" rot={8}>إشاعة؟</Sticker></Pop></At>
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={152.0} b={152.85} />,
  outro: () => <Sign start={6} />,
};
