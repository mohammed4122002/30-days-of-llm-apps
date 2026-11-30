// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, Icon, Logo, goldText} from './brand';
import {ltr} from './voiceKit';
import {At, Burst, Cam, Char, F, PaperBG, POSES, Pop, Sticker, Term, lerp, poseAt, spr, keyAt} from './storyKit';

// مشاهد مشتركة (لايت) لريلز القصص: التعريف، الدعوة للتعليق، تشويقة بكرة، والتوقيع.
const ORD: Record<number, string> = {9: 'التاسع', 10: 'العاشر', 11: 'الحادي عشر', 12: 'الثاني عشر', 13: 'الثالث عشر', 14: 'الرابع عشر', 15: 'الخامس عشر'};

// التعريف: بطاقة بورتريه + تقويم 30 يوم بيتعبى لحد اليوم الحالي، والختم على اليوم
export const IntroCard: React.FC<{T: (s: number) => number; day: number; me: number; eng: number; series: number; daily: number; today: number; theme?: string; stamp?: string}> = ({T, day, me, eng, series, daily, today, theme = '#F6EBD6', stamp}) => {
  const f = useCurrentFrame();
  const fill = Math.floor(lerp(f, F(T(daily)), F(T(today)), 0, day - 1));
  const k = spr(f, F(T(today)), 9, 240);
  return <AbsoluteFill>
    <PaperBG tint={theme} />
    <Cam keys={[[0, 1.05, 0, 30], [T(series), 1, 0, 0], [T(today), 1.06, 0, 60]]}>
      <At x={540} y={790}>
        <Pop at={T(me)} y={80} rot={-6}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34, background: '#fff', border: `6px solid ${INK}`, borderRadius: 40, padding: '26px 40px 26px 26px', boxShadow: `14px 16px 0 ${GOLD_LT}`, direction: 'rtl', transform: 'rotate(-2deg)'}}>
            <Img src={staticFile('avatar.jpg')} style={{width: 210, height: 210, borderRadius: 30, objectFit: 'cover', border: `5px solid ${GOLD_LT}`}} />
            <div>
              <div style={{fontWeight: 800, fontSize: 66, color: INK, lineHeight: 1.15}}>محمد أبو سعادة</div>
              <Pop at={T(eng)} y={20}><div style={{fontWeight: 800, fontSize: 38, color: '#6b5a3a', marginTop: 6}}>مهندس ومدرّب ذكاء اصطناعي</div></Pop>
              <Pop at={T(eng) + 0.3} y={20}><div style={{display: 'flex', gap: 12, marginTop: 12, ...ltr}}>
                {['AI Engineer', 'AI Agents'].map((t) => <div key={t} style={{fontWeight: 800, fontSize: 26, color: GOLD_LT, background: INK, borderRadius: 12, padding: '2px 16px'}}>{t}</div>)}
              </div></Pop>
            </div>
          </div>
        </Pop>
      </At>
      <At x={540} y={1140}>
        <Pop at={T(series)} y={120}>
          <div style={{width: 880, background: '#fff', border: `6px solid ${INK}`, borderRadius: 36, overflow: 'hidden', boxShadow: '0 30px 60px rgba(60,40,10,.2)'}}>
            <div style={{background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 40, padding: '12px 30px', display: 'flex', justifyContent: 'space-between', direction: 'rtl'}}>
              <span>سلسلة <span style={ltr}>30</span> يوم</span><span style={{color: '#fff'}}>كل يوم تطبيق <span style={ltr}>AI</span></span>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 10, padding: 22, direction: 'rtl'}}>
              {Array.from({length: 30}).map((_, i) => {
                const done = i < fill; const cur = i === day - 1 && f >= F(T(today));
                return <div key={i} style={{height: 62, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 30, ...ltr,
                  background: cur ? 'linear-gradient(150deg,#FFF1C4,#E8C066)' : done ? '#F3E3BC' : '#F7F2E7', color: cur || done ? INK : '#bdb3a0',
                  border: cur ? `4px solid ${INK}` : '3px solid transparent', transform: cur ? `scale(${0.6 + 0.55 * Math.min(1.1, k)})` : undefined, boxShadow: cur ? `0 0 30px ${GOLD_LT}` : undefined}}>
                  {done && !cur ? '✓' : i + 1}</div>;
              })}
            </div>
          </div>
        </Pop>
      </At>
      <At x={540} y={1290}>
        <Pop at={T(today)} rot={-12}><Sticker size={48} rot={-4}>اليوم {ORD[day]}{stamp ? <span style={{fontSize: 40, color: '#8F6A1F'}}>· {stamp}</span> : null}</Sticker></Pop>
      </At>
    </Cam>
    <Burst at={T(today)} x={540} y={1110} />
  </AbsoluteFill>;
};

// الدعوة: الكود على GitHub + سؤال للتعليقات + تابعني، والشخصية بتأشّر
export const CtaScene: React.FC<{T: (s: number) => number; gh: number; q: number; write: number; follow: number; question: React.ReactNode; char?: any; theme?: string}> = ({T, gh, q, write, follow, question, char = {bot: true}, theme = '#F6EBD6'}) => {
  const f = useCurrentFrame();
  const pose = poseAt(f, [[0, 'wave'], [T(q), 'point'], [T(write), 'present'], [T(follow), 'cheer']]);
  const press = f > F(T(follow)) + 6 && f < F(T(follow)) + 14;
  return <AbsoluteFill>
    <PaperBG tint={theme} />
    <Cam keys={[[0, 1, 0, 0], [T(follow), 1.04, 0, -20]]}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Char x={250} y={1290} s={0.82} seed="cta" pose={pose} mood={f > F(T(follow)) ? 'grin' : 'happy'} talk={false} {...char} />
      </svg>
      <At x={620} y={430}>
        <Pop at={T(gh)} y={60} rot={6}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, background: INK, borderRadius: 34, padding: '22px 36px', border: `5px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}`, direction: 'rtl'}}>
            <Logo name="github" size={92} />
            <div><div style={{fontWeight: 800, fontSize: 50, color: '#fff'}}>الكود كامل على <span style={{...ltr, ...goldText}}>GitHub</span></div>
              <div style={{fontWeight: 800, fontSize: 34, color: GOLD_LT}}>الرابط بأول تعليق 👇</div></div>
          </div>
        </Pop>
      </At>
      <At x={650} y={780}>
        <Pop at={T(q)} y={60}>
          <div style={{position: 'relative', width: 720, background: '#fff', border: `6px solid ${INK}`, borderRadius: 40, padding: '30px 36px', boxShadow: `12px 14px 0 ${GOLD_LT}`, fontWeight: 800, fontSize: 56, lineHeight: 1.35, color: INK, direction: 'rtl', textAlign: 'center'}}>
            {question}
            <svg width={70} height={50} style={{position: 'absolute', bottom: -45, left: 90}}><path d="M6 0 L14 44 L60 0" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><rect x={0} y={0} width={70} height={5} fill="#fff" /></svg>
          </div>
        </Pop>
      </At>
      <At x={700} y={1080}>
        <Pop at={T(write)} rot={-8}><div style={{display: 'flex', gap: 18, alignItems: 'center', direction: 'rtl'}}>
          <Sticker size={46} rot={3}><Icon name="chat-circle-dots" size={48} color={INK} />اكتبلي بالتعليقات</Sticker>
        </div></Pop>
      </At>
      <At x={700} y={1220}>
        <Pop at={T(follow)} from={0.2}><div style={{fontWeight: 800, fontSize: 64, padding: '8px 60px', borderRadius: 30, background: press ? GOLD : 'linear-gradient(150deg,#FFF1C4,#E8C066 45%,#C9A24B)', color: INK, border: `5px solid ${INK}`, transform: `scale(${press ? 0.92 : 1})`, boxShadow: `0 10px 0 ${INK}`}}>تابعني +</div></Pop>
      </At>
    </Cam>
  </AbsoluteFill>;
};

// تشويقة بكرة: بطاقة "بكرة: اليوم N" فوق رسمة اليوم الجاي (children)
export const NextScene: React.FC<{T: (s: number) => number; at: number; day: number; title: React.ReactNode; children?: React.ReactNode; theme?: string}> = ({T, at, day, title, children, theme = '#EEF4F1'}) => (
  <AbsoluteFill>
    <PaperBG tint={theme} />
    <Cam keys={[[0, 1.08, 0, 40], [T(at) + 3, 1, 0, 0]]}>
      <At x={540} y={380}>
        <Pop at={0} y={-80}><div style={{display: 'flex', alignItems: 'center', gap: 20, background: INK, borderRadius: 99, padding: '10px 40px', direction: 'rtl'}}>
          <span style={{fontWeight: 800, fontSize: 46, color: '#fff'}}>بكرة:</span><span style={{fontWeight: 800, fontSize: 46, ...goldText}}>اليوم <span style={ltr}>{day}</span></span>
        </div></Pop>
      </At>
      {children}
      <At x={540} y={1190}><Pop at={T(at)} y={60}><div style={{fontWeight: 800, fontSize: 64, color: INK, direction: 'rtl', textAlign: 'center', lineHeight: 1.3, width: 940}}>{title}</div></Pop></At>
    </Cam>
  </AbsoluteFill>
);

// التوقيع (لايت): خريطة/كرة ذهبية ودبوس غزة وموجات بتوصل للعالم
export const SignatureLight: React.FC<{T: (s: number) => number; a: number; b: number}> = ({T, a, b}) => {
  const f = useCurrentFrame(); const reach = lerp(f, F(T(b)), F(T(b) + 0.9));
  return <AbsoluteFill>
    <PaperBG tint="#FBF0DA" />
    <At x={540} y={700}>
      <div style={{position: 'relative', width: 640, height: 640}}>
        <svg viewBox="-250 -250 500 500" width="640" height="640" style={{position: 'absolute', inset: 0}}>
          <circle r="215" fill="#fff" stroke={INK} strokeWidth="8" />
          {[-140, -70, 0, 70, 140].map((y) => <ellipse key={y} cx="0" cy={y} rx={Math.sqrt(215 * 215 - y * y)} ry={12} fill="none" stroke={GOLD} strokeWidth="3" opacity=".7" />)}
          {[0, 1, 2, 3].map((i) => <ellipse key={i} rx={215 * Math.abs(Math.cos(f / 30 + (i * Math.PI) / 4))} ry="215" fill="none" stroke={GOLD} strokeWidth="3" opacity=".7" />)}
        </svg>
        {reach > 0 ? [0, 1, 2].map((i) => { const k = (reach * 1.5 + i / 3) % 1; return <div key={i} style={{position: 'absolute', left: 365 - k * 330, top: 215 - k * 330, width: k * 660, height: k * 660, borderRadius: '50%', border: `6px solid ${GOLD_LT}`, opacity: 1 - k}} />; }) : null}
        <div style={{position: 'absolute', left: 325, top: 120}}><Pop at={T(a)} y={-120}><div style={{textAlign: 'center'}}>
          <svg width="90" height="120" viewBox="0 0 90 120"><path d="M45 115 C45 115 5 70 5 42 A40 40 0 1 1 85 42 C85 70 45 115 45 115Z" fill={GOLD_LT} stroke={INK} strokeWidth="5" /><circle cx="45" cy="42" r="15" fill={INK} /></svg>
          <div style={{fontWeight: 800, fontSize: 40, color: INK}}>غزة</div></div></Pop></div>
      </div>
    </At>
    <At x={540} y={1150}>
      <Pop at={T(a)}><div style={{fontWeight: 800, fontSize: 120, color: INK, direction: 'rtl'}}>من غزة…</div></Pop>
      <Pop at={T(b)}><div style={{fontWeight: 800, fontSize: 140, direction: 'rtl', textAlign: 'center', ...goldText, filter: 'drop-shadow(0 6px 0 #8F6A1F)'}}>للعالم</div></Pop>
    </At>
  </AbsoluteFill>;
};
