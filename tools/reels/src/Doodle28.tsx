// ريل اليوم 28 — الستايل الجديد (زي موقع محمد): ورق أبيض، حبر أسود، خردلي، دودلز، والشخصية «أبو سعادة»
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, Easing} from 'remotion';
import './brand/fonts';
import P from './voiceDay28.json';
import AMP from './amp28.json';
import {Pose, Face} from './brand/Mascot';
import {Buddy as Mascot, BFace, SpeedLines} from './brand/Buddy';
import {Paper, Doodle, Title, Mark, Squiggle, Card, Sticker, Dashed, Burst, Wipe, INK, GOLD, CREAM, SOFT, MUTED, BAD, OK, CUT, DISPLAY, BODY, MARKER, MONO, CL, ltr, useSp} from './brand/Kit';

const OFF = P.off;
const F = (s: number) => Math.round((s + OFF) * 30);
export const doodle28Frames = Math.ceil(P.end * 30);

// ── مشهد زمني: بيدخل بنطّة وبيطلع بسرعة ──
const Beat: React.FC<{a: number; b: number; children: React.ReactNode; tone?: 'white' | 'cream' | 'gold' | 'ink'}> = ({a, b, children, tone}) => {
  const f = useCurrentFrame(); if (f < F(a) || f >= F(b)) return null;   // فريمات مطلقة (بدون Sequence)
  return <AbsoluteFill>{tone ? <Paper tone={tone} /> : null}{children}</AbsoluteFill>;
};
// مكان المشهد (فوق الكابشن)
const Stage: React.FC<{children: React.ReactNode; top?: number; h?: number; gap?: number}> = ({children, top = 230, h = 900, gap = 34}) =>
  <div style={{position: 'absolute', left: 50, right: 50, top, height: h, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>;
const Row: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 30}) => <div style={{display: 'flex', flexDirection: 'row-reverse', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
const T: React.FC<{children: React.ReactNode; size?: number; c?: string; w?: number}> = ({children, size = 56, c = INK, w = 700}) =>
  <div style={{fontFamily: BODY, fontWeight: w, fontSize: size, color: c, direction: 'rtl', textAlign: 'center', lineHeight: 1.35}}>{children}</div>;
const L: React.FC<{children: React.ReactNode}> = ({children}) => <bdi style={ltr}>{children}</bdi>;
const Pic: React.FC<{src: string; w: number; at: number; rot?: number; float?: boolean}> = ({src, w, at, rot = 0, float = true}) => {
  const f = useCurrentFrame(); const p = useSp(at, 10, 180); if (f < at) return null;
  return <Img src={staticFile('v28/' + src)} style={{width: w, transform: `scale(${p}) rotate(${rot}deg) translateY(${float ? Math.sin(f / 14) * 8 : 0}px)`, filter: `drop-shadow(14px 14px 0 ${GOLD})`}} />;
};
// ختم مايل
const Stamp: React.FC<{at: number; children: React.ReactNode; c?: string; rot?: number; size?: number}> = ({at, children, c = BAD, rot = -10, size = 74}) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = interpolate(f - at, [0, 5, 9], [2.4, 0.92, 1], CL);
  return <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: size, color: c, border: `9px solid ${c}`, borderRadius: CUT, padding: '4px 34px 14px', transform: `rotate(${rot}deg) scale(${p})`, background: 'rgba(255,255,255,.94)', direction: 'rtl', whiteSpace: 'nowrap'}}>{children}</div>;
};
// كود بيتكتب
const Code: React.FC<{at: number; lines: [string, string?][]; per?: number; w?: number}> = ({at, lines, per = 26, w = 960}) => {
  const f = useCurrentFrame();
  return <Card at={at} bg={INK} shadow={GOLD} w={w} pad="28px 34px" style={{direction: 'ltr'}}>
    <div style={{display: 'flex', gap: 12, marginBottom: 16}}>{['#ff5f57', '#febc2e', '#28c840'].map(c => <div key={c} style={{width: 22, height: 22, borderRadius: 11, background: c}} />)}<span style={{fontFamily: MONO, color: '#8d8a80', fontSize: 26, marginLeft: 14}}>app.py</span></div>
    {lines.map(([txt, col], i) => {
      const s = at + 8 + i * per; const n = Math.floor(interpolate(f, [s, s + per * 0.8], [0, txt.length], CL)); if (f < s) return null;
      return <div key={i} style={{fontFamily: MONO, fontSize: 33, color: col || '#F5F1E6', whiteSpace: 'pre', lineHeight: 1.55}}>{txt.slice(0, n)}{n < txt.length ? <span style={{background: GOLD}}> </span> : <span style={{color: GOLD}}>{'  ✓'}</span>}</div>;
    })}
  </Card>;
};
// عقدة n8n
const Node: React.FC<{at: number; icon: any; label: string; sub: string}> = ({at, icon, label, sub}) =>
  <Card at={at} w={290} pad="18px 16px 24px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <Doodle n={icon} size={130} at={at + 4} />
    <div style={{fontFamily: MARKER, fontSize: 40, color: INK, direction: 'ltr'}}>{label}</div>
    <T size={34} c={MUTED} w={600}>{sub}</T>
  </Card>;

// ── الكابشن: صفحة صفحة، والكلمة الحالية جوّا صندوق خردلي ──
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30 - OFF;
  const pg = (P.pages as any[]).find(p => t >= p.s && t < p.e + 0.12); if (!pg) return null;
  const k = Math.max(0, pg.w.findIndex((w: any, i: number) => t >= w[1] && (i === pg.w.length - 1 || t < pg.w[i + 1][1])));
  const pIn = interpolate(t, [pg.s, pg.s + 0.12], [0.8, 1], CL);
  return <div style={{position: 'absolute', left: 40, right: 40, top: 1172, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 18px', direction: 'rtl', transform: `scale(${pIn})`}}>
    {pg.w.map(([w]: any, i: number) => {
      const on = i === k; const lat = /[A-Za-z]/.test(w) && !/[\u0600-\u06FF]/.test(w);
      return <span key={i} style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 76, lineHeight: 1.25, color: INK, padding: '0 16px 6px', borderRadius: CUT, background: on ? GOLD : 'transparent', border: on ? `5px solid ${INK}` : '5px solid transparent', boxShadow: on ? `7px 7px 0 ${INK}` : 'none', transform: on ? 'rotate(-2deg) scale(1.06)' : 'none', ...(lat ? ltr : {})}}>{w}</span>;
    })}
  </div>;
};

// ── الشخصية: وضعية وتعبير حسب الوقت، والتم مع الصوت ──
type MS = [number, Pose, BFace];
const MOODS: MS[] = [[0, 'point', 'smile'], [8.07, 'thumbs', 'stars'], [11.6, 'shrug', 'wow'], [15.82, 'wave', 'smile'], [19, 'point', 'smile'], [25.56, 'shrug', 'worried'], [38.28, 'point', 'smile'],
  [46.13, 'idle', 'smile'], [56.3, 'thumbs', 'wink'], [62.84, 'point', 'smile'], [76.21, 'idle', 'smile'], [86.25, 'shrug', 'laugh'], [88.51, 'think', 'worried'], [91.9, 'point', 'smile'],
  [98, 'think', 'smile'], [103.92, 'point', 'smile'], [117.1, 'thumbs', 'stars'], [121.46, 'shrug', 'wow'], [126.4, 'point', 'worried'], [135.04, 'think', 'smile'], [144.16, 'thumbs', 'laugh'],
  [146.55, 'point', 'stars'], [157.42, 'thumbs', 'smile'], [161.54, 'point', 'smile'], [163.46, 'idle', 'wink'], [169.23, 'wave', 'smile']];
const Host: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30 - OFF;
  const m = [...MOODS].reverse().find(x => t >= x[0]) || MOODS[0];
  const i = Math.max(0, Math.floor((f / 30 - OFF) * 30)); const mouth = (AMP as number[])[i] ?? 0;
  // كبير بالنص بالمقدّمة والختام، وصغير بالزاوية بباقي الريل
  const big = (t >= 15.82 && t < 19) || t >= 169.23;
  const k = interpolate(t, [15.6, 16.1, 18.8, 19.3, 169, 169.6], [0, 1, 1, 0, 0, 1], CL);
  const size = 440 + k * 260, x = interpolate(k, [0, 1], [610, 1080 / 2 - size / 2]), y = 1920 - size * 1.25 + 30 + k * -60;
  const enter = useSp(0, 12, 160);
  // «بوب» مع كل تغيير تعبير + خطوط سرعة بلحظات الحماس
  const since = f - Math.round((m[0] + OFF) * 30);
  const pop = since < 0 ? 1 : Math.min(1, since / 9);
  const sq = Math.sin(pop * Math.PI) * 0.14, wob = Math.sin(since / 2) * (1 - pop) * 6;
  const hype = m[2] === 'stars' || m[2] === 'wow' || m[2] === 'laugh';
  const lo = hype ? interpolate(since, [0, 6, 50, 64], [0, 0.9, 0.9, 0], CL) : 0;
  const marks = since >= 0 && since < 16;
  return <div style={{position: 'absolute', left: x, top: y + (1 - enter) * 500, width: size, height: size * 1.25, zIndex: 5}}>
    {lo > 0 ? <div style={{position: 'absolute', left: -size * 0.25, top: -size * 0.35, width: size * 1.5, height: size * 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><SpeedLines size={size * 1.5} o={lo} /></div> : null}
    {marks ? <svg viewBox="0 0 100 100" width={size * 0.3} height={size * 0.3} style={{position: 'absolute', left: -size * 0.02, top: size * 0.02, opacity: 1 - since / 16}}>
      {[[-50, 30], [-20, 18], [10, 30]].map(([a, l], j) => { const r = (a * Math.PI) / 180; return <line key={j} x1={60 + Math.sin(r) * 20} y1={70 - Math.cos(r) * 20} x2={60 + Math.sin(r) * (20 + l)} y2={70 - Math.cos(r) * (20 + l)} stroke={INK} strokeWidth={7} strokeLinecap="round" />; })}
    </svg> : null}
    <div style={{transform: `scale(${1 + sq}, ${1 - sq * 0.6}) rotate(${wob}deg)`, transformOrigin: '50% 100%'}}><Mascot size={size} pose={m[1]} face={m[2]} mouth={mouth} blinkSeed={3} /></div>
  </div>;
};

// ── الإطار الثابت: شعار البراند + اليوم + شريط تقدّم ──
const Frame: React.FC = () => {
  const f = useCurrentFrame(); const pr = f / doodle28Frames;
  return <>
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 16, background: SOFT, borderBottom: `4px solid ${INK}`}}><div style={{height: '100%', width: `${pr * 100}%`, background: GOLD, borderLeft: `4px solid ${INK}`, marginLeft: 'auto'}} /></div>
    <div style={{position: 'absolute', top: 48, right: 46, display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl'}}>
      <Doodle n="robot" size={74} />
      <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 44, color: INK}}>محمد أبو سعادة</div>
    </div>
    <div style={{position: 'absolute', top: 44, left: 46, transform: 'rotate(-4deg)', background: INK, color: GOLD, fontFamily: MARKER, fontSize: 40, padding: '6px 24px 10px', borderRadius: CUT, boxShadow: `6px 6px 0 ${GOLD}`, ...ltr}}>DAY 28/30</div>
  </>;
};

export const Doodle28: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#fff'}}>
    <Paper />
    {/* 1. الخطّاف: n8n إيدين بلا عقل */}
    <Beat a={0} b={3.73}>
      <Stage>
        <Row gap={40}><Sticker at={F(0.05)} rot={-5} size={92}><L>n8n</L></Sticker><Doodle n="nodes" size={250} at={F(0.2)} /></Row>
        <Title at={F(0.6)} size={104}>عندها <Mark at={F(0.9)}>إيدين</Mark> 🤲</Title>
        <Row gap={20}><T size={64}>بس ما عندها عقل</T><Stamp at={F(2.4)} rot={-8} size={70}>✗ 🧠</Stamp></Row>
      </Stage>
    </Beat>
    {/* 2. الوكيل: عقل بلا إيدين */}
    <Beat a={3.73} b={8.07} tone="cream">
      <Stage>
        <Row gap={40}><Sticker at={F(3.78)} bg={INK} rot={4} size={80}>الوكيل الذكي</Sticker><Doodle n="robot" size={240} at={F(3.9)} /></Row>
        <Title at={F(4.3)} size={104}>عنده <Mark at={F(4.6)}>عقل</Mark> 🧠</Title>
        <Row gap={20}><T size={64}>بس ما عنده إيدين</T><Stamp at={F(6.4)} rot={7} size={70}>✗ 🤲</Stamp></Row>
      </Stage>
    </Beat>
    {/* 3. الدمج: موظف آلي */}
    <Beat a={8.07} b={11.6} tone="gold">
      <Stage>
        <Row gap={10}>
          <div style={{transform: `translateX(${interpolate(f, [F(8.1), F(8.8)], [-260, 0], {...CL, easing: Easing.out(Easing.back(2))})}px)`}}><Doodle n="nodes" size={220} at={F(8.1)} white /></div>
          <Title at={F(8.5)} size={130}>+</Title>
          <div style={{transform: `translateX(${interpolate(f, [F(8.1), F(8.8)], [260, 0], {...CL, easing: Easing.out(Easing.back(2))})}px)`}}><Doodle n="robot" size={220} at={F(8.1)} white /></div>
        </Row>
        <Card at={F(9.5)} rot={-3} shadow={INK} pad="18px 50px 28px"><Title size={118}>موظف آلي 🤖</Title></Card>
      </Stage>
      <Burst at={F(9.5)} x={540} y={800} r={260} />
    </Beat>
    {/* 4. التشويقة: حكى صيني */}
    <Beat a={11.6} b={15.82}>
      <Stage gap={20}>
        <Pic src="chinese.png" w={400} at={F(11.65)} />
        <Stamp at={F(13.0)} rot={-6} size={96}>حكى صيني! 😂</Stamp>
        <Sticker at={F(14.6)} rot={3} size={58}>استنى للآخر 👀</Sticker>
      </Stage>
    </Beat>
    {/* 5. التعريف */}
    <Beat a={15.82} b={20.63} tone="cream">
      <Stage top={170} h={700}>
        <Card at={F(16.0)} rot={-2} pad="26px 50px 34px">
          <Title size={92}>محمد أبو سعادة</Title>
          <Squiggle at={F(16.6)} w={560} />
          <T size={48} c={MUTED}>مهندس ومدرّب ذكاء اصطناعي</T>
        </Card>
        <Sticker at={F(18.9)} bg={INK} rot={4} size={62}>سلسلة 30 يوم 🔥</Sticker>
      </Stage>
    </Beat>
    {/* 6. اليوم 28: شبكة 30 يوم */}
    <Beat a={20.63} b={25.56} tone="cream">
      <Stage>
        <T size={56}>كل يوم تطبيق ذكاء اصطناعي من الصفر</T>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 128px)', gap: 18, direction: 'rtl'}}>
          {Array.from({length: 30}).map((_, i) => {
            const on = f >= F(20.8) + i * 2.4; const cur = i === 27;
            return <div key={i} style={{width: 128, height: 92, borderRadius: CUT, border: `5px solid ${INK}`, background: cur && on ? INK : on && i < 28 ? GOLD : '#fff', color: cur && on ? GOLD : INK, fontFamily: MARKER, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: cur && on ? `scale(${1.18 + Math.sin(f / 5) * 0.05}) rotate(-5deg)` : 'none', boxShadow: cur && on ? `8px 8px 0 ${GOLD}` : 'none'}}>{i + 1}</div>;
          })}
        </div>
        <Title at={F(23.6)} size={96}>اليوم <Mark at={F(23.9)}>28</Mark></Title>
      </Stage>
    </Beat>
    {/* 7. المشكلة: كل واحد بجزيرة */}
    <Beat a={25.56} b={38.28}>
      <Stage gap={26}>
        <Sticker at={F(25.6)} bg={INK} rot={-3} size={60}>المشكلة 😩</Sticker>
        <Row gap={60}>
          <Card at={F(26.3)} rot={-4} w={380} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Doodle n="robot" size={170} at={F(26.5)} /><T size={42}>وكيل بالكود</T></Card>
          <Card at={F(28.4)} rot={4} w={380} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Doodle n="nodes" size={170} at={F(28.6)} /><T size={42}>أتمتة بـ<L>n8n</L></T></Card>
        </Row>
        <Title at={F(30.0)} size={92}>كل واحد <Mark at={F(30.4)}>بجزيرة</Mark> 🏝️</Title>
        <Row gap={24}>
          <Card at={F(32.6)} rot={-2} w={470} pad="16px 22px"><T size={38}>📩 وصل إيميل؟ الوكيل ما بيعرف</T></Card>
          <Card at={F(35.6)} rot={2} w={470} pad="16px 22px"><T size={38}>🤷 <L>n8n</L> ما بيعرف يفكّر</T></Card>
        </Row>
      </Stage>
    </Beat>
    {/* 8. الحل: API = شبّاك */}
    <Beat a={38.28} b={46.13} tone="cream">
      <Stage gap={24}>
        <Pic src="bridge.png" w={560} at={F(38.3)} />
        <Title at={F(40.1)} size={130}><L>API</L> = <Mark at={F(42.4)}>شبّاك</Mark> 🪟</Title>
        <div style={{position: 'relative', width: 900, height: 150}}>
          <div style={{position: 'absolute', right: 0, top: 10}}><Sticker at={F(44.0)} size={54}>طلب 📥</Sticker></div>
          <div style={{position: 'absolute', left: 0, top: 10}}><Sticker at={F(45.0)} bg={INK} size={54}>📤 جواب</Sticker></div>
          <Dashed x1={650} y1={62} x2={270} y2={62} at={F(44.3)} />
        </div>
      </Stage>
    </Beat>
    {/* 9. المطعم */}
    <Beat a={46.13} b={62.84}>
      <Stage gap={22}>
        <Title at={F(46.15)} size={86}>تخيّل <Mark at={F(46.5)}>مطعم</Mark> 🍽️</Title>
        <Pic src="restaurant.png" w={400} at={F(46.4)} float={false} />
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center'}}>
          <Card at={F(47.6)} rot={-2} pad="8px 26px 12px"><T size={40}>🧑‍🍳 الجرسون = <L>n8n</L></T></Card>
          <Card at={F(51.5)} rot={2} pad="8px 26px 12px" bg={GOLD} shadow={INK}><T size={40}>🪟 الشبّاك = <L>API</L></T></Card>
          <Card at={F(53.8)} rot={-1} pad="8px 26px 12px"><T size={40}>👨‍🍳 الشيف = الوكيل</T></Card>
        </div>
      </Stage>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><div style={{marginTop: -380}}><Stamp at={F(59.4)} c={INK} rot={-8} size={84}>كل واحد بشغله 👌</Stamp></div></AbsoluteFill>
    </Beat>
    {/* 10. الكود */}
    <Beat a={62.84} b={76.21} tone="cream">
      <Stage gap={30}>
        <Title at={F(62.9)} size={92}>خمس أسطر بـ<Mark at={F(63.4)}><L>FastAPI</L></Mark></Title>
        <Code at={F(64.0)} per={45} lines={[['app = FastAPI()', '#F5F1E6'], ['@app.post("/ask")', GOLD], ['def ask(r: Req):', '#F5F1E6'], ['  return {"answer":', '#F5F1E6'], ['    chain.invoke(r.text)}', '#9ee6a8']]} />
        <Card at={F(73.0)} bg={INK} shadow={GOLD} w={880} pad="20px 30px" style={{direction: 'ltr'}}>
          <div style={{fontFamily: MONO, fontSize: 36, color: '#F5F1E6'}}>$ uvicorn app:app {f > F(74.8) ? <span style={{color: '#9ee6a8'}}>→ RUNNING ✅</span> : null}</div>
        </Card>
      </Stage>
    </Beat>
    {/* 11. التجربة: صيني! */}
    <Beat a={76.21} b={88.51}>
      <Stage gap={26}>
        <Sticker at={F(76.25)} bg={INK} rot={-3} size={58}>التجربة 🧪</Sticker>
        <Card at={F(78.1)} rot={1} w={900} pad="20px 30px"><T size={42}>📩 شكوى زبون… <span style={{color: MUTED}}>لخّصها</span></T></Card>
        <Card at={F(81.9)} rot={-1} w={940} bg={SOFT} pad="22px 30px">
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 44, direction: 'rtl', lineHeight: 1.5, color: INK}}>
            {'العميل يشكو من تأخير طلبه لمدة'.slice(0, Math.floor(interpolate(f, [F(82), F(85.2)], [0, 31], CL)))}
            {f > F(85.6) ? <span style={{color: BAD, display: 'inline-block', transform: `translateX(${Math.sin(f) * (f < F(87) ? 6 : 0)}px)`}}> 三天，并且还不清楚其位置。</span> : null}
          </div>
        </Card>
        <Stamp at={F(86.4)} rot={-7} size={100}>صيني!! 😂</Stamp>
      </Stage>
    </Beat>
    {/* 12. ليش؟ والحل والدرس */}
    <Beat a={88.51} b={103.92} tone="cream">
      <Stage gap={22}>
        <Title at={F(88.55)} size={100}>ليش؟ 🤔</Title>
        <Row gap={20}><Card at={F(89.6)} rot={-3} pad="12px 26px 18px"><T size={42}>🤏 نموذج صغير</T></Card><Card at={F(90.9)} rot={3} pad="12px 26px 18px"><T size={42}>🔀 خلط اللغات</T></Card></Row>
        <Card at={F(92.5)} rot={-1} w={900} bg={GOLD} shadow={INK} pad="14px 30px 20px"><T size={44}>✅ قلّه: «جاوب بالعربي فقط»</T></Card>
        <Card at={F(96.0)} rot={1} w={900} pad="14px 30px 20px"><T size={44}>✅ أو نموذج أقوى 💪</T></Card>
        <Card at={F(98.2)} rot={-2} w={940} bg={INK} shadow={GOLD} pad="16px 30px 22px"><T size={46} c={GOLD}>⚠️ جرّب الجواب بإيدك… قبل ما تربط</T></Card>
      </Stage>
    </Beat>
    {/* 13. n8n بثلاث عقد */}
    <Beat a={103.92} b={121.46}>
      <Stage gap={30}>
        <Title at={F(103.95)} size={88}><L>n8n</L> بثلاث <Mark at={F(104.4)}>عقد</Mark></Title>
        <div style={{position: 'relative', width: 980, height: 360}}>
          <div style={{position: 'absolute', right: 0, top: 0}}><Node at={F(105.5)} icon="chat" label="Trigger" sub="📩 إيميل وصل" /></div>
          <div style={{position: 'absolute', right: 345, top: 0}}><Node at={F(108.8)} icon="nodes" label="HTTP" sub="🔗 يطرق الشبّاك" /></div>
          <div style={{position: 'absolute', left: 0, top: 0}}><Node at={F(112.5)} icon="phone" label="Slack" sub="💬 أو واتساب" /></div>
          <Dashed x1={690} y1={175} x2={640} y2={175} at={F(108.6)} />
          <Dashed x1={345} y1={175} x2={295} y2={175} at={F(112.3)} />
        </div>
        <Row gap={18}>{['بيقرأ 👀', 'بيفهم 🧠', 'بيبلّغك 📲'].map((x, i) => <Sticker key={x} at={F(117.3 + i * 1.2)} rot={i % 2 ? 4 : -4} bg={i === 2 ? INK : GOLD} size={50}>{x}</Sticker>)}</Row>
      </Stage>
    </Beat>
    {/* 14. الخطر: الشبّاك مفتوح */}
    <Beat a={121.46} b={135.04} tone="cream">
      <Stage gap={24}>
        {f < F(126.4) ? <Pic src="window.png" w={470} at={F(121.5)} /> : <Pic src="lock.png" w={400} at={F(126.4)} />}
        {f < F(126.4) ? <Stamp at={F(123.4)} size={78}>⚠️ مفتوح لأي حدا!</Stamp> : <Title at={F(126.5)} size={110}>🔑 <Mark at={F(127.0)}><L>API key</L></Mark></Title>}
        <Card at={F(130.5)} rot={-2} bg={INK} shadow={BAD} pad="12px 34px 20px"><T size={48} c={GOLD}>وإلا… على حسابك إنت 💸</T></Card>
      </Stage>
    </Beat>
    {/* 15. إمتى n8n وإمتى كود */}
    <Beat a={135.04} b={146.55}>
      <Stage gap={28}>
        <Title at={F(135.1)} size={84}>إمتى <L>n8n</L>… وإمتى كود؟</Title>
        <Row gap={30}>
          <Card at={F(138.5)} rot={-3} w={440} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Doodle n="nodes" size={150} at={F(138.7)} /><T size={44}>🔌 الربط</T><Sticker at={F(139.6)} size={50}><L>n8n</L></Sticker></Card>
          <Card at={F(141.7)} rot={3} w={440} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Doodle n="laptop" size={150} at={F(141.9)} /><T size={44}>🧠 التفكير</T><Sticker at={F(142.6)} bg={INK} size={50}>كود</Sticker></Card>
        </Row>
        <Title at={F(144.3)} size={110}>مع بعض = <Mark at={F(144.6)}>وحش</Mark> 🔥</Title>
      </Stage>
    </Beat>
    {/* 16. سكرين شوت */}
    <Beat a={146.55} b={157.42} tone="gold">
      <Stage gap={26}>
        <Row gap={20}><Title at={F(146.6)} size={96}>سكرين شوت!</Title><Doodle n="star" size={110} at={F(146.8)} white /></Row>
        {[['1', 'API يعني شبّاك: طلب وجواب'], ['2', 'جرّب الجواب قبل ما تربط'], ['3', 'كل شبّاك بدو مفتاح 🔑']].map(([n, x], i) =>
          <Card key={n} at={F([148.4, 152.1, 154.8][i])} rot={i % 2 ? 2 : -2} w={940} shadow={INK} pad="16px 28px 22px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 84, height: 84, borderRadius: 42, background: INK, color: GOLD, fontFamily: MARKER, fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
            <T size={46}>{i === 0 ? <><L>API</L> يعني شبّاك: طلب وجواب</> : x}</T>
          </Card>)}
      </Stage>
      {f >= F(146.55) && f < F(146.55) + 6 ? <AbsoluteFill style={{background: '#fff', opacity: 1 - (f - F(146.55)) / 6}} /> : null}
    </Beat>
    {/* 17. الحكمة: فريق */}
    <Beat a={157.42} b={161.54} tone="cream">
      <Stage gap={20}>
        <Pic src="team.png" w={460} at={F(157.45)} />
        <T size={60}>الأدوات لحالها ضعيفة…</T>
        <Title at={F(159.4)} size={116}>مع بعض = <Mark at={F(159.7)}>فريق</Mark> 🤝</Title>
      </Stage>
    </Beat>
    {/* 18. الدعوة + بكرة */}
    <Beat a={161.54} b={169.23}>
      <Stage gap={30}>
        <Card at={F(161.6)} rot={-2} w={900} pad="22px 30px">
          <T size={40} c={MUTED} w={600}>💬 اكتب تعليق…</T>
          <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 110, color: INK, direction: 'rtl'}}>{'ربط'.slice(0, Math.floor(interpolate(f, [F(162.0), F(163.0)], [0, 3], CL)))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
        </Card>
        <T size={50}>وببعتلك الكود 📩</T>
        <Card at={F(163.6)} rot={2} bg={INK} shadow={GOLD} w={900} pad="20px 30px 28px">
          <T size={40} c={GOLD}>بكرة 👀</T>
          <T size={50} c="#fff">تطبيقك بإيدين الناس… كيف بتعرف شو بيصير وإنت نايم؟ 😴</T>
        </Card>
      </Stage>
    </Beat>
    {/* 19. التوقيع */}
    <Beat a={169.23} b={P.end} tone="gold">
      <Stage top={200} h={700}>
        <Title at={F(169.3)} size={120}>من غزة…</Title>
        <Title at={F(169.8)} size={130}><Mark at={F(170.0)} bg="#fff">للعالم</Mark> ❤️</Title>
      </Stage>
    </Beat>
    {/* انتقالات بين المشاهد */}
    {(P.scenes as any[]).slice(1).filter(s => s[0] !== 'outro').map((s, i) => <Wipe key={i} at={F(s[1]) - 7} c={i % 2 ? GOLD : INK} />)}
    <Frame />
    {f < F(169.23) && !(f >= F(15.7) && f < F(19.1)) ? <Captions /> : null}
    <Host />
    <Audio src={staticFile('audio/voice/day-28-mix.wav')} />
  </AbsoluteFill>;
};
