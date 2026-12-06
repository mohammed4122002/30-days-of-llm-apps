// @ts-nocheck
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_LT, INK, goldText} from './brand';
import {clamp, sp} from './EnergyReel';
import {FPS, ltr} from './voiceKit';
import {SPEED} from './signalKit';

// ════════════════════════════════════════════════════════════════════
//  عدّة القصص (لايت مود): شخصيات مرسومة بهيكل عظمي (IK للإيدين)، وجوه
//  بتعابير ورمش وكلام، أثاث ومكاتب وأجهزة، غرف، وكاميرا سينمائية.
//  كل الإحداثيات المحلية للشخصية: الأصل عند القدمين، والطول ~ 760 وحدة.
// ════════════════════════════════════════════════════════════════════

export const PAPER = '#FBF6EC';
export const CREAM = '#F3E8D2';
export const SHADE = 'rgba(70,45,10,.14)';
export const NAVY = '#1F2A44';
export const RED = '#E4572E';
export const TEAL = '#2A9D8F';
export const SKY = '#BFE3F2';
export const SKINS = ['#F3C9A5', '#E2AC82', '#C98D62', '#94603F'];
export const F = (s: number) => (s * FPS) / SPEED;   // أزمنة المشاهد بثواني التسجيل الأصلي (بتتعدّل مع تسريع الصوت)
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const lerp = (f: number, a: number, b: number, from = 0, to = 1, e = ease) => interpolate(f, [a, b], [from, to], {...clamp, easing: e});
export const spr = (f: number, at: number, d = 13, s = 170) => sp(f - at, d, s);   // at بالإطارات

// ── IK: من الكتف لهدف اليد بطولين ثابتين، والكوع للبرّا ──
const ik = (sx: number, sy: number, tx: number, ty: number, L1: number, L2: number, out: number) => {
  let dx = tx - sx, dy = ty - sy; let d = Math.hypot(dx, dy) || 1;
  const dc = Math.max(Math.abs(L1 - L2) + 2, Math.min(L1 + L2 - 0.5, d));
  dx = (dx / d) * dc; dy = (dy / d) * dc; d = dc;
  const base = Math.atan2(dy, dx); const a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const e1 = [sx + L1 * Math.cos(base + a), sy + L1 * Math.sin(base + a)]; const e2 = [sx + L1 * Math.cos(base - a), sy + L1 * Math.sin(base - a)];
  // الكوع اللي برّا الجسم (أو تحت لو متساويين)
  const pick = (e1[0] * out + e1[1] * 0.15) > (e2[0] * out + e2[1] * 0.15) ? e1 : e2;
  return {ex: pick[0], ey: pick[1], hx: sx + dx, hy: sy + dy};
};

// ── وضعيات اليدين (أهداف اليد بإحداثيات الشخصية، اليمين = +x) ──
export type PoseName = 'idle' | 'hips' | 'phone' | 'point' | 'pointUp' | 'think' | 'cheer' | 'shrug' | 'type' | 'hold' | 'facepalm' | 'wave' | 'cross' | 'present' | 'stop' | 'scratch' | 'clap' | 'fist' | 'read';
export const POSES: Record<PoseName, {L: [number, number]; R: [number, number]}> = {
  idle: {L: [-128, -292], R: [128, -292]},
  hips: {L: [-112, -336], R: [112, -336]},
  phone: {L: [-128, -292], R: [62, -606]},
  point: {L: [-128, -292], R: [300, -540]},
  pointUp: {L: [-128, -292], R: [150, -760]},
  think: {L: [-40, -420], R: [22, -548]},
  cheer: {L: [-190, -770], R: [190, -770]},
  shrug: {L: [-185, -455], R: [185, -455]},
  type: {L: [-58, -392], R: [58, -392]},
  hold: {L: [-48, -420], R: [48, -420]},
  facepalm: {L: [-128, -292], R: [12, -630]},
  wave: {L: [-128, -292], R: [205, -720]},
  cross: {L: [62, -420], R: [-62, -420]},
  present: {L: [-128, -292], R: [250, -400]},
  stop: {L: [-128, -292], R: [150, -560]},
  scratch: {L: [-128, -292], R: [70, -690]},
  clap: {L: [-8, -470], R: [8, -470]},
  fist: {L: [-128, -292], R: [150, -700]},
  read: {L: [-62, -470], R: [62, -470]},
};
type HandT = {L: [number, number]; R: [number, number]};
// تتابع وضعيات: [[ثانية محلية, وضعية], ...] → أهداف مدمجة بنعومة
export const poseAt = (f: number, keys: [number, PoseName | HandT][], dur = 9): HandT => {
  const get = (p: PoseName | HandT) => (typeof p === 'string' ? POSES[p] : p);
  let cur = get(keys[0][1]);
  for (let i = 1; i < keys.length; i++) {
    const [t, p] = keys[i]; const k = lerp(f, F(t), F(t) + dur);
    if (k <= 0) break;
    const n = get(p);
    cur = {L: [cur.L[0] + (n.L[0] - cur.L[0]) * k, cur.L[1] + (n.L[1] - cur.L[1]) * k], R: [cur.R[0] + (n.R[0] - cur.R[0]) * k, cur.R[1] + (n.R[1] - cur.R[1]) * k]};
  }
  return cur;
};
// قيمة بالزمن من مفاتيح [[ثانية, قيمة]]
export const keyAt = <T,>(f: number, keys: [number, T][]): T => { let v = keys[0][1]; for (const [t, x] of keys) if (f >= F(t)) v = x; return v; };

export type Mood = 'neutral' | 'happy' | 'grin' | 'sad' | 'angry' | 'shock' | 'think' | 'smug' | 'worried' | 'wink';
export type Hair = 'short' | 'curly' | 'hijab' | 'bald' | 'long' | 'side' | 'buzz';
export type CharP = {
  x: number; y: number; s?: number; flip?: boolean; seed?: string;
  skin?: string; hair?: Hair; hairC?: string; hijabC?: string; shirt?: string; pants?: string; jacket?: string; tie?: string;
  beard?: boolean; mustache?: boolean; glasses?: boolean; hat?: 'fedora' | 'pilot' | 'cap' | null; badge?: boolean;
  mood?: Mood; talk?: boolean; pose?: HandT; look?: number; tilt?: number; seated?: boolean; walk?: number; jump?: number;
  holdR?: React.ReactNode; holdL?: React.ReactNode; bot?: boolean; botEyes?: 'normal' | 'x' | 'happy' | 'dots' | 'heart' | 'search'; opacity?: number; shadow?: boolean;
};

const darken = (hex: string, k = 0.82) => {
  let h = hex.slice(1); if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
};

// ── الوجه ──
const Face: React.FC<{mood: Mood; talk?: boolean; seed: string; look: number; glasses?: boolean; f: number; mustache?: boolean}> = ({mood, talk, seed, look, glasses, f, mustache}) => {
  // رمش: كل ~3 ثواني بإزاحة عشوائية لكل شخصية
  const per = 95 + Math.floor(random(seed + 'b') * 40); const ph = (f + Math.floor(random(seed + 'p') * per)) % per;
  const blink = ph < 4 ? [1, 0.45, 0.1, 0.5][ph] : 1;
  const ex = look * 7; const ey = -630;
  const brow: Record<string, [number, number]> = {neutral: [0, 0], happy: [-3, 6], grin: [-4, 8], sad: [6, -14], angry: [4, 16], shock: [-14, 0], think: [-6, -10], smug: [-2, 10], worried: [4, -16], wink: [-3, 6]};
  const [by, bang] = brow[mood] ?? [0, 0];
  const closed = mood === 'grin' || mood === 'happy';
  const open = talk ? 0.25 + 0.75 * Math.abs(Math.sin(f * 0.55 + random(seed) * 3) * Math.sin(f * 0.23 + 1)) : 0;
  let mouth: React.ReactNode;
  if (talk && mood !== 'shock') mouth = <g><ellipse cx={ex * 0.6} cy={-588} rx={15} ry={3 + 11 * open} fill="#5a2318" /><ellipse cx={ex * 0.6} cy={-585 + 8 * open} rx={8} ry={3 * open} fill="#e87b6b" /></g>;
  else if (mood === 'shock') mouth = <g><ellipse cx={ex * 0.6} cy={-584} rx={14} ry={18} fill="#5a2318" /><ellipse cx={ex * 0.6} cy={-574} rx={9} ry={5} fill="#e87b6b" /></g>;
  else if (mood === 'grin') mouth = <g><path d={`M${-26 + ex * 0.6} -596 Q${ex * 0.6} -560 ${26 + ex * 0.6} -596 Z`} fill="#5a2318" /><path d={`M${-22 + ex * 0.6} -594 L${22 + ex * 0.6} -594 L${18 + ex * 0.6} -587 L${-18 + ex * 0.6} -587Z`} fill="#fff" /></g>;
  else {
    const d: Record<string, string> = {neutral: 'M-14 -590 Q0 -586 14 -590', happy: 'M-20 -594 Q0 -576 20 -594', sad: 'M-18 -580 Q0 -594 18 -580', angry: 'M-16 -582 Q0 -590 16 -582',
      think: 'M-12 -586 Q4 -592 16 -588', smug: 'M-16 -590 Q6 -584 20 -596', worried: 'M-18 -584 Q-9 -590 0 -585 Q9 -580 18 -587', wink: 'M-20 -594 Q0 -576 20 -594'};
    mouth = <path d={d[mood] ?? d.neutral} transform={`translate(${ex * 0.6},0)`} fill="none" stroke="#5a2318" strokeWidth={6} strokeLinecap="round" />;
  }
  const eye = (side: number) => {
    const x = side * 29 + ex;
    if (closed || (mood === 'wink' && side > 0)) return <path d={`M${x - 11} ${ey + 2} Q${x} ${ey - 10} ${x + 11} ${ey + 2}`} fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />;
    if (mood === 'shock') return <g><ellipse cx={x} cy={ey} rx={14} ry={16 * blink} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={x + look * 3} cy={ey + 1} r={6.5 * Math.min(1, blink * 1.5)} fill={INK} /></g>;
    return <g><ellipse cx={x} cy={ey} rx={8.5} ry={11.5 * blink} fill={INK} />{blink > 0.6 ? <circle cx={x + 3} cy={ey - 4} r={2.8} fill="#fff" /> : null}</g>;
  };
  return <g>
    {/* حواجب */}
    {[-1, 1].map((side) => <rect key={side} x={side * 29 + ex - 15} y={ey - 31 - by + (mood === 'think' && side > 0 ? -8 : 0)} width={30} height={7} rx={3.5} fill={INK}
      transform={`rotate(${side * -bang * (mood === 'think' && side < 0 ? 0.3 : 1)} ${side * 29 + ex} ${ey - 28 - by})`} />)}
    {eye(-1)}{eye(1)}
    {/* خدود */}
    <ellipse cx={-48 + ex} cy={-600} rx={13} ry={8} fill="#f08f7a" opacity={0.35} /><ellipse cx={48 + ex} cy={-600} rx={13} ry={8} fill="#f08f7a" opacity={0.35} />
    {/* أنف */}
    <path d={`M${ex * 1.1 - 2} -622 Q${ex * 1.1 + 8} -606 ${ex * 1.1 - 4} -603`} fill="none" stroke="rgba(110,60,30,.45)" strokeWidth={4} strokeLinecap="round" />
    {mustache ? <path d={`M${ex * 0.6 - 26} -596 Q${ex * 0.6} -612 ${ex * 0.6 + 26} -596 Q${ex * 0.6} -604 ${ex * 0.6 - 26} -596Z`} fill="#2b1d14" /> : null}
    {mouth}
    {glasses ? <g fill="rgba(255,255,255,.18)" stroke={INK} strokeWidth={5}><rect x={-56 + ex} y={ey - 20} width={46} height={38} rx={12} /><rect x={10 + ex} y={ey - 20} width={46} height={38} rx={12} /><path d={`M${-10 + ex} ${ey - 4} Q${ex} ${ey - 10} ${10 + ex} ${ey - 4}`} fill="none" /></g> : null}
  </g>;
};

// ── وجه البوت (شاشة) ──
const BotFace: React.FC<{eyes: string; mood: Mood; talk?: boolean; f: number; look: number}> = ({eyes, mood, talk, f, look}) => {
  const per = 110; const ph = f % per; const blink = ph < 4 ? [1, 0.4, 0.1, 0.5][ph] : 1; const ex = look * 8;
  const glow = {filter: 'drop-shadow(0 0 8px rgba(255,214,110,.9))'};
  const c = '#FFD978';
  const eye = (side: number) => {
    const x = side * 34 + ex, y = -640;
    if (eyes === 'x') return <g stroke={RED} strokeWidth={8} strokeLinecap="round"><path d={`M${x - 12} ${y - 12} L${x + 12} ${y + 12}`} /><path d={`M${x + 12} ${y - 12} L${x - 12} ${y + 12}`} /></g>;
    if (eyes === 'happy' || mood === 'happy' || mood === 'grin') return <path d={`M${x - 14} ${y + 6} Q${x} ${y - 14} ${x + 14} ${y + 6}`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />;
    if (eyes === 'heart') return <path d={`M${x} ${y + 12} C${x - 22} ${y - 4} ${x - 10} ${y - 20} ${x} ${y - 8} C${x + 10} ${y - 20} ${x + 22} ${y - 4} ${x} ${y + 12}Z`} fill="#ff6b81" />;
    if (eyes === 'dots') { const k = Math.floor(f / 6) % 3; return side < 0 ? <g>{[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 30} cy={y} r={8} fill={c} opacity={i === k ? 1 : 0.3} />)}</g> : null; }
    if (eyes === 'search') return <g><circle cx={x} cy={y} r={13} fill="none" stroke={c} strokeWidth={6} /><circle cx={x + Math.sin(f / 5) * 4} cy={y} r={5} fill={c} /></g>;
    const big = mood === 'shock' ? 1.4 : 1;
    return <rect x={x - 11 * big} y={y - 16 * big * blink} width={22 * big} height={32 * big * blink} rx={11 * big} fill={c} />;
  };
  const open = talk ? 0.3 + 0.7 * Math.abs(Math.sin(f * 0.6) * Math.sin(f * 0.21 + 1)) : 0;
  const m = talk ? <rect x={-18 + ex * 0.6} y={-598 - 6 * open} width={36} height={6 + 14 * open} rx={8} fill={c} />
    : mood === 'sad' || mood === 'worried' ? <path d={`M${-18 + ex} -588 Q${ex} -600 ${18 + ex} -588`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />
      : mood === 'shock' ? <ellipse cx={ex} cy={-592} rx={11} ry={13} fill="none" stroke={c} strokeWidth={6} />
        : <path d={`M${-20 + ex} -600 Q${ex} -584 ${20 + ex} -600`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />;
  return <g style={glow}>{eye(-1)}{eye(1)}{m}</g>;
};

// ── الشخصية ──
export const Char: React.FC<CharP> = (p) => {
  const f = useCurrentFrame();
  const {x, y, s = 1, flip, seed = 'c', skin = SKINS[1], hair = 'short', hairC = '#2b1d14', shirt = '#ffffff', pants = '#33415c', jacket, tie, beard, mustache, glasses, hat, badge,
    mood = 'neutral', talk, look = 0, tilt = 0, seated, walk = 0, jump = 0, bot, botEyes = 'normal', opacity = 1, shadow = true} = p;
  const pose = p.pose ?? POSES.idle;
  const breath = Math.sin(f / 22 + random(seed) * 6) * 2.2;
  const bob = talk ? Math.sin(f / 4.5) * 2.2 : 0;
  const wph = walk ? f * walk : 0; const step = walk ? Math.abs(Math.sin(wph)) * 10 : 0;
  const lift = -jump - step;
  const SH = [-92, -505]; const SR = [92, -505]; const L1 = 118, L2 = 112;
  const aL = ik(SH[0], SH[1] + breath, pose.L[0], pose.L[1], L1, L2, -1); const aR = ik(SR[0], SR[1] + breath, pose.R[0], pose.R[1], L1, L2, 1);
  const sleeve = bot ? '#F7F1E3' : jacket ?? shirt; const hand = bot ? '#E9DFC8' : skin;
  const arm = (a: any, sx: number, sy: number, held: React.ReactNode) => <g>
    <path d={`M${sx} ${sy + breath} L${a.ex} ${a.ey} L${a.hx} ${a.hy}`} fill="none" stroke={darken(sleeve, 0.9)} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${sx} ${sy + breath} L${a.ex} ${a.ey} L${a.hx} ${a.hy}`} fill="none" stroke={sleeve} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
    {bot ? <circle cx={a.ex} cy={a.ey} r={14} fill={GOLD_LT} /> : null}
    <circle cx={a.hx} cy={a.hy} r={24} fill={hand} stroke={darken(hand, 0.85)} strokeWidth={3} />
    {held ? <g transform={`translate(${a.hx},${a.hy})`}>{held}</g> : null}
  </g>;
  const headRot = tilt + (talk ? Math.sin(f / 7) * 2 : 0);
  const legs = seated ? null : <g>
    {[-1, 1].map((side) => {
      const ang = walk ? Math.sin(wph + (side > 0 ? Math.PI : 0)) * 22 : 0;
      return <g key={side} transform={`rotate(${ang} ${side * 40} -280)`}>
        <rect x={side * 40 - 26} y={-290} width={52} height={270} rx={24} fill={bot ? '#E9DFC8' : pants} />
        <ellipse cx={side * 40 + side * 10} cy={-16} rx={42} ry={20} fill={bot ? GOLD : INK} />
      </g>;
    })}
  </g>;
  const torso = bot
    ? <g><rect x={-102} y={-528} width={204} height={250} rx={70} fill="#F7F1E3" stroke="#E2D4B4" strokeWidth={4} />
      <path d="M-102 -400 Q0 -380 102 -400 L102 -340 Q102 -278 40 -278 L-40 -278 Q-102 -278 -102 -340Z" fill="rgba(140,100,30,.08)" />
      <circle cx={0} cy={-430} r={30} fill={INK} /><circle cx={0} cy={-430} r={18} fill={GOLD_LT} opacity={0.65 + 0.35 * Math.sin(f / 8)} style={{filter: 'drop-shadow(0 0 10px #FFD978)'}} /></g>
    : <g>
      <path d="M-98 -500 Q-100 -528 -62 -530 L62 -530 Q100 -528 98 -500 L108 -282 Q0 -270 -108 -282 Z" fill={shirt} />
      {jacket ? <g fill={jacket}><path d="M-98 -500 Q-100 -528 -62 -530 L-22 -530 L-6 -282 L-108 -282Z" /><path d="M98 -500 Q100 -528 62 -530 L22 -530 L6 -282 L108 -282Z" />
        <path d="M-22 -530 L-44 -470 L-12 -440Z" fill={darken(jacket, 0.8)} /><path d="M22 -530 L44 -470 L12 -440Z" fill={darken(jacket, 0.8)} /></g> : null}
      <path d="M-26 -532 L0 -500 L26 -532 L14 -538 L0 -520 L-14 -538Z" fill={jacket || tie ? '#fff' : darken(shirt, 0.9)} />
      {tie ? <path d="M-11 -512 L11 -512 L16 -380 L0 -360 L-16 -380Z" fill={tie} /> : null}
      <path d="M60 -528 Q100 -526 98 -500 L108 -282 Q70 -276 52 -278Z" fill="rgba(0,0,0,.07)" />
      {badge ? <g><path d="M-30 -528 L-50 -420 M30 -528 L-30 -420" stroke={GOLD} strokeWidth={5} fill="none" /><rect x={-70} y={-425} width={46} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={3} /><rect x={-62} y={-412} width={30} height={14} rx={3} fill={GOLD_LT} /></g> : null}
    </g>;
  const headC = -630;
  const hairBack = !bot && hair === 'long' ? <path d="M-92 -650 Q-100 -520 -70 -490 L70 -490 Q100 -520 92 -650 Q90 -730 0 -735 Q-90 -730 -92 -650Z" fill={hairC} /> : null;
  const hijabBack = !bot && hair === 'hijab' ? <path d="M-100 -640 Q-104 -740 0 -742 Q104 -740 100 -640 Q104 -560 120 -520 Q60 -500 0 -502 Q-60 -500 -120 -520 Q-104 -560 -100 -640Z" fill={p.hijabC ?? '#8E6C8A'} /> : null;
  const head = bot
    ? <g>
      <line x1={0} y1={-735} x2={0} y2={-780} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-785} r={13} fill={GOLD_LT} style={{filter: `drop-shadow(0 0 ${6 + 6 * Math.sin(f / 6)}px #FFD978)`}} />
      <rect x={-112} y={-735} width={224} height={190} rx={60} fill="#F7F1E3" stroke="#E2D4B4" strokeWidth={4} />
      <rect x={-92} y={-715} width={184} height={150} rx={44} fill={INK} />
      <rect x={-92} y={-715} width={184} height={50} rx={30} fill="rgba(255,255,255,.06)" />
      <rect x={-124} y={-665} width={16} height={56} rx={8} fill={GOLD} /><rect x={108} y={-665} width={16} height={56} rx={8} fill={GOLD} />
      <BotFace eyes={botEyes} mood={mood} talk={talk} f={f} look={look} />
    </g>
    : <g>
      {hair !== 'hijab' ? <><circle cx={-77} cy={headC + 4} r={16} fill={skin} /><circle cx={77} cy={headC + 4} r={16} fill={skin} /></> : null}
      {hair === 'hijab' ? <ellipse cx={0} cy={headC + 8} rx={66} ry={78} fill={skin} /> : <ellipse cx={0} cy={headC} rx={78} ry={84} fill={skin} />}
      <path d={`M40 ${headC - 70} Q90 ${headC} 40 ${headC + 76} Q70 ${headC} 40 ${headC - 70}Z`} fill="rgba(0,0,0,.05)" />
      {beard ? <path d={`M-76 ${headC - 10} Q-78 ${headC + 92} 0 ${headC + 100} Q78 ${headC + 92} 76 ${headC - 10} Q70 ${headC + 40} 40 ${headC + 38} Q0 ${headC + 22} -40 ${headC + 38} Q-70 ${headC + 40} -76 ${headC - 10}Z`} fill={hairC} /> : null}
      <Face mood={mood} talk={talk} seed={seed} look={look} glasses={glasses} f={f} mustache={mustache || beard} />
      {hair === 'short' ? <path d={`M-80 ${headC + 4} Q-90 ${headC - 96} 0 ${headC - 96} Q92 ${headC - 96} 80 ${headC + 4} Q76 ${headC - 46} 40 ${headC - 56} Q-20 ${headC - 40} -60 ${headC - 52} Q-74 ${headC - 30} -80 ${headC + 4}Z`} fill={hairC} /> : null}
      {hair === 'side' ? <path d={`M-82 ${headC + 6} Q-92 ${headC - 100} 6 ${headC - 98} Q94 ${headC - 92} 82 ${headC + 2} Q74 ${headC - 52} 30 ${headC - 62} Q-40 ${headC - 70} -66 ${headC - 30} Q-76 ${headC - 14} -82 ${headC + 6}Z`} fill={hairC} /> : null}
      {hair === 'buzz' ? <path d={`M-78 ${headC - 6} Q-84 ${headC - 92} 0 ${headC - 90} Q84 ${headC - 92} 78 ${headC - 6} Q70 ${headC - 50} 0 ${headC - 60} Q-70 ${headC - 50} -78 ${headC - 6}Z`} fill={hairC} opacity={0.9} /> : null}
      {hair === 'curly' ? <g fill={hairC}>{[[-62, -62], [-30, -84], [8, -92], [44, -82], [70, -56], [-78, -24], [80, -24], [-10, -70], [30, -64]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={headC + cy} r={34} />)}</g> : null}
      {hair === 'bald' ? <g fill={hairC}><path d={`M-80 ${headC + 6} Q-86 ${headC - 30} -66 ${headC - 46} Q-70 ${headC - 10} -64 ${headC + 8}Z`} /><path d={`M80 ${headC + 6} Q86 ${headC - 30} 66 ${headC - 46} Q70 ${headC - 10} 64 ${headC + 8}Z`} /></g> : null}
      {hair === 'long' ? <path d={`M-80 ${headC + 10} Q-92 ${headC - 100} 0 ${headC - 98} Q92 ${headC - 100} 80 ${headC + 10} Q60 ${headC - 60} 0 ${headC - 66} Q-50 ${headC - 50} -80 ${headC + 10}Z`} fill={hairC} /> : null}
      {hair === 'hijab' ? <path d={`M-70 ${headC - 10} Q-74 ${headC - 96} 0 ${headC - 98} Q74 ${headC - 96} 70 ${headC - 10} Q60 ${headC - 70} 0 ${headC - 72} Q-60 ${headC - 70} -70 ${headC - 10}Z`} fill={darken(p.hijabC ?? '#8E6C8A', 0.85)} /> : null}
      {hat === 'fedora' ? <g><ellipse cx={0} cy={headC - 64} rx={128} ry={22} fill="#5b4632" /><path d={`M-72 ${headC - 66} Q-70 ${headC - 150} 0 ${headC - 148} Q70 ${headC - 150} 72 ${headC - 66}Z`} fill="#6e5640" /><rect x={-72} y={headC - 92} width={144} height={20} fill={INK} /></g> : null}
      {hat === 'pilot' ? <g><path d={`M-90 ${headC - 60} Q0 ${headC - 150} 90 ${headC - 60}Z`} fill={NAVY} /><rect x={-90} y={headC - 66} width={180} height={18} rx={8} fill={INK} /><circle cx={0} cy={headC - 96} r={14} fill={GOLD_LT} /></g> : null}
      {hat === 'cap' ? <g><path d={`M-82 ${headC - 50} Q-80 ${headC - 112} 0 ${headC - 112} Q80 ${headC - 112} 82 ${headC - 50}Z`} fill={RED} /><path d={`M30 ${headC - 54} Q120 ${headC - 60} 150 ${headC - 40} L82 ${headC - 46}Z`} fill={darken(RED, 0.8)} /></g> : null}
    </g>;
  return <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`} opacity={opacity}>
    {shadow ? <ellipse cx={0} cy={0} rx={150 - step} ry={22} fill={SHADE} /> : null}
    <g transform={`translate(0,${lift})`}>
      {legs}
      <g transform={`translate(0,${breath * 0.5})`}>
        {hijabBack}
        {torso}
        <rect x={-24} y={-560} width={48} height={40} fill={bot ? INK : darken(skin, 0.9)} />
        <g transform={`translate(0,${breath + bob}) rotate(${headRot} 0 -560)`}>{hairBack}{head}</g>
      </g>
      {arm(aL, SH[0], SH[1], p.holdL)}
      {arm(aR, SR[0], SR[1], p.holdR)}
    </g>
  </g>;
};

// ════════════════ الأثاث والأجهزة (SVG) ════════════════
export const Desk: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; front?: boolean}> = ({x, y, w = 620, h = 300, c = '#C99A62', front = true}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={4} rx={w * 0.55} ry={22} fill={SHADE} />
    <rect x={-w / 2 + 30} y={-h} width={26} height={h} fill={darken(c, 0.7)} /><rect x={w / 2 - 56} y={-h} width={26} height={h} fill={darken(c, 0.7)} />
    {front ? <rect x={-w / 2 + 20} y={-h + 20} width={w - 40} height={h * 0.62} rx={10} fill={darken(c, 0.88)} /> : null}
    {front ? <rect x={-w / 2 + 20} y={-h + 20} width={w - 40} height={14} fill="rgba(0,0,0,.1)" /> : null}
    <rect x={-w / 2} y={-h - 6} width={w} height={30} rx={10} fill={c} /><rect x={-w / 2} y={-h - 6} width={w} height={9} rx={5} fill="rgba(255,255,255,.35)" />
  </g>
);
export const Chair: React.FC<{x: number; y: number; c?: string; s?: number}> = ({x, y, c = NAVY, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-8} y={-230} width={16} height={200} fill="#555" /><path d="M-90 -8 L90 -8" stroke="#555" strokeWidth={12} strokeLinecap="round" /><circle cx={-90} cy={-4} r={9} fill={INK} /><circle cx={90} cy={-4} r={9} fill={INK} />
    <rect x={-110} y={-620} width={220} height={330} rx={60} fill={c} /><rect x={-90} y={-600} width={180} height={140} rx={50} fill="rgba(255,255,255,.08)" />
    <rect x={-120} y={-270} width={240} height={50} rx={24} fill={darken(c, 0.85)} />
  </g>
);
export const Laptop: React.FC<{x: number; y: number; s?: number; screen?: React.ReactNode; open?: number; flip?: boolean; c?: string}> = ({x, y, s = 1, screen, open = 1, flip, c = '#D8DCE3'}) => (
  <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <g transform={`scale(1,${Math.max(0.02, open)})`} style={{transformOrigin: '0 0'}}>
      <rect x={-150} y={-200} width={300} height={196} rx={14} fill="#2b2f36" />
      <rect x={-138} y={-188} width={276} height={172} rx={6} fill="#0f141c" />
      {screen ? <foreignObject x={-138} y={-188} width={276} height={172}><div style={{width: 276, height: 172, overflow: 'hidden', fontFamily: 'Cairo', transform: flip ? 'scaleX(-1)' : undefined}}>{screen}</div></foreignObject> : null}
    </g>
    <path d="M-175 -4 L175 -4 L190 12 L-190 12Z" fill={c} /><rect x={-40} y={-4} width={80} height={6} rx={3} fill="rgba(0,0,0,.15)" />
  </g>
);
export const Monitor: React.FC<{x: number; y: number; s?: number; w?: number; h?: number; screen?: React.ReactNode}> = ({x, y, s = 1, w = 420, h = 270, screen}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-20} width={120} height={18} rx={8} fill="#3a3f47" /><rect x={-14} y={-90} width={28} height={74} fill="#4a5059" />
    <rect x={-w / 2} y={-h - 90} width={w} height={h} rx={18} fill="#22262d" />
    <rect x={-w / 2 + 12} y={-h - 78} width={w - 24} height={h - 24} rx={8} fill="#F8F5EE" />
    {screen ? <foreignObject x={-w / 2 + 12} y={-h - 78} width={w - 24} height={h - 24}><div style={{width: w - 24, height: h - 24, overflow: 'hidden', fontFamily: 'Cairo'}}>{screen}</div></foreignObject> : null}
  </g>
);
// جوال ذكي (بإيد أو لحاله)، والشاشة HTML
export const Phone: React.FC<{x?: number; y?: number; s?: number; rot?: number; screen?: React.ReactNode; ring?: boolean; c?: string}> = ({x = 0, y = 0, s = 1, rot = 0, screen, ring, c = INK}) => {
  const f = useCurrentFrame(); const sh = ring ? Math.sin(f * 2.2) * 7 : 0;
  return <g transform={`translate(${x},${y}) rotate(${rot + sh}) scale(${s})`}>
    <rect x={-48} y={-90} width={96} height={180} rx={18} fill={c} />
    <rect x={-42} y={-80} width={84} height={160} rx={10} fill="#F8F5EE" />
    {screen ? <foreignObject x={-42} y={-80} width={84} height={160}><div style={{width: 84, height: 160, overflow: 'hidden', fontFamily: 'Cairo'}}>{screen}</div></foreignObject> : null}
    <rect x={-14} y={-86} width={28} height={5} rx={3} fill="#333" />
    {ring ? <g stroke={GOLD} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 2)}><path d="M60 -60 Q80 -40 60 -20" /><path d="M75 -75 Q105 -40 75 -5" /><path d="M-60 -60 Q-80 -40 -60 -20" /><path d="M-75 -75 Q-105 -40 -75 -5" /></g> : null}
  </g>;
};
// تلفون مكتب أرضي بسماعة بترن
export const DeskPhone: React.FC<{x: number; y: number; s?: number; ring?: boolean; lifted?: boolean}> = ({x, y, s = 1, ring, lifted}) => {
  const f = useCurrentFrame(); const sh = ring ? Math.sin(f * 2.5) * 6 : 0;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-90 0 L90 0 L70 -70 L-70 -70Z" fill={RED} /><rect x={-50} y={-60} width={100} height={40} rx={6} fill="rgba(255,255,255,.25)" />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={r + '' + c} cx={-30 + c * 30} cy={-50 + r * 13} r={4.5} fill="#fff" />))}
    {!lifted ? <g transform={`translate(0,${-80 + (ring ? -Math.abs(Math.sin(f * 1.3)) * 10 : 0)}) rotate(${sh})`}><path d="M-100 0 Q-100 -30 -70 -30 L70 -30 Q100 -30 100 0 L70 6 L50 -10 L-50 -10 L-70 6Z" fill={darken(RED, 0.8)} /></g> : null}
    {ring ? <g stroke={GOLD} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 3))}><path d="M115 -110 Q140 -80 115 -50" /><path d="M135 -130 Q175 -80 135 -30" /><path d="M-115 -110 Q-140 -80 -115 -50" /><path d="M-135 -130 Q-175 -80 -135 -30" /></g> : null}
  </g>;
};
export const Handset: React.FC<{s?: number}> = ({s = 1}) => (<g transform={`scale(${s}) rotate(-60)`}><path d="M-80 0 Q-80 -24 -56 -24 L56 -24 Q80 -24 80 0 L56 6 L40 -8 L-40 -8 L-56 6Z" fill={darken(RED, 0.8)} /></g>);
export const Mug: React.FC<{x: number; y: number; s?: number; steam?: boolean; c?: string}> = ({x, y, s = 1, steam = true, c = '#fff'}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-30} y={-70} width={60} height={70} rx={12} fill={c} stroke="#e0d6c2" strokeWidth={3} /><path d="M30 -55 Q56 -50 52 -30 Q50 -14 30 -16" fill="none" stroke={c === '#fff' ? '#e0d6c2' : c} strokeWidth={10} />
    <rect x={-30} y={-48} width={60} height={14} fill={GOLD_LT} />
    {steam ? [0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -80 q10 -20 0 -40 q-10 -20 0 -40`} fill="none" stroke="rgba(150,130,100,.35)" strokeWidth={6} strokeLinecap="round" transform={`translate(${Math.sin(f / 10 + i) * 5},${-((f * 0.8 + i * 20) % 30)})`} opacity={0.7} />) : null}
  </g>;
};
export const Plant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 30) * 3;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`rotate(${sw} 0 -110)`} fill="#4E9F6B">
      {[[-60, -230, -30], [60, -240, 30], [-20, -280, -8], [30, -200, 20], [-70, -170, -50], [70, -160, 50]].map(([lx, ly, r], i) => <ellipse key={i} cx={lx} cy={ly} rx={26} ry={70} transform={`rotate(${r} ${lx} ${ly})`} fill={i % 2 ? '#3E8A5A' : '#5BB37A'} />)}
    </g>
    <path d="M-70 -120 L70 -120 L55 0 L-55 0Z" fill="#E07A5F" /><rect x={-78} y={-130} width={156} height={26} rx={8} fill="#C9654C" />
  </g>;
};
export const WallClock: React.FC<{x: number; y: number; s?: number; speed?: number}> = ({x, y, s = 1, speed = 1}) => {
  const f = useCurrentFrame(); const m = f * 6 * speed; const h = m / 12;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={78} fill="#fff" stroke={INK} strokeWidth={10} />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-66} width={6} height={12} fill={INK} transform={`rotate(${i * 30})`} />)}
    <rect x={-4} y={-40} width={8} height={44} rx={4} fill={INK} transform={`rotate(${h})`} /><rect x={-3} y={-58} width={6} height={62} rx={3} fill={RED} transform={`rotate(${m})`} /><circle r={8} fill={GOLD} />
  </g>;
};
export const WindowCity: React.FC<{x: number; y: number; w?: number; h?: number; night?: boolean}> = ({x, y, w = 360, h = 300, night}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2 - 14} y={-14} width={w + 28} height={h + 28} rx={12} fill="#fff" />
    <rect x={-w / 2} y={0} width={w} height={h} fill={night ? '#22304d' : '#CFEAF5'} />
    <circle cx={w / 2 - 70} cy={70} r={34} fill={night ? '#F4E7C2' : '#FFE29A'} />
    {[[-150, 120], [-100, 170], [-40, 90], [20, 150], [80, 110], [130, 180]].map(([bx, bh], i) => bx + 50 < w / 2 ? <rect key={i} x={bx} y={h - bh} width={56} height={bh} fill={night ? '#34446a' : i % 2 ? '#A7C7D6' : '#93B7C8'} /> : null)}
    <rect x={-6} y={0} width={12} height={h} fill="#fff" /><rect x={-w / 2} y={h / 2 - 6} width={w} height={12} fill="#fff" />
  </g>
);
export const Shelf: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 320}) => (
  <g transform={`translate(${x},${y})`}>
    {[['#E07A5F', 26, 90], ['#3D5A80', 22, 110], [GOLD, 30, 96], ['#81B29A', 24, 104], ['#F2CC8F', 26, 88], ['#3D405B', 20, 112]].map(([c, bw, bh], i, arr) => {
      const bx = -w / 2 + 20 + arr.slice(0, i).reduce((a, b) => a + (b[1] as number) + 6, 0);
      return <rect key={i} x={bx} y={-(bh as number)} width={bw as number} height={bh as number} rx={4} fill={c as string} />;
    })}
    <rect x={-w / 2} y={0} width={w} height={16} rx={4} fill="#B08458" />
  </g>
);
// خزانة ملفات بأدراج (الأرشيف)
export const Cabinet: React.FC<{x: number; y: number; s?: number; open?: number; labels?: string[]; c?: string}> = ({x, y, s = 1, open = 0, labels = ['A–F', 'G–M', 'N–Z'], c = '#9AA5B1'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={130} ry={16} fill={SHADE} />
    <rect x={-110} y={-480} width={220} height={480} rx={12} fill={c} />
    {labels.map((l, i) => {
      const dy = -460 + i * 155; const o = i === 1 ? open : 0;
      return <g key={i}>
        <rect x={-96} y={dy} width={192} height={140} rx={8} fill={darken(c, 0.9)} />
        <g transform={`translate(0,${o * 40}) scale(${1 + o * 0.12})`}>
          <rect x={-96} y={dy} width={192} height={140} rx={8} fill={o ? '#c4ccd4' : '#b6c0ca'} />
          {o ? [0, 1, 2, 3].map((k) => <rect key={k} x={-80 + k * 40} y={dy - 30} width={30} height={46} rx={3} fill={k % 2 ? '#F4E3B5' : '#fff'} stroke="#d4c49a" strokeWidth={2} />) : null}
          <rect x={-36} y={dy + 30} width={72} height={34} rx={4} fill="#fff" /><foreignObject x={-36} y={dy + 30} width={72} height={34}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 20, textAlign: 'center', lineHeight: '34px', color: INK, ...ltr}}>{l}</div></foreignObject>
          <rect x={-30} y={dy + 86} width={60} height={14} rx={7} fill="#6b7682" />
        </g>
      </g>;
    })}
  </g>
);
export const Paper: React.FC<{x?: number; y?: number; s?: number; rot?: number; lines?: number; title?: string; stamp?: string; stampAt?: number; w?: number; h?: number; hl?: number}> = ({x = 0, y = 0, s = 1, rot = 0, lines = 6, title, stamp, stampAt = 0, w = 220, h = 290, hl = -1}) => {
  const f = useCurrentFrame(); const k = stamp ? spr(f, stampAt, 9, 260) : 0;
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={10} fill="rgba(0,0,0,.12)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#fff" stroke="#e4d9c2" strokeWidth={3} />
    {title ? <foreignObject x={-w / 2 + 14} y={-h / 2 + 12} width={w - 28} height={50}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 24, color: INK, direction: 'rtl', textAlign: 'center', whiteSpace: 'nowrap'}}>{title}</div></foreignObject> : null}
    {Array.from({length: lines}).map((_, i) => <rect key={i} x={-w / 2 + 22} y={-h / 2 + (title ? 74 : 30) + i * 32} width={(w - 44) * (i === lines - 1 ? 0.6 : 0.95 - (i % 3) * 0.1)} height={10} rx={5} fill={i === hl ? GOLD_LT : '#d9d0bf'} />)}
    {stamp && k > 0.01 ? <g transform={`translate(${w / 2 - 60},${h / 2 - 60}) rotate(-14) scale(${2.4 - 1.4 * Math.min(1, k)})`} opacity={Math.min(1, k * 2)}>
      <rect x={-70} y={-30} width={140} height={60} rx={10} fill="none" stroke={stamp.startsWith('!') ? RED : '#2f8f4e'} strokeWidth={6} />
      <foreignObject x={-70} y={-30} width={140} height={60}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, lineHeight: '60px', textAlign: 'center', color: stamp.startsWith('!') ? RED : '#2f8f4e', direction: 'rtl', whiteSpace: 'nowrap'}}>{stamp.replace('!', '')}</div></foreignObject>
    </g> : null}
  </g>;
};
export const Magnifier: React.FC<{s?: number; rot?: number}> = ({s = 1, rot = -30}) => (
  <g transform={`scale(${s}) rotate(${rot})`}><rect x={-10} y={0} width={20} height={110} rx={9} fill="#6e4b2a" /><circle cx={0} cy={-50} r={52} fill="rgba(200,235,255,.45)" stroke={GOLD} strokeWidth={14} /><path d="M-24 -70 Q-10 -84 6 -82" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
);
export const Folder: React.FC<{x?: number; y?: number; s?: number; rot?: number; label?: string; c?: string}> = ({x = 0, y = 0, s = 1, rot = 0, label, c = '#E8C066'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-120 -80 L-40 -80 L-20 -100 L120 -100 L120 80 L-120 80Z" fill={darken(c, 0.85)} /><rect x={-120} y={-70} width={240} height={150} rx={8} fill={c} />
    {label ? <foreignObject x={-110} y={-30} width={220} height={60}><div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 32, textAlign: 'center', color: INK, whiteSpace: 'nowrap', ...ltr}}>{label}</div></foreignObject> : null}
  </g>
);
export const Cloud: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill="#fff"><ellipse cx={0} cy={0} rx={120} ry={44} /><circle cx={-50} cy={-20} r={50} /><circle cx={20} cy={-40} r={62} /><circle cx={70} cy={-10} r={40} /></g>
);
// طيارة جانبية كبيرة
export const Plane: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60 -20 L-160 -150 L-110 -150 L40 -24Z" fill="#c9d2dc" />
    <path d="M-380 0 Q-380 -46 -300 -50 L300 -50 Q400 -46 420 0 Q400 40 300 44 L-300 44 Q-380 40 -380 0Z" fill="#fff" stroke="#d8dee6" strokeWidth={4} />
    <path d="M-330 -48 L-400 -170 L-340 -170 L-250 -48Z" fill={GOLD} /><rect x={-300} y={6} width={680} height={10} fill={GOLD_LT} />
    {Array.from({length: 11}).map((_, i) => <rect key={i} x={-220 + i * 46} y={-28} width={24} height={22} rx={8} fill="#9cc5dd" />)}
    <path d="M330 -40 Q390 -34 404 -8 L340 -8Z" fill="#3b4a5a" />
    <path d="M-40 12 L-150 150 L-96 150 L60 20Z" fill="#b5c0cc" />
    <rect x={-20} y={26} width={110} height={34} rx={17} fill="#c9d2dc" />
  </g>
);
// الصندوق الأسود (لونه برتقالي بالحقيقة)
export const BlackBox: React.FC<{x?: number; y?: number; s?: number; rot?: number; open?: number; glow?: boolean}> = ({x = 0, y = 0, s = 1, rot = 0, open = 0, glow}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} style={glow ? {filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(f / 6)}px rgba(255,170,60,.8))`} : undefined}>
    <ellipse cx={0} cy={120} rx={180} ry={20} fill={SHADE} />
    <rect x={-150} y={-100} width={300} height={210} rx={18} fill="#F28C28" />
    <rect x={-150} y={-100} width={300} height={34} rx={14} fill="#D9731A" />
    {[...Array(7)].map((_, i) => <path key={i} d={`M${-150 + i * 46} 70 L${-126 + i * 46} 70 L${-150 + i * 46 + 46} 108 L${-174 + i * 46 + 46} 108Z`} fill={INK} opacity={0.85} />)}
    <foreignObject x={-140} y={-56} width={280} height={110}><div style={{fontFamily: 'Cairo', fontWeight: 800, color: INK, textAlign: 'center', lineHeight: 1.1, ...ltr}}><div style={{fontSize: 30}}>FLIGHT RECORDER</div><div style={{fontSize: 20, marginTop: 8}}>DO NOT OPEN</div></div></foreignObject>
    {open > 0 ? <g transform={`translate(0,-100) rotate(${-open * 35} -150 0)`}><rect x={-150} y={-24} width={300} height={30} rx={10} fill="#D9731A" /></g> : null}
  </g>;
};
export const Trophy: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-60 -160 L60 -160 Q60 -60 0 -50 Q-60 -60 -60 -160Z" fill={GOLD_LT} /><path d="M-60 -150 Q-100 -150 -90 -110 Q-80 -86 -50 -90" fill="none" stroke={GOLD} strokeWidth={10} /><path d="M60 -150 Q100 -150 90 -110 Q80 -86 50 -90" fill="none" stroke={GOLD} strokeWidth={10} /><rect x={-10} y={-52} width={20} height={30} fill={GOLD} /><rect x={-44} y={-24} width={88} height={24} rx={6} fill={INK} /></g>
);

// ════════════════ غرف وخلفيات (لايت) ════════════════
export type RoomP = {wall?: string; floor?: string; pattern?: 'dots' | 'stripes' | 'none'; horizon?: number; children?: React.ReactNode; id?: string};
export const RoomG: React.FC<RoomP> = ({wall = '#F6EBD6', floor = '#E2C9A0', pattern = 'dots', horizon = 1280, children, id = 'r'}) => (
  <g>
    <defs>
      <pattern id={id + 'dots'} width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill="rgba(160,120,50,.10)" /></pattern>
      <pattern id={id + 'str'} width="80" height="80" patternUnits="userSpaceOnUse"><rect width="40" height="80" fill="rgba(160,120,50,.05)" /></pattern>
      <linearGradient id={id + 'fl'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={darken(floor, 0.92)} /><stop offset="1" stopColor={floor} /></linearGradient>
      <radialGradient id={id + 'vig'} cx="0.5" cy="0.42" r="0.75"><stop offset="0.55" stopColor="rgba(0,0,0,0)" /><stop offset="1" stopColor="rgba(90,60,20,.18)" /></radialGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={horizon + 400} fill={wall} />
    {pattern !== 'none' ? <rect x={-400} y={-400} width={1880} height={horizon + 400} fill={`url(#${id}${pattern === 'dots' ? 'dots' : 'str'})`} /> : null}
    <rect x={-400} y={horizon} width={1880} height={2400 - horizon} fill={`url(#${id}fl)`} />
    {Array.from({length: 13}).map((_, i) => <line key={i} x1={540 + (i - 6) * 60} y1={horizon} x2={540 + (i - 6) * 420} y2={2400} stroke="rgba(120,80,30,.12)" strokeWidth={3} />)}
    <rect x={-400} y={horizon - 18} width={1880} height={22} fill="#fff" opacity={0.85} />
    {children}
  </g>
);
export const Room: React.FC<RoomP & {vignette?: boolean}> = ({vignette = true, ...p}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <defs><radialGradient id="rvig" cx="0.5" cy="0.42" r="0.75"><stop offset="0.55" stopColor="rgba(0,0,0,0)" /><stop offset="1" stopColor="rgba(90,60,20,.18)" /></radialGradient></defs>
    <RoomG {...p} />
    {vignette ? <rect width={1080} height={1920} fill="url(#rvig)" /> : null}
  </svg>
);
// لوحة كوميكس: إطار حبر وظل ذهبي، وجواها مشهد SVG (viewBox بإحداثيات 1080×1920)
export const Panel: React.FC<{x: number; y: number; w: number; h: number; vb: [number, number, number, number]; rot?: number; children: React.ReactNode; html?: React.ReactNode; label?: string}> = ({x, y, w, h, vb, rot = 0, children, html, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, borderRadius: 26, overflow: 'hidden', border: `7px solid ${INK}`, boxShadow: `14px 16px 0 ${GOLD_LT}, 0 30px 60px rgba(60,40,10,.25)`, background: '#fff'}}>
    <svg width={w} height={h} viewBox={vb.join(' ')} preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0}}>{children}</svg>
    {html}
    {label ? <div style={{position: 'absolute', top: 14, right: 16, background: INK, color: GOLD_LT, fontWeight: 800, fontSize: 30, padding: '4px 20px', borderRadius: 14, direction: 'rtl'}}>{label}</div> : null}
  </div>
);
// خلفية ورق مع شعاع ذهبي (لمشاهد النص/الرسالة الذهبية)
export const PaperBG: React.FC<{tint?: string; rays?: boolean}> = ({tint = '#FBF3E2', rays = true}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #FFFDF7 0%, ${tint} 60%, ${darken(tint, 0.93)} 100%)`}}>
    {rays ? <AbsoluteFill style={{opacity: 0.5, background: `repeating-conic-gradient(from ${f * 0.25}deg at 50% 40%, rgba(232,192,102,.20) 0deg 8deg, transparent 8deg 22deg)`, maskImage: 'radial-gradient(circle at 50% 40%, #000 0%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle at 50% 40%, #000 0%, transparent 70%)'}} /> : null}
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(150,110,40,.10) 2px, transparent 2px)', backgroundSize: '44px 44px'}} />
  </AbsoluteFill>;
};

// ── كاميرا: مفاتيح [ثانية محلية, زووم, x, y] مع ارتجاج يد خفيف ──
export const Cam: React.FC<{keys: [number, number, number, number][]; children: React.ReactNode; hand?: number; origin?: string}> = ({keys, children, hand = 1, origin = '50% 50%'}) => {
  const f = useCurrentFrame();
  let z = keys[0][1], x = keys[0][2], y = keys[0][3];
  for (let i = 1; i < keys.length; i++) {
    const [t, kz, kx, ky] = keys[i]; const [pt] = keys[i - 1];
    const k = lerp(f, F(pt), F(t), 0, 1, Easing.bezier(0.6, 0, 0.25, 1));
    if (f >= F(pt)) { z = keys[i - 1][1] + (kz - keys[i - 1][1]) * k; x = keys[i - 1][2] + (kx - keys[i - 1][2]) * k; y = keys[i - 1][3] + (ky - keys[i - 1][3]) * k; }
  }
  const hx = Math.sin(f / 37) * 6 * hand + Math.sin(f / 13) * 1.5 * hand, hy = Math.cos(f / 43) * 5 * hand;
  return <AbsoluteFill style={{transform: `translate(${-x + hx}px,${-y + hy}px) scale(${z})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

// ── عناصر نصية (HTML) ──
// بطاقة مصطلح إنجليزي: الاختصار كبير + الاسم الكامل
export const Term: React.FC<{t: string; full?: string; ar?: string; size?: number; dark?: boolean}> = ({t, full, ar, size = 96, dark = true}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: dark ? INK : '#fff', borderRadius: 30, padding: `${size * 0.16}px ${size * 0.45}px ${size * 0.2}px`, border: `5px solid ${GOLD_LT}`, boxShadow: `10px 12px 0 ${GOLD}, 0 30px 60px rgba(60,40,10,.25)`}}>
    <div style={{fontWeight: 800, fontSize: size, lineHeight: 1.1, whiteSpace: 'nowrap', ...(dark ? goldText : {color: INK}), ...ltr}}>{t}</div>
    {full ? <div style={{fontWeight: 800, fontSize: size * 0.3, color: dark ? '#efe6d0' : '#6b5a3a', marginTop: 6, whiteSpace: 'nowrap', ...ltr}}>{full}</div> : null}
    {ar ? <div style={{fontWeight: 800, fontSize: size * 0.32, color: dark ? GOLD_LT : GOLD, marginTop: 4, direction: 'rtl', whiteSpace: 'nowrap'}}>{ar}</div> : null}
  </div>
);
// ملصق (ستيكر) أبيض بإطار حبر وظل ذهبي
export const Sticker: React.FC<{children: React.ReactNode; size?: number; rot?: number; bg?: string; color?: string; style?: React.CSSProperties}> = ({children, size = 56, rot = -3, bg = '#fff', color = INK, style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontWeight: 800, fontSize: size, padding: `${size * 0.18}px ${size * 0.6}px`, borderRadius: size * 0.4, background: bg, color, border: `5px solid ${INK}`, boxShadow: `8px 9px 0 ${GOLD_LT}`, direction: 'rtl', whiteSpace: 'nowrap', transform: `rotate(${rot}deg)`, ...style}}>{children}</div>
);
// فقاعة كلام فوق شخصية (HTML بإحداثيات الشاشة)
export const Say: React.FC<{x: number; y: number; at: number; until?: number; children: React.ReactNode; tail?: 'left' | 'right' | 'down'; size?: number; w?: number; bg?: string; color?: string; think?: boolean}> = ({x, y, at, until = 9999, children, tail = 'down', size = 46, w, bg = '#fff', color = INK, think}) => {
  const f = useCurrentFrame(); const k = spr(f, F(at), 11, 220); const out = lerp(f, F(until), F(until) + 6);
  if (k < 0.01 || out >= 1) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) scale(${Math.min(1.05, k) * (1 - out)})`, transformOrigin: tail === 'left' ? '0% 100%' : tail === 'right' ? '100% 100%' : '50% 100%', opacity: 1 - out}}>
    <div style={{position: 'relative', background: bg, color, borderRadius: think ? 60 : 34, padding: `${size * 0.35}px ${size * 0.6}px`, border: `5px solid ${INK}`, boxShadow: '0 18px 36px rgba(60,40,10,.18)', fontWeight: 800, fontSize: size, lineHeight: 1.3, direction: 'rtl', textAlign: 'center', width: w, whiteSpace: w ? 'normal' : 'nowrap'}}>
      {children}
      {think ? <><div style={{position: 'absolute', bottom: -34, left: '46%', width: 26, height: 26, borderRadius: '50%', background: bg, border: `5px solid ${INK}`}} /><div style={{position: 'absolute', bottom: -60, left: '40%', width: 16, height: 16, borderRadius: '50%', background: bg, border: `4px solid ${INK}`}} /></>
        : <svg width={60} height={44} style={{position: 'absolute', bottom: -39, left: tail === 'left' ? 40 : tail === 'right' ? undefined : 'calc(50% - 30px)', right: tail === 'right' ? 40 : undefined}}>
          <path d={tail === 'left' ? 'M4 0 L10 40 L50 0' : tail === 'right' ? 'M10 0 L50 40 L56 0' : 'M8 0 L30 40 L52 0'} fill={bg} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={0} y={0} width={60} height={4} fill={bg} /></svg>}
    </div>
  </div>;
};
// ظهور/اختفاء بنابض (HTML) بزمن محلي بالثواني
export const Pop: React.FC<{at: number; out?: number; children: React.ReactNode; x?: number; y?: number; from?: number; rot?: number; style?: React.CSSProperties; d?: number}> = ({at, out = 9999, children, x = 0, y = 0, from = 0.4, rot = 0, style, d = 11}) => {
  const f = useCurrentFrame(); const k = spr(f, F(at), d, 210); const o = lerp(f, F(out), F(out) + 7);
  if (k < 0.005 || o >= 1) return null;
  return <div style={{transform: `translate(${(1 - Math.min(1, k)) * x}px,${(1 - Math.min(1, k)) * y}px) scale(${(from + (1 - from) * k) * (1 - o * 0.3)}) rotate(${(1 - Math.min(1, k)) * rot}deg)`, opacity: Math.min(1, k * 2) * (1 - o), ...style}}>{children}</div>;
};
// مكان مطلق (HTML)
export const At: React.FC<{x: number; y: number; children: React.ReactNode; center?: boolean; style?: React.CSSProperties}> = ({x, y, children, center = true, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translate(-50%,-50%)' : undefined, width: 'max-content', ...style}}>{children}</div>
);
// عنوان كبير بخط حبر مع كلمة ذهبية مظللة بقلم تحديد
export const Headline: React.FC<{at: number; children: React.ReactNode; size?: number; color?: string}> = ({at, children, size = 96, color = INK}) => (
  <Pop at={at} y={40}><div style={{fontWeight: 800, fontSize: size, lineHeight: 1.25, color, direction: 'rtl', textAlign: 'center'}}>{children}</div></Pop>
);
export const Mark: React.FC<{at: number; children: React.ReactNode; c?: string}> = ({at, children, c = GOLD_LT}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(at), F(at) + 9);
  return <span style={{position: 'relative', display: 'inline-block', padding: '0 12px'}}><span style={{position: 'absolute', right: 0, bottom: '8%', height: '42%', width: `${k * 100}%`, background: c, borderRadius: 10, zIndex: 0}} /><span style={{position: 'relative'}}>{children}</span></span>;
};
// خط ذهبي بيرسم حاله بين نقطتين (SVG)
export const Draw: React.FC<{d: string; at: number; dur?: number; c?: string; w?: number; dash?: boolean}> = ({d, at, dur = 0.6, c = GOLD, w = 8, dash}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(at), F(at + dur));
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={dash ? '0.02 0.02' : `${k} 1`} opacity={dash ? k : 1} />;
};
// عدّاد رقمي
export const Count: React.FC<{from: number; to: number; at: number; dur?: number; dec?: number; suffix?: string}> = ({from, to, at, dur = 1, dec = 0, suffix = ''}) => {
  const f = useCurrentFrame(); const v = lerp(f, F(at), F(at + dur), from, to, Easing.out(Easing.cubic));
  return <span style={ltr}>{v.toFixed(dec)}{suffix}</span>;
};
// انتقال ورقي ذهبي بداية كل مشهد
export const PaperWipe: React.FC = () => {
  const f = useCurrentFrame(); if (f > 12) return null;
  const k = lerp(f, 0, 12, 0, 1, Easing.out(Easing.cubic));
  return <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', top: -400, bottom: -400, width: 520, left: `${-60 + k * 160}%`, transform: 'rotate(14deg)', background: 'linear-gradient(90deg, rgba(255,241,196,0), #FFF1C4 30%, #E8C066 55%, rgba(232,192,102,0))', opacity: 0.9 * (1 - k * 0.4)}} />
  </AbsoluteFill>;
};
// خطوط حركة سريعة (للمفاجأة)
export const Burst: React.FC<{at: number; x?: number; y?: number; c?: string; n?: number; r?: number}> = ({at, x = 540, y = 800, c = GOLD, n = 14, r = 260}) => {
  const f = useCurrentFrame(); const k = lerp(f, F(at), F(at) + 12, 0, 1, Easing.out(Easing.cubic)); if (k <= 0 || k >= 1) return null;
  return <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    {Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2; const r1 = r * (0.5 + k * 0.6), r2 = r * (0.7 + k); return <line key={i} x1={x + Math.cos(a) * r1} y1={y + Math.sin(a) * r1} x2={x + Math.cos(a) * r2} y2={y + Math.sin(a) * r2} stroke={c} strokeWidth={10 * (1 - k)} strokeLinecap="round" />; })}
  </svg>;
};
// شاشة شات (واتساب-ستايل عام) للجوال الكبير
export const Chat: React.FC<{msgs: {t: number; me?: boolean; text: React.ReactNode; name?: string}[]; title?: string; w?: number; h?: number; head?: string}> = ({msgs, title = 'مجموعة الشغل', w = 560, h = 900, head = '#1f7a5a'}) => {
  const f = useCurrentFrame();
  const shown = msgs.filter((m) => f >= F(m.t));
  return <div style={{width: w, height: h, borderRadius: 60, background: INK, padding: 18, boxShadow: '0 40px 80px rgba(40,30,10,.35)'}}>
    <div style={{width: '100%', height: '100%', borderRadius: 44, overflow: 'hidden', background: '#EFE7DA', display: 'flex', flexDirection: 'column'}}>
      <div style={{background: head, color: '#fff', padding: '26px 28px 18px', fontWeight: 800, fontSize: 34, direction: 'rtl', display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 54, height: 54, borderRadius: '50%', background: 'rgba(255,255,255,.3)'}} /><div>{title}<div style={{fontSize: 20, opacity: 0.8, fontWeight: 400}}>{shown.length ? 'يكتب الآن…' : 'متصل'}</div></div>
      </div>
      <div style={{flex: 1, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 14}}>
        {shown.slice(-6).map((m, i) => { const k = Math.min(1, spr(f, F(m.t), 12, 240)); return <div key={m.t + '' + i} style={{alignSelf: m.me ? 'flex-start' : 'flex-end', maxWidth: '86%', background: m.me ? '#D8F5C4' : '#fff', borderRadius: 22, padding: '12px 20px', fontWeight: 800, fontSize: 30, color: INK, direction: 'rtl', boxShadow: '0 3px 0 rgba(0,0,0,.08)', transform: `scale(${0.6 + 0.4 * k}) translateY(${(1 - k) * 30}px)`, opacity: k, transformOrigin: m.me ? 'left bottom' : 'right bottom'}}>
          {m.name ? <div style={{fontSize: 20, color: head}}>{m.name}</div> : null}{m.text}</div>; })}
      </div>
    </div>
  </div>;
};
// تيرمنال فاتح (لايت) للنتيجة الحقيقية
export const Term2: React.FC<{lines: {t: number; text: string; c?: string}[]; w?: number; title?: string; size?: number}> = ({lines, w = 940, title = 'Terminal', size = 32}) => {
  const f = useCurrentFrame();
  return <div style={{width: w, borderRadius: 28, overflow: 'hidden', background: '#FFFDF8', border: `4px solid ${INK}`, boxShadow: `12px 14px 0 ${GOLD_LT}, 0 40px 70px rgba(60,40,10,.2)`, ...ltr}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', background: INK}}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: '50%', background: c}} />)}
      <div style={{marginLeft: 14, fontWeight: 800, fontSize: 24, color: GOLD_LT}}>{title}</div>
    </div>
    <div style={{padding: '22px 28px', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: INK, minHeight: 120}}>
      {lines.map((l, i) => {
        const n = Math.floor(lerp(f, F(l.t), F(l.t) + Math.max(6, l.text.length * 0.9), 0, l.text.length, Easing.linear));
        if (f < F(l.t)) return null;
        const isAr = /[؀-ۿ]/.test(l.text);
        return <div key={i} style={{color: l.c ?? INK, fontWeight: l.c ? 800 : 400, whiteSpace: 'pre-wrap', direction: isAr ? 'rtl' : 'ltr', textAlign: isAr ? 'right' : 'left', fontFamily: isAr ? 'Cairo' : 'monospace'}}>{l.text.slice(0, n)}{n < l.text.length ? <span style={{background: GOLD_LT}}>&nbsp;</span> : null}</div>;
      })}
    </div>
  </div>;
};
