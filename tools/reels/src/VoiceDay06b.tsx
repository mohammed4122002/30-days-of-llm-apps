// @ts-nocheck — عناصر three.js (mesh, group…) بتنقرأ صح وقت التشغيل؛ تعريفات JSX تبعها ما بتتحمّل مع نسخة React types هون.
import React, {useEffect, useMemo, useState} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, Easing, continueRender, delayRender, interpolate, random, useCurrentFrame} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {noise2D} from '@remotion/noise';
import {GOLD, GOLD_LT, INK, Icon, goldText} from './brand';
import {clamp, sp} from './EnergyReel';
import {FPS, Kind, Leak, Pill, Plan, SceneFC, Tile, ltr} from './voiceKit';
import {S6} from './VoiceDay06';
import {origTime} from './VoiceDay07';

// ريل اليوم 6 — النسخة 2: «حكاية المقص». قصة بفصول، ومسرح ثلاثي الأبعاد حقيقي (three.js عبر @remotion/three):
// كتاب «دليل الموظف» الذهبي بيسقط وبيتقلّب، صفحاته بتطير وبتصير بطاقات، مقص ذهبي بيقص البطاقة،
// وبطاقات بتتراكب وبتنخاط. فوقه رسومات خطية بتنرسم لحالها (@remotion/paths) وضجيج عضوي (@remotion/noise).

export const KIND6B: Record<string, Kind> = {
  hook: 'map', trapTease: 'map', intro: 'map', office: 'map', rag: 'map', exam: 'map', cards: 'map', badcut: 'map', goodcut: 'map', stitch: 'map',
  code: 'map', numbers: 'map', trap: 'map', twins: 'map', run: 'map', golden: 'map', save: 'map', ask: 'map', next: 'map', signature: 'map', outro: 'dark',
} as any;

const F = (s: number) => s * FPS;
const ease = Easing.inOut(Easing.cubic);
// منحنى زمني: [[زمن، قيمة]…] مع تنعيم
const K = (t: number, pts: [number, number][]) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) {
    const [a, va] = pts[i - 1], [b, vb] = pts[i]; return va + (vb - va) * ease((t - a) / (b - a));
  }
  return pts[pts.length - 1][1];
};
const bounce = (t: number, at: number, dur = 0.7) => { const p = (t - at) / dur; if (p < 0) return 1; if (p > 1) return 0; return Math.abs(Math.cos(p * Math.PI * 2.5)) * (1 - p) * 0; };

// ── نسيج نصي (Canvas → Texture) بخط Cairo ──
type Tex = {lines?: string[]; title?: string; bars?: number; w?: number; h?: number; bg?: string; ink?: string; border?: string; size?: number; cut?: 'L' | 'R'};
const makeTex = (o: Tex) => {
  const w = o.w ?? 1024, h = o.h ?? 640; const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!;
  x.fillStyle = o.bg ?? '#fffaf0'; x.fillRect(0, 0, w, h);
  x.strokeStyle = o.border ?? GOLD; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22);
  x.direction = 'rtl'; x.textAlign = 'right'; x.fillStyle = o.ink ?? INK;
  let y = 120;
  if (o.title) { x.font = `800 ${o.size ?? 96}px Cairo`; x.fillText(o.title, w - 80, y + 20); y += 150; }
  (o.lines ?? []).forEach((l) => { x.font = `800 ${o.size ?? 86}px Cairo`; x.fillText(l, w - 80, y + 30); y += (o.size ?? 86) * 1.45; });
  for (let i = 0; i < (o.bars ?? 0); i++) { x.fillStyle = '#d9caa4'; const bw = (0.55 + random('b' + i + (o.title ?? '')) * 0.35) * (w - 160); x.fillRect(w - 80 - bw, y + i * 78, bw, 30); }
  if (o.cut) { x.fillStyle = 'rgba(192,57,43,.9)'; for (let i = 0; i < 12; i++) { const yy = i * (h / 12); x.beginPath(); const ex = o.cut === 'L' ? w : 0; x.moveTo(ex, yy); x.lineTo(ex + (o.cut === 'L' ? -26 : 26), yy + h / 24); x.lineTo(ex, yy + h / 12); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
};
const useTextures = () => {
  const [h] = useState(() => delayRender('fonts for 3D textures'));
  const [tx, setTx] = useState<Record<string, THREE.Texture> | null>(null);
  useEffect(() => {
    Promise.all([document.fonts.load('800 80px Cairo', 'دليل'), document.fonts.ready]).then(() => {
      const T: Record<string, THREE.Texture> = {
        cover: makeTex({w: 768, h: 1024, bg: '#1a1410', ink: GOLD_LT, border: GOLD_LT, lines: ['', 'دليل', 'الموظف', '', '١٠٠ صفحة'], size: 120}),
        full: makeTex({lines: ['الإجازة السنوية', '21 يوم عمل.'], size: 110}),
        halfL: makeTex({lines: ['الإجازة السنوية', '21…'], size: 110, cut: 'L', border: '#c0392b'}),
        halfR: makeTex({lines: ['', '…يوم عمل'], size: 110, cut: 'R', border: '#c0392b'}),
        cardA: makeTex({title: 'بطاقة 1', bars: 4, size: 90}),
        cardB: makeTex({title: 'بطاقة 2', bars: 4, size: 90}),
        page: makeTex({w: 768, h: 1024, title: 'صفحة', bars: 9, size: 80}),
      };
      for (let i = 1; i <= 7; i++) T['idea' + i] = makeTex({title: `فكرة ${i}`, bars: 3, size: 92});
      for (let i = 1; i <= 6; i++) T['chunk' + i] = makeTex({title: `مقطع ${i}`, bars: 3, size: 92, bg: i === 1 ? '#fff3cf' : '#fffaf0'});
      T.chunk1b = makeTex({lines: ['دليل الموظف —', 'شركة المثال', 'ساعات العمل…'], size: 92, bg: '#fff3cf'});
      setTx(T); continueRender(h);
    });
  }, [h]);
  return tx;
};

// ── مجسمات ──
const Book: React.FC<{tx: Record<string, THREE.Texture>; open?: number; flip?: number; t: number}> = ({tx, open = 0, flip = 0, t}) => (
  <group>
    {/* جسم الصفحات */}
    <mesh position={[0, 0, 0]}><boxGeometry args={[2.1, 2.9, 0.62]} /><meshStandardMaterial color="#f3ead2" roughness={0.9} /></mesh>
    {/* الغلاف الخلفي والكعب */}
    <mesh position={[0, 0, -0.34]}><boxGeometry args={[2.26, 3.06, 0.06]} /><meshStandardMaterial color="#1a1410" metalness={0.3} roughness={0.5} /></mesh>
    <mesh position={[-1.12, 0, 0]}><boxGeometry args={[0.08, 3.06, 0.74]} /><meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.25} /></mesh>
    {/* الغلاف الأمامي بيتفتح حول الكعب */}
    <group position={[-1.13, 0, 0.34]} rotation={[0, -open * 2.6, 0]}>
      <mesh position={[1.13, 0, 0]}><boxGeometry args={[2.26, 3.06, 0.06]} /><meshStandardMaterial color="#1a1410" metalness={0.3} roughness={0.5} /></mesh>
      <mesh position={[1.13, 0, 0.035]}><planeGeometry args={[2.1, 2.9]} /><meshStandardMaterial map={tx.cover} metalness={0.2} roughness={0.55} /></mesh>
    </group>
    {/* صفحات بتتقلب */}
    {Array.from({length: 8}).map((_, i) => {
      const p = Math.min(1, Math.max(0, flip * 9 - i));
      return p > 0 && p < 1 ? <group key={i} position={[-1.05, 0, 0.32]} rotation={[0, -p * Math.PI, 0]}>
        <mesh position={[1.02, 0, 0.01]}><planeGeometry args={[2.04, 2.86]} /><meshStandardMaterial map={tx.page} side={THREE.DoubleSide} roughness={0.9} /></mesh></group> : null;
    })}
  </group>
);
const Card: React.FC<{map: THREE.Texture; w?: number; glow?: number; opacity?: number}> = ({map, w = 2.2, glow = 0, opacity = 1}) => (
  <group>
    <mesh position={[0, 0, -0.025]}><boxGeometry args={[w + 0.08, w * 0.625 + 0.08, 0.04]} /><meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} emissive={GOLD_LT} emissiveIntensity={glow} transparent opacity={opacity} /></mesh>
    <mesh><planeGeometry args={[w, w * 0.625]} /><meshStandardMaterial map={map} roughness={0.85} emissive="#fff2c8" emissiveIntensity={glow * 0.35} transparent opacity={opacity} /></mesh>
  </group>
);
const Scissors: React.FC<{open: number}> = ({open}) => {
  const a = 0.06 + open * 0.42;
  const gold = <meshStandardMaterial color={GOLD_LT} metalness={0.45} roughness={0.28} emissive={GOLD} emissiveIntensity={0.18} />;
  return <group>
    {[1, -1].map((s) => <group key={s} rotation={[0, 0, s * a]}>
      <mesh position={[1.25, 0, s * 0.02]}><boxGeometry args={[2.5, 0.16, 0.04]} /><meshStandardMaterial color="#f2efe6" metalness={0.35} roughness={0.2} emissive="#8ec5f0" emissiveIntensity={0.06} /></mesh>
      <mesh position={[-0.95, s * 0.34, 0]} rotation={[0, 0, 0]}><torusGeometry args={[0.34, 0.09, 18, 40]} />{gold}</mesh>
      <mesh position={[-0.35, s * 0.12, 0]} rotation={[0, 0, s * 0.5]}><boxGeometry args={[0.7, 0.16, 0.12]} />{gold}</mesh>
    </group>)}
    <mesh position={[0, 0, 0.06]}><cylinderGeometry args={[0.1, 0.1, 0.18, 24]} />{gold}</mesh>
  </group>;
};

// كاميرا بتتحرك كل إطار وبتطّلع على نقطة ثابتة (الهدف تحت المركز عشان الأشياء تطلع فوق الكابشن)
const CamRig: React.FC<{p: [number, number, number]; look: [number, number, number]}> = ({p, look}) => {
  const {camera} = useThree(); camera.position.set(p[0], p[1], p[2]); camera.lookAt(look[0], look[1], look[2]); camera.updateProjectionMatrix(); return null;
};

// ── المسرح ثلاثي الأبعاد (تحت كل المشاهد) ──
export const World6: React.FC<{plan: Plan}> = ({plan}) => {
  const f = useCurrentFrame(); const now = f / FPS - plan.off; const t = origTime(plan, now);
  const tx = useTextures();
  const dim = K(t, [[0, 0], [13.2, 0], [14.2, 0.45], [23.5, 0.45], [24.3, 0.55], [26.8, 0.55], [27.4, 0], [35.4, 0], [36, 0.82], [52.6, 0.82], [53.4, 0.5], [55.6, 0.5], [56.4, 0], [67.2, 0], [67.5, 0.5], [69.2, 0.5], [69.7, 0], [95.5, 0], [96.4, 0.88],
    [145, 0.88], [145.8, 0.05], [160.6, 0.05], [161.2, 0.15], [166.6, 0.15], [167.4, 0.88], [200, 0.88]]);
  // الكاميرا
  const camZ = K(t, [[0, 10], [6.2, 8.8], [6.8, 8.4], [13.6, 9.5], [24, 10.5], [28, 9.6], [33, 8.6], [35.6, 10], [53, 9], [58, 10.5], [67, 9], [71, 8.8], [77.6, 9], [89, 8.4], [95.8, 10],
    [145.4, 10.5], [149, 11.2], [160.9, 9], [167, 10]]);
  const camX = Math.sin(t * 0.21) * 0.6 + noise2D('cx', t * 0.15, 0) * 0.3;
  const camY = 0.2 + Math.cos(t * 0.17) * 0.25;
  // الكتاب
  const drop = Math.min(1, Math.max(0, (t - 27.4) / 0.5));
  const bookY = t < 23.9 ? 0.5 + Math.sin(t * 1.3) * 0.18 : t < 27.4 ? 9 : t < 35.6 ? -0.15 + (1 - Easing.bounce(drop)) * 7 : -0.15;
  const bookShow = t < 13.67 || (t >= 13.67 && t < 23.92) || (t >= 27.3 && t < 61.5);
  const bookRotY = t < 13.67 ? t * 0.55 + (t > 6.72 ? Math.sin((t - 6.72) * 30) * 0.06 * Math.max(0, 1 - (t - 6.72) * 2) : 0) : t < 23.92 ? 0.5 + t * 0.25 : K(t, [[27.4, -0.3], [33, -0.15], [53, -0.45], [57, 0]]);
  const bookRotX = t < 23.92 ? 0.25 : K(t, [[27.4, -0.9], [32.5, -0.75], [35.5, -0.55], [53, -0.2]]);
  const bookScale = t < 13.67 ? 1 : t < 23.92 ? 0.7 : K(t, [[27, 1], [53, 1], [58.2, 0.85], [61, 0.001]]);
  const bookPos: [number, number, number] = t >= 13.67 && t < 23.92 ? [0, 1.6, -2.2] : [0, bookY, 0];
  const open = K(t, [[53, 0], [57.6, 0], [58.4, 1]]);
  const flip = Math.min(1, Math.max(0, (t - 32.9) / 2.2));
  // المقص
  const scShow = (t > 6.3 && t < 13.5) || (t > 67.9 && t < 74) || (t > 160.96 && t < 167);
  const scIn = t < 13.5 ? sp(F(t - 6.45), 9, 160) : t < 74 ? 1 : sp(F(t - 161.1), 11, 120);
  let scPos: [number, number, number] = [0, 0, 1.5]; let scRot: [number, number, number] = [0, 0, -0.5]; let scOpen = 0.5 + 0.5 * Math.sin(t * 9);
  if (t < 13.5) { scPos = [3.2 - scIn * 3.2, 0.5, 1.0]; scRot = [0.2, -0.3, -0.6 + scIn * 0.4]; scOpen = t < 6.72 ? 1 : Math.max(0, 1 - (t - 6.72) * 6) + (t > 7.4 ? 0.25 + 0.25 * Math.sin(t * 5) : 0); }
  else if (t < 74) { const k = K(t, [[67.9, 0], [70.3, 1]]); scPos = [4.5 - k * 4.5, 0, 1.0]; scRot = [0, 0, Math.PI]; scOpen = t < 70.34 ? 0.55 + 0.45 * Math.sin(t * 11) : Math.max(0, 0.6 - (t - 70.34) * 4); }
  else { scPos = [0, -0.1, 0.8]; scRot = [0.25, t * 0.7, -0.4]; scOpen = 0.5 + 0.5 * Math.sin(t * 4); }
  // بطاقات الأفكار (مروحة)
  const fan = K(t, [[57.9, 0], [59.6, 1]]); const cardsShow = t > 57.9 && t < 67.6;
  // القص الغلط
  const cutShow = t > 67.31 && t < 77.9; const split = K(t, [[70.34, 0], [71.4, 1]]);
  // القص الصح + التراكب
  const goodShow = t > 77.64 && t < 95.9; const ov = K(t, [[84.4, 0], [85.6, 1]]);
  // النتيجة: 3 صفحات → 6 مقاطع
  const runShow = t > 145.4 && t < 161; const pagesIn = K(t, [[146, 0], [147.8, 1]]); const split6 = K(t, [[148.6, 0], [150, 1]]);
  // حقل بطاقات بعيدة طايرة بالخلفية
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%,#171c2c 0,#07080d 62%,#020203 100%)'}}>
      {tx ? <ThreeCanvas width={1080} height={1920} camera={{position: [camX, camY, camZ], fov: 38}} style={{position: 'absolute', inset: 0}}>
        <CamRig p={[camX, camY, camZ]} look={[0, -0.45, 0]} />
        <ambientLight intensity={0.35} />
        <spotLight position={[2, 8, 6]} angle={0.5} penumbra={0.8} intensity={180} color="#ffe2a8" />
        <directionalLight position={[-6, 2, 4]} intensity={1.1} color="#8ec5f0" />
        <pointLight position={[0, -3, 4]} intensity={12} color="#E8C066" />
        {Array.from({length: 26}).map((_, i) => {
          const x = (random('fx' + i) - 0.5) * 16, y = (random('fy' + i) - 0.5) * 22, z = -6 - random('fz' + i) * 10;
          return <mesh key={i} position={[x + noise2D('n' + i, t * 0.1, 0) * 0.8, y + Math.sin(t * 0.3 + i) * 0.4, z]} rotation={[random('r' + i), t * 0.1 + i, 0.3]}>
            <planeGeometry args={[1.2, 0.75]} /><meshStandardMaterial color="#2a2418" emissive={GOLD} emissiveIntensity={0.08} side={THREE.DoubleSide} /></mesh>;
        })}
        {t > 23.9 && t < 53.2 ? <mesh position={[0, -0.82, -0.4]} rotation={[0, 0, 0]}><boxGeometry args={[8, 0.25, 4]} /><meshStandardMaterial color="#20170f" roughness={0.6} metalness={0.2} /></mesh> : null}
        {bookShow && bookScale > 0.01 ? <group position={bookPos} rotation={[bookRotX, bookRotY, 0]} scale={bookScale}><Book tx={tx} open={open} flip={flip} t={t} /></group> : null}
        {cardsShow ? Array.from({length: 7}).map((_, i) => {
          const a = (i - 3) * 0.24 * fan; const r = 5.2;
          return <group key={i} position={[Math.sin(a) * r * fan, 0.2 + (Math.cos(a) * r - r) * fan + (1 - fan) * 0.0, 0.3 + i * 0.02]} rotation={[0, 0, -a]} scale={0.35 + 0.65 * fan}>
            <Card map={tx['idea' + (i + 1)]} w={1.7} glow={t > 65 ? 0.3 : 0} /></group>;
        }) : null}
        {cutShow ? <>
          <group position={[-0.02 - split * 1.1, 0.4 - split * 0.35, 0]} rotation={[0, 0.15 * split, 0.12 * split]}>
            {split > 0 ? <Card map={tx.halfL} w={2.6} /> : <Card map={tx.full} w={2.6} />}</group>
          {split > 0 ? <group position={[0.02 + split * 1.1, 0.4 + split * 0.2, 0]} rotation={[0, -0.15 * split, -0.12 * split]}><Card map={tx.halfR} w={2.6} /></group> : null}
        </> : null}
        {goodShow ? <>
          <group position={[0, 1.6 - ov * 0.6, 0]} scale={1 - ov * 0.25}><Card map={tx.full} w={2.8} glow={0.25} opacity={1 - ov} /></group>
          {ov > 0 ? <>
            <group position={[0.75 * ov + 0.0, -0.6, 0]} rotation={[0, -0.1, 0.03]}><Card map={tx.cardA} w={2.3} /></group>
            <group position={[-0.75 * ov, -0.9, 0.1]} rotation={[0, 0.1, -0.03]}><Card map={tx.cardB} w={2.3} /></group>
          </> : null}
        </> : null}
        {runShow ? Array.from({length: 6}).map((_, i) => {
          const pg = Math.floor(i / 2); const col = i % 3, row = Math.floor(i / 3);
          const from: [number, number, number] = [(pg - 1) * 1.8, -0.4, 0]; const to: [number, number, number] = [(1 - col) * 1.75, row === 0 ? 0.45 : -0.75, 0];
          const p = split6; const x = from[0] + (to[0] - from[0]) * p, y = from[1] + (to[1] - from[1]) * p;
          const glow = i === 0 && t > 151.2 ? 0.6 + 0.3 * Math.sin(t * 5) : 0;
          return <group key={i} position={[x, y, i * 0.01 + (glow ? 0.4 : 0)]} scale={(0.4 + 0.6 * pagesIn) * (glow ? 1.15 : 1)} rotation={[0, (1 - pagesIn) * 1.2, 0]}>
            <Card map={i === 0 && t > 151.2 ? tx.chunk1b : tx['chunk' + (i + 1)]} w={1.55} glow={glow} /></group>;
        }) : null}
        {scShow ? <group position={scPos} rotation={scRot} scale={t > 160 ? 0.85 : 0.75}><Scissors open={Math.min(1, Math.max(0, scOpen))} /></group> : null}
      </ThreeCanvas> : null}
      <AbsoluteFill style={{background: `rgba(3,4,8,${dim})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,.7) 100%)'}} />
    </AbsoluteFill>
  );
};

// ── رسم خطي بينرسم لحاله (evolvePath) ──
const DrawPath: React.FC<{d: string; at: number; dur?: number; w?: number; color?: string; vb: string; width: number; height: number; fill?: string}> = ({d, at, dur = 1.2, w = 6, color = GOLD_LT, vb, width, height, fill}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [F(at), F(at + dur)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  if (p <= 0) return null; const ev = evolvePath(p, d);
  return <svg viewBox={vb} width={width} height={height} style={{overflow: 'visible'}}>
    {fill ? <path d={d} fill={fill} opacity={interpolate(f, [F(at + dur * 0.7), F(at + dur)], [0, 1], clamp)} /> : null}
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} /></svg>;
};
// عنوان فصل (أسلوب كتاب حكايات)
const Chapter: React.FC<{at: number; num: string; title: string; dur?: number}> = ({at, num, title, dur = 2.2}) => {
  const f = useCurrentFrame(); if (f < F(at) || f > F(at + dur) + 8) return null;
  const k = sp(f - F(at), 14, 140); const o = interpolate(f, [F(at + dur), F(at + dur) + 8], [1, 0], clamp);
  const orn = 'M20 30 C 120 30, 160 4, 260 30 C 360 56, 400 30, 500 30';
  return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o, top: -260}}>
    <div style={{position: 'absolute', width: 1000, height: 520, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(3,4,8,.9) 0, rgba(3,4,8,.75) 45%, transparent 72%)', opacity: Math.min(1, k * 2)}} />
    <div style={{position: 'relative', opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 40}px)`, textAlign: 'center', fontFamily: 'Cairo', direction: 'rtl'}}>
      <div style={{fontWeight: 800, fontSize: 36, letterSpacing: 6, color: '#9fd0f5'}}>{num}</div>
      <div style={{fontWeight: 800, fontSize: 96, lineHeight: 1.2, ...goldText, filter: 'drop-shadow(0 6px 30px rgba(0,0,0,.8))'}}>{title}</div>
      <DrawPath d={orn} at={at + 0.1} dur={0.9} vb="0 0 520 60" width={520} height={60} w={4} />
    </div>
  </AbsoluteFill>;
};
// أيقونة بتنرسم: إطار ذهبي بيتحدد وبعدين الأيقونة بتطلع
const DrawTile: React.FC<{at: number; icon: string; size?: number; label?: string}> = ({at, icon, size = 150, label}) => {
  const f = useCurrentFrame(); const k = sp(f - F(at + 0.35), 12, 200);
  const r = size * 0.28, s = size; const d = `M${r} 3 H${s - r} Q${s - 3} 3 ${s - 3} ${r} V${s - r} Q${s - 3} ${s - 3} ${s - r} ${s - 3} H${r} Q3 ${s - 3} 3 ${s - r} V${r} Q3 3 ${r} 3 Z`;
  if (f < F(at)) return <div style={{width: size, height: size + (label ? 50 : 0)}} />;
  return <div style={{textAlign: 'center', width: size}}>
    <div style={{position: 'relative', width: size, height: size}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: r, background: 'linear-gradient(160deg,#222,#0b0b0b)', opacity: Math.min(1, k)}} />
      <div style={{position: 'absolute', inset: 0}}><DrawPath d={d} at={at} dur={0.6} vb={`0 0 ${s} ${s}`} width={s} height={s} w={5} /></div>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1, k)})`}}><Icon name={icon} size={size * 0.58} weight="duotone" /></div>
    </div>
    {label ? <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 30, color: '#fff', marginTop: 10, opacity: Math.min(1, k), whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>;
};
const Slam2: React.FC<{at: number; out?: number; children: React.ReactNode; size?: number; gold?: boolean; y?: number; color?: string}> = ({at, out, children, size = 220, gold, y = 0, color = '#fff'}) => {
  const f = useCurrentFrame(); if (f < F(at)) return null; const k = Math.min(1, sp(f - F(at), 11, 320));
  const o = out ? interpolate(f, [F(out), F(out) + 6], [1, 0], clamp) : 1; if (o <= 0) return null;
  return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: y, pointerEvents: 'none'}}>
    <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: size, lineHeight: 1.15, direction: 'rtl', textAlign: 'center', whiteSpace: 'nowrap', opacity: Math.min(1, k * 2) * o,
      transform: `scale(${2.2 - 1.2 * k})`, filter: `blur(${(1 - k) * 12}px)`, ...(gold ? {...goldText} : {color, textShadow: '0 10px 40px rgba(0,0,0,.85)'})}}>{children}</div>
  </AbsoluteFill>;
};
const Box: React.FC<{a: number; b: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({a, b, children, style, from = 80}) => {
  const f = useCurrentFrame(); if (f < F(a) || f > F(b) + 10) return null; const k = Math.min(1, sp(f - F(a), 13, 200)); const o = interpolate(f, [F(b), F(b) + 9], [1, 0], clamp);
  return <div style={{position: 'absolute', opacity: k * o, transform: `translateY(${(1 - k) * from}px)`, ...style}}>{children}</div>;
};
const Bubble2: React.FC<{children: React.ReactNode; dark?: boolean; size?: number}> = ({children, dark, size = 46}) => (
  <div style={{display: 'inline-block', fontFamily: 'Cairo', fontWeight: 800, fontSize: size, lineHeight: 1.4, padding: '16px 34px', direction: 'rtl', borderRadius: '32px 32px 32px 8px',
    background: dark ? 'rgba(10,12,20,.9)' : '#fffaf0', color: dark ? '#fff' : INK, border: `4px solid ${dark ? GOLD_LT : INK}`, boxShadow: '0 20px 50px rgba(0,0,0,.55)'}}>{children}</div>
);
// شخصية «سامي» الموظف الجديد — رسم مسطح أنيق
const Sami: React.FC<{size?: number; mood?: 'ok' | 'shock'; at: number}> = ({size = 300, mood = 'ok', at}) => {
  const f = useCurrentFrame(); const k = Math.min(1, sp(f - F(at), 12, 150)); const blink = Math.floor(f / 4) % 28 === 0;
  return <svg viewBox="0 0 200 260" width={size} height={size * 1.3} style={{opacity: k, transform: `translateY(${(1 - k) * 40}px)`, overflow: 'visible'}}>
    <path d="M30 260 C 30 180, 60 150, 100 150 C 140 150, 170 180, 170 260 Z" fill="#1d2233" stroke={GOLD_LT} strokeWidth="5" />
    <path d="M92 152 L100 200 L108 152 Z" fill={GOLD} />
    <path d="M78 150 L100 175 L122 150" fill="none" stroke="#fffaf0" strokeWidth="8" />
    <circle cx="100" cy="98" r="52" fill="#c98b5d" />
    <path d="M48 92 C 50 40, 150 40, 152 92 C 140 62, 70 60, 48 92 Z" fill="#1a1410" />
    {mood === 'shock' ? <><circle cx="80" cy="100" r="9" fill="#111" /><circle cx="120" cy="100" r="9" fill="#111" /><ellipse cx="100" cy="128" rx="10" ry="12" fill="#5a2a1a" /></>
      : <><ellipse cx="80" cy="100" rx="7" ry={blink ? 1 : 8} fill="#111" /><ellipse cx="120" cy="100" rx="7" ry={blink ? 1 : 8} fill="#111" /><path d="M84 124 Q100 136 116 124" stroke="#5a2a1a" strokeWidth="5" fill="none" strokeLinecap="round" /></>}
  </svg>;
};

export const S6B: Record<string, SceneFC> = {
  // «أغلب مشاكل الذكاء الاصطناعي مع ملفاتك، مش من النموذج…» — الكتاب بيلف بالضو
  hook: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <Box a={T(0.3)} b={T(6.1)} style={{top: 300, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 64, color: '#fff', direction: 'rtl', lineHeight: 1.35, textShadow: '0 8px 30px #000'}}>أغلب مشاكل الذكاء الاصطناعي<br />مع <span style={goldText}>ملفاتك</span>…</div></Box>
      <Box a={T(4.23)} b={T(6.1)} style={{top: 1080, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative'}}><Pill dark size={54}><Icon name="robot" size={52} />مش من النموذج</Pill>
          <div style={{position: 'absolute', left: -20, right: -20, top: '50%', height: 10, background: '#ff5a4f', transform: 'rotate(-6deg)', borderRadius: 6}} /></div></Box>
    </>;
  },
  // «…من المقص. وبالنص رح أوريك فخ…» — المقص الذهبي الثلاثي الأبعاد بيدخل
  trapTease: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <Slam2 at={T(6.72)} out={T(8.6)} size={190} gold y={330}>من المقص!</Slam2>
      <Box a={T(8.84)} b={T(13.5)} style={{top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{textAlign: 'center', fontFamily: 'Cairo', direction: 'rtl'}}>
          <div style={{fontWeight: 800, fontSize: 40, color: '#9fd0f5', letterSpacing: 4}}>وبنص الحكاية…</div>
          <div style={{fontWeight: 800, fontSize: 120, color: '#ff6b5e', lineHeight: 1.1, textShadow: '0 10px 40px #000'}}>فخ!</div>
          <div style={{fontWeight: 800, fontSize: 48, color: '#fff'}}>بيوقع فيه كل اللي بيشتغل على <span style={goldText}>ملفات عربية</span></div></div></Box>
    </>;
  },
  // التعريف: بطاقة المتابعة فوق + غلاف «الحكاية ٦»
  intro: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    return <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: 380}}>
      <Box a={T(17.9)} b={T(23.8)} style={{position: 'relative', textAlign: 'center', fontFamily: 'Cairo'}}>
        <div style={{fontWeight: 800, fontSize: 38, color: '#9fd0f5', letterSpacing: 6}}>٣٠ يوم · ٣٠ حكاية</div>
        <div style={{fontWeight: 800, fontSize: 150, lineHeight: 1.05, direction: 'rtl'}}><span style={{color: '#fff'}}>الحكاية </span><span style={{...goldText, ...ltr}}>{f > F(T(22.4)) ? '6' : String(Math.max(1, Math.min(6, Math.floor((f - F(T(17.9))) / 8) + 1)))}</span></div>
        <DrawPath d="M20 30 C 120 30, 160 4, 260 30 C 360 56, 400 30, 500 30" at={T(18.2)} dur={1} vb="0 0 520 60" width={520} height={60} w={4} />
        <div style={{fontWeight: 800, fontSize: 52, color: '#e9e2cf', direction: 'rtl', marginTop: 10}}>{f > F(T(22.4)) ? '«المقص»' : ''}</div>
      </Box>
    </AbsoluteFill>;
  },
  // الفصل الأول: أول يوم — الكتاب بيسقط على المكتب، والمدير بيسأل
  office: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const pages = Math.floor(interpolate(f, [F(T(28.6)), F(T(29.6))], [0, 100], clamp));
    return <>
      <Chapter at={T(23.97)} num="الفصل الأول" title="أول يوم بالشركة" dur={3.4} />
      <Box a={T(27.8)} b={T(35.4)} style={{top: 310, right: 70}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 62, color: INK, background: 'linear-gradient(150deg,#FFF1C4,#E8C066 50%,#C9A24B)', borderRadius: 99, padding: '4px 34px', direction: 'rtl'}}>
          <span style={ltr}>{pages}</span> صفحة</div></Box>
      <Box a={T(29.9)} b={T(35.4)} style={{top: 1000, left: 40, display: 'flex', alignItems: 'flex-end', gap: 16}}>
        <Sami at={T(29.9)} size={190} mood={f > F(T(32.99)) ? 'shock' : 'ok'} /></Box>
      <Box a={T(30.68)} b={T(35.4)} style={{top: 420, left: 60}}><Bubble2>المدير: كم يوم إجازة إلك؟</Bubble2></Box>
      <Slam2 at={T(32.99)} out={T(35.4)} size={80} y={190} color="#fff"><span style={ltr}>100</span> صفحة… لسؤال واحد؟!</Slam2>
    </>;
  },
  // الفصل الثاني: راغ — مخطط بينرسم
  rag: ({t0}) => {
    const T = (s: number) => s - t0;
    const st: [number, string, string][] = [[42.4, 'robot', 'النموذج'], [44.43, 'folder-open', 'بيفتح ملفاتك'], [45.71, 'file-magnifying-glass', 'الصفحة الصح'], [48.12, 'chat-centered-dots', 'بيجاوب']];
    return <>
      <Chapter at={T(35.68)} num="الفصل الثاني" title="الحل اسمه راغ" dur={2.6} />
      <Box a={T(40.93)} b={T(48.9)} style={{top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 150, lineHeight: 1, ...goldText, ...ltr, filter: 'drop-shadow(0 0 40px rgba(232,192,102,.5))'}}>RAG</div></Box>
      <Box a={T(42.2)} b={T(48.9)} style={{top: 680, left: 30, right: 30}}>
        <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between', direction: 'rtl', padding: '0 10px'}}>
          <div style={{position: 'absolute', top: 60, left: 80, right: 80}}><DrawPath d="M900 10 L 0 10" at={T(42.6)} dur={5.4} vb="0 0 900 20" width={860} height={20} w={6} /></div>
          {st.map(([t, ic, l]) => <DrawTile key={l} at={T(t)} icon={ic} size={140} label={l} />)}
        </div></Box>
    </>;
  },
  // «زي الطالب اللي مسموحله يفتح الكتاب بالامتحان»
  exam: ({t0}) => {
    const T = (s: number) => s - t0;
    return <Box a={T(48.94)} b={T(53.0)} style={{top: 360, left: 60, right: 60}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, direction: 'rtl', justifyContent: 'center'}}>
        <DrawTile at={T(49.0)} icon="student" size={220} label="الطالب" />
        <DrawTile at={T(50.89)} icon="book-open-text" size={220} label="الكتاب مفتوح ✓" />
      </div>
      <div style={{textAlign: 'center', marginTop: 40, fontFamily: 'Cairo', fontWeight: 800, fontSize: 54, color: '#fff', direction: 'rtl'}}>امتحان… <span style={goldText}>بالكتاب المفتوح</span></div>
    </Box>;
  },
  // الفصل الثالث: البطاقات — الكتاب بينفتح وبتطير منه بطاقات
  cards: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <Chapter at={T(53.13)} num="الفصل الثالث" title="سر الطالب الشاطر" dur={2.8} />
      <Box a={T(56.2)} b={T(64.6)} style={{top: 330, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 58, color: '#fff', direction: 'rtl', textShadow: '0 8px 30px #000'}}>بطاقات صغيرة… <span style={goldText}>كل وحدة فكرة</span></div></Box>
      <Box a={T(65.0)} b={T(67.2)} style={{top: 1060, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: 'rgba(5,6,10,.85)', border: `4px solid ${GOLD_LT}`, borderRadius: 30, padding: '4px 44px', fontFamily: 'Cairo', fontWeight: 800, fontSize: 110, ...ltr}}><span style={goldText}>Chunks</span></div></Box>
    </>;
  },
  // الفصل الرابع: المقص — القصة الغلط
  badcut: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <Chapter at={T(67.36)} num="الفصل الرابع" title="السر كله بالمقص" dur={2.2} />
      <Box a={T(71.6)} b={T(77.5)} style={{top: 1130, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 60, color: '#ff6b5e', direction: 'rtl', textShadow: '0 8px 30px #000'}}>قصّينا بنص الجملة!</div></Box>
      <Box a={T(77.69)} b={T(80.4)} style={{top: 1060, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill dark size={50}><Icon name="x-circle" size={50} />ولا وحدة بتجاوب لحالها</Pill></Box>
    </>;
  },
  // القص الصح + الأوفرلاب
  goodcut: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <Box a={T(80.63)} b={T(84.3)} style={{top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill size={50}><Icon name="scissors" size={50} color={INK} />بنقص على آخر الجملة</Pill></Box>
      <Box a={T(85.0)} b={T(89.2)} style={{top: 360, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 56, color: '#fff', direction: 'rtl'}}>سطر <span style={goldText}>مشترك</span> بين كل بطاقتين</div></Box>
      <Box a={T(88.55)} b={T(89.3)} style={{top: 1080, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: 'rgba(5,6,10,.85)', border: `4px solid ${GOLD_LT}`, borderRadius: 30, padding: '0 40px', fontFamily: 'Cairo', fontWeight: 800, fontSize: 96, ...ltr}}><span style={goldText}>Overlap</span></div></Box>
    </>;
  },
  // «زي الغرزة اللي بتربط قطعتين قماش» — غرزة بتنرسم فوق البطاقتين
  stitch: ({t0}) => {
    const T = (s: number) => s - t0;
    const d = Array.from({length: 6}).map((_, i) => `M20 ${20 + i * 66} L120 ${70 + i * 66} M120 ${20 + i * 66} L20 ${70 + i * 66}`).join(' ');
    return <>
      <div style={{position: 'absolute', top: 700, left: 470}}><DrawPath d={d} at={T(89.9)} dur={3.2} vb="0 0 140 420" width={140} height={420} w={10} color="#fffaf0" /></div>
      <Box a={T(93.78)} b={T(95.8)} style={{top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill dark size={54}><Icon name="link" size={52} />الفكرة ما بتنقطع</Pill></Box>
    </>;
  },
  code: S6.code, numbers: S6.numbers, trap: S6.trap, twins: S6.twins,
  // النهاية السعيدة: 3 صفحات → 6 بطاقات جاهزة
  run: ({t0}) => {
    const T = (s: number) => s - t0; const f = useCurrentFrame();
    const cmd = '$ python day-06/app.py'; const typedCmd = cmd.slice(0, Math.floor(interpolate(f, [F(T(145.5)), F(T(146.6))], [0, cmd.length], clamp)));
    return <>
      <Chapter at={T(145.46)} num="الفصل الأخير" title="النهاية السعيدة" dur={1.8} />
      <Box a={T(147.4)} b={T(160.8)} style={{top: 300, left: 70, right: 70}}>
        <div style={{background: 'rgba(5,6,10,.88)', border: `3px solid ${GOLD_LT}`, borderRadius: 26, padding: '18px 28px'}}>
          <div style={{fontFamily: 'monospace', fontSize: 30, color: GOLD_LT, ...ltr}}>{typedCmd || cmd}</div>
          <div style={{fontFamily: 'Cairo', fontWeight: 800, fontSize: 48, color: '#fff', direction: 'rtl', marginTop: 6}}>3 صفحة → <span style={goldText}>6 مقطع</span></div></div></Box>
      <Box a={T(152.45)} b={T(160.8)} style={{top: 1100, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pill size={42}><Icon name="check-circle" size={44} color={INK} />أول بطاقة: عنوان الدليل وساعات الدوام، كاملين</Pill></Box>
    </>;
  },
  // الخلاصة: «قُص صح… بيجاوب صح» — المقص بيلف بالنص
  golden: ({t0}) => {
    const T = (s: number) => s - t0;
    return <>
      <Leak seed={7} frames={50} />
      <Box a={T(161.0)} b={T(166.9)} style={{top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Pill size={42}><Icon name="sparkle" size={40} color={INK} />خلاصة الحكاية</Pill></Box>
      <Slam2 at={T(164.82)} size={130} y={260} color="#fff">قُص صح…</Slam2>
      <Slam2 at={T(165.42)} size={140} y={430} gold>بيجاوب صح.</Slam2>
    </>;
  },
  save: S6.save, ask: S6.ask, next: S6.next, signature: S6.signature, outro: S6.outro,
};
