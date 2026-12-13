// بيانات كاروسيل اليوم 21 (v2). كل شريحة: theme (dark/light) + out (كلمة الخلفية) + html({img, icon, A, O})
// A(صورة، x، y، عرض، قاعدة) = صورة AI مع انعكاس أرضي · O(مجسّم، x، y، عرض) = مجسّم 3D ذهبي
module.exports = {
  subtitle: 'اليوم 21 من 30 · تصنيف المشاعر',
  slides: [
    // 1 · الغلاف: خطّاف عاطفي
    {theme: 'dark', out: 'SENTIMENT', outTop: 300, html: ({A}) => `
      ${A('img-bubbles.png', -80, 140, 1240, .84)}
      <div class="blk" style="top:860px">
        <div class="kick">DAY 21 · ARABIC SENTIMENT</div>
        <div class="t" style="margin-top:10px">زبونك زعلان…<br>وإنت <span class="box">ما بتعرف!</span></div>
        <div class="sub" style="margin-top:16px">بـ4 أسطر كود… الذكاء الاصطناعي بيقلّك مين.</div>
      </div>`},

    // 2 · المشكلة: قصة داخل الصورة
    {theme: 'light', out: '1,000', outTop: 700, html: ({A}) => `
      <div class="blk" style="top:180px">
        <div class="kick">THE PROBLEM</div>
        <div class="t" style="margin-top:10px">1,000 تعليق باليوم…<br><span class="g">مين بيقرأهم؟</span></div>
        <div class="sub" style="margin-top:14px">ولا حدا. والزبون الزعلان بيروح لمنافسك… <b>بصمت.</b></div>
      </div>
      ${A('img-tower.png', -40, 560, 1160, .93)}
      <div class="tag r" style="left:70px;top:830px">😠 هاد زعلان</div>
      <div class="tag l" style="right:80px;top:990px">🙂 وهاد مبسوط</div>`},

    // 3 · الحل
    {theme: 'dark', out: 'AI MODEL', outTop: 270, html: ({A}) => `
      ${A('img-brain.png', -60, 120, 1200, .95)}
      <div class="blk" style="top:840px">
        <div class="kick">THE SOLUTION · NO TRAINING</div>
        <div class="t" style="margin-top:10px">نموذج جاهز…<br><span class="g">بيفهم عربي</span></div>
        <div class="chips" style="margin-top:22px"><span class="chip">Hugging Face</span><span class="chip">CAMeLBERT</span><span class="chip">بدون تدريب</span><span class="chip">مجاني</span></div>
      </div>`},

    // 4 · الكود: الرقم 4 طالع من الشاشة
    {theme: 'light', out: 'CODE', outTop: 1010, html: ({O}) => `
      ${O('3d-four.png', 10, 90, 520, -4)}
      <div class="blk" style="top:200px;left:500px">
        <div class="kick">THE CODE</div>
        <div class="t" style="margin-top:10px;font-size:88px">كل الشغل<br><span class="g">أربع أسطر.</span></div>
      </div>
      <div class="blk code" style="top:590px">
        <div class="bar"><i></i><i></i><i></i>&nbsp; day-21/app.py</div>
<pre><span class="ln">1</span><span class="k">from</span> transformers <span class="k">import</span> pipeline
<span class="ln">2</span><span class="fn">clf</span> = pipeline(<span class="st">"text-classification"</span>,
<span class="ln"></span>  model=<span class="st">"CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment"</span>)
<span class="ln">3</span><span class="k">for</span> t <span class="k">in</span> [<span class="st">"<bdi dir="rtl">الخدمة ممتازة وسريعة</bdi>"</span>, ...]:
<span class="ln">4</span>    print(t, <span class="st">"→"</span>, clf(t)[<span class="k">0</span>])</pre>
      </div>
      <div class="blk" style="top:1040px">
        <div class="sub" style="font-size:32px;line-height:1.7"><b>1</b> بنجيب أداة pipeline<br><b>2</b> بنحمّل نموذج عربي جاهز من Hugging Face<br><b>3–4</b> بنعطيه التعليقات… وبيرجّع التصنيف والثقة</div>
      </div>`},

    // 5 · النتيجة: 99% ذهبية
    {theme: 'dark', html: ({img, icon, O}) => `
      ${O('3d-pct99.png', -10, 20, 600, -3)}
      <div class="blk" style="top:200px;left:560px">
        <div class="kick">REAL OUTPUT</div>
        <div class="t" style="margin-top:10px">النتيجة؟</div>
      </div>
      ${[
        ['crop-happy.png', 'الخدمة ممتازة وسريعة', 'إيجابي', '99%', '#A6D98F', 99],
        ['crop-angry.png', 'تجربة سيئة جدًا ولن أكررها', 'سلبي', '96%', '#EE7A62', 96],
        [null, 'وصل الطلب أمس', 'محايد', '79%', '#B9B2A5', 79],
      ].map(([im, q, lb, num, c, w], k) => `
      <div class="blk glass res" style="top:${530 + k * 225}px">
        <div class="ic">${im ? `<img src="${img(im)}">` : `<div style="width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#3a3a3c,#101011)">${icon('smiley-meh', 96)}</div>`}</div>
        <div style="flex:1"><div class="q">«${q}»</div><div class="lb" style="color:${c}">← ${lb}</div>
          <div class="bar2"><i style="width:${w}%;background:${c}"></i></div></div>
        <div class="num" style="color:${c}">${num}</div>
      </div>`).join('')}
      <div class="blk" style="top:1205px"><div class="sub" style="font-size:30px">💡 المحايد ثقته أقل… لأنه فعلًا ما فيه <b>لا مدح ولا ذم.</b></div></div>`},

    // 6 · وين بتفيدك: أيقونات ذهبية طالعة من الكروت
    {theme: 'light', out: 'USE CASES', outTop: 1000, html: ({O}) => `
      <div class="blk" style="top:190px">
        <div class="kick">REAL USE CASES</div>
        <div class="t" style="margin-top:10px">وين <span class="g">بتفيدك؟</span></div>
      </div>
      <div class="blk" style="top:590px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
        ${[['متجر', 'تقييمات المنتجات'], ['مطعم', 'تعليقات الطلبات'], ['عيادة', 'آراء المراجعين']]
          .map(([t, s]) => `<div class="glass use" style="padding-top:110px"><div class="tx">${t}</div><small>${s}</small></div>`).join('')}
      </div>
      ${O('3d-store.png', 719, 370, 280)}${O('3d-food.png', 399, 370, 280)}${O('3d-clinic.png', 80, 370, 280)}
      <div class="blk" style="top:930px;background:#0E0E10;color:#F4EFE6;border-radius:34px;padding:36px 44px;box-shadow:0 30px 70px rgba(40,30,5,.3)">
        <div class="kick" style="color:#E8C066">THE DAILY PLAN</div>
        <div style="font:900 44px/1.45 CL,C;margin-top:8px">كل صباح: صنّف تعليقات امبارح…<br>و<span style="color:#E8C066">ابدأ بالسلبي.</span></div>
        <div style="font:400 29px/1.5 CL,C;opacity:.7;margin-top:8px">الزبون الزعلان اللي بترد عليه بسرعة… ممكن يرجع.</div>
      </div>`},

    // 7 · القواعد: الرقم 3 ضخم
    {theme: 'dark', out: 'SAVE', outTop: 380, html: ({O}) => `
      ${O('3d-three.png', -40, 110, 560, 4)}
      <div class="blk" style="top:200px;left:520px">
        <div class="kick">SAVE THIS · CHEAT SHEET</div>
        <div class="t" style="margin-top:10px">احفظ هاي<br><span class="g">القواعد</span></div>
      </div>
      ${[
        ['01', 'استعمل نموذج مدرّب على العربي', 'عشان يفهم اللهجات والتعابير العربية.'],
        ['02', 'الثقة تحت 80%؟ راجعه بعينك', 'زي «وصل الطلب أمس»: ثقته 79%.'],
        ['03', 'المحايد مش دايمًا يعني تمام', 'الزبون الساكت… ممكن يكون زعلان.'],
      ].map(([n, t, s], k) => `<div class="blk glass rule" style="top:${640 + k * 195}px;padding:24px 34px"><div class="n" style="font-size:80px">${n}</div><div class="tx">${t}<small>${s}</small></div></div>`).join('')}`},

    // 8 · CTA: فقاعة ذهبية
    {theme: 'dark', out: 'COMMENT', outTop: 280, html: ({O}) => `
      ${O('3d-chat.png', 230, 110, 620, -6)}
      <div class="blk" style="top:760px;text-align:center">
        <div class="kick" style="text-align:center">GET THE CODE</div>
        <div class="t" style="margin-top:10px">بدك الكود؟<br>اكتب <span class="box">«تصنيف»</span></div>
        <div class="sub" style="margin-top:14px">بالتعليقات… وببعتلك ياه كامل على الخاص 📩</div>
        <div style="margin-top:30px;display:flex;gap:18px;justify-content:center"><span class="pill solid">تابعني · 30 يوم</span><span class="pill">بكرة: نبني Dataset</span></div>
      </div>`},
  ],
};
