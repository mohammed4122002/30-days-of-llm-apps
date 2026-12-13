// كاروسيل «الأسلوب الأرقى» (v2): أسود/كريمي مع ذهبي، صور 3D كبيرة، كلمة إنجليزية مفرّغة ضخمة بالخلفية.
// الاستخدام:
//   FONTS=<node_modules فيها @fontsource/{cairo,anton,jetbrains-mono} و @phosphor-icons/core> NODE_PATH=<playwright> node tools/render_carousel_v2.js 21
// البيانات: tools/carousel_v2/dayNN.js  ·  الصور: day-NN/assets/carousel-v2/
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const NM = process.env.FONTS;
const day = String(process.argv[2] || '21').padStart(2, '0');
const DIR = path.join(ROOT, `day-${day}/assets/carousel-v2`);
const data = require(path.join(__dirname, `carousel_v2/day${day}.js`));

const b64 = p => fs.readFileSync(p).toString('base64');
const font = (fam, w, f) => `@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(NM, '@fontsource', f))})}`;
const img = f => {const p = path.join(DIR, f); const ext = path.extname(f).slice(1).replace('jpg', 'jpeg');
  return `data:image/${ext};base64,${b64(p)}`;};
const icon = (n, size = 64) => fs.readFileSync(path.join(NM, '@phosphor-icons/core/assets/fill', `${n}-fill.svg`), 'utf8')
  .replace('<svg ', `<svg width="${size}" height="${size}" `).replace('fill="currentColor"', 'fill="url(#gg)"');
const AVATAR = `data:image/jpeg;base64,${b64(path.join(ROOT, 'brand/avatar.jpg'))}`;

const CSS = `
${font('C', 400, 'cairo/files/cairo-arabic-400-normal.woff2')}${font('C', 700, 'cairo/files/cairo-arabic-700-normal.woff2')}
${font('C', 900, 'cairo/files/cairo-arabic-900-normal.woff2')}${font('CL', 400, 'cairo/files/cairo-latin-400-normal.woff2')}
${font('CL', 700, 'cairo/files/cairo-latin-700-normal.woff2')}${font('CL', 900, 'cairo/files/cairo-latin-900-normal.woff2')}${font('A', 400, 'anton/files/anton-latin-400-normal.woff2')}
${font('M', 500, 'jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}${font('M', 800, 'jetbrains-mono/files/jetbrains-mono-latin-800-normal.woff2')}
*{margin:0;padding:0;box-sizing:border-box}
:root{--g1:#FFF1C4;--g2:#E8C066;--g3:#C9A24B;--g4:#8F6A1F;--ink:#0B0B0C;--cream:#F1ECE2}
body{width:1080px;height:1440px;overflow:hidden;font-family:CL,C;direction:rtl}
.s{position:relative;width:1080px;height:1440px;overflow:hidden}
.dark{background:radial-gradient(900px 700px at 50% 58%,#1d1709 0%,#0B0B0C 62%);color:#F4EFE6}
.light{background:radial-gradient(900px 700px at 50% 60%,#FBF8F2 0%,#ECE6DA 70%);color:var(--ink)}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.grid{position:absolute;inset:0;opacity:.06;background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:90px 90px;
 -webkit-mask-image:radial-gradient(closest-side,#000,transparent)}
.out{position:absolute;left:50%;transform:translateX(-50%);font-family:A;font-size:330px;line-height:1;letter-spacing:6px;white-space:nowrap;direction:ltr;
 color:transparent;-webkit-text-stroke:2.5px rgba(201,162,75,.30)}
.light .out{-webkit-text-stroke:2.5px rgba(11,11,12,.16)}
.hd{position:absolute;top:56px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:center;z-index:5}
.me{display:flex;align-items:center;gap:16px;font:700 28px CL,C}
.me img{width:64px;height:64px;border-radius:50%;border:3px solid var(--g2);object-fit:cover}
.me small{display:block;font:400 21px CL,C;opacity:.65;margin-top:-6px}
.pg{font:800 24px M;direction:ltr;padding:10px 20px;border-radius:40px;border:2px solid var(--g3);color:var(--g2)}
.light .pg{color:var(--g4);border-color:var(--g4)}
.kick{font:800 26px M;letter-spacing:5px;color:var(--g2);direction:ltr;text-align:right}
.light .kick{color:var(--g4)}
.t{font:900 96px/1.3 CL,C;letter-spacing:-1px}
.t .g{background:linear-gradient(120deg,var(--g1),var(--g2) 40%,var(--g3) 75%,var(--g4));-webkit-background-clip:text;color:transparent}
.t .box{display:inline-block;line-height:1.2;margin:6px 0;background:linear-gradient(120deg,var(--g1),var(--g2) 45%,var(--g3));color:var(--ink);padding:0 22px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.light .t .g{background:linear-gradient(120deg,#B8892A,#8F6A1F);-webkit-background-clip:text;color:transparent}
.sub{font:400 38px/1.55 CL,C;opacity:.82}
.sub b{font-weight:900;color:var(--g2);opacity:1}
.light .sub b{color:var(--g4)}
.blk{position:absolute;right:72px;left:72px;z-index:4}
.art{position:absolute;z-index:2;object-fit:contain}
.dark .art{mix-blend-mode:screen}
.light .art{mix-blend-mode:multiply}
.ft{position:absolute;bottom:40px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:center;font:500 24px M;direction:ltr;opacity:.75;z-index:5}
.ft .sw{font:700 26px CL,C;direction:rtl;display:flex;gap:10px;align-items:center}
.pill{display:inline-flex;align-items:center;gap:14px;font:700 32px CL,C;padding:16px 34px;border-radius:60px;border:2.5px solid var(--g3)}
.pill.solid{background:linear-gradient(120deg,var(--g1),var(--g2) 45%,var(--g3));color:var(--ink);border:0}
.glass{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.02));border:1.5px solid rgba(232,192,102,.35);border-radius:34px;
 box-shadow:0 30px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.12);backdrop-filter:blur(10px)}
.light .glass{background:linear-gradient(160deg,#fff,#F7F3EA);border:1.5px solid rgba(143,106,31,.25);box-shadow:0 30px 70px rgba(60,45,10,.14)}
.chips{display:flex;flex-wrap:wrap;gap:14px}
.chip{font:700 27px CL,C;padding:10px 24px;border-radius:40px;background:rgba(232,192,102,.12);border:1.5px solid rgba(232,192,102,.45);color:var(--g2)}
.code{direction:ltr;text-align:left;background:#0E0E10;border-radius:30px;padding:0 0 34px;box-shadow:0 40px 90px rgba(40,30,5,.35);border:1.5px solid rgba(201,162,75,.5);overflow:hidden}
.code .bar{display:flex;gap:12px;align-items:center;padding:24px 30px;background:#17171a;font:500 24px M;color:#9a927f}
.code .bar i{width:16px;height:16px;border-radius:50%;background:#3a3a3e;display:inline-block}
.code pre{font:500 26px/1.75 M;color:#EDE6D6;padding:26px 34px 0;white-space:pre-wrap}
.code .ln{color:#5b5648;display:inline-block;width:46px}
.k{color:#E8C066}.st{color:#B9D98C}.fn{color:#F4D58D}.cm{color:#6f6a5c}
.res{display:flex;align-items:center;gap:26px;padding:24px 30px}
.res .ic{width:132px;height:132px;flex:none;border-radius:50%;overflow:hidden;background:#000}
.res .ic img{width:100%;height:100%;object-fit:cover}
.res .q{font:700 30px/1.4 CL,C;opacity:.9}
.res .lb{font:900 34px CL,C;margin-top:4px}
.res .num{margin-right:auto;font:400 110px/1 A;direction:ltr;letter-spacing:1px}
.bar2{height:10px;border-radius:10px;background:rgba(255,255,255,.08);margin-top:12px;overflow:hidden}
.bar2 i{display:block;height:100%;border-radius:10px}
.rule{display:flex;gap:28px;align-items:center;padding:30px 34px}
.rule .n{font:400 92px/1 A;direction:ltr;background:linear-gradient(160deg,var(--g1),var(--g2),var(--g4));-webkit-background-clip:text;color:transparent;flex:none;width:110px;text-align:center}
.rule .tx{font:900 38px/1.4 CL,C}
.rule .tx small{display:block;font:400 28px/1.45 CL,C;opacity:.7;margin-top:4px}
.use{display:flex;flex-direction:column;align-items:center;gap:14px;padding:34px 20px;text-align:center}
.spot{position:absolute;inset:0;pointer-events:none;z-index:1;background:
 radial-gradient(520px 900px at 50% -8%,rgba(255,214,140,.20),transparent 70%),
 conic-gradient(from 180deg at 50% -6%,transparent 165deg,rgba(255,220,150,.07) 175deg,rgba(255,220,150,.11) 180deg,rgba(255,220,150,.07) 185deg,transparent 195deg)}
.light .spot{background:radial-gradient(600px 800px at 50% 0%,rgba(255,255,255,.8),transparent 70%)}
.bk{position:absolute;border-radius:50%;background:radial-gradient(circle,#FFE6A8,rgba(232,192,102,0) 70%);pointer-events:none}
.swoosh{position:absolute;left:0;top:0;z-index:3;pointer-events:none}
.wrap{position:absolute;z-index:2}
.wrap img{display:block;width:100%}
.dark .wrap{mix-blend-mode:screen}
.light .wrap{mix-blend-mode:multiply}
.wrap .rf{position:absolute;left:0;transform:scaleY(-1);opacity:.28;-webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.9),transparent 30%)}
.o3{position:absolute;z-index:6;filter:drop-shadow(0 40px 50px rgba(0,0,0,.55)) drop-shadow(0 0 60px rgba(232,170,60,.25))}
.light .o3{filter:drop-shadow(0 45px 40px rgba(90,60,10,.30))}
.tag{position:absolute;z-index:7;font:900 30px CL,C;background:#0E0E10;color:#F4EFE6;padding:14px 26px;border-radius:18px;box-shadow:0 20px 40px rgba(0,0,0,.3);white-space:nowrap}
.tag:after{content:'';position:absolute;width:22px;height:22px;background:#0E0E10;transform:rotate(45deg)}
.tag.r:after{right:-10px;top:calc(50% - 11px)}.tag.l:after{left:-10px;top:calc(50% - 11px)}
.use .tx{font:900 38px CL,C}.use small{font:400 26px/1.4 CL,C;opacity:.72}
`;

const GRAD = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".4" stop-color="#E8C066"/><stop offset=".75" stop-color="#C9A24B"/><stop offset="1" stop-color="#8F6A1F"/></linearGradient></defs></svg>`;

// صورة مع انعكاس أرضي: b = مكان قاعدة الجسم كنسبة من ارتفاع الصورة
const A = (f, x, y, w, b = .9, ar = .5625) => { const h = w * ar, src = img(f);
  return `<div class="wrap" style="left:${x}px;top:${y}px;width:${w}px"><img src="${src}"><img class="rf" src="${src}" style="top:${h * (2 * b - 1)}px"></div>`; };
// مجسّم 3D شفاف
const O = (f, x, y, w, rot = 0) => `<img class="o3" src="${img(f)}" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg)">`;
// غبار ذهبي ثابت لكل شريحة
function dust(i) { let r = 9301 * (i + 7), o = ''; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 14; k++) { const z = R(), sz = 6 + z * 26, blur = z > .75 ? 6 : 0;
    o += `<div class="bk" style="left:${R() * 1080}px;top:${130 + R() * 1180}px;width:${sz}px;height:${sz}px;opacity:${.25 + R() * .5};filter:blur(${blur}px);z-index:${z > .75 ? 8 : 1}"></div>`; }
  return o; }
// خط ذهبي متصل بيعبر كل الشرائح (بيشد المشاهد يسحب)
function swoosh(i, n, theme) { let d = 'M -200 1330'; const W = n * 1080 + 400;
  for (let x = -200, k = 0; x < W; x += 540, k++) d += ` C ${x + 180} ${k % 2 ? 1250 : 1370}, ${x + 360} ${k % 2 ? 1370 : 1250}, ${x + 540} 1310`;
  const c = theme === 'dark' ? ['#FFF1C4', '#E8C066', '#8F6A1F'] : ['#C99A3A', '#8F6A1F', '#5c4310'];
  return `<svg class="swoosh" width="1080" height="1440" viewBox="${i * 1080} 0 1080 1440"><defs><linearGradient id="sw${i}" x1="0" x2="${n * 1080}" gradientUnits="userSpaceOnUse">
   <stop offset="0" stop-color="${c[2]}"/><stop offset=".5" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
   <filter id="gl${i}"><feGaussianBlur stdDeviation="7"/></filter></defs>
   <path d="${d}" fill="none" stroke="url(#sw${i})" stroke-width="10" opacity=".55" filter="url(#gl${i})"/>
   <path d="${d}" fill="none" stroke="url(#sw${i})" stroke-width="3.5" stroke-linecap="round"/></svg>`; }

function frame(s, i, n) {
  const sub = data.subtitle;
  return `<div class="s ${s.theme}">${GRAD}<div class="grid"></div>
  ${s.out ? `<div class="out" style="top:${s.outTop ?? 560}px">${s.out}</div>` : ''}
  <div class="hd"><div class="me"><img src="${AVATAR}"><div>محمد أبو سعادة<small>${sub}</small></div></div>
   <div class="pg">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</div></div>
  ${s.theme === 'dark' ? '<div class="spot"></div>' : '<div class="spot"></div>'}${dust(i)}${s.html({img, icon, A, O})}${swoosh(i, n, s.theme)}
  <div class="ft"><span>@eng_mohammed_saada</span><span class="sw">${i < n - 1 ? 'اسحب ←' : 'من غزة… للعالم'}</span></div>
  <div class="grain"></div></div>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1080, height: 1440}});
  const out = path.join(ROOT, `day-${day}/assets`);
  const files = [];
  for (let i = 0; i < data.slides.length; i++) {
    await p.setContent(`<html><head><meta charset="utf8"><style>${CSS}</style></head><body>${frame(data.slides[i], i, data.slides.length)}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    const f = path.join(out, `slide-${i + 1}.jpg`);
    await p.screenshot({path: f, type: 'jpeg', quality: 92});
    files.push(f);
  }
  // PDF: صفحة لكل شريحة بنفس المقاس
  const html = files.map(f => `<img src="data:image/jpeg;base64,${b64(f)}" style="width:1080px;height:1440px;display:block;page-break-after:always">`).join('');
  await p.setContent(`<html><body style="margin:0">${html}</body></html>`);
  await p.pdf({path: path.join(ROOT, `day-${day}/carousel.pdf`), width: '1080px', height: '1440px', printBackground: true});
  await b.close();
  console.log('done', files.length);
})();
