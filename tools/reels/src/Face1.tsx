// ريل وجه: «ليش الـAI بيعطيك أجوبة عادية؟» — وجه محمد (بدون خلفية) بالتناوب مع شاشات شرح بستايل البراند
import React from 'react';
import {AbsoluteFill, Audio, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Easing} from 'remotion';
import './brand/fonts';
import EDLJ from './face1edl.json';
import PAGES from './face1pages.json';
import {Paper, Doodle, Title, Mark, Card, Sticker, Burst, Wipe, INK, GOLD, SOFT, MUTED, BAD, OK, CUT, DISPLAY, BODY, MARKER, CL, ltr, useSp} from './brand/Kit';

const F = (s: number) => Math.round(s * 30);
export const face1Frames = Math.ceil((EDLJ.dur + 1.2) * 30);
const L: React.FC<{children: React.ReactNode}> = ({children}) => <bdi style={ltr}>{children}</bdi>;
const T: React.FC<{children: React.ReactNode; size?: number; c?: string; w?: number}> = ({children, size = 50, c = INK, w = 700}) =>
  <div style={{fontFamily: BODY, fontWeight: w, fontSize: size, color: c, direction: 'rtl', textAlign: 'center', lineHeight: 1.4}}>{children}</div>;
const Row: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 26}) => <div style={{display: 'flex', flexDirection: 'row-reverse', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
const Stage: React.FC<{children: React.ReactNode; top?: number; bottom?: number; gap?: number}> = ({children, top = 190, bottom = 440, gap = 40}) =>
  <div style={{position: 'absolute', left: 50, right: 50, top, bottom, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>;
const Stamp: React.FC<{at: number; children: React.ReactNode; c?: string; rot?: number; size?: number}> = ({at, children, c = BAD, rot = -8, size = 80}) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = interpolate(f - at, [0, 5, 9], [2.3, 0.92, 1], CL);
  return <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: size, color: c, border: `9px solid ${c}`, borderRadius: CUT, padding: '2px 32px 12px', transform: `rotate(${rot}deg) scale(${p})`, background: 'rgba(255,255,255,.95)', direction: 'rtl', whiteSpace: 'nowrap'}}>{children}</div>;
};
const In: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const f = useCurrentFrame(); return f >= F(a) && f < F(b) ? <>{children}</> : null; };
// بطاقة شات (سؤال المستخدم أو جواب الـAI)
const Bubble: React.FC<{at: number; me?: boolean; children: React.ReactNode; w?: number; bg?: string}> = ({at, me, children, w = 820, bg}) =>
  <div style={{alignSelf: me ? 'flex-end' : 'flex-start', display: 'flex', flexDirection: me ? 'row' : 'row-reverse', gap: 16, alignItems: 'flex-end'}}>
    <Card at={at} rot={me ? -1.5 : 1.5} w={w} bg={bg || (me ? '#fff' : SOFT)} pad="18px 28px 22px">{children}</Card>
    <div style={{width: 90, height: 90, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 45, border: `5px solid ${INK}`, background: me ? GOLD : '#fff'}}>{me ? <span style={{fontSize: 46}}>🙋</span> : <Doodle n="robot" size={70} at={at} />}</div>
  </div>;

// ── وجه محمد: الفيديو الشفاف مقطّع حسب قائمة القص، مع زوم خفيف على اللحظات المهمة ──
const PUNCH = [3.6, 18.62, 30.1, 43.45, 60.65, 64.3];
const FaceVideo: React.FC<{pip?: boolean}> = ({pip}) => {
  const f = useCurrentFrame(); const t = f / 30;
  const z = PUNCH.reduce((acc, p) => acc + interpolate(t, [p, p + 0.15, p + 1.6, p + 2.0], [0, 0.12, 0.12, 0], CL), 0);
  const st: React.CSSProperties = pip ? {position: 'absolute', width: 460, height: 818, left: 40, bottom: -120} : {position: 'absolute', width: 1080, height: 1920, left: 0, top: 230, transform: `scale(${0.96 + z})`, transformOrigin: '50% 25%'};
  return <div style={st}>{(EDLJ.edl as number[][]).map(([a, b, o], i) =>
    <Sequence key={i} from={F(o)} durationInFrames={Math.max(1, F(o + b - a) - F(o))} layout="none">
      <OffthreadVideo transparent muted src={staticFile('face1/face_alpha.webm')} startFrom={F(a)} style={{width: '100%', height: '100%', transform: 'scaleX(-1)'}} />
    </Sequence>)}</div>;
};
// خلفية مشاهد الوجه: ورق + إطار خردلي وراه + دودلز طايرة
const FaceBg: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <Paper tone="cream" />
    <div style={{position: 'absolute', left: 90, right: 90, top: 300, height: 1500, background: GOLD, border: `8px solid ${INK}`, borderRadius: CUT, transform: `rotate(-3deg)`, boxShadow: `24px 24px 0 ${INK}`}} />
    {[['star', 70, 330, 0], ['bolt', 930, 420, 20], ['sparks', 60, 900, 40], ['sun', 940, 1000, 60]].map(([n, x, y, d]: any) =>
      <div key={n} style={{position: 'absolute', left: x, top: y + Math.sin((f + d) / 18) * 14}}><Doodle n={n} size={100} rot={Math.sin((f + d) / 25) * 10} white={n === 'sun'} /></div>)}
  </>;
};

// ── الكابشن: كلمة الحالية بصندوق خردلي ──
const Captions: React.FC<{top: number}> = ({top}) => {
  const f = useCurrentFrame(); const t = f / 30;
  const pg = (PAGES as any[]).find(p => t >= p.s - 0.05 && t < p.e); if (!pg) return null;
  const k = Math.max(0, pg.w.findIndex((w: any, i: number) => t >= w[1] - 0.05 && (i === pg.w.length - 1 || t < pg.w[i + 1][1] - 0.05)));
  return <div style={{position: 'absolute', left: 40, right: 40, top, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 16px', direction: 'rtl', zIndex: 10}}>
    {pg.w.map(([w]: any, i: number) => {
      const on = i === k; const lat = /[A-Za-z]/.test(w) && !/[\u0600-\u06FF]/.test(w);
      return <span key={i} style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 80, lineHeight: 1.25, color: INK, padding: '0 18px 8px', borderRadius: CUT, background: on ? GOLD : '#fff', border: `5px solid ${INK}`, boxShadow: `7px 7px 0 ${INK}`, transform: on ? 'rotate(-2deg) scale(1.08)' : 'none', ...(lat ? ltr : {})}}>{w}</span>;
    })}
  </div>;
};
// شريط علوي: البراند
const Top: React.FC = () => <>
  <div style={{position: 'absolute', top: 50, right: 46, display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl', zIndex: 12}}><Doodle n="robot" size={74} /><div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 44, color: INK, background: '#fff', padding: '0 18px 6px', borderRadius: CUT, border: `4px solid ${INK}`}}>محمد أبو سعادة</div></div>
  <div style={{position: 'absolute', top: 50, left: 46, transform: 'rotate(-4deg)', background: INK, color: GOLD, fontFamily: MARKER, fontSize: 40, padding: '6px 24px 10px', borderRadius: CUT, boxShadow: `6px 6px 0 ${GOLD}`, zIndex: 12, ...ltr}}>AI TIPS</div>
</>;

// مشاهد الوجه ومشاهد الشرح (زمن الإخراج بالثواني)
const FACE: [number, number][] = [[0, 7.85], [18.5, 20.4], [30.0, 33.35], [43.35, 45.65], [60.55, 99]];
const isFace = (t: number) => FACE.some(([a, b]) => t >= a && t < b);

export const Face1: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; const face = isFace(t); const pip = t >= 54.7 && t < 60.55;
  return <AbsoluteFill style={{background: '#fff'}}>
    {face ? <FaceBg /> : <Paper tone={t >= 54.7 && t < 60.55 ? 'gold' : 'white'} />}
    {/* ── شاشة 1: السؤال العام ── */}
    <In a={7.85} b={18.5}><Stage gap={26}>
      <Sticker at={F(7.9)} bg={INK} rot={-3} size={56}>معظم الناس 👇</Sticker>
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 980}}>
        <Bubble at={F(8.6)} me><T size={54}>اكتبلي بوست عن شركتي</T></Bubble>
        <Bubble at={F(11.3)}><div style={{display: 'flex', flexDirection: 'column', gap: 14}}>{[90, 100, 70, 95].map((w, i) => <div key={i} style={{height: 22, width: `${w}%`, borderRadius: 11, background: '#cfc9bb'}} />)}</div></Bubble>
      </div>
      <Stamp at={F(12.4)} rot={-6} size={86}>كلام عام 😴</Stamp>
      <In a={13.5} b={18.5}><Card at={F(13.5)} rot={2} pad="12px 30px 18px"><T size={44}>🌐 شبه كل الموجود على الإنترنت</T></Card></In>
      <In a={15.5} b={18.5}><Title at={F(15.6)} size={92}>ليش؟ سؤالك <Mark at={F(16.6)}>عام</Mark></Title></In>
    </Stage></In>
    {/* ── شاشة 2: أعطيه دور ── */}
    <In a={20.4} b={30.0}><Stage gap={28}>
      <Row gap={18}><Sticker at={F(20.45)} size={70}>1</Sticker><Title at={F(20.5)} size={100}>أعطيه <Mark at={F(20.9)}>دور</Mark> 🎭</Title></Row>
      <Card at={F(21.0)} rot={-2} w={900} pad="16px 30px 22px" style={{opacity: f > F(23.3) ? 0.55 : 1}}><T size={44}>❌ «اكتبلي بوست»</T></Card>
      <Card at={F(23.3)} rot={1.5} w={940} bg={GOLD} shadow={INK} pad="20px 30px 26px"><T size={48}>✅ «إنت كاتب إعلانات خبير بالمطاعم…»</T></Card>
      <In a={27.3} b={30.0}><Row gap={20}>
        <div style={{position: 'relative'}}><Doodle n="robot" size={220} at={F(27.3)} white /><div style={{position: 'absolute', top: -40, left: 50, fontSize: 90, transform: `rotate(-12deg) scale(${useSp(F(27.6), 9, 220)})`}}>🎩</div></div>
        <Stamp at={F(28.2)} c={OK} rot={6} size={78}>صار خبير! 😎</Stamp>
      </Row></In>
    </Stage></In>
    {/* ── شاشة 3: سياق ── */}
    <In a={33.35} b={43.35}><Stage gap={24}>
      <Row gap={18}><Sticker at={F(33.4)} size={70}>2</Sticker><Title at={F(33.45)} size={100}>أعطيه <Mark at={F(33.8)}>سياق</Mark> 🎯</Title></Row>
      {[[33.5, '👥', 'مين جمهورك؟'], [34.8, '🛍️', 'شو بتبيع؟'], [36.2, '🎯', 'شو بدك يصير بعد ما يقرأ؟']].map(([a, e, x]: any, i) =>
        <Card key={i} at={F(a)} rot={i % 2 ? 2 : -2} w={940} pad="18px 28px 24px" style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl'}}><span style={{fontSize: 70}}>{e}</span><T size={54}>{x}</T></Card>)}
      <In a={38.5} b={43.35}><Card at={F(38.5)} w={900} pad="18px 28px 24px">
        <T size={40} c={MUTED} w={600}>دقّة الجواب</T>
        <div style={{height: 54, border: `5px solid ${INK}`, borderRadius: CUT, marginTop: 10, overflow: 'hidden', background: '#fff'}}>
          <div style={{height: '100%', width: `${interpolate(f, [F(38.7), F(42.6)], [12, 96], {...CL, easing: Easing.out(Easing.cubic)})}%`, background: GOLD, borderLeft: `5px solid ${INK}`, marginRight: 0}} /></div>
        <div style={{fontFamily: MARKER, fontSize: 56, textAlign: 'center', marginTop: 8, ...ltr}}>{Math.round(interpolate(f, [F(38.7), F(42.6)], [12, 96], CL))}%</div>
      </Card></In>
    </Stage></In>
    {/* ── شاشة 4: المثال = السر ── */}
    <In a={45.65} b={54.7}><Stage gap={28}>
      <Row gap={18}><Sticker at={F(45.7)} size={70}>3</Sticker><Title at={F(45.75)} size={100}>أعطيه <Mark at={F(46.1)}>مثال</Mark> 🔑</Title></Row>
      <Row gap={30}>
        <Card at={F(47.0)} rot={-4} w={400} pad="24px 22px 28px"><T size={44}>📄 بوست عجبك</T><div style={{fontSize: 80, textAlign: 'center'}}>❤️ 🔥</div></Card>
        <div style={{fontSize: 90, transform: `translateX(${Math.sin(f / 6) * 10}px)`}}>⬅️</div>
        <Card at={F(48.6)} rot={4} w={400} bg={GOLD} shadow={INK} pad="24px 22px 28px"><T size={44}>✍️ «اكتب بنفس الأسلوب»</T></Card>
      </Row>
      <In a={51.17} b={54.7}><Card at={F(51.2)} rot={-1} w={940} bg={INK} shadow={GOLD} pad="22px 30px 30px">
        <Row gap={24}><div style={{fontFamily: DISPLAY, fontSize: 96, color: GOLD}}>مثال 1</div><div style={{fontFamily: MARKER, fontSize: 110, color: '#fff'}}>&gt;</div><div style={{fontFamily: DISPLAY, fontSize: 70, color: '#fff', opacity: .75}}>10 أسطر شرح</div></Row>
      </Card></In>
      <In a={52.3} b={54.7}><Stamp at={F(52.4)} c={INK} rot={-6} size={74}>هاد السر 🤫</Stamp></In>
    </Stage></In>
    {/* ── شاشة 5: المعادلة (مع وجه صغير) ── */}
    <In a={54.7} b={60.55}><Stage top={210} bottom={860} gap={24}>
      <Row gap={16}>{[['🎭', 'دور', 54.84], ['🎯', 'سياق', 55.89], ['🔑', 'مثال', 56.78]].map(([e, x, a]: any, i) =>
        <React.Fragment key={i}>{i ? <Title at={F(a)} size={90}>+</Title> : null}<Card at={F(a)} rot={i % 2 ? 3 : -3} w={250} shadow={INK} pad="14px 10px 20px"><div style={{fontSize: 70, textAlign: 'center'}}>{e}</div><T size={50}>{x}</T></Card></React.Fragment>)}</Row>
      <Title at={F(57.4)} size={130}>= جواب 🔥</Title>
      <In a={59.11} b={60.55}><Sticker at={F(59.15)} bg={INK} rot={-3} size={54}>جرّب وقارن بنفسك 👀</Sticker></In>
    </Stage></In>
    {/* ── وجه محمد ── */}
    {face || pip ? <FaceVideo pip={pip} /> : null}
    {pip ? <div style={{position: 'absolute', left: 40, bottom: 0, width: 460, height: 640, border: `8px solid ${INK}`, borderBottom: 'none', borderRadius: '230px 230px 0 0', pointerEvents: 'none'}} /> : null}
    {/* ستيكرات فوق مشاهد الوجه */}
    <In a={3.6} b={7.85}><div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Stamp at={F(3.7)} rot={-7} size={84}>المشكلة فيك 🫵</Stamp></div></In>
    <In a={18.5} b={20.4}><div style={{position: 'absolute', top: 260, right: 70}}><Sticker at={F(18.65)} rot={-5} size={72}>1️⃣ دور 🎭</Sticker></div></In>
    <In a={30.0} b={33.35}><div style={{position: 'absolute', top: 260, right: 70}}><Sticker at={F(30.15)} rot={5} size={72}>2️⃣ سياق 🎯</Sticker></div></In>
    <In a={43.35} b={45.65}><div style={{position: 'absolute', top: 260, right: 70}}><Sticker at={F(43.5)} bg={INK} rot={-4} size={72}>3️⃣ السر 🔑</Sticker></div></In>
    <In a={60.55} b={62.36}><div style={{position: 'absolute', top: 260, left: 70}}><Stamp at={F(60.7)} rot={6} size={76}>مش ساحر 🪄❌</Stamp></div></In>
    <In a={62.36} b={99}><div style={{position: 'absolute', top: 260, right: 60}}><Card at={F(62.4)} rot={-4} shadow={INK} pad="10px 26px 16px" style={{display: 'flex', alignItems: 'center', gap: 12}}><Doodle n="robot" size={90} at={F(62.5)} /><T size={50}>موظف شاطر</T></Card></div></In>
    <Burst at={F(3.7)} x={540} y={330} r={200} />
    {/* انتقالات وجه ↔ شاشة */}
    {[7.85, 18.5, 20.4, 30.0, 33.35, 43.35, 45.65, 54.7, 60.55].map((s, i) => <Wipe key={i} at={F(s) - 7} c={i % 2 ? GOLD : INK} />)}
    <Top />
    <Captions top={face ? 1400 : pip ? 1130 : 1540} />
    {/* النهاية */}
    <In a={66.9} b={99}><AbsoluteFill style={{background: GOLD, alignItems: 'center', justifyContent: 'center', gap: 30, display: 'flex', flexDirection: 'column'}}>
      <Paper tone="gold" />
      <Title at={F(66.95)} size={110}>احفظ الفيديو 📌</Title>
      <Card at={F(67.2)} rot={-3} shadow={INK} pad="12px 40px 20px"><Title at={F(67.2)} size={84}>دور + سياق + مثال</Title></Card>
      <T size={50}>محمد أبو سعادة · مهندس ومدرّب ذكاء اصطناعي</T>
    </AbsoluteFill></In>
    <Audio src={staticFile('face1/face1.wav')} />
  </AbsoluteFill>;
};
