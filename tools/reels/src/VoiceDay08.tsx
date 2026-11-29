import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, goldText} from './brand';
import {Sign, clamp, sp} from './EnergyReel';
import {Code, FPS, Kind, Leak, Pill, Plan, SceneFC, Tile, ltr} from './voiceKit';
import {Robot} from './illus';
import {Center, Glass, Signature, Slam, Win, origTime, typed} from './VoiceDay07';

// ريل اليوم 8 (RAG ج3: اسأل ملفاتك + «لا أعرف») — عالم جديد: «غرفة التحقيق».
// عالم ثابت: غرفة معتمة، لمبة معلّقة بتتمرجح وضوها بيلحقها، وجهاز كشف كذب تحت بيرسم خط:
// بيجن (أحمر) وقت الهلوسة، وبيهدى ويصير ذهبي مع ختم «صادق ✓» لما البوت يقول «ما بعرف».

export const KIND8: Record<string, Kind> = {
  hook: 'map', intro: 'map', hallu: 'map', forty: 'map', rag: 'map', code: 'map', chinese: 'map', result: 'map', tips: 'map', cta: 'map', signature: 'map', outro: 'dark',
} as any;

const F = (s: number) => s * FPS;
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], clamp);
const RED = '#ff5a4f';

// مستوى «الكذب» حسب الزمن الأصلي: 1 = هلوسة، 0 = هادي، -1 = صادق (ذهبي)
const lieAt = (t: number) => {
  const inR = (a: number, b: number) => t >= a && t < b;
  if (inR(4.5, 8.5) || inR(105.4, 111.6) || inR(122.3, 125.6)) return -1;
  if (inR(23.1, 33.9) || inR(36.9, 40.0) || inR(81.6, 83.4)) return 1;
  if (inR(19.2, 23.1) || inR(79.3, 81.6)) return 0.45;
  return 0;
};

export const World8: React.FC<{plan: Plan}> = ({plan}) => {
  const f = useCurrentFrame(); const now = f / FPS - plan.off; const t = origTime(plan, now);
  const swing = Math.sin(f / 38) * 9;                                    // تمرجح اللمبة بالدرجات
  const lx = 540 + Math.sin((swing * Math.PI) / 180) * 520;             // مكان بقعة الضو
  // خط جهاز كشف الكذب: نقاط بتتحرك لليسار، وارتفاعها من lieAt بالزمن السابق
  const N = 90; const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const tt = t - (N - i) * 0.045; const L = lieAt(tt);
    const amp = L > 0 ? 70 * L : L < 0 ? 2 : 10;
    const y = 90 + Math.sin(tt * 9 + i * 0.3) * amp * 0.5 + (random('n' + Math.floor(tt * 22)) - 0.5) * amp;
    pts.push(`${i * 12.3},${y.toFixed(1)}`);
  }
  const L = lieAt(t); const col = L > 0.5 ? RED : L < 0 ? GOLD_LT : '#9fd0f5';
  return (
    <AbsoluteFill style={{background: '#050505', overflow: 'hidden'}}>
      {/* حيط بطوب خفيف */}
      <AbsoluteFill style={{opacity: 0.22, backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px)',
        backgroundSize: '160px 70px, 160px 140px', backgroundPosition: '0 0, 80px 70px'}} />
      {/* مخروط الضو من اللمبة */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse 520px 760px at ${lx}px 820px, rgba(255,214,130,.26) 0, rgba(255,214,130,.08) 45%, transparent 70%)`}} />
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <defs><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(255,226,150,.35)" /><stop offset="1" stopColor="rgba(255,226,150,0)" /></linearGradient></defs>
        <g transform={`rotate(${swing} 540 0)`}>
          <line x1="540" y1="0" x2="540" y2="230" stroke="#3a3a3a" strokeWidth="5" />
          <path d="M540 230 L 0 1500 L 1080 1500 Z" fill="url(#cone)" />
          <path d="M470 230 Q540 190 610 230 L 640 290 L 440 290 Z" fill="#1d1d1d" stroke={GOLD} strokeWidth="4" />
          <ellipse cx="540" cy="292" rx="60" ry="16" fill="#fff6d0" style={{filter: 'drop-shadow(0 0 30px #ffd56a)'}} />
        </g>
        {/* غبار بالضو */}
        {Array.from({length: 26}).map((_, i) => {
          const x = (random('dx' + i) * 900 + f * (0.3 + random('dv' + i) * 0.5)) % 1080; const y = 350 + ((random('dy' + i) * 900 + f * 0.6 * random('dz' + i)) % 900);
          return <circle key={i} cx={x} cy={y} r={1.5 + random('dr' + i) * 2} fill="#ffe7a8" opacity={0.25 + 0.35 * random('do' + i)} />;
        })}
      </svg>
      {/* جهاز كشف الكذب تحت */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 250, background: 'linear-gradient(#0b0b0b,#000)', borderTop: `4px solid ${GOLD}`}}>
        <div style={{position: 'absolute', left: 40, right: 40, top: 30, height: 180, borderRadius: 18, background: '#f4ecd8', overflow: 'hidden',
          backgroundImage: 'linear-gradient(rgba(143,106,31,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(143,106,31,.18) 1px, transparent 1px)', backgroundSize: '30px 30px', backgroundPosition: `${-f * 6}px 0`}}>
          <svg width="1000" height="180" style={{position: 'absolute', left: 0, top: 0}}>
            <polyline points={pts.join(' ')} fill="none" stroke={L > 0.5 ? '#c0392b' : L < 0 ? '#8F6A1F' : '#2c6aa8'} strokeWidth="5" strokeLinejoin="round" />
          </svg>
          <div style={{position: 'absolute', right: 70, top: 10, bottom: 10, width: 4, background: INK}} />
        </div>
        <div style={{position: 'absolute', left: 60, top: -46, display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: col, direction: 'rtl'}}>
          <div style={{width: 18, height: 18, borderRadius: '50%', background: col, boxShadow: `0 0 18px ${col}`}} />
          {L > 0.5 ? 'هلوسة!' : L < 0 ? 'صادق ✓' : 'كشف الكذب'}</div>
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(0,0,0,.75) 100%)'}} />
    </AbsoluteFill>
  );
};

// ── عناصر ──
const Say: React.FC<{children: React.ReactNode; who?: 'cop' | 'bot'; red?: boolean; size?: number}> = ({children, who = 'bot', red, size = 50}) => (
  <div style={{display: 'inline-block', fontFamily: 'Cairo', fontWeight: 800, fontSize: size, lineHeight: 1.4, padding: '16px 32px', direction: 'rtl',
    borderRadius: who === 'cop' ? '30px 30px 30px 8px' : '30px 30px 8px 30px', background: who === 'cop' ? '#fff' : red ? '#3a1414' : '#111',
    color: who === 'cop' ? INK : '#fff', border: `4px solid ${who === 'cop' ? INK : red ? RED : GOLD_LT}`, boxShadow: '0 18px 40px rgba(0,0,0,.5)'}}>{children}</div>
);
const Stamp: React.FC<{at: number; children: React.ReactNode; red?: boolean; size?: number; rot?: number}> = ({at, children, red, size = 76, rot = -10}) => {
  const f = useCurrentFrame(); if (f < F(at)) return null; const k = sp(f - F(at), 9, 320);
  return <div style={{display: 'inline-block', transform: `rotate(${rot}deg) scale(${2.2 - 1.2 * Math.min(1, k)})`, opacity: Math.min(1, k * 2), border: `8px solid ${red ? RED : GOLD_LT}`, color: red ? RED : GOLD_LT,
    fontFamily: 'Cairo', fontWeight: 800, fontSize: size, padding: '0 34px', borderRadius: 18, background: 'rgba(0,0,0,.45)', whiteSpace: 'nowrap'}}>{children}</div>;
};
const Folder: React.FC<{label: string; w?: number; open?: number; children?: React.ReactNode}> = ({label, w = 620, open = 0, children}) => (
  <div style={{position: 'relative', width: w, height: w * 0.7}}>
    <div style={{position: 'absolute', top: -46, right: 40, width: w * 0.4, height: 60, background: '#c9a96b', borderRadius: '18px 18px 0 0'}} />
    <div style={{position: 'absolute', inset: 0, background: '#dcc08a', borderRadius: 18, boxShadow: '0 30px 60px rgba(0,0,0,.6)'}} />
    <div style={{position: 'absolute', inset: 0, padding: 30, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-end'}}>{children}</div>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#e8cf98,#c9a96b)', borderRadius: 18, transformOrigin: 'bottom center',
      transform: `perspective(1200px) rotateX(${open * 78}deg)`, opacity: 1 - Math.max(0, open - 0.55) * 2.2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 -4px 20px rgba(0,0,0,.25)'}}>
      <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: w * 0.085, color: INK, border: `5px solid ${INK}`, padding: '4px 30px', borderRadius: 12, transform: 'rotate(-3deg)', direction: 'rtl'}}>{label}</div></div>
  </div>
);
const Evidence: React.FC<{children: React.ReactNode; tag?: string; w?: number; rot?: number}> = ({children, tag, w = 420, rot = 0}) => (
  <div style={{position: 'relative', width: w, background: '#fffaf0', border: `4px solid ${INK}`, borderRadius: 14, padding: '26px 26px 22px', transform: `rotate(${rot}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.5)', direction: 'rtl'}}>
    {tag ? <div style={{position: 'absolute', top: -24, right: 20, background: GOLD_LT, color: INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 26, padding: '2px 18px', borderRadius: 8}}>{tag}</div> : null}
    <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 34, lineHeight: 1.5, color: '#3a2a12'}}>{children}</div>
  </div>
);

export const S8: Record<string, SceneFC> = {
  // «سألت البوت: كم راتب المدير العام؟ قال لي: ما بعرف. وهاد أحلى جواب… ليش؟»
  hook: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    return <>
      <Center top={520}><Robot size={330} mood={f > F(T(4.4)) ? 'happy' : 'idle'} /></Center>
      <Win a={T(1.2)} b={T(8.5)} from="left" style={{top: 330, left: 60}}><Say who="cop">كم راتب المدير العام؟</Say></Win>
      <Win a={T(4.2)} b={T(8.5)} from="right" style={{top: 900, right: 70}}><Say>ما بعرف.</Say></Win>
      <div style={{position: 'absolute', top: 1060, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: f < F(T(8.5)) ? 1 : 0}}><Stamp at={T(4.9)}>صادق ✓</Stamp></div>
      <Slam at={T(6.0)} out={T(8.4)} size={150} gold y={-560}>أحلى جواب!</Slam>
      <Slam at={T(8.61)} size={330} color="#fff" y={-120}>ليش؟</Slam>
    </>;
  },
  // التعريف (بطاقة المتابعة فوق) + ملف القضية «اليوم 8 / 30»
  intro: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const open = lerp(f, F(T(17.4)), F(T(18.4)));
    return <Center top={600}>
      <Win a={T(13.0)} b={T(30)} from="down" style={{position: 'relative'}}>
        <Folder label="القضية رقم 8" open={open}>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, color: INK}}>سلسلة 30 يوم</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 44px)', gap: 8, direction: 'rtl'}}>
            {Array.from({length: 30}).map((_, i) => <div key={i} style={{width: 44, height: 44, borderRadius: 10, background: i < 7 ? INK : i === 7 && f > F(T(18.6)) ? GOLD : 'rgba(0,0,0,.12)',
              border: i === 7 ? `3px solid ${INK}` : 'none', color: i < 7 ? GOLD_LT : INK, fontFamily: 'Cairo', fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i < 7 ? '✓' : ''}</div>)}</div>
        </Folder></Win>
      <div style={{marginTop: 34}}><Stamp at={T(18.65)} size={80} rot={-6}>اليوم الثامن</Stamp></div>
    </Center>;
  },
  // «النماذج… إذا ما بتعرف بتخترعه، وبثقة كاملة. زي الطالب اللي ما درس… الهلوسة»
  hallu: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const lines = Math.floor(lerp(f, F(T(27.3)), F(T(30.6)), 0, 9));
    return <>
      <Win a={T(19.4)} b={T(24.9)} from="up" style={{top: 340, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}><Robot size={260} mood="sweat" /><Say red>بخترع الجواب… بثقة! 😎</Say></div></Win>
      <Win a={T(25.1)} b={T(33.3)} from="down" style={{top: 330, left: 120, right: 120}}>
        <div style={{background: '#fffdf6', borderRadius: 16, padding: 34, transform: 'rotate(-2deg)', boxShadow: '0 30px 60px rgba(0,0,0,.6)', direction: 'rtl'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, color: INK, borderBottom: `4px solid ${INK}`, paddingBottom: 10}}>
            <span>ورقة امتحان</span><span style={{color: RED}}>{f > F(T(30.7)) ? '0 / 10' : ''}</span></div>
          {Array.from({length: 9}).map((_, i) => <svg key={i} width="720" height="56" style={{display: 'block', opacity: i < lines ? 1 : 0}}>
            <path d={`M700 30 ${Array.from({length: 14}).map((_, k) => `Q ${690 - k * 48 - 24} ${10 + random(`w${i}-${k}`) * 40} ${690 - k * 48 - 48} 30`).join(' ')}`} stroke="#2c3e70" strokeWidth="4" fill="none" /></svg>)}
        </div></Win>
      <Slam at={T(33.38)} size={230} color={RED} y={-200}>هلوسة!</Slam>
    </>;
  },
  // «بوت شركة بيقول لموظف: إلك أربعين يوم إجازة! والدليل: واحد وعشرين. مين رح يدفع الثمن؟»
  forty: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const crack = f > F(T(40.5));
    return <>
      <Win a={T(34.25)} b={T(43.5)} from="left" style={{top: 350, left: 70}}>
        <div style={{position: 'relative'}}><Say red size={58}>إلك <span style={{fontSize: 90, ...ltr}}>40</span> يوم إجازة! 🎉</Say>
          {crack ? <svg width="520" height="200" style={{position: 'absolute', left: 0, top: -20}}><path d="M40 20 L 120 90 L 90 120 L 200 170 M 300 10 L 260 80 L 340 120 L 300 190" stroke={RED} strokeWidth="8" fill="none" strokeLinecap="round" /></svg> : null}</div></Win>
      <Win a={T(38.77)} b={T(43.5)} from="right" style={{top: 700, right: 80}}>
        <Evidence tag="دليل الموظف · صفحة 1" w={560} rot={3}>يستحق الموظف إجازة سنوية مدتها <span style={{background: 'rgba(232,192,102,.8)', padding: '0 8px', borderRadius: 6}}>واحد وعشرون يومًا</span> مدفوعة الأجر…</Evidence></Win>
      <Win a={T(41.09)} b={T(43.5)} from="pop" style={{top: 1100, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill dark size={52}><Icon name="money" size={54} />مين رح يدفع الثمن؟</Pill></Win>
    </>;
  },
  // «اليوم بنكمّل الراغ: بنجيب أقرب فقرتين… تعليمات صارمة: جاوب بس من هون… قول: ما بعرف»
  rag: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const open = lerp(f, F(T(52.9)), F(T(53.8)));
    const out1 = sp(f - F(T(50.6)), 12, 160), out2 = sp(f - F(T(51.22)), 12, 160);
    return <>
      <Win a={T(43.79)} b={T(45.75)} from="up" style={{top: 330, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
        <div style={{background: INK, border: `4px solid ${GOLD_LT}`, borderRadius: 28, padding: '0 44px', fontFamily: 'Cairo', fontWeight: 800, fontSize: 110, ...goldText, ...ltr}}>RAG</div>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, color: '#e9e2cf', ...ltr}}>Retrieval-Augmented Generation</div></Win>
      <Win a={T(45.83)} b={T(49.7)} from="up" style={{top: 340, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill size={50}><Icon name="map-trifold" size={50} color={INK} />السؤال ← خريطة المعاني (امبارح)</Pill></Win>
      <Center top={560}>
        <div style={{position: 'relative'}}>
          <Folder label="دليل الموظف" open={open} w={560} />
          {[out1, out2].map((k, i) => f > F(T(i ? 51.22 : 50.6)) ? <div key={i} style={{position: 'absolute', top: 60 + i * 120, left: -40 + i * 60, opacity: Math.min(1, k * 2), transform: `translate(${(1 - Math.min(1, k)) * 200}px,${-k * 240}px) rotate(${i ? 4 : -5}deg)`}}>
            <Evidence tag={`فقرة ${i + 1}`} w={420}>{i ? 'الإجازة المرضية: …أربعة عشر يومًا…' : 'الإجازة السنوية: …واحد وعشرون يومًا…'}</Evidence></div> : null)}
        </div>
      </Center>
      <Win a={T(56.67)} b={T(63.3)} from="down" style={{top: 1010, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', background: '#fffaf0', borderRadius: 14, padding: '24px 36px', border: `4px solid ${INK}`, direction: 'rtl', boxShadow: '0 20px 40px rgba(0,0,0,.5)'}}>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 34, color: '#5b4a2a'}}>التعليمات</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 44, color: INK}}>جاوب بس من هون.</div>
          {f > F(T(60.07)) ? <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 44, color: INK}}>مش موجود؟ قول: «لا أعرف»</div> : null}
          <div style={{position: 'absolute', left: -30, top: -30}}><Stamp at={T(58.2)} red size={46} rot={-14}>صارمة</Stamp></div>
        </div></Win>
    </>;
  },
  // «بفتح VS Code وبوصّل القطع ببعض بسطر واحد: السؤال، البحث، التعليمات، النموذج، والجواب. نموذج صغير ومجاني على الجهاز»
  code: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const parts: [string, string, number][] = [['question', 'السؤال', 70.5], ['magnifying-glass', 'البحث', 71.44], ['scroll', 'التعليمات', 72.01], ['brain', 'النموذج', 72.63], ['chat-circle-text', 'الجواب', 73.48]];
    return <>
      <Center top={300}>
        <Win a={T(66.0)} b={T(79.2)} from="up" style={{position: 'relative'}}>
          <Code title="VS Code — day-08/app.py" from={T(66.6)} to={T(69.8)} hl="RunnablePassthrough" lines={[
            'retriever = policy_retriever(k=2)',
            'rag = {"context": retriever | fmt,',
            '       "question": RunnablePassthrough()}',
            '      | prompt | get_llm() | StrOutputParser()']} /></Win>
      </Center>
      <div style={{position: 'absolute', top: 760, left: 40, right: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, direction: 'rtl'}}>
        {parts.map(([ic, l, t], i) => { const k = sp(f - F(T(t)), 10, 260); if (f < F(T(t))) return <div key={l} style={{width: 186}} />;
          return <React.Fragment key={l}>
            <div style={{width: 168, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - Math.min(1, k)) * -120}px)`, textAlign: 'center'}}>
              <Tile size={130} r={0.3}><Icon name={ic} size={84} weight="duotone" /></Tile>
              <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: '#fff', marginTop: 8}}>{l}</div></div>
            {i < parts.length - 1 && f > F(T(parts[i + 1][2])) ? <Icon name="arrow-left" size={30} weight="bold" /> : null}
          </React.Fragment>; })}
      </div>
      <Win a={T(75.65)} b={T(79.2)} from="pop" style={{top: 1060, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Glass style={{padding: '16px 34px', borderRadius: 99, display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl'}}>
          <Icon name="desktop" size={50} /><span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 42, color: '#fff'}}>نموذج صغير ومجاني · على جهازي</span></Glass></Win>
    </>;
  },
  // «بشغّل أول مرة… والبوت جاوبني بالصيني! … فزدت كلمتين: جاوب بالعربي، وباختصار»
  chinese: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const fixTxt = typed(f, 'أجب بالعربية وباختصار، ', T(90.2), T(93.9));
    return <>
      <Win a={T(79.6)} b={T(84.3)} from="pop" style={{top: 360, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
        <Robot size={260} mood={f > F(T(82.3)) ? 'wrong' : 'read'} />
        {f > F(T(81.8)) ? <Say red size={56}><span style={ltr}>一天二十五天，但超过五年…</span></Say> : null}</Win>
      <Slam at={T(82.35)} out={T(84.0)} size={200} gold y={-80}>بالصيني!</Slam>
      <Win a={T(84.5)} b={T(89.5)} from="up" style={{top: 380, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill size={50}><Icon name="lightbulb" size={50} color={INK} />النموذج الصغير: قلّه كل إشي بوضوح</Pill></Win>
      <Win a={T(89.7)} b={T(94.3)} from="down" style={{top: 560, left: 70, right: 70}}>
        <div style={{background: '#fffaf0', borderRadius: 16, padding: '28px 34px', border: `4px solid ${INK}`, direction: 'rtl', boxShadow: '0 20px 50px rgba(0,0,0,.6)'}}>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, color: '#5b4a2a'}}>التعليمات (بعد التعديل)</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 46, lineHeight: 1.6, color: INK}}>
            <span style={{background: 'rgba(232,192,102,.85)', borderRadius: 8, padding: '0 6px'}}>{fixTxt}</span>وفقط من السياق. إن لم تجد الجواب قل «لا أعرف».</div>
        </div></Win>
    </>;
  },
  // «سألته: كم يوم الإجازة السنوية؟ قال: 21 يوم من الدليل. وكم راتب المدير العام؟ قال: ما بعرف… ما اخترع، وما خمّن»
  result: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 22}}>
        <Win a={T(95.9)} b={T(111.5)} from="left" style={{position: 'relative'}}><Say who="cop" size={44}>كم يوم الإجازة السنوية؟</Say></Win>
        <Win a={T(99.05)} b={T(111.5)} from="right" style={{position: 'relative', alignSelf: 'flex-end'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, direction: 'rtl'}}><Say size={44}>واحد وعشرون يومًا <span style={{color: GOLD_LT}}>✓</span></Say>
            <Pill size={32}><Icon name="file-text" size={34} color={INK} />من الدليل</Pill></div></Win>
        <Win a={T(101.8)} b={T(111.5)} from="left" style={{position: 'relative'}}><Say who="cop" size={44}>كم راتب المدير العام؟</Say></Win>
        <Win a={T(105.14)} b={T(111.5)} from="right" style={{position: 'relative', alignSelf: 'flex-end'}}><Say size={56}>لا أعرف.</Say></Win>
      </div>
      <Win a={T(106.8)} b={T(111.5)} from="down" style={{top: 900, left: 140}}>
        <Evidence tag="دليل الموظف" w={440} rot={-3}>الراتب: <span style={{color: RED}}>غير موجود ✗</span></Evidence></Win>
      <div style={{position: 'absolute', top: 1080, right: 120}}><Stamp at={T(109.5)} size={70}>ما اخترع ✓</Stamp></div>
    </>;
  },
  // «نصيحة من ذهب: اختبر البوت بنوعين أسئلة… إذا نجح بالاثنين: صار منتج، مش لعبة»
  tips: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const col = (a: number, ic: string, title: string, ex: string, ans: string) => <Win a={a} b={T(125.6)} from="up" style={{position: 'relative', flex: 1}}>
      <Glass style={{padding: '26px 24px', textAlign: 'center', direction: 'rtl'}}>
        <Icon name={ic} size={80} />
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, color: '#fff', marginTop: 8, lineHeight: 1.3}}>{title}</div>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: '#9fd0f5', marginTop: 12}}>{ex}</div>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 34, color: GOLD_LT, marginTop: 6}}>{ans}</div>
      </Glass></Win>;
    return <>
      <Win a={T(111.8)} b={T(125.6)} from="up" style={{top: 320, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill size={50}><Icon name="sparkle" size={50} color={INK} />نصيحة من ذهب</Pill></Win>
      <div style={{position: 'absolute', top: 470, left: 60, right: 60, display: 'flex', gap: 30, direction: 'rtl'}}>
        {col(T(117.74), 'file-magnifying-glass', 'جوابها بالملف', 'كم يوم الإجازة؟', '← 21 يوم ✓')}
        {col(T(119.63), 'file-x', 'جوابها مش موجود', 'كم راتب المدير؟', '← لا أعرف ✓')}
      </div>
      <div style={{position: 'absolute', top: 1010, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 50, alignItems: 'center'}}>
        <Stamp at={T(124.04)} size={84}>منتج ✓</Stamp>
        {f > F(T(124.71)) ? <div style={{position: 'relative', fontFamily: 'Cairo', fontWeight: 800, fontSize: 64, color: '#888'}}>لعبة
          <div style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 10, background: RED, transform: `rotate(-12deg) scaleX(${lerp(f, F(T(125.2)), F(T(125.5)))})`}} /></div> : null}
      </div>
    </>;
  },
  // «الكود على جيت هَب… شو أغرب جواب اخترعه نموذج قدامك؟ … بكرة: الجواب كان بالملف، والبوت ما لقاه! ليش؟»
  cta: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame(); const click = F(T(135.8)); const pressed = f > click && f < click + 8;
    return <>
      <Win a={T(125.85)} b={T(129.5)} from="pop" style={{top: 420, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Glass style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 40px', direction: 'rtl'}}><Icon name="github-logo" size={80} />
          <span style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 48, color: '#fff'}}>الكود كامل · الرابط بأول تعليق</span></Glass></Win>
      <Win a={T(129.62)} b={T(135.5)} from="down" style={{top: 380, left: 70, right: 70, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 70, lineHeight: 1.35, color: '#fff', direction: 'rtl', textShadow: '0 8px 30px #000'}}>
          شو <span style={goldText}>أغرب جواب</span><br />اخترعه نموذج قدامك؟</div>
        <div style={{marginTop: 40}}><Pill size={50}><Icon name="chat-circle-dots" size={50} color={INK} />اكتبلي بالتعليقات</Pill></div></Win>
      <Win a={T(135.6)} b={T(142.8)} from="pop" style={{top: 360, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{position: 'relative'}}>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 96, padding: '4px 70px', borderRadius: 36, background: pressed ? GOLD : 'linear-gradient(150deg,#FFF1C4,#E8C066 45%,#C9A24B)', color: INK, transform: `scale(${pressed ? 0.92 : 1})`}}>تابعني</div>
          <div style={{position: 'absolute', right: -40, bottom: -70, transform: `translate(${lerp(f, click - 20, click, 140, 0)}px,${lerp(f, click - 20, click, 140, 0)}px)`}}><Icon name="hand-pointing" size={110} color="#fff" /></div></div>
        <div style={{marginTop: 90}}><Glass style={{width: 860, padding: '26px 36px', direction: 'rtl'}}>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 40, color: '#9fd0f5'}}>بكرة: اليوم <span style={ltr}>9</span></div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 52, color: '#fff', lineHeight: 1.35, marginTop: 6}}>الجواب كان <span style={goldText}>بالملف</span>… والبوت ما لقاه!</div>
        </Glass></div></Win>
    </>;
  },
  signature: ({t0}) => <Signature T={(s) => s - t0} a={144.89} b={146.31} />,
  outro: () => <><Leak seed={11} frames={40} /><Sign start={6} /></>,
};
