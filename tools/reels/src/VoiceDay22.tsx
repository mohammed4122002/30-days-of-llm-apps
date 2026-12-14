// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {INK} from './brand';
import {Kind, SceneFC, ltr} from './voiceKit';
import {Sign} from './EnergyReel';
import {At, F, Pop, lerp, spr} from './storyKit';
import {C, CineBG, G1, G2, G3, GlassD, GoldBox, Hit, Slam, goldTxt, sh} from './VoiceDay21';

// ريل اليوم 22 (Dataset على Hugging Face) — نفس الأسلوب السينمائي الهادي تبع اليوم 21:
// مشهد كامل + عنصر واحد بالنص + كابشن تحت.
// ملاحظة: الأزمنة هون نسبية (ثواني من بداية كل مشهد بالتسجيل الأصلي). بتتظبط على التفريغ لما يوصل التسجيل.

export const KIND22: Record<string, Kind> = {hook: 'cine', intro: 'cine', mess: 'cine', table: 'cine', book: 'cine', split: 'cine', code: 'cine', dup: 'cine', fix: 'cine',
  hub: 'cine', use: 'cine', save: 'cine', sum: 'cine', cta: 'cine', signature: 'cine', outro: 'dark'} as any;

const I = (n: string) => `cine22/${n}.jpg`;
const Row: React.FC<{a: React.ReactNode; b: React.ReactNode; c?: string; head?: boolean}> = ({a, b, c, head}) => (
  <div style={{display: 'flex', gap: 16, fontFamily: 'Cairo', fontWeight: head ? 800 : 900, fontSize: head ? 30 : 46, color: head ? G2 : '#fff', padding: '14px 6px', borderBottom: head ? '2px solid rgba(242,196,90,.4)' : '1px solid rgba(255,255,255,.12)'}}>
    <div style={{flex: 1.6}}>{a}</div><div style={{flex: 1, color: c ?? undefined}}>{b}</div></div>
);
const Chip: React.FC<{at: number; children: React.ReactNode; dim?: boolean}> = ({at, children, dim}) => (
  <Pop at={at} y={40} from={0.7}><div style={{opacity: dim ? 0.35 : 1}}><GlassD pad="20px 34px" r={30}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 50, whiteSpace: 'nowrap'}}>{children}</div></GlassD></div></Pop>
);

export const S22: Record<string, SceneFC> = {
  // «النماذج بتتغير… بس في إشي واحد ما عند حدا غيرك: بياناتك»
  hook: () => <AbsoluteFill>
    <CineBG src={I('hook')} z={[1.15, 1.0]} dur={7} />
    <At x={540} y={620}><Slam at={0.3} out={4.2} size={130}>النماذج بتتغير…</Slam></At>
    <At x={540} y={620}><Slam at={4.4} size={110}>أغلى إشي بشغلك؟</Slam></At>
    <At x={540} y={820}><GoldBox at={5.6} size={110}>بياناتك</GoldBox></At>
    <Hit at={5.6} />
  </AbsoluteFill>,

  intro: () => <AbsoluteFill>
    <CineBG src={I('table')} z={[1.08, 1.0]} dur={10} dim={0.15} />
    <At x={540} y={720}><Pop at={0.1} y={60}><GlassD w={880} pad="34px 36px">
      <div style={{display: 'flex', alignItems: 'center', gap: 32}}>
        <Img src={staticFile('avatar.jpg')} style={{width: 200, height: 200, borderRadius: '50%', objectFit: 'cover', border: `5px solid ${G2}`}} />
        <div><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 72, lineHeight: 1.15}}>محمد أبو سعادة</div>
          <Pop at={1.8} y={20}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 38, color: G2, marginTop: 6}}>مهندس ومدرّب ذكاء اصطناعي</div></Pop></div>
      </div></GlassD></Pop></At>
    <At x={540} y={1010}><GoldBox at={8.4} size={64}>اليوم <span style={ltr}>22</span> من <span style={ltr}>30</span></GoldBox></At>
  </AbsoluteFill>,

  // تعليقات، واتساب، إيميلات… مبعثرة
  mess: () => { const f = useCurrentFrame(); const late = f >= F(5.0);
    return <AbsoluteFill>
      <CineBG src={I('mess')} z={[1.12, 1.0]} dur={8} dim={0.1} />
      <At x={540} y={560}><Chip at={1.0} dim={late}>💬 تعليقات زباين</Chip></At>
      <At x={540} y={720}><Chip at={1.8} dim={late}>📱 رسائل واتساب</Chip></At>
      <At x={540} y={880}><Chip at={2.6} dim={late}>📧 إيميلات شكاوى</Chip></At>
      <At x={540} y={1080}><GoldBox at={5.0} c={C.neg} size={66}>بس مبعثرة 😵</GoldBox></At>
    </AbsoluteFill>; },

  // Dataset = جدول بعمودين
  table: () => <AbsoluteFill>
    <CineBG src={I('table')} z={[1.1, 1.0]} dur={10} dim={0.15} />
    <At x={540} y={440}><Pop at={0.4} y={-30}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 92, textAlign: 'center', ...goldTxt, ...ltr}}>Dataset</div></Pop></At>
    <At x={540} y={790}><Pop at={1.6} y={50} from={0.85}><GlassD w={880} pad="20px 34px">
      <Row head a="النص · text" b="الجواب · label" />
      <Pop at={4.2} x={80} from={1}><Row a="«خدمة رائعة»" b="إيجابي ✓" c={C.pos} /></Pop>
      <Pop at={6.6} x={80} from={1}><Row a="«تأخر الطلب»" b="سلبي ✗" c={C.neg} /></Pop>
    </GlassD></Pop></At>
  </AbsoluteFill>,

  // زي دفتر تمارين محلول
  book: () => <AbsoluteFill>
    <CineBG src={I('book')} z={[1.12, 1.0]} dur={8} />
    <At x={540} y={760}><Pop at={0.4} y={50}><GlassD w={860} pad="34px 40px">
      <div style={{textAlign: 'center', fontFamily: 'Cairo', fontWeight: 900}}>
        <div style={{fontSize: 100}}>📒</div>
        <div style={{fontSize: 60}}>دفتر تمارين <span style={{color: G2}}>محلول</span></div>
        <Pop at={2.2} y={20}><div style={{fontSize: 46, opacity: 0.85, marginTop: 10}}>السؤال ← وجنبه الحل</div></Pop>
      </div></GlassD></Pop></At>
  </AbsoluteFill>,

  // 80 للمذاكرة · 20 للامتحان
  split: () => { const f = useCurrentFrame(); const gap = lerp(f, F(2.6), F(3.4), 0, 40, Easing.out(Easing.back(2)));
    return <AbsoluteFill>
      <CineBG src={I('split')} z={[1.1, 1.0]} dur={10} dim={0.15} />
      <At x={540} y={760}><Pop at={1.0} y={50} from={0.85}><div style={{display: 'flex', gap, width: 900, height: 200, direction: 'ltr'}}>
        <div style={{flex: 80, borderRadius: 30, background: `linear-gradient(120deg,${G1},${G2},${G3})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${G2}66`}}>
          <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 70, color: INK}}>80% مذاكرة</span></div>
        <div style={{flex: 20, borderRadius: 30, background: 'rgba(255,255,255,.14)', border: '3px solid rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 44, color: '#fff', textAlign: 'center', lineHeight: 1.1}}>20%<br />امتحان</span></div>
      </div></Pop></At>
      <At x={540} y={1020}><Pop at={6.0} y={30}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 52, color: '#fff', textShadow: sh}}>🙈 الامتحان مخبّى عن النموذج</div></Pop></At>
    </AbsoluteFill>; },

  // الكود: train_test_split
  code: () => <AbsoluteFill>
    <CineBG src="cine21/laptop.jpg" z={[1.1, 1.0]} dur={9} dim={0.2} />
    <At x={540} y={700}><Pop at={0.6} y={50} from={0.9}><div style={{width: 940, borderRadius: 30, padding: '28px 32px', background: 'rgba(12,11,9,.82)', border: `2px solid ${G2}88`, direction: 'ltr',
      fontFamily: 'monospace', fontWeight: 600, fontSize: 30, lineHeight: 1.7, color: '#EDE6D6', whiteSpace: 'pre', boxShadow: '0 30px 70px rgba(0,0,0,.6)'}}>
      <span style={{color: G2}}>from</span> datasets <span style={{color: G2}}>import</span> Dataset{'\n\n'}ds = Dataset.from_list(rows){'\n'}ds = ds.<span style={{color: G1, background: 'rgba(242,196,90,.25)', borderRadius: 6, padding: '0 6px'}}>train_test_split</span>(test_size=<span style={{color: '#B9D98C'}}>0.2</span>)
    </div></Pop></At>
    <At x={540} y={1010}><GoldBox at={5.4} size={60}>train: <span style={ltr}>80</span> · test: <span style={ltr}>20</span></GoldBox></At>
  </AbsoluteFill>,

  // الغلطة المخفية: نفس الجملة بالقسمين
  dup: () => <AbsoluteFill>
    <CineBG src={I('dup')} z={[1.12, 1.0]} dur={10} dim={0.15} />
    <At x={540} y={600}><Pop at={2.4} y={40}><GlassD w={860} pad="18px 30px"><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Cairo', fontWeight: 900, fontSize: 50}}>
      <span>«خدمة رائعة»</span><span style={{fontFamily: 'monospace', fontSize: 34, color: G2, alignSelf: 'center'}}>TRAIN</span></div></GlassD></Pop></At>
    <At x={540} y={760}><Pop at={4.0} y={40}><GlassD w={860} pad="18px 30px" glow={C.neg}><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Cairo', fontWeight: 900, fontSize: 50}}>
      <span>«خدمة رائعة»</span><span style={{fontFamily: 'monospace', fontSize: 34, color: C.neg, alignSelf: 'center'}}>TEST</span></div></GlassD></Pop></At>
    <At x={540} y={990}><GoldBox at={6.4} c={C.neg} size={66}>⚠️ الامتحان صار كذبة</GoldBox></At>
    <Hit at={6.4} c="rgba(255,90,78,.35)" />
  </AbsoluteFill>,

  // الحل: مختلفة، بدون مكرر، ومنوّعة
  fix: () => <AbsoluteFill>
    <CineBG src={I('book')} z={[1.0, 1.1]} dur={8} blur={10} dim={0.2} />
    <At x={540} y={560}><Chip at={1.2}>✅ كل جملة مختلفة</Chip></At>
    <At x={540} y={720}><Chip at={2.8}>🧹 شيل المكرر قبل ما تقسم</Chip></At>
    <At x={540} y={880}><Chip at={4.4}>🌍 لهجات · طويلة وقصيرة</Chip></At>
  </AbsoluteFill>,

  // push_to_hub
  hub: () => { const f = useCurrentFrame(); const priv = f >= F(7.0);
    return <AbsoluteFill>
      <CineBG src={I('hub')} z={[1.12, 1.0]} dur={9} />
      <At x={540} y={720}><Pop at={2.0} y={50}><GlassD w={820} pad="34px 40px" glow="rgba(242,196,90,.6)"><div style={{textAlign: 'center'}}>
        <div style={{fontSize: 100}}>🤗</div>
        <div style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 52, color: G1, ...ltr}}>push_to_hub()</div>
        <Pop at={5.0} y={20}><div style={{display: 'flex', justifyContent: 'center', gap: 16, marginTop: 20, ...ltr}}>
          {['public 🌍', 'private 🔒'].map((t, i) => <span key={t} style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 38, padding: '8px 26px', borderRadius: 18,
            background: (i === 1) === priv ? `linear-gradient(120deg,${G1},${G2})` : 'rgba(255,255,255,.1)', color: (i === 1) === priv ? INK : '#fff'}}>{t}</span>)}
        </div></Pop>
      </div></GlassD></Pop></At>
    </AbsoluteFill>; },

  // وين بتفيدك: متجر وعيادة… استثمار بكرة
  use: () => <AbsoluteFill>
    <CineBG src={I('invest')} z={[1.1, 1.0]} dur={10} dim={0.1} />
    {[['🛒', 'متجر', 'كل تعليق + تصنيفه', 1.2], ['🏥', 'عيادة', 'كل سؤال بيتكرر', 4.2]].map(([ic, t, s, at], i) =>
      <At key={i} x={i ? 730 : 350} y={680}><Pop at={at as number} y={50} from={0.6}><GlassD w={340} pad="28px 14px"><div style={{textAlign: 'center', fontFamily: 'Cairo', fontWeight: 900}}>
        <div style={{fontSize: 96}}>{ic}</div><div style={{fontSize: 54}}>{t}</div><div style={{fontSize: 28, opacity: 0.8, fontWeight: 700}}>{s}</div></div></GlassD></Pop></At>)}
    <At x={540} y={990}><GoldBox at={7.2} size={70}>استثمار بكرة 📈</GoldBox></At>
  </AbsoluteFill>,

  // 3 قواعد
  save: () => { const f = useCurrentFrame();
    const R: [React.ReactNode, number][] = [[<>كل مثال: نص + جواب واضح</>, 2.4], [<>شيل المكرر قبل ما تقسم</>, 5.6], [<>الامتحان ما بيشوفه النموذج</>, 8.6]];
    const cur = R.reduce((a, [, at], i) => (f >= F(at) ? i : a), -1);
    return <AbsoluteFill>
      <CineBG src={I('split')} z={[1.1, 1.0]} dur={14} blur={14} dim={0.2} />
      <At x={540} y={420}><GoldBox at={0.3} size={90}>احفظ 3 قواعد</GoldBox></At>
      {R.map(([t, at], i) => <At key={i} x={540} y={640 + i * 170}><Pop at={at} y={40} from={0.8}><div style={{opacity: i === cur ? 1 : 0.4}}><GlassD w={900} pad="22px 30px" glow={i === cur ? 'rgba(242,196,90,.6)' : undefined}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><span style={{fontFamily: 'monospace', fontWeight: 800, fontSize: 60, color: G2, ...ltr}}>0{i + 1}</span>
          <span style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 48}}>{t}</span></div></GlassD></div></Pop></At>)}
    </AbsoluteFill>; },

  // الخلاصة
  sum: () => <AbsoluteFill>
    <CineBG src={I('hook')} z={[1.0, 1.12]} dur={5} dim={0.15} />
    <At x={540} y={620}><Slam at={0.2} size={110}>النماذج بتروح وبتيجي…</Slam></At>
    <At x={540} y={820}><GoldBox at={2.4} size={100}>والبيانات بتضل</GoldBox></At>
    <Hit at={2.4} />
  </AbsoluteFill>,

  cta: () => { const f = useCurrentFrame(); const pressed = f > F(5.6);
    return <AbsoluteFill>
      <CineBG src={I('hub')} z={[1.0, 1.1]} dur={6} dim={0.2} />
      <At x={540} y={560}><Slam at={0.2} size={120}>بدك الكود؟</Slam></At>
      <At x={540} y={760}><GoldBox at={1.2} size={110}>اكتب «بيانات»</GoldBox></At>
      <At x={540} y={1000}><Pop at={3.4} y={30}><GlassD pad="14px 34px" r={40}><div style={{fontFamily: 'Cairo', fontWeight: 900, fontSize: 44}}>بكرة: ندرّب نموذج… بدون كرت شاشة ضخم</div></GlassD></Pop></At>
      <Hit at={1.2} />
    </AbsoluteFill>; },

  signature: () => <AbsoluteFill style={{background: '#050505'}}>
    <AbsoluteFill style={{background: 'radial-gradient(700px 500px at 50% 48%,rgba(242,196,90,.18),transparent 70%)'}} />
    <At x={540} y={820}><Slam at={0.2} size={130}>من غزة…</Slam></At>
    <At x={540} y={1000}><Slam at={0.9} size={150} gold>للعالم.</Slam></At>
  </AbsoluteFill>,
  outro: () => <Sign start={6} />,
};
