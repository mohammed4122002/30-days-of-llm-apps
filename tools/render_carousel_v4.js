// كاروسيل v4 (مشهد سينمائي كامل بكل شريحة)
// كاروسيل v3: «صورة بطل» كبيرة بكل شريحة + عنوان 3-5 كلمات + قطع زجاج عائمة بتشرح الصورة + أقواس نيون ذهبية.
// الاستخدام: FONTS=<node_modules> NODE_PATH=<playwright> node tools/render_carousel_v3.js 21
// البيانات: tools/carousel_v4/dayNN.js · الصور: day-NN/assets/carousel-v2/
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), NM = process.env.FONTS;
const day = String(process.argv[2] || '21').padStart(2, '0');
const DIR = path.join(ROOT, `day-${day}/assets/carousel-v4`);
const data = require(path.join(__dirname, `carousel_v4/day${day}.js`));
const b64 = p => fs.readFileSync(p).toString('base64');
const font = (fam, w, f) => `@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(NM, '@fontsource', f))})}`;
const img = f => { const p = fs.existsSync(path.join(DIR, f)) ? path.join(DIR, f) : path.join(ROOT, f);
  return `data:image/${path.extname(p).slice(1).replace('jpg', 'jpeg')};base64,${b64(p)}`; };
const icon = (n, size = 40, fill = 'url(#gg)') => fs.readFileSync(path.join(NM, '@phosphor-icons/core/assets/fill', `${n}-fill.svg`), 'utf8')
  .replace('<svg ', `<svg width="${size}" height="${size}" `).replace('fill="currentColor"', `fill="${fill}"`);

const CSS = `
${font('C', 400, 'cairo/files/cairo-arabic-400-normal.woff2')}${font('C', 700, 'cairo/files/cairo-arabic-700-normal.woff2')}${font('C', 900, 'cairo/files/cairo-arabic-900-normal.woff2')}
${font('L', 400, 'cairo/files/cairo-latin-400-normal.woff2')}${font('L', 700, 'cairo/files/cairo-latin-700-normal.woff2')}${font('L', 900, 'cairo/files/cairo-latin-900-normal.woff2')}
${font('M', 500, 'jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}${font('M', 800, 'jetbrains-mono/files/jetbrains-mono-latin-800-normal.woff2')}
*{margin:0;padding:0;box-sizing:border-box}
:root{--g1:#FFF1C4;--g2:#F2C45A;--g3:#C9A24B;--g4:#8F6A1F;--ink:#0A0A0B}
body{width:1080px;height:1440px;overflow:hidden;font-family:L,C;direction:rtl}
.s{position:relative;width:1080px;height:1440px;overflow:hidden;background:#070707;color:#F6F1E7}
.s.light{background:radial-gradient(900px 800px at 50% 55%,#FFFDF8,#EFE8DA 75%);color:var(--ink)}
.hex{position:absolute;inset:0;opacity:.10;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'><path d='M28 0L56 16v32L28 64 0 48V16zM28 64v33' fill='none' stroke='%23C9A24B' stroke-width='1'/></svg>");
 -webkit-mask-image:radial-gradient(700px 600px at 50% 45%,#000,transparent)}
.light .hex{opacity:.12}
.glow{position:absolute;border-radius:50%;filter:blur(90px);pointer-events:none}
.arc{position:absolute;border-radius:50%;border:3px solid transparent;pointer-events:none;
 background:linear-gradient(#0000,#0000) padding-box,linear-gradient(180deg,#FFE7A8,#F2C45A 30%,rgba(242,196,90,0) 70%) border-box;
 -webkit-mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0);
 box-shadow:0 0 40px rgba(242,196,90,.35)}
.hd{position:absolute;top:54px;right:60px;left:60px;display:flex;justify-content:space-between;align-items:center;z-index:20}
.brand{display:flex;align-items:center;gap:14px;font:900 28px C}
.brand i{width:46px;height:46px;border-radius:14px;background:linear-gradient(135deg,var(--g1),var(--g2),var(--g4));display:grid;place-items:center;font:900 22px M;color:var(--ink);font-style:normal}
.hd .tagl{font:500 22px M;opacity:.6;direction:ltr}
.hero{position:absolute;z-index:3}
.hero.scr{mix-blend-mode:screen}.hero.mul{mix-blend-mode:multiply}
.h1{position:absolute;right:64px;left:64px;z-index:10;font:900 116px/1.08 C;letter-spacing:-1.5px}
.h1 .g{background:linear-gradient(100deg,#FFF3CC,#F2C45A 45%,#C9A24B 80%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 0 30px rgba(242,196,90,.35))}
.light .h1 .g{background:linear-gradient(100deg,#C08E2A,#8F6A1F);-webkit-background-clip:text;filter:none}
.sub{position:absolute;right:64px;left:64px;z-index:10;font:400 40px/1.45 L,C;opacity:.78}
.sub b{font-weight:900;color:var(--g2);opacity:1}.light .sub b{color:var(--g4)}
.kick{position:absolute;right:64px;z-index:10;font:800 24px M;letter-spacing:5px;color:var(--g2);direction:ltr}
.light .kick{color:var(--g4)}
.gl{position:absolute;z-index:12;display:flex;align-items:center;gap:16px;padding:18px 26px;border-radius:26px;white-space:nowrap;
 background:linear-gradient(150deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1.5px solid rgba(255,236,190,.35);
 backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 24px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25);font:900 32px L,C}
.gl small{display:block;font:400 22px L,C;opacity:.7}
.gl .dot{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;font-size:32px;flex:none}
.light .gl{background:rgba(255,255,255,.75);border:1.5px solid rgba(143,106,31,.25);box-shadow:0 24px 50px rgba(80,60,20,.18)}
.ft{position:absolute;bottom:46px;right:60px;left:60px;display:flex;justify-content:space-between;align-items:center;z-index:20}
.ft .h{font:500 22px M;opacity:.6;direction:ltr}
.ft .nx{display:flex;align-items:center;gap:12px;font:700 26px C;padding:12px 26px;border-radius:40px;background:linear-gradient(120deg,var(--g1),var(--g2),var(--g3));color:var(--ink)}
.dots{display:flex;gap:8px;direction:ltr}.dots i{width:10px;height:10px;border-radius:10px;background:currentColor;opacity:.25}.dots i.on{width:34px;opacity:1;background:var(--g2)}
.phone{position:absolute;z-index:8;width:440px;height:900px;border-radius:66px;background:#050506;padding:18px;
 box-shadow:0 0 0 3px #2b2620,0 0 0 6px #0d0c0b,0 60px 120px rgba(0,0,0,.7),0 0 120px rgba(242,196,90,.18)}
.phone .scr{width:100%;height:100%;border-radius:50px;background:linear-gradient(180deg,#17140f,#0b0a09);overflow:hidden;padding:70px 22px 22px;position:relative}
.phone .isl{position:absolute;top:18px;left:50%;transform:translateX(-50%);width:130px;height:36px;border-radius:20px;background:#000}
.rv{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:18px 20px;margin-top:16px}
.rv .q{font:700 25px/1.4 C}
.rv .tg{display:inline-flex;gap:8px;align-items:center;margin-top:10px;font:900 22px L,C;padding:6px 14px;border-radius:14px}
.code{position:absolute;z-index:11;white-space:pre;direction:ltr;text-align:left;border-radius:28px;padding:22px 28px;font:500 25px/1.65 M;color:#EDE6D6;
 background:rgba(14,13,11,.82);border:1.5px solid rgba(242,196,90,.45);backdrop-filter:blur(16px);box-shadow:0 40px 80px rgba(0,0,0,.6)}
.code .k{color:#F2C45A}.code .st{color:#B9D98C}
.pill3{position:absolute;right:64px;left:64px;z-index:10;display:flex;align-items:center;gap:26px;padding:30px 36px;border-radius:34px;font:900 44px L,C;
 background:linear-gradient(150deg,rgba(255,255,255,.12),rgba(255,255,255,.03));border:1.5px solid rgba(255,236,190,.28);box-shadow:0 30px 70px rgba(0,0,0,.5)}
.pill3 small{display:block;font:400 28px L,C;opacity:.7;margin-top:2px}
.pill3 .n{font:800 64px M;color:var(--g2);width:96px;text-align:center;flex:none;direction:ltr}
.pill3.hot{background:linear-gradient(120deg,#FFE9AE,#F2C45A 50%,#C9A24B);color:var(--ink);border:0;box-shadow:0 30px 80px rgba(242,196,90,.35)}
.pill3.hot .n{color:var(--ink)}

.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;filter:contrast(1.08) saturate(1.1)}
.shadeT{position:absolute;left:0;right:0;top:0;height:700px;background:linear-gradient(#070707 12%,rgba(7,7,7,.8) 50%,transparent);z-index:1}
.shadeB{position:absolute;left:0;right:0;bottom:0;height:360px;background:linear-gradient(transparent,rgba(7,7,7,.85) 60%,#070707);z-index:1}
.vig{position:absolute;inset:0;z-index:1;background:radial-gradient(120% 90% at 50% 55%,transparent 55%,rgba(0,0,0,.6))}
.hdc{position:absolute;top:56px;left:0;right:0;display:flex;justify-content:center;z-index:20}
.ttl{position:absolute;left:50px;right:50px;text-align:center;z-index:10;font:900 112px/1.15 L,C;color:#fff;letter-spacing:-1px;
 text-shadow:0 0 40px rgba(242,196,90,.35),0 6px 30px rgba(0,0,0,.8)}
.ttl .g{background:linear-gradient(100deg,#FFF3CC,#F2C45A 45%,#C9A24B 80%);-webkit-background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 24px rgba(242,196,90,.45))}
.ttl .bx{display:inline-block;margin-top:14px;padding:0 34px 10px;border-radius:22px;background:linear-gradient(120deg,#FFE9AE,#F2C45A 50%,#C9A24B);color:#0A0A0B;text-shadow:none;
 font-size:.78em;transform:rotate(-2deg);box-shadow:0 0 60px rgba(242,196,90,.55),0 20px 40px rgba(0,0,0,.5)}
.sb{position:absolute;left:80px;right:80px;text-align:center;z-index:10;font:700 38px/1.5 L,C;color:#F3EBDD;text-shadow:0 4px 20px rgba(0,0,0,.9)}
.sb b{color:var(--g2)}
.pg{font:800 24px M;color:var(--g2);direction:ltr}

.wm{display:flex;align-items:center;gap:16px;padding:10px 26px 10px 12px;border-radius:60px;background:rgba(10,10,11,.55);border:1.5px solid rgba(242,196,90,.45);
 backdrop-filter:blur(14px);box-shadow:0 10px 40px rgba(0,0,0,.5),0 0 30px rgba(242,196,90,.15)}
.wm img{width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:50% 25%;border:2.5px solid #F2C45A;box-shadow:0 0 18px rgba(242,196,90,.5)}
.wm b{display:block;font:900 29px/1.2 C;color:#fff}
.wm span{display:block;font:700 19px/1.3 M;color:#F2C45A;letter-spacing:1.5px;direction:ltr;text-align:right}
.grain{position:absolute;inset:0;z-index:30;pointer-events:none;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.frm{position:absolute;inset:26px;z-index:25;pointer-events:none;border:1.5px solid rgba(242,196,90,.22);border-radius:34px}
`;
const GRAD = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".45" stop-color="#F2C45A"/><stop offset="1" stop-color="#8F6A1F"/></linearGradient></defs></svg>`;

function frame(s, i, n) {
  return `<div class="s">${GRAD}
  <img class="bg" src="${img(s.bg)}" style="${s.bgStyle || ''}"><div class="vig"></div><div class="shadeT"></div><div class="shadeB"></div>
  <div class="hdc"><div class="wm"><img src="${img('brand/avatar.jpg')}"><div><b>محمد أبو سعادة</b><span>AI AGENT ENGINEER</span></div></div></div>
  ${s.html({img, icon})}
  <div class="ft"><span class="h">@eng_mohammed_saada</span>
   <span class="pg">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span>
   ${i < n - 1 ? `<span class="nx">اسحب ←</span>` : `<span class="nx">من غزة… للعالم</span>`}</div><div class="frm"></div><div class="grain"></div></div>`;
}

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1080, height: 1440}});
  const out = path.join(ROOT, `day-${day}/assets`); const files = [];
  for (const f of fs.readdirSync(out)) if (/^slide-\d+\.jpg$/.test(f)) fs.unlinkSync(path.join(out, f));
  for (let i = 0; i < data.slides.length; i++) {
    await p.setContent(`<html><head><meta charset="utf8"><style>${CSS}</style></head><body>${frame(data.slides[i], i, data.slides.length)}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    const f = path.join(out, `slide-${i + 1}.jpg`); await p.screenshot({path: f, type: 'jpeg', quality: 93}); files.push(f);
  }
  await p.setContent(`<html><body style="margin:0">${files.map(f => `<img src="data:image/jpeg;base64,${b64(f)}" style="width:1080px;height:1440px;display:block;page-break-after:always">`).join('')}</body></html>`);
  await p.pdf({path: path.join(ROOT, `day-${day}/carousel.pdf`), width: '1080px', height: '1440px', printBackground: true});
  await b.close(); console.log('done', files.length);
})();
