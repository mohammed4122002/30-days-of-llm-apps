// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, BlackBox, Burst, Cam, Char, Cloud, Count, Desk, Draw, F, Laptop, Magnifier, Mark, NAVY, PaperBG, Plane, Plant, Pop, POSES, RED, Room, SKINS, Say, Sticker, Term, Term2,
  WallClock, keyAt, lerp, poseAt, spr} from './storyKit';
import {CtaScene, IntroCard, NextScene, SignatureLight} from './storyScenes';

// ريل اليوم 11 (LangSmith Tracing) — قصة «الصندوق الأسود»: الطيارة بتسجّل كل ثانية، والبوت ما كان عنده صندوق.
// لايت مود: سما فاتحة وغيوم، طيارة، صندوق أسود برتقالي، ولوحة تتبّع فاتحة.

export const KIND11: Record<string, Kind> = {hook: 'paper', intro: 'paper', question: 'paper', restaurant: 'paper', langsmith: 'paper', code: 'paper', demo: 'paper', open: 'paper',
  shock: 'paper', fix: 'paper', golden: 'paper', cta: 'paper', next: 'paper', signature: 'paper', outro: 'dark'} as any;

const BOT = {seed: 'bot', bot: true};
const PILOT = {seed: 'pilot', hair: 'short', hairC: '#2b1d14', beard: true, skin: SKINS[1], shirt: '#fff', jacket: NAVY, tie: GOLD, pants: NAVY, hat: 'pilot'};
const USER = {seed: 'usr', hair: 'hijab', hijabC: '#3D5A80', skin: SKINS[0], shirt: '#F2CC8F', pants: '#3D405B'};
const inR = (f: number, a: number, b: number) => f >= F(a) && f < F(b);

// سما وغيوم متحركة (بارالاكس)
const Sky: React.FC<{speed?: number; tint?: string}> = ({speed = 1, tint = '#CFEAF7'}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${tint} 0%, #EAF6FB 55%, #FFF6E5 100%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <circle cx={860} cy={380} r={90} fill="#FFE29A" opacity={0.9} /><circle cx={860} cy={380} r={140} fill="#FFE29A" opacity={0.25} />
      {Array.from({length: 9}).map((_, i) => { const sp = (0.6 + random('cs' + i) * 1.4) * speed; const x = ((random('cx' + i) * 1600 - f * sp * 3) % 1600 + 1600) % 1600 - 260; return <Cloud key={i} x={x} y={300 + random('cy' + i) * 1100} s={0.5 + random('cz' + i) * 0.9} o={0.55 + 0.45 * random('co' + i)} />; })}
    </svg>
  </AbsoluteFill>;
};
// لوحة تتبّع فاتحة (زي واجهة LangSmith) بخطوات
const TraceRow: React.FC<{icon: string; k: string; v: React.ReactNode; at: number; c?: string}> = ({icon, k, v, at, c = INK}) => (
  <Pop at={at} x={-200} y={0}><div style={{display: 'flex', alignItems: 'center', gap: 18, width: 820, background: '#fff', border: `4px solid ${INK}`, borderRadius: 20, padding: '12px 22px', boxShadow: `7px 8px 0 ${GOLD_LT}`, direction: 'rtl'}}>
    <span style={{fontSize: 46}}>{icon}</span><span style={{fontWeight: 800, fontSize: 40, color: '#6b5a3a'}}>{k}</span><span style={{marginRight: 'auto', fontWeight: 800, fontSize: 40, color: c}}>{v}</span>
  </div></Pop>
);
// كود فاتح بسطور وتظليل
const LightCode: React.FC<{lines: string[]; hl: Record<number, number>; at: number}> = ({lines, hl, at}) => {
  const f = useCurrentFrame();
  return <div style={{width: 960, background: '#FFFDF8', border: `5px solid ${INK}`, borderRadius: 26, overflow: 'hidden', boxShadow: `12px 14px 0 ${GOLD_LT}`, ...ltr}}>
    <div style={{background: INK, padding: '12px 22px', display: 'flex', gap: 10, alignItems: 'center'}}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: '50%', background: c}} />)}<span style={{color: GOLD_LT, fontWeight: 800, fontSize: 24, marginLeft: 12}}>day-11/app.py</span></div>
    <div style={{padding: '18px 24px'}}>
      {lines.map((l, i) => { const on = hl[i] !== undefined && f >= F(hl[i]); const k = on ? lerp(f, F(hl[i]), F(hl[i]) + 8) : 0; const show = f >= F(at + i * 0.12);
        return <div key={i} style={{position: 'relative', fontFamily: 'monospace', fontSize: 31, lineHeight: 1.7, color: on ? INK : '#555', fontWeight: on ? 800 : 400, opacity: show ? (hl[i] === undefined && f > F(Math.min(...Object.values(hl))) ? 0.45 : 1) : 0, whiteSpace: 'pre'}}>
          <span style={{position: 'absolute', left: -10, top: 4, bottom: 4, width: `${k * 100}%`, background: 'rgba(232,192,102,.45)', borderRadius: 8}} /><span style={{position: 'relative'}}>{l}</span></div>; })}
    </div>
  </div>;
};

export const S11: Record<string, SceneFC> = {
  // ── الخطّاف: الطيارة وصندوقها الأسود… والبوتات بدون صندوق ──
  hook: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(7.1)); const xr = lerp(f, F(T(2.4)), F(T(3.0)));
    const bob = Math.sin(f / 14) * 14;
    const tape = ['ALT 35,000 ft', 'SPD 870 km/h', 'HDG 092°', 'T+00:42:17'];
    const open = lerp(f, F(T(12.1)), F(T(12.8)), 0, 1, Easing.out(Easing.back(1.5)));
    return <AbsoluteFill>
      {!p2 ? <>
        <Sky />
        <Cam keys={[[0, 1.0, 0, 0], [T(2.5), 1.12, 180, 0], [T(6.2), 1.0, 0, 0]]}>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <g transform={`translate(${lerp(f, 0, F(T(2.4)), 1400, 560, Easing.out(Easing.cubic))},${780 + bob}) scale(1.05) rotate(-3)`}><Plane x={0} y={0} /></g>
            {/* أشعة سينية على الذيل: الصندوق جوّا */}
            {xr > 0 ? <g transform={`translate(${560 - 290},${780 + bob})`}>
              <circle r={150 * xr} fill="rgba(31,42,68,.88)" stroke={GOLD_LT} strokeWidth={6} />
              <g transform={`scale(${0.42 * xr}) rotate(3)`}><BlackBox glow /></g>
            </g> : null}
          </svg>
          {f >= F(T(4.31)) ? tape.map((t, i) => <At key={i} x={420 - i * 10} y={1060 + i * 70}><Pop at={T(4.31 + i * 0.35)} x={-200} y={0}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 40, background: INK, color: '#FFB25B', padding: '4px 20px', borderRadius: 10, ...ltr}}>▶ {t}</div></Pop></At>) : null}
          <At x={830} y={1130}><Pop at={T(6.22)} from={0.2}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 22, padding: '6px 26px', fontWeight: 800, fontSize: 56, color: INK, ...ltr}}>⏱ {(f / 30).toFixed(1)}s</div></Pop></At>
        </Cam>
        <At x={540} y={400}><Pop at={T(2.56)} y={-40}><Sticker size={56}>✈️ صندوق أسود بيسجّل كل إشي</Sticker></Pop></At>
      </> : <>
        <PaperBG tint="#FDF0E0" />
        <Cam keys={[[0, 1.0, 0, 0], [T(11.5), 1.0, 0, 0], [T(12.8), 1.08, 0, -40]]}>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            {Array.from({length: 10}).map((_, i) => { const k = Math.min(1, spr(f, F(T(7.3 + i * 0.12)), 12, 220)); const row = Math.floor(i / 5), col = i % 5;
              return <g key={i} opacity={k} transform={`translate(0,${(1 - k) * 80})`}><Char {...BOT} seed={'b' + i} x={150 + col * 195} y={760 + row * 330} s={0.3} mood={f > F(T(11.6)) ? 'shock' : 'happy'} pose={POSES.idle} /></g>; })}
          </svg>
          {Array.from({length: 10}).map((_, i) => <At key={i} x={150 + (i % 5) * 195} y={800 + Math.floor(i / 5) * 330}><Pop at={T(7.3 + i * 0.12)}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 26, borderRadius: 10, padding: '0 12px', ...ltr}}>Day {i + 1}</div></Pop></At>)}
          <At x={540} y={400}><Pop at={T(7.2)} y={-40}><Sticker size={52}>🤖 عشر أيام… عشر بوتات</Sticker></Pop></At>
          <At x={540} y={1160}><Pop at={T(10.07)} out={T(11.55)} from={0.3}><div style={{width: 360, height: 190, border: `6px dashed ${RED}`, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 46, color: RED, direction: 'rtl'}}>ولا صندوق! ❌</div></Pop></At>
          {f >= F(T(11.6)) ? <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><g transform={`translate(540,${1150 - (1 - Math.min(1, spr(f, F(T(11.6)), 9, 200))) * 700})`}><BlackBox s={0.95} open={open} glow /></g>
            {open > 0.3 ? <g opacity={open}>{Array.from({length: 10}).map((_, i) => <line key={i} x1={540} y1={1040} x2={540 + Math.cos(-Math.PI / 2 + (i - 4.5) * 0.25) * 600} y2={1040 + Math.sin(-Math.PI / 2 + (i - 4.5) * 0.25) * 600} stroke="rgba(255,190,90,.5)" strokeWidth={18} strokeLinecap="round" />)}</g> : null}</svg> : null}
          <At x={540} y={1360}><Pop at={T(13.5)} from={2} d={9}><Sticker size={60} bg={RED} color="#fff" rot={-4}>صدمني! 😱</Sticker></Pop></At>
        </Cam>
        <Burst at={T(13.6)} x={540} y={1000} c={RED} />
      </>}
    </AbsoluteFill>;
  },

  intro: ({t0}) => <IntroCard T={(s) => s - t0} day={11} me={14.75} eng={17.44} series={19.73} daily={20.71} today={23.72} theme="#E3F1F8" stamp="الصندوق الأسود" />,

  // ── سؤال ← ؟ ← جواب: شو صار بالنص؟ ──
  question: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const zoom = f >= F(T(30.47));
    const qs: [string, string, number, number, number][] = [['👣', 'كم خطوة؟', 33.07, 250, 1060], ['⏱️', 'قديش أخد وقت؟', 34.11, 540, 1180], ['🪙', 'كم كلّف؟', 35.53, 830, 1060]];
    return <AbsoluteFill>
      <PaperBG tint="#E3F1F8" />
      <Cam keys={[[0, 1, 0, 0], [T(30.4), 1, 0, 0], [T(31.4), 1.08, 0, 40]]}>
        <At x={540} y={520}><div style={{display: 'flex', alignItems: 'center', gap: 22, direction: 'rtl'}}>
          <Pop at={T(27.45)} x={200} y={0}><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 26, padding: '14px 26px', fontWeight: 800, fontSize: 44, color: INK, boxShadow: `8px 9px 0 ${GOLD_LT}`}}>❓ السؤال</div></Pop>
          <Pop at={T(28.3)}><div style={{fontSize: 60, color: GOLD}}>←</div></Pop>
          <Pop at={T(28.6)} from={0.2}><div style={{width: 200, height: 200, borderRadius: 34, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 130, color: GOLD_LT, transform: `scale(${zoom ? 1.15 + 0.05 * Math.sin(f / 4) : 1}) rotate(${zoom ? Math.sin(f / 3) * 4 : 0}deg)`, boxShadow: zoom ? `0 0 60px ${GOLD_LT}` : 'none'}}>؟</div></Pop>
          <Pop at={T(29.0)}><div style={{fontSize: 60, color: GOLD}}>←</div></Pop>
          <Pop at={T(29.3)} x={-200} y={0}><div style={{background: '#DFF3E4', border: `5px solid ${INK}`, borderRadius: 26, padding: '14px 26px', fontWeight: 800, fontSize: 44, color: INK, boxShadow: `8px 9px 0 ${GOLD_LT}`}}>✅ الجواب</div></Pop>
        </div></At>
        <At x={540} y={760}><Pop at={T(30.47)} y={40}><Sticker size={60} rot={-2}>بس شو صار <Mark at={T(31.4)}>بالنص؟</Mark></Sticker></Pop></At>
        {qs.map(([ic, t, at, x, y], i) => <At key={i} x={x} y={y}><Pop at={T(at)} from={0.1} rot={(i - 1) * 14}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: '#fff', border: `5px solid ${INK}`, borderRadius: 28, padding: '14px 24px', boxShadow: `8px 9px 0 ${GOLD_LT}`, transform: `rotate(${(i - 1) * 4}deg)`}}>
          <span style={{fontSize: 70}}>{ic}</span><span style={{fontWeight: 800, fontSize: 40, color: INK, direction: 'rtl', whiteSpace: 'nowrap'}}>{t}</span></div></Pop></At>)}
        <At x={540} y={1320}><Pop at={T(37.24)} from={2} d={9}><div style={{fontWeight: 800, fontSize: 90, color: RED, direction: 'rtl', transform: 'rotate(-4deg)'}}>ولا فكرة! 🤷</div></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── زي مطعم: الصحن بيوصل، والمطبخ سر ──
  restaurant: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const wx = lerp(f, F(T(38.9)), F(T(39.9)), 1250, 700, Easing.out(Easing.cubic));
    const tray = <g><ellipse cx={0} cy={0} rx={90} ry={14} fill="#bbb" /><path d="M-60 -6 Q0 -90 60 -6Z" fill="#E5E7EB" stroke="#999" strokeWidth={3} /><circle cx={0} cy={-62} r={8} fill="#999" /></g>;
    return <AbsoluteFill>
      <Cam keys={[[0, 1.02, 0, 0], [T(40.7), 1.02, 0, 0], [T(41.8), 1.25, 230, -150]]}>
        <Room id="rs" wall="#FCEBDD" floor="#C98F5E" pattern="stripes" horizon={1150}>
          {/* باب المطبخ */}
          <g transform="translate(860,1150)">
            <rect x={-150} y={-600} width={300} height={600} rx={10} fill="#8a5a3a" /><rect x={-110} y={-520} width={220} height={150} rx={60} fill="#D8E6EC" opacity={0.9} />
            <foreignObject x={-110} y={-520} width={220} height={150}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 70, textAlign: 'center', lineHeight: '150px', color: INK}}>{'؟'.repeat(1 + (Math.floor(f / 8) % 3))}</div></foreignObject>
            <rect x={-120} y={-660} width={240} height={50} rx={10} fill={INK} /><foreignObject x={-120} y={-660} width={240} height={50}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, textAlign: 'center', lineHeight: '50px', color: GOLD_LT}}>المطبخ 🔒</div></foreignObject>
            {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} -680 q15 -30 0 -60 q-15 -30 0 -60`} fill="none" stroke="rgba(150,130,100,.4)" strokeWidth={8} strokeLinecap="round" transform={`translate(${Math.sin(f / 9 + i) * 6},${-((f * 1.2 + i * 25) % 40)})`} />)}
          </g>
          <Desk x={330} y={1360} w={460} h={240} c="#fff" />
          <Char {...USER} x={210} y={1300} s={0.78} mood={keyAt(f, [[0, 'happy'], [T(39.94), 'grin'], [T(40.77), 'think']])} pose={poseAt(f, [[0, 'wave'], [T(39.9), 'clap'], [T(40.77), 'think']])} talk={inR(f, T(38.9), T(39.8))} />
          <Char seed="wt" hair="short" hairC="#222" mustache skin={SKINS[2]} shirt="#fff" jacket={INK} tie={RED} pants={INK} x={wx} y={1330} s={0.8} flip walk={f < F(T(39.9)) && f > F(T(38.9)) ? 0.4 : 0}
            pose={{L: [-128, -292], R: [180, -520]}} holdR={tray} mood="happy" />
        </Room>
        <At x={400} y={400}><Pop at={T(38.03)} y={-40}><Sticker size={56}>🍽️ زي مطعم</Sticker></Pop></At>
        <Say x={260} y={600} at={T(38.94)} until={T(39.9)} size={44}>بدي مقلوبة! 😋</Say>
      </Cam>
    </AbsoluteFill>;
  },

  // ── LangSmith = الصندوق الأسود تبع البوت: Tracing ──
  langsmith: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const open = lerp(f, F(T(49.3)), F(T(50.0)));
    return <AbsoluteFill>
      <PaperBG tint="#FDF0E0" />
      <Cam keys={[[0, 1.05, 0, 0], [T(49.4), 1, 0, 0]]}>
        <At x={540} y={400}><Pop at={T(42.84)} y={-60}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Logo name="langchain" size={90} color={INK} /><Term t="LangSmith" size={92} /></div></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <g transform={`translate(${open > 0 ? 540 - open * 300 : 540},${open > 0 ? 760 - open * 120 : 800}) scale(${1 - open * 0.55})`}><BlackBox s={1.2} glow open={open} /></g>
        </svg>
        <At x={760} y={720}><Pop at={T(45.34)} out={T(49.2)} rot={10}><Sticker size={48}>= الصندوق الأسود تبع البوت</Sticker></Pop></At>
        {f >= F(T(49.3)) ? <At x={600} y={980}><div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <TraceRow icon="📥" k="شو دخل؟" v={<span style={ltr}>input</span>} at={T(51.44)} />
          <TraceRow icon="📤" k="شو طلع؟" v={<span style={ltr}>output</span>} at={T(52.33)} />
          <TraceRow icon="⏱️" k="قديش أخد وقت؟" v={<span style={ltr}>latency</span>} at={T(52.99)} />
          <TraceRow icon="🪙" k="كم صرف؟" v={<span style={ltr}>tokens</span>} at={T(54.58)} />
        </div></At> : null}
        <At x={690} y={650}><Pop at={T(56.24)} from={0.2}><Term t="Tracing" ar="تتبّع كل خطوة" size={76} /></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── الكود: سطرين إعدادات + @traceable ──
  code: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const lines = ['from langsmith import traceable', '', 'os.environ["LANGSMITH_TRACING"] = "true"', 'os.environ["LANGSMITH_PROJECT"] = "day-11"', '', '@traceable(name="ask")', 'def ask(q):', '    return llm.invoke(q).content'];
    const n = Math.floor(lerp(f, F(T(69.9)), F(T(72.5)), 0, 6.99, Easing.linear));
    return <AbsoluteFill>
      <PaperBG tint="#EEF2F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(65.4), 1.03, 0, 0], [T(67.3), 1.1, 0, 60], [T(69.6), 1, 0, 0]]}>
        <At x={540} y={390}><Pop at={T(59.52)} y={-40}><Sticker size={56}>😮 والمفاجأة؟ ما غيّرت الكود تقريبًا</Sticker></Pop></At>
        <At x={540} y={790}><Pop at={T(60.6)} y={80}><LightCode lines={lines} at={T(60.8)} hl={{2: T(63.12), 3: T(63.6), 5: T(67.36)}} /></Pop></At>
        <At x={880} y={600}><Pop at={T(63.12)} rot={14}><Sticker size={40} rot={6}>سطرين إعدادات</Sticker></Pop></At>
        <At x={600} y={1090}><Pop at={T(65.44)} from={0.2} rot={-10}><Sticker size={44} bg={INK} color={GOLD_LT}>كلمة وحدة ✨ <span style={ltr}>@traceable</span></Sticker></Pop></At>
        <At x={540} y={1230}><Pop at={T(69.75)} y={40}><div style={{display: 'flex', gap: 12, alignItems: 'center', direction: 'rtl'}}>
          <span style={{fontWeight: 800, fontSize: 44, color: INK}}>كل رحلة متسجّلة:</span>
          {Array.from({length: 7}).map((_, i) => <span key={i} style={{fontSize: 46, opacity: i < n ? 1 : 0.15, transform: `scale(${i < n ? 1 : 0.6})`}}>✈️</span>)}
        </div></Pop></At>
      </Cam>
      <Burst at={T(67.4)} x={540} y={900} />
    </AbsoluteFill>;
  },

  // ── التجربة: عاصمة الأردن؟ → عمّان ✓ ──
  demo: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#E3F1F8" />
      <Cam keys={[[0, 1.03, 0, 0], [T(80), 1, 0, 0]]}>
        <At x={540} y={390}><Pop at={T(73.15)} y={-40}><Sticker size={56}>🧪 يلا نجرب: سؤال سهل جدًا</Sticker></Pop></At>
        <At x={540} y={700}><Pop at={T(74.0)} y={80}><Term2 w={940} size={40} title="python app.py" lines={[{t: T(74.3), text: '$ python app.py', c: '#8F6A1F'}, {t: T(76.45), text: 'السؤال: ما عاصمة الأردن؟', c: '#3D5A80'}, {t: T(78.26), text: 'عاصمة الأردن هي عمان.', c: '#1f7a3d'}]} /></Pop></At>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Char {...BOT} x={300} y={1300} s={0.62} mood={keyAt(f, [[0, 'happy'], [T(80.08), 'grin']])} pose={poseAt(f, [[0, 'idle'], [T(78.0), 'present'], [T(81.0), 'cheer']])} talk={inR(f, T(78.0), T(80.6))} />
        </svg>
        <At x={760} y={1080}><Pop at={T(80.08)} from={2} d={9} rot={-10}><div style={{border: `9px solid #2f8f4e`, color: '#2f8f4e', borderRadius: 22, padding: '0 34px', fontWeight: 800, fontSize: 80, background: 'rgba(255,255,255,.9)', transform: 'rotate(-6deg)'}}>عمّان ✓</div></Pop></At>
        <At x={760} y={1230}><Pop at={T(81.09)} y={30}><Sticker size={46}>تمام… صح؟ 🙂</Sticker></Pop></At>
      </Cam>
    </AbsoluteFill>;
  },

  // ── فتحت الصندوق: run اسمه ask — 12.8 ثانية — 48 Token ──
  open: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const bar = lerp(f, F(T(86.06)), F(T(88.0)), 0, 1, Easing.out(Easing.cubic));
    return <AbsoluteFill>
      <PaperBG tint="#FDF0E0" />
      <Cam keys={[[0, 1.04, 0, 0], [T(86), 1, 0, 0], [T(88), 1.06, 0, 30]]}>
        <At x={540} y={390}><Pop at={T(81.51)} y={-40}><Sticker size={54}>🔓 فتحت الصندوق الأسود</Sticker></Pop></At>
        <At x={540} y={820}><Pop at={T(82.2)} y={80}>
          <div style={{width: 960, background: '#fff', border: `5px solid ${INK}`, borderRadius: 28, overflow: 'hidden', boxShadow: `12px 14px 0 ${GOLD_LT}`, ...ltr}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#F3E8D2', padding: '14px 24px', borderBottom: `4px solid ${INK}`}}>
              <Logo name="langchain" size={44} color={INK} /><span style={{fontWeight: 800, fontSize: 32, color: INK}}>LangSmith · Traces · 30-days-day-11</span></div>
            <div style={{padding: '26px 28px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <Pop at={T(84.08)} from={0.2}><div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 54, background: INK, color: GOLD_LT, borderRadius: 14, padding: '4px 22px'}}>ask</div></Pop>
                <div style={{flex: 1, height: 40, background: '#F1ECE1', borderRadius: 20, overflow: 'hidden'}}><div style={{height: '100%', width: `${bar * 100}%`, background: `linear-gradient(90deg, #F6B26B, ${RED})`, borderRadius: 20}} /></div>
              </div>
              <div style={{display: 'flex', gap: 24, marginTop: 28}}>
                <div style={{flex: 1, background: '#FFF1EC', border: `4px solid ${RED}`, borderRadius: 22, padding: '14px 20px', textAlign: 'center'}}>
                  <div style={{fontWeight: 800, fontSize: 30, color: '#8a3a2a'}}>Latency ⏱</div>
                  <div style={{fontWeight: 800, fontSize: 96, color: RED, lineHeight: 1.1}}>{f >= F(T(86.06)) ? <Count from={0} to={12.8} at={T(86.06)} dur={1.8} dec={1} suffix="s" /> : '—'}</div></div>
                <div style={{flex: 1, background: '#FFF8E6', border: `4px solid ${GOLD}`, borderRadius: 22, padding: '14px 20px', textAlign: 'center'}}>
                  <div style={{fontWeight: 800, fontSize: 30, color: '#6b5a3a'}}>Tokens 🪙</div>
                  <div style={{fontWeight: 800, fontSize: 96, color: INK, lineHeight: 1.1}}>{f >= F(T(88.68)) ? <Count from={0} to={48} at={T(88.68)} dur={1.0} /> : '—'}</div></div>
              </div>
            </div>
          </div></Pop></At>
        <At x={540} y={1250}><Pop at={T(87.92)} rot={-6}><Sticker size={46}><span style={ltr}>12</span> ثانية وشوي 😬</Sticker></Pop></At>
      </Cam>
      <Burst at={T(87.9)} x={300} y={1000} c={RED} />
    </AbsoluteFill>;
  },

  // ── الصدمة: 12 ثانية لعاصمة الأردن! والمستخدم سكّر وراح ──
  shock: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const leave = f >= F(T(96.6)); const ux = lerp(f, F(T(96.8)), F(T(97.9)), 540, -400, Easing.in(Easing.cubic));
    const sec = Math.min(12.8, (f - F(T(94.4))) / 30 * 2.2);
    return <AbsoluteFill>
      {f < F(T(94.4)) ? <>
        <PaperBG tint="#FFE9E2" />
        <At x={540} y={760}><Pop at={0.05} from={2.4} d={8}><div style={{textAlign: 'center'}}>
          <div style={{fontWeight: 800, fontSize: 300, lineHeight: 1, color: RED, ...ltr, filter: 'drop-shadow(0 10px 0 #111)'}}>12.8s</div>
          <div style={{fontWeight: 800, fontSize: 70, color: INK, direction: 'rtl'}}>لـ<Mark at={T(92.6)}>«عاصمة الأردن»</Mark>!</div>
        </div></Pop></At>
        <Burst at={T(91.5)} x={540} y={700} c={RED} n={18} r={400} />
      </> : <>
        <Cam keys={[[0, 1.06, 0, 30], [T(96.5), 1, 0, 0]]}>
          <Room id="sh" wall="#F1F4F8" floor="#D9C3A0" pattern="dots" horizon={1150}>
            <WallClock x={820} y={420} s={0.9} speed={14} />
            <Plant x={120} y={1180} s={0.7} />
            <Char {...USER} x={ux} y={1320} s={0.92} flip={leave} walk={leave ? 0.45 : 0}
              mood={keyAt(f, [[0, 'neutral'], [T(95.3), 'worried'], [T(96.16), 'angry']])} pose={leave ? POSES.idle : poseAt(f, [[0, 'read'], [T(96.16), 'facepalm']])}
              holdR={!leave ? <g transform="rotate(-10)"><rect x={-40} y={-80} width={80} height={140} rx={14} fill={INK} /><rect x={-34} y={-72} width={68} height={124} rx={8} fill="#F8F5EE" />
                <circle cx={0} cy={-10} r={18} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="60 60" transform={`rotate(${f * 12} 0 -10)`} /></g> : null} />
          </Room>
          <At x={540} y={400}><Pop at={T(94.47)} y={-40}><Sticker size={52}>📱 لو هاد تطبيق حقيقي…</Sticker></Pop></At>
          {!leave ? <At x={820} y={700}><Pop at={T(94.6)}><div style={{fontWeight: 800, fontSize: 80, color: RED, ...ltr}}>⏳ {sec.toFixed(1)}s</div></Pop></At> : null}
          <At x={700} y={900}><Pop at={T(96.9)} rot={-8}><Sticker size={54} bg={RED} color="#fff">سكّر وراح! 👋</Sticker></Pop></At>
        </Cam>
      </>}
    </AbsoluteFill>;
  },

  // ── بدون الصندوق كنت مفكّر كل إشي تمام… عرفت المشكلة وصار عندي رقم ──
  fix: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    const p2 = f >= F(T(103.9));
    return <AbsoluteFill>
      <PaperBG tint={p2 ? '#EEF2F8' : '#E8F5EC'} />
      <Cam keys={[[0, 1.03, 0, 0], [T(103.9), 1, 0, 0], [T(107.6), 1.04, 0, 20]]}>
        {!p2 ? <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <Char {...BOT} x={540} y={1280} s={0.8} mood="happy" botEyes="happy" pose={POSES.cheer} />
            <rect x={420} y={735} width={240} height={60} rx={22} fill="#C0392B" /><path d="M660 755 L720 730 L715 790Z" fill="#C0392B" />
          </svg>
          <At x={540} y={400}><Pop at={T(99.01)} y={-40}><Sticker size={50}>🙈 بدون الصندوق الأسود…</Sticker></Pop></At>
          {['كل إشي تمام ✓', 'شغّال ✓', 'ممتاز ✓'].map((t, i) => <At key={i} x={[230, 850, 300][i]} y={[760, 820, 1040][i]}><Pop at={T(100.2 + i * 0.6)} rot={(i - 1) * 12}><Sticker size={42} bg="#DFF3E4" rot={(i - 1) * 5}>{t}</Sticker></Pop></At>)}
        </> : <>
          <At x={540} y={400}><Pop at={T(103.98)} y={-40}><Sticker size={54}>🔎 عرفت المشكلة</Sticker></Pop></At>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <Desk x={540} y={1080} w={700} h={200} c="#E9D6B0" />
            <Laptop x={540} y={880} s={1.3} screen={<div style={{height: '100%', background: '#11161f', color: GOLD_LT, fontFamily: 'monospace', fontWeight: 800, fontSize: 22, padding: 12, direction: 'ltr'}}>model: Qwen2.5-3B<br />device: CPU 💻<br /><span style={{color: RED}}>latency: 12.8s</span></div>} />
            <g transform="translate(760,700)"><Magnifier s={1.3} rot={-30} /></g>
          </svg>
          <At x={540} y={1150}><Pop at={T(105.49)} y={30}><Sticker size={44}>النموذج الصغير اللي على جهازي 💻</Sticker></Pop></At>
          <At x={540} y={1290}><Pop at={T(107.65)} from={0.2}><div style={{display: 'flex', alignItems: 'center', gap: 20, background: INK, borderRadius: 26, padding: '10px 34px', border: `5px solid ${GOLD_LT}`, direction: 'rtl'}}>
            <span style={{fontWeight: 800, fontSize: 46, color: '#fff'}}>صار عندي رقم:</span><span style={{fontWeight: 800, fontSize: 60, color: '#FF8A73', ...ltr}}>12.8s</span><span style={{fontWeight: 800, fontSize: 46, ...goldText}}>بقدر أحسّنه 🎯</span></div></Pop></At>
        </>}
      </Cam>
    </AbsoluteFill>;
  },

  // ── الخلاصة ──
  golden: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <AbsoluteFill>
      <PaperBG tint="#FBF0DA" />
      <At x={540} y={380}><Pop at={0.1} y={-40}><div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 48, padding: '8px 40px', borderRadius: 99}}>✦ الخلاصة ✦</div></Pop></At>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}><g transform="translate(540,720)"><BlackBox s={1.05} glow open={lerp(f, F(T(112.6)), F(T(113.3)))} /></g></svg>
      <At x={540} y={1040}><Pop at={T(112.59)} y={50}><div style={{fontWeight: 800, fontSize: 84, color: INK, direction: 'rtl'}}>اللي ما بتشوفه… 👁️</div></Pop></At>
      <At x={540} y={1180}><Pop at={T(114.59)} y={50}><div style={{fontWeight: 800, fontSize: 84, color: INK, direction: 'rtl'}}><Mark at={T(115.0)}>ما بتقدر تصلّحه.</Mark> 🔧</div></Pop></At>
    </AbsoluteFill>;
  },

  cta: ({t0}) => <CtaScene T={(s) => s - t0} gh={116.59} q={120.59} write={123.64} follow={125.64} char={PILOT} theme="#E3F1F8"
    question={<>كيف بتعرف إذا التطبيق<br />الذكي شغّال صح؟ 🤔</>} />,

  next: ({t0}) => {
    const f = useCurrentFrame(); const T = (s: number) => s - t0;
    return <NextScene T={T} at={129.25} day={12} title={<>امتحان للبوت بأسئلة <Mark at={T(129.3)}>ذهبية</Mark>… وفيها مقالب 😈</>} theme="#FDF0E0">
      <At x={540} y={790}><Pop at={T(126.93)} y={200} rot={-6}>
        <div style={{width: 560, background: '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '20px 26px', direction: 'rtl', transform: 'rotate(-3deg)', boxShadow: `12px 14px 0 ${GOLD_LT}`}}>
          <div style={{fontWeight: 800, fontSize: 40, color: INK, borderBottom: `3px solid ${INK}`, paddingBottom: 6}}>📝 امتحان البوت · <span style={ltr}>8</span> أسئلة</div>
          {Array.from({length: 6}).map((_, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, fontWeight: 800, fontSize: 28, color: i === 3 && f > F(T(129.85)) ? RED : '#555'}}>
            <span style={{...ltr}}>{i + 1}.</span><div style={{flex: 1, height: 12, borderRadius: 6, background: i === 3 && f > F(T(129.85)) ? '#F6C3B8' : '#E5DCCB'}} />{i === 3 && f > F(T(129.85)) ? <span>😈</span> : null}</div>)}
        </div></Pop></At>
    </NextScene>;
  },

  signature: ({t0}) => <SignatureLight T={(s) => s - t0} a={131.9} b={132.54} />,
  outro: () => <Sign start={6} />,
};
