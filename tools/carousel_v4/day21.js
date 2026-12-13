// اليوم 21 — v4: كل شريحة مشهد سينمائي كامل (FLUX) + عنوان ضخم + كلمة بصندوق ذهبي.
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const card = (x, ic, t, s, icon, hot) => `<div class="gl" style="left:${x}px;top:1060px;width:300px;height:230px;flex-direction:column;justify-content:center;text-align:center;gap:10px;white-space:normal;${hot ? 'background:linear-gradient(140deg,#FFE9AE,#F2C45A 55%,#C9A24B);color:#0A0A0B;border:0' : ''}">
 ${icon(ic, 64, hot ? '#0A0A0B' : 'url(#gg)')}<span style="font-size:38px">${t}<small style="font-size:23px;margin-top:4px">${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;

module.exports = {
  slides: [
    { bg: 'hook.jpg', html: () => `
      <div class="ttl" style="top:150px">زبونك زعلان؟<br><span class="bx">وإنت ما بتعرف!</span></div>
      <div class="sb" style="top:1180px">الـAI بيقلّك مين زعلان… بـ<b>4 أسطر كود</b></div>` },

    { bg: 'pile.jpg', html: () => `
      <div class="ttl" style="top:150px">1,000 تعليق<br><span class="g">مين بيقرأهم؟</span></div>
      <div class="sb" style="top:1180px">ولا حدا… والزبون الزعلان <b>بيروح لمنافسك بصمت</b></div>` },

    { bg: 'brain.jpg', html: () => `
      <div class="ttl" style="top:150px">الحل؟<br><span class="bx">AI بيفهم عربي</span></div>
      ${chip('right', 50, 880, '🤗', 'rgba(242,196,90,.25)', 'Hugging Face', 'نموذج جاهز', 4)}
      ${chip('left', 50, 1000, '🧠', 'rgba(242,196,90,.25)', 'CAMeLBERT', 'بيفهم اللهجات', -4)}
      <div class="sb" style="top:1190px"><b>مجاني</b> · بدون تدريب · بدون داتا</div>` },

    { bg: 'laptop.jpg', html: () => `
      <div class="ttl" style="top:150px">كل الشغل<br><span class="bx">4 أسطر بس</span></div>
      <div class="code" style="top:820px;left:60px;right:60px;font-size:25px"><span class="k">from</span> transformers <span class="k">import</span> pipeline

clf = pipeline(<span class="st">"text-classification"</span>,
  model=<span class="st">"CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment"</span>)

clf(<span class="st">"<bdi dir=rtl>الخدمة ممتازة</bdi>"</span>)  <span style="opacity:.6"># → positive 99%</span></div>
      <div class="sb" style="top:1180px">انسخ… شغّل… <b>وخلص</b></div>` },

    { bg: 'phone.jpg', html: () => `
      <div class="ttl" style="top:150px">النتيجة؟<br><span class="g">بثانية وحدة</span></div>
      ${chip('right', 40, 600, '🙂', 'rgba(166,217,143,.3)', 'إيجابي · 99%', '«الخدمة ممتازة وسريعة»', 4)}
      ${chip('left', 40, 820, '😠', 'rgba(238,122,98,.3)', 'سلبي · 96%', '«تجربة سيئة جدًا»', -4)}
      ${chip('right', 50, 1050, '😐', 'rgba(185,178,165,.3)', 'محايد · 79%', '«وصل الطلب أمس»', 3)}` },

    { bg: 'bubbles.jpg', html: ({icon}) => `
      <div class="ttl" style="top:150px">وين <span class="g">بتفيدك؟</span></div>
      ${card(60, 'storefront', 'متجر', 'أي منتج بيزعّل الزباين؟', icon, true)}
      ${card(390, 'fork-knife', 'مطعم', 'رد قبل تقييم ⭐1', icon)}
      ${card(720, 'first-aid-kit', 'عيادة', 'رضا المرضى أسبوعيًا', icon)}` },

    { bg: 'brain2.jpg', html: () => `
      <div class="ttl" style="top:150px">احفظ<br><span class="bx">3 قواعد</span></div>
      ${rule(700, '01', 'نموذج بيعرف لهجتك', 'CAMeLBERT-da متدرّب على اللهجات', true)}
      ${rule(880, '02', '«المحايد» أصعب حالة', 'ثقته 79% بس… راجعه بإيدك')}
      ${rule(1060, '03', 'ابدأ بالجاهز', 'درّب نموذجك بس لما الجاهز يفشل')}` },

    { bg: 'me.jpg', bgStyle: 'transform:translateY(300px)', html: () => `
      <div class="ttl" style="top:150px">بدك الكود؟<br><span class="bx">اكتب «تصنيف»</span></div>
      ${chip('right', 40, 760, '📩', 'rgba(242,196,90,.25)', 'بوصلك عالخاص', 'الكود كامل', 4)}
      ${chip('left', 40, 1010, '➕', 'rgba(242,196,90,.25)', 'تابعني', 'بكرة: نبني Dataset', -4)}` },
  ],
};
