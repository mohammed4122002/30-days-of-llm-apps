// اليوم 21 — تحليل المشاعر بالعربي. كل شريحة: صورة بطل + عنوان قصير + قطع زجاج بتشرح.
const P = (img, x, y, w, extra = '') => `<img class="hero" src="${img('brand/portrait.jpg')}" style="left:${x}px;top:${y}px;width:${w}px;
 -webkit-mask-image:radial-gradient(60% 62% at 50% 40%,#000 55%,transparent 100%);${extra}">`;
const glowG = (x, y, s, o = .45) => `<div class="glow" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:rgba(242,196,90,${o})"></div>`;
const arc = (x, y, s, rot = 0) => `<div class="arc" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${rot}deg)"></div>`;
const chip = (x, y, emoji, bg, t, s, side = 'right', rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const fade = `<div style="position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(transparent,#070707 75%);z-index:9"></div>`;

module.exports = {
  tag: '30 DAYS · LLM · 21',
  slides: [
    { html: ({img}) => `
      ${glowG(240, 520, 600, .28)}${arc(110, 470, 860, -20)}${arc(200, 560, 680, 160)}
      ${P(img, 110, 430, 860)}${fade}
      <div class="kick" style="top:150px">DAY 21 · SENTIMENT AI</div>
      <div class="h1" style="top:190px">زبونك زعلان؟<br><span class="g">الـAI</span> بيعرف.</div>
      ${chip(40, 640, '😠', 'rgba(238,122,98,.25)', 'سلبي · 96%', '«تجربة سيئة جدًا»', 'right', 4)}
      ${chip(40, 860, '🙂', 'rgba(166,217,143,.25)', 'إيجابي · 99%', '«الخدمة ممتازة»', 'left', -4)}
      ${chip(60, 1090, '😐', 'rgba(185,178,165,.25)', 'محايد · 79%', '«وصل الطلب أمس»', 'right', 3)}
      <div class="gl" style="left:60px;top:1170px;font-size:30px">⚡ بـ4 أسطر كود بس</div>` },

    { theme: 'light', html: ({img}) => `
      <div class="kick" style="top:150px">THE PROBLEM</div>
      <div class="h1" style="top:190px">1,000 تعليق…<br><span class="g">مين بيقرأهم؟</span></div>
      <div class="sub" style="top:470px">ولا حدا. والزبون الزعلان بيروح لمنافسك… <b>بصمت.</b></div>
      <img class="hero mul" src="${img('img-tower.png')}" style="left:-130px;top:560px;width:1340px">
      ${chip(30, 760, '😠', '#F6D3CB', '«الطلب اتأخر 3 أيام»', 'ما حدا ردّ عليه', 'left', -3)}
      ${chip(30, 1040, '🙂', '#DDEFD3', '«أحلى خدمة»', 'ضاع بين ألف تعليق', 'right', 3)}` },

    { html: ({img}) => `
      ${glowG(290, 640, 520, .22)}
      <div class="kick" style="top:150px">THE SOLUTION</div>
      <div class="h1" style="top:190px">نموذج جاهز…<br><span class="g">بيفهم عربي</span></div>
      <img class="hero scr" src="${img('img-brain.png')}" style="left:-170px;top:430px;width:1420px">
      <div class="gl" style="right:60px;top:560px">🤗 Hugging Face</div>
      <div class="gl" style="left:60px;top:700px;direction:ltr">CAMeLBERT</div>
      <div class="gl" style="right:70px;top:1110px">🧠 بيفهم اللهجات</div>
      <div class="gl" style="left:70px;top:1180px">💸 مجاني · بدون تدريب</div>` },

    { html: ({img}) => `
      ${glowG(240, 520, 600, .2)}${arc(-200, 380, 900, 30)}
      <div class="kick" style="top:150px">THE CODE</div>
      <div class="h1" style="top:190px">كل الشغل…<br><span class="g">4 أسطر</span></div>
      <div class="code" style="top:470px;font-size:24px;left:64px;right:64px"><span class="k">from</span> transformers <span class="k">import</span> pipeline

clf = pipeline(<span class="st">"text-classification"</span>,
  model=<span class="st">"CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment"</span>)

clf(<span class="st">"<bdi dir=rtl>الخدمة ممتازة</bdi>"</span>)</div>
      <div class="pill3" style="top:790px;font-size:34px;padding:14px 30px"><span class="n" style="font-size:46px">1</span><span>pipeline<small>أداة جاهزة… بتختصر كل التعقيد</small></span></div>
      <div class="pill3" style="top:960px;font-size:34px;padding:14px 30px"><span class="n" style="font-size:46px">2</span><span>model<small>نموذج متدرّب على عربي ولهجات</small></span></div>
      <div class="pill3 hot" style="top:1130px;font-size:34px;padding:14px 30px"><span class="n" style="font-size:46px">3</span><span><bdi dir=ltr>clf("…")</bdi><small>بترجعلك المشاعر + نسبة الثقة</small></span></div>` },

    { html: () => `
      ${glowG(240, 560, 600, .3)}${arc(150, 480, 780, -30)}
      <div class="kick" style="top:150px">THE RESULT</div>
      <div class="h1" style="top:190px">النتيجة…<br><span class="g">بثانية</span></div>
      <div class="phone" style="left:320px;top:470px;height:860px"><div class="scr"><div class="isl"></div>
        <div style="font:900 28px C;margin-top:6px">تعليقات اليوم</div>
        <div class="rv"><div class="q">«الخدمة ممتازة وسريعة»</div><span class="tg" style="background:rgba(166,217,143,.2);color:#A6D98F">🙂 إيجابي 99%</span></div>
        <div class="rv"><div class="q">«تجربة سيئة جدًا ولن أكررها»</div><span class="tg" style="background:rgba(238,122,98,.2);color:#EE7A62">😠 سلبي 96%</span></div>
        <div class="rv"><div class="q">«وصل الطلب أمس»</div><span class="tg" style="background:rgba(185,178,165,.2);color:#CFC8BA">😐 محايد 79%</span></div>
      </div></div>
      ${chip(20, 640, '🔔', 'rgba(238,122,98,.25)', 'تنبيه فوري', 'زبون زعلان', 'right', 4)}
      ${chip(30, 1060, '📊', 'rgba(242,196,90,.25)', '99%', 'ثقة النموذج', 'left', -4)}` },

    { html: ({img, icon}) => `
      <div class="kick" style="top:150px">USE CASES</div>
      <div class="h1" style="top:190px">وين <span class="g">بتفيدك؟</span></div>
      <img class="hero scr" src="${img('img-bubbles.png')}" style="left:0;top:290px;width:1080px">
      ${[['storefront', 'متجر', 'اعرف أي منتج بيزعّل الزباين'], ['fork-knife', 'مطعم', 'رد على الزعلان قبل تقييم ⭐1'], ['first-aid-kit', 'عيادة', 'قيس رضا المرضى كل أسبوع']]
        .map(([ic, t, s], k) => `<div class="pill3${k == 0 ? ' hot' : ''}" style="top:${790 + k * 175}px;font-size:38px;padding:18px 30px"><span class="n">${icon(ic, 58, k == 0 ? '#0A0A0B' : 'url(#gg)')}</span><span>${t}<small style="font-size:26px">${s}</small></span></div>`).join('')}` },

    { theme: 'light', html: () => `
      <div style="position:absolute;left:-40px;top:160px;font:800 760px/1 M;color:transparent;-webkit-text-stroke:3px rgba(143,106,31,.22);z-index:1">3</div>
      <div class="kick" style="top:150px">SAVE THIS</div>
      <div class="h1" style="top:190px">احفظ<br><span class="g">3 قواعد</span></div>
      ${[['النموذج لازم يعرف لهجتك', 'CAMeLBERT-da متدرّب على اللهجات'], ['«المحايد» أصعب حالة', 'ثقته 79% بس… راجعه بإيدك'], ['ابدأ بنموذج جاهز', 'درّب نموذجك بس لما الجاهز يفشل']]
        .map(([t, s], k) => `<div class="pill3" style="top:${560 + k * 230}px;background:#fff;border:1.5px solid rgba(143,106,31,.2);box-shadow:0 24px 50px rgba(80,60,20,.14)"><span class="n" style="color:#B8862B">0${k + 1}</span><span>${t}<small>${s}</small></span></div>`).join('')}
      <div class="gl" style="left:64px;top:1260px;font-size:28px">🔖 احفظ البوست… بترجعله</div>` },

    { html: ({img}) => `
      ${glowG(240, 560, 600, .3)}${arc(110, 500, 860, 200)}
      ${P(img, 110, 470, 860)}${fade}
      <div class="kick" style="top:150px">GET THE CODE</div>
      <div class="h1" style="top:190px">بدك الكود؟<br>اكتب <span class="g">«تصنيف»</span></div>
      ${chip(40, 700, '💬', 'rgba(242,196,90,.25)', 'تصنيف', 'اكتبها بالتعليقات', 'right', 4)}
      ${chip(40, 930, '📩', 'rgba(242,196,90,.25)', 'بوصلك عالخاص', 'الكود كامل', 'left', -4)}
      <div class="gl" style="right:60px;top:1170px;font-size:28px">➕ تابعني · بكرة: نبني Dataset</div>` },
  ],
};
