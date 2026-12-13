const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const R='/home/user/30-days-of-llm-apps', NM=process.env.FONTS;
const b64=p=>fs.readFileSync(p).toString('base64');
const font=(fam,w,f)=>`@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff2;base64,${b64(path.join(NM,'@fontsource',f))})}`;
const html=`<html><head><meta charset="utf8"><style>${font('C',900,'cairo/files/cairo-arabic-900-normal.woff2')}${font('C',700,'cairo/files/cairo-arabic-700-normal.woff2')}${font('L',900,'cairo/files/cairo-latin-900-normal.woff2')}${font('M',800,'jetbrains-mono/files/jetbrains-mono-latin-800-normal.woff2')}
*{margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;background:#050505;font-family:L,C}
.bg{position:absolute;left:-180px;top:0;width:1440px;height:1920px;object-fit:cover;filter:contrast(1.08) saturate(1.12)}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#050505 0%,rgba(5,5,5,.6) 28%,transparent 45%,transparent 60%,rgba(5,5,5,.85) 80%,#050505)}
.v{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 50%,transparent 45%,rgba(0,0,0,.75))}
.wm{position:absolute;top:110px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:18px;padding:10px 30px 10px 12px;border-radius:60px;background:rgba(10,10,11,.6);border:2px solid rgba(242,196,90,.5)}
.wm img{width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:50% 25%;border:3px solid #F2C45A}
.wm b{display:block;font:900 34px C;color:#fff}.wm span{display:block;font:800 21px M;color:#F2C45A;letter-spacing:2px;direction:ltr;text-align:right}
.t{position:absolute;top:300px;left:0;right:0;text-align:center;direction:rtl;font:900 150px/1.15 C;color:#fff;text-shadow:0 0 50px rgba(242,196,90,.35),0 8px 30px #000}
.bx{display:inline-block;margin-top:20px;padding:0 44px 16px;border-radius:30px;background:linear-gradient(120deg,#FFE9AE,#F2C45A 50%,#C9A24B);color:#0A0A0B;text-shadow:none;font-size:110px;transform:rotate(-2.5deg);box-shadow:0 0 80px rgba(242,196,90,.6)}
.d{position:absolute;bottom:300px;left:0;right:0;text-align:center;font:800 40px M;color:#F2C45A;letter-spacing:8px;direction:ltr}
.d2{position:absolute;bottom:220px;left:0;right:0;text-align:center;font:700 44px C;color:#fff;direction:rtl}
</style></head><body><img class="bg" src="data:image/jpeg;base64,${b64(R+'/day-21/assets/carousel-v4/hook.jpg')}"><div class="v"></div><div class="sh"></div>
<div class="wm"><img src="data:image/jpeg;base64,${b64(R+'/brand/avatar.jpg')}"><div><b>محمد أبو سعادة</b><span>AI AGENT ENGINEER</span></div></div>
<div class="t">زبونك زعلان؟<br><span class="bx">وإنت ما بتعرف!</span></div>
<div class="d">DAY 21 / 30</div><div class="d2">تحليل المشاعر بالعربي · بـ4 أسطر كود</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:R+'/day-21/reel-cover.jpg',type:'jpeg',quality:92});await b.close();console.log('ok')})();
