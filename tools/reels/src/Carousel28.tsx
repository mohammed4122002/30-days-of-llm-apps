// كاروسيل اليوم 28 بالستايل الجديد (نفس عدّة الريل): كل شريحة 30 فريم، وبنصوّر آخر فريم منها
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import './brand/fonts';
import {Pose, Face} from './brand/Mascot';
import {Buddy as Mascot} from './brand/Buddy';
import {Paper, Doodle, Title, Mark, Squiggle, Card, Sticker, INK, GOLD, SOFT, MUTED, BAD, CUT, DISPLAY, BODY, MARKER, MONO, ltr} from './brand/Kit';

export const CAR28 = 12;
const L: React.FC<{children: React.ReactNode}> = ({children}) => <bdi style={ltr}>{children}</bdi>;
const T: React.FC<{children: React.ReactNode; size?: number; c?: string; w?: number}> = ({children, size = 46, c = INK, w = 700}) =>
  <div style={{fontFamily: BODY, fontWeight: w, fontSize: size, color: c, direction: 'rtl', textAlign: 'center', lineHeight: 1.4}}>{children}</div>;
const Pic: React.FC<{src: string; w: number; rot?: number}> = ({src, w, rot = 0}) =>
  <Img src={staticFile('v28/' + src)} style={{width: w, transform: `rotate(${rot}deg)`, filter: `drop-shadow(14px 14px 0 ${GOLD})`}} />;
const Col: React.FC<{children: React.ReactNode; top?: number; gap?: number}> = ({children, top = 190, gap = 30}) =>
  <div style={{position: 'absolute', left: 60, right: 60, top, bottom: 270, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>;
const Row: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 26}) => <div style={{display: 'flex', flexDirection: 'row-reverse', gap, alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
const Stamp: React.FC<{children: React.ReactNode; c?: string; rot?: number; size?: number}> = ({children, c = BAD, rot = -8, size = 70}) =>
  <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: size, color: c, border: `8px solid ${c}`, borderRadius: CUT, padding: '2px 30px 12px', transform: `rotate(${rot}deg)`, background: 'rgba(255,255,255,.95)', direction: 'rtl', whiteSpace: 'nowrap'}}>{children}</div>;

// كل شريحة: [المحتوى، خلفية، وضعية الشخصية، تعبيرها، فقاعة كلام]
type S = {tone?: 'white' | 'cream' | 'gold'; pose: Pose; face: Face; say?: string; body: (a: number) => React.ReactNode};
const SL: S[] = [
  {tone: 'gold', pose: 'thumbs', face: 'laugh', say: 'اسحب 👈', body: a => <Col top={170}>
    <Row gap={14}><Doodle n="nodes" size={190} at={a} white /><Title at={a} size={110}>+</Title><Doodle n="robot" size={190} at={a} white /></Row>
    <Title at={a} size={120}><L>n8n + AI</L></Title>
    <Card at={a} rot={-3} shadow={INK} pad="14px 44px 26px"><Title at={a} size={120}>= موظف آلي 🤖</Title></Card>
    <T size={44}>والتجربة؟ الموظف حكى صيني 😂</T></Col>},
  {pose: 'shrug', face: 'worried', say: 'كل واحد لحاله 😩', body: a => <Col>
    <Sticker at={a} bg={INK} rot={-3} size={54}>المشكلة</Sticker>
    <Title at={a} size={96}>كل واحد <Mark at={a}>بجزيرة</Mark> 🏝️</Title>
    <Row><Card at={a} rot={-3} w={440} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Doodle n="robot" size={150} at={a} /><T size={40}>الوكيل: عنده عقل 🧠</T><T size={34} c={MUTED} w={600}>بس ما بيعرف إنه وصل إيميل</T></Card>
      <Card at={a} rot={3} w={440} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Doodle n="nodes" size={150} at={a} /><T size={40}><L>n8n</L>: عنده إيدين 🤲</T><T size={34} c={MUTED} w={600}>بس ما بيعرف يفكّر</T></Card></Row></Col>},
  {tone: 'cream', pose: 'point', face: 'smile', say: 'هاد الجسر 🌉', body: a => <Col>
    <Pic src="bridge.png" w={600} />
    <Title at={a} size={130}><L>API</L> = <Mark at={a}>شبّاك</Mark> 🪟</Title>
    <Row gap={20}><Sticker at={a} size={52}>بتعطيه طلب 📥</Sticker><T size={60}>←</T><Sticker at={a} bg={INK} size={52}>بيرجعلك جواب 📤</Sticker></Row></Col>},
  {pose: 'idle', face: 'smile', say: 'كل واحد بشغله 👌', body: a => <Col gap={16}>
    <Title at={a} size={92}>تخيّل <Mark at={a}>مطعم</Mark> 🍽️</Title>
    <Pic src="restaurant.png" w={340} />
    <Card at={a} rot={-2} w={760} pad="10px 26px 14px"><T size={42}>🧑‍🍳 الجرسون = <L>n8n</L> (بياخد الطلب)</T></Card>
    <Card at={a} rot={2} w={760} bg={GOLD} shadow={INK} pad="10px 26px 14px"><T size={42}>🪟 الشبّاك = <L>API</L></T></Card>
    <Card at={a} rot={-1} w={760} pad="10px 26px 14px"><T size={42}>👨‍🍳 الشيف = الوكيل (بيطبخ الجواب)</T></Card></Col>},
  {tone: 'cream', pose: 'point', face: 'smile', say: 'بس هيك! ⚡', body: a => <Col>
    <Title at={a} size={92}>الشبّاك بـ<Mark at={a}><L>FastAPI</L></Mark></Title>
    <Card at={a} bg={INK} shadow={GOLD} w={940} pad="28px 34px" style={{direction: 'ltr'}}>
      {[['app = FastAPI()', '#F5F1E6'], ['', ''], ['@app.post("/ask")', GOLD], ['def ask(r: Req):', '#F5F1E6'], ['  return {"answer":', '#F5F1E6'], ['    chain.invoke(r.text)}', '#9ee6a8']].map(([t, c], i) =>
        <div key={i} style={{fontFamily: MONO, fontSize: 36, color: c, whiteSpace: 'pre', lineHeight: 1.55, minHeight: 20}}>{t}</div>)}
    </Card>
    <Card at={a} bg={INK} shadow={GOLD} w={860} pad="16px 30px" style={{direction: 'ltr'}}><div style={{fontFamily: MONO, fontSize: 36, color: '#F5F1E6'}}>$ uvicorn app:app <span style={{color: '#9ee6a8'}}>✅</span></div></Card></Col>},
  {pose: 'shrug', face: 'laugh', say: 'شو صار هون؟! 😂', body: a => <Col gap={24}>
    <Sticker at={a} bg={INK} rot={-3} size={54}>التجربة الصادقة 🧪</Sticker>
    <Card at={a} rot={1} w={900} pad="16px 28px"><T size={40}>📩 لخّصلي شكوى الزبون</T></Card>
    <Card at={a} rot={-1} w={940} bg={SOFT} pad="20px 28px"><div style={{fontFamily: BODY, fontWeight: 600, fontSize: 42, direction: 'rtl', lineHeight: 1.5}}>العميل يشكو من تأخير طلبه لمدة<span style={{color: BAD}}> 三天，并且还不清楚其位置。</span></div></Card>
    <Row gap={10}><Pic src="chinese.png" w={300} /><Stamp size={88}>كمّل صيني!</Stamp></Row></Col>},
  {tone: 'cream', pose: 'think', face: 'smile', say: 'الدرس الأهم 👇', body: a => <Col gap={18}>
    <Title at={a} size={84}>ليش؟ 🤔</Title>
    <Row><Card at={a} rot={-3} pad="10px 24px 16px"><T size={40}>🤏 نموذج صغير</T></Card><Card at={a} rot={3} pad="10px 24px 16px"><T size={40}>🔀 خلط اللغات</T></Card></Row>
    <Card at={a} rot={-1} w={920} bg={GOLD} shadow={INK} pad="14px 28px 20px"><T size={42}>✅ قلّه: «جاوب بالعربي فقط»</T></Card>
    <Card at={a} rot={1} w={920} pad="14px 28px 20px"><T size={42}>✅ أو استعمل نموذج أقوى 💪</T></Card>
    <Card at={a} rot={-2} w={960} bg={INK} shadow={GOLD} pad="16px 28px 22px"><T size={44} c={GOLD}>⚠️ جرّب الجواب بإيدك… قبل ما تربطه بأي إشي</T></Card></Col>},
  {pose: 'point', face: 'smile', say: 'موظف بيشتغل لحاله 🤖', body: a => <Col gap={26}>
    <Title at={a} size={92}><L>n8n</L> بثلاث <Mark at={a}>عقد</Mark></Title>
    <Pic src="mail.png" w={300} />
    {[['1', 'chat', 'Trigger', '📩 إيميل وصل'], ['2', 'nodes', 'HTTP Request', '🔗 بيطرق على الشبّاك'], ['3', 'phone', 'Slack', '💬 أو واتساب: الملخص عندك']].map(([n, ic, l, s]) =>
      <Card key={n} at={a} rot={+n % 2 ? -1.5 : 1.5} w={920} pad="10px 24px" style={{display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl'}}>
        <Doodle n={ic as any} size={86} at={a} /><div style={{fontFamily: MARKER, fontSize: 40, ...ltr}}>{l}</div><T size={38} c={MUTED} w={600}>{s}</T></Card>)}</Col>},
  {tone: 'cream', pose: 'point', face: 'worried', say: 'انتبه! ⚠️', body: a => <Col gap={26}>
    <Stamp size={76}>⚠️ الشبّاك مفتوح لأي حدا!</Stamp>
    <Pic src="lock.png" w={290} />
    <Title at={a} size={110}>حط <Mark at={a}><L>API key</L></Mark> 🔑</Title>
    <Card at={a} rot={-2} bg={INK} shadow={BAD} pad="12px 34px 20px"><T size={46} c={GOLD}>وإلا غيرك بيستعمل وكيلك… على حسابك 💸</T></Card></Col>},
  {pose: 'thumbs', face: 'laugh', say: 'مع بعض = وحش 🔥', body: a => <Col gap={26}>
    <Title at={a} size={86}>إمتى <L>n8n</L>… وإمتى كود؟</Title>
    <Row gap={30}>
      <Card at={a} rot={-3} w={430} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Doodle n="nodes" size={140} at={a} /><T size={42}>🔌 الربط بين التطبيقات</T><Sticker at={a} size={48}><L>n8n</L></Sticker></Card>
      <Card at={a} rot={3} w={430} pad="20px" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}><Doodle n="laptop" size={140} at={a} /><T size={42}>🧠 التفكير والمنطق</T><Sticker at={a} bg={INK} size={48}>كود</Sticker></Card></Row>
    <Pic src="team.png" w={270} /></Col>},
  {tone: 'gold', pose: 'point', face: 'wow', say: 'احفظها 📌', body: a => <Col gap={28}>
    <Row gap={16}><Title at={a} size={100}>سكرين شوت!</Title><Doodle n="star" size={110} at={a} white /></Row>
    {[<><L>API</L> يعني شبّاك: طلب وجواب</>, <>جرّب الجواب قبل ما تربط</>, <>كل شبّاك بدو مفتاح 🔑</>].map((x, i) =>
      <Card key={i} at={a} rot={i % 2 ? 2 : -2} w={950} shadow={INK} pad="16px 26px 22px" style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: 86, height: 86, borderRadius: 43, background: INK, color: GOLD, fontFamily: MARKER, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div><T size={48}>{x}</T></Card>)}</Col>},
  {tone: 'cream', pose: 'wave', face: 'smile', say: 'من غزة… للعالم ❤️', body: a => <Col gap={20}>
    <Title at={a} size={70}>الأدوات لحالها ضعيفة…</Title>
    <Title at={a} size={96}>مع بعض = <Mark at={a}>فريق</Mark> 🤝</Title>
    <Card at={a} rot={-2} w={880} pad="20px 30px"><T size={38} c={MUTED} w={600}>💬 اكتب بالتعليقات</T><div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 92, textAlign: 'center'}}>«ربط»</div><T size={40}>وببعتلك الكود 📩</T></Card>
    <Card at={a} rot={2} bg={INK} shadow={GOLD} w={880} pad="16px 30px 24px"><T size={36} c={GOLD}>بكرة 👀</T><T size={44} c="#fff">كيف بتعرف شو بيصير بتطبيقك وإنت نايم؟</T></Card></Col>},
];

export const Carousel28: React.FC = () => {
  const f = useCurrentFrame(); const i = Math.min(CAR28 - 1, Math.floor(f / 30)); const s = SL[i]; const a = i * 30;
  return <AbsoluteFill style={{background: '#fff'}}>
    <Paper tone={s.tone || 'white'} />
    {/* الهيدر: البراند + رقم الشريحة */}
    <div style={{position: 'absolute', top: 52, right: 56, display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl'}}><Doodle n="robot" size={70} at={a} /><div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 42}}>محمد أبو سعادة</div></div>
    <div style={{position: 'absolute', top: 50, left: 56, transform: 'rotate(-4deg)', background: INK, color: GOLD, fontFamily: MARKER, fontSize: 36, padding: '6px 22px 10px', borderRadius: CUT, boxShadow: `6px 6px 0 ${GOLD}`, ...ltr}}>DAY 28/30</div>
    {s.body(a)}
    {/* الشخصية + فقاعة كلام */}
    <div style={{position: 'absolute', left: 30, bottom: -10}}><Mascot size={290} pose={s.pose} face={s.face} mouth={0.35} blinkSeed={i + 5} /></div>
    {s.say ? <div style={{position: 'absolute', left: 330, bottom: 150, background: '#fff', border: `5px solid ${INK}`, borderRadius: CUT, padding: '10px 28px 16px', fontFamily: DISPLAY, fontWeight: 700, fontSize: 42, direction: 'rtl', boxShadow: `8px 8px 0 ${GOLD}`, transform: 'rotate(-2deg)'}}>{s.say}
      <div style={{position: 'absolute', left: -26, bottom: 18, width: 0, height: 0, borderTop: '14px solid transparent', borderBottom: '14px solid transparent', borderRight: `26px solid ${INK}`}} /></div> : null}
    {/* نقاط الصفحات */}
    <div style={{position: 'absolute', right: 56, bottom: 60, display: 'flex', gap: 10, direction: 'ltr'}}>{Array.from({length: CAR28}).map((_, k) =>
      <div key={k} style={{width: k === i ? 40 : 14, height: 14, borderRadius: 7, background: k === i ? GOLD : INK, border: `3px solid ${INK}`, opacity: k === i ? 1 : 0.25}} />)}</div>
  </AbsoluteFill>;
};

// غلاف الريل (1080×1920)
export const Cover28: React.FC = () => <AbsoluteFill style={{background: GOLD}}>
  <Paper tone="gold" />
  <div style={{position: 'absolute', top: 70, right: 60, display: 'flex', alignItems: 'center', gap: 14, direction: 'rtl'}}><Doodle n="robot" size={84} white /><div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 50}}>محمد أبو سعادة</div></div>
  <div style={{position: 'absolute', top: 66, left: 60, transform: 'rotate(-4deg)', background: INK, color: GOLD, fontFamily: MARKER, fontSize: 46, padding: '6px 26px 12px', borderRadius: CUT, boxShadow: '6px 6px 0 #fff', ...ltr}}>DAY 28/30</div>
  <div style={{position: 'absolute', top: 260, left: 50, right: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
    <Row gap={14}><Doodle n="nodes" size={200} white /><Title size={120}>+</Title><Doodle n="robot" size={200} white /></Row>
    <Card rot={-3} shadow={INK} pad="16px 50px 30px"><Title size={140}>موظف آلي 🤖</Title></Card>
    <Title size={96}>بـ<L>n8n + AI</L></Title>
    <Stamp size={92} rot={-6}>بس حكى صيني! 😂</Stamp>
  </div>
  <div style={{position: 'absolute', left: '50%', bottom: -60, transform: 'translateX(-50%)'}}><Mascot size={560} pose="thumbs" face="laugh" mouth={0.5} blinkSeed={1} /></div>
</AbsoluteFill>;
