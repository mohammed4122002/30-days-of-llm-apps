// بيانات كاروسيل اليوم 21 (v2). كل شريحة: theme (dark/light) + out (كلمة الخلفية) + html(img, icon)
module.exports = {
  subtitle: 'اليوم 21 من 30 · تصنيف المشاعر',
  slides: [
    // 1 · الغلاف
    {theme: 'dark', out: 'SENTIMENT', outTop: 330, html: img => `
      <img class="art" src="${img('img-bubbles.png')}" style="top:170px;left:-60px;width:1200px">
      <div class="blk" style="top:860px">
        <div class="kick">DAY 21 · ARABIC SENTIMENT</div>
        <div class="t" style="margin-top:14px">بأربع أسطر كود…<br>بيعرف <span class="box">مين زعلان</span></div>
        <div class="sub" style="margin-top:26px">نموذج عربي جاهز بيقرأ تعليقات زباينك، وبيصنّفها لحاله.</div>
      </div>`},

    // 2 · المشكلة
    {theme: 'light', out: '1,000', outTop: 760, html: img => `
      <div class="blk" style="top:190px">
        <div class="kick">THE PROBLEM</div>
        <div class="t" style="margin-top:14px">1,000 تعليق باليوم…<br><span class="g">مين بيقرأهم؟</span></div>
        <div class="sub" style="margin-top:22px">وبين الألف، في زبون زعلان…<br>رح يروح لمنافسك <b>قبل ما تلاحظ.</b></div>
      </div>
      <img class="art" src="${img('img-tower.png')}" style="top:690px;left:-60px;width:1200px">`},

    // 3 · الحل
    {theme: 'dark', out: 'AI MODEL', outTop: 280, html: img => `
      <img class="art" src="${img('img-brain.png')}" style="top:150px;left:-50px;width:1180px">
      <div class="blk" style="top:830px">
        <div class="kick">THE SOLUTION · NO TRAINING</div>
        <div class="t" style="margin-top:14px">نموذج جاهز…<br><span class="g">مدرّب على العربي</span></div>
        <div class="chips" style="margin-top:30px"><span class="chip">Hugging Face</span><span class="chip">CAMeLBERT</span><span class="chip">بدون تدريب</span><span class="chip">مجاني</span></div>
      </div>`},

    // 4 · الكود
    {theme: 'light', out: 'CODE', outTop: 1040, html: () => `
      <div class="blk" style="top:190px">
        <div class="kick">THE CODE · day-21/app.py</div>
        <div class="t" style="margin-top:14px">كل الشغل… <span class="box">4 أسطر</span></div>
      </div>
      <div class="blk code" style="top:440px">
        <div class="bar"><i></i><i></i><i></i>&nbsp; app.py</div>
<pre><span class="ln">1</span><span class="k">from</span> transformers <span class="k">import</span> pipeline
<span class="ln">2</span><span class="fn">clf</span> = pipeline(<span class="st">"text-classification"</span>,
<span class="ln"></span>  model=<span class="st">"CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment"</span>)
<span class="ln">3</span><span class="k">for</span> t <span class="k">in</span> [<span class="st">"<bdi dir="rtl">الخدمة ممتازة وسريعة</bdi>"</span>, ...]:
<span class="ln">4</span>    print(t, <span class="st">"→"</span>, clf(t)[<span class="k">0</span>])</pre>
      </div>
      <div class="blk" style="top:1010px">
        <div class="sub" style="font-size:33px;line-height:1.75"><b>1</b> بنجيب أداة pipeline<br><b>2</b> بنحمّل نموذج عربي جاهز من Hugging Face<br><b>3–4</b> بنعطيه التعليقات… وبيرجّع التصنيف والثقة</div>
      </div>`},

    // 5 · النتيجة
    {theme: 'dark', html: (img, icon) => `
      <div class="blk" style="top:190px">
        <div class="kick">THE RESULT · REAL OUTPUT</div>
        <div class="t" style="margin-top:14px">النتيجة… <span class="g">بثواني</span></div>
      </div>
      ${[
        ['crop-happy.png', 'الخدمة ممتازة وسريعة', 'إيجابي', '99%', '#A6D98F', 99],
        ['crop-angry.png', 'تجربة سيئة جدًا ولن أكررها', 'سلبي', '96%', '#EE7A62', 96],
        [null, 'وصل الطلب أمس', 'محايد', '79%', '#B9B2A5', 79],
      ].map(([im, q, lb, num, c, w], k) => `
      <div class="blk glass res" style="top:${440 + k * 250}px">
        <div class="ic">${im ? `<img src="${img(im)}">` : `<div style="width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#3a3a3c,#101011)">${icon('smiley-meh', 96)}</div>`}</div>
        <div style="flex:1"><div class="q">«${q}»</div><div class="lb" style="color:${c}">← ${lb}</div>
          <div class="bar2"><i style="width:${w}%;background:${c}"></i></div></div>
        <div class="num" style="color:${c}">${num}</div>
      </div>`).join('')}
      <div class="blk" style="top:1200px"><div class="sub" style="font-size:32px">💡 المحايد ثقته أقل… لأنه فعلًا ما فيه <b>لا مدح ولا ذم.</b></div></div>`},

    // 6 · وين بتفيدك
    {theme: 'light', out: 'USE CASES', outTop: 1010, html: (img, icon) => `
      <div class="blk" style="top:190px">
        <div class="kick">REAL USE CASES</div>
        <div class="t" style="margin-top:14px">وين <span class="g">بتفيدك؟</span></div>
      </div>
      <div class="blk" style="top:440px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
        ${[['storefront', 'متجر', 'تقييمات المنتجات'], ['fork-knife', 'مطعم', 'تعليقات الطلبات'], ['first-aid-kit', 'عيادة', 'آراء المراجعين']]
          .map(([ic, t, s]) => `<div class="glass use">${icon(ic, 92)}<div class="tx">${t}</div><small>${s}</small></div>`).join('')}
      </div>
      <div class="blk" style="top:830px;background:#0E0E10;color:#F4EFE6;border-radius:34px;padding:40px 44px;box-shadow:0 30px 70px rgba(40,30,5,.3)">
        <div class="kick" style="color:#E8C066">THE DAILY PLAN</div>
        <div style="font:900 44px/1.5 CL,C;margin-top:10px">كل صباح: صنّف تعليقات امبارح…<br>و<span style="color:#E8C066">ابدأ بالسلبي.</span></div>
        <div style="font:400 30px/1.5 CL,C;opacity:.7;margin-top:10px">الزبون الزعلان اللي بترد عليه بسرعة… ممكن يرجع.</div>
      </div>`},

    // 7 · القواعد
    {theme: 'dark', out: 'SAVE', outTop: 1010, html: () => `
      <div class="blk" style="top:190px">
        <div class="kick">SAVE THIS · CHEAT SHEET</div>
        <div class="t" style="margin-top:14px">احفظ <span class="box">3 قواعد</span></div>
      </div>
      ${[
        ['01', 'استعمل نموذج مدرّب على العربي', 'عشان يفهم اللهجات والتعابير العربية.'],
        ['02', 'الثقة تحت 80%؟ راجعه بعينك', 'زي «وصل الطلب أمس»: ثقته 79%.'],
        ['03', 'المحايد مش دايمًا يعني تمام', 'الزبون الساكت… ممكن يكون زعلان.'],
      ].map(([n, t, s], k) => `<div class="blk glass rule" style="top:${430 + k * 235}px"><div class="n">${n}</div><div class="tx">${t}<small>${s}</small></div></div>`).join('')}
      <div class="blk" style="top:1170px;text-align:center"><span class="pill solid">🔖 احفظ البوست… وارجعله</span></div>`},

    // 8 · CTA
    {theme: 'dark', out: 'COMMENT', outTop: 300, html: img => `
      <img class="art" src="${img('img-bubbles.png')}" style="top:200px;left:90px;width:900px">
      <div class="blk" style="top:760px;text-align:center">
        <div class="kick" style="text-align:center">GET THE CODE</div>
        <div class="t" style="margin-top:14px">بدك الكود؟<br>اكتب <span class="box">«تصنيف»</span></div>
        <div class="sub" style="margin-top:22px">بالتعليقات… وببعتلك ياه كامل على الخاص 📩</div>
        <div style="margin-top:40px;display:flex;gap:18px;justify-content:center"><span class="pill solid">تابعني · 30 يوم</span><span class="pill">بكرة: نبني Dataset</span></div>
      </div>`},
  ],
};
