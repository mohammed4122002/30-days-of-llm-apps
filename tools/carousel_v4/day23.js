// اليوم 23 — v4: LoRA. كل الصور خاصة بهاليوم: gpu/screws/lock (ElevenLabs) + tailor/wall/cases (FLUX) + duel/vault/glow (خلفيات مصممة).
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;
const G = 'rgba(242,196,90,.25)';

module.exports = {
  slides: [
    { bg: 'gpu.jpg', html: () => `
      <div class="ttl" style="top:185px">قالولي: لازم <bdi dir="ltr">GPU</bdi><br><span class="bx">بآلاف الدولارات 💸</span></div>
      ${chip('right', 40, 900, '🎯', G, 'أنا عدّلت', '0.22% من النموذج بس', 4)}
      <div class="sb" style="top:1180px">والنتيجة؟ نموذج <b>متخصص بشغلي</b>… اسحب 👈</div>` },

    { bg: 'screws.jpg', html: () => `
      <div class="ttl" style="top:185px">النموذج من جوّا<br><span class="bx"><bdi dir="ltr">135M</bdi> برغي</span></div>
      ${chip('right', 40, 880, '🔩', G, 'كل برغي = رقم', 'بيحرّك الجواب شوي', 4)}
      ${chip('left', 40, 1020, '🔥', 'rgba(238,122,98,.3)', 'تلفّهم كلهم؟', 'ذاكرة ضخمة · GPU غالي · وقت', -4)}
      <div class="sb" style="top:1190px">التدريب العادي = <b>تلف كل البراغي</b> 😵</div>` },

    { bg: 'lock.jpg', html: () => `
      <div class="ttl" style="top:185px">الخدعة العبقرية<br><span class="bx">LoRA</span></div>
      ${chip('right', 40, 880, '🔒', G, 'الأصلي مقفول', 'ما بنلمسه أبدًا', 4)}
      ${chip('left', 40, 1020, '✨', G, 'قطع صغيرة جديدة', 'هدول بس اللي بنعدّلهم', -4)}` },

    { bg: 'tailor.jpg', html: () => `
      <div class="ttl" style="top:185px">زي الخياط<br><span class="bx">الشاطر ✂️</span></div>
      ${chip('right', 40, 900, '🧥', G, 'بدلة جاهزة', '= النموذج الأصلي', 4)}
      ${chip('left', 40, 1040, '🪡', G, 'كم غرزة', '= LoRA على مقاسك', -4)}` },

    { bg: 'wall.jpg', html: () => `
      <div class="ttl" style="top:185px">من كل هالجدار<br><span class="bx"><bdi dir="ltr">0.22%</bdi> بس</span></div>
      <div class="code" style="top:520px;left:60px;right:60px;font-size:26px">config = LoraConfig(r=<span class="st">8</span>, lora_alpha=<span class="st">16</span>,
    target_modules=[<span class="st">"query"</span>, <span class="st">"value"</span>])
model = get_peft_model(model, config)
model.print_trainable_parameters()
<span class="k"># trainable: 296,450 / 135,491,332</span></div>
      <div class="sb" style="top:1200px">296 ألف من 135 مليون… <b>على لابتوب عادي</b></div>` },

    { bg: 'cases.jpg', html: () => `
      <div class="ttl" style="top:185px">الـAdapter<br><span class="bx">جراب موبايل 📱</span></div>
      ${chip('right', 40, 1000, '💾', G, 'ملف صغير', 'save_pretrained("adapter")', 4)}
      ${chip('left', 40, 1130, '🔁', G, 'بدّله حسب الشغلة', 'نفس النموذج · مهارات كثير', -4)}` },

    { bg: 'duel.jpg', html: () => `
      <div class="ttl" style="top:185px">RAG ولا LoRA؟<br><span class="bx">السؤال الأهم</span></div>
      <div class="gl" style="right:60px;left:60px;top:640px;flex-direction:column;align-items:flex-start;white-space:normal;padding:34px 40px">
        <span style="font:900 54px L,C">📚 RAG</span><span style="font:400 34px L,C;opacity:.85">معلومة جديدة أو بتتغير؟ (أسعار · سياسات)</span></div>
      <div class="gl" style="right:60px;left:60px;top:900px;flex-direction:column;align-items:flex-start;white-space:normal;padding:34px 40px;background:linear-gradient(120deg,#FFE9AE,#F2C45A 50%,#C9A24B);color:#0A0907">
        <span style="font:900 54px L,C">🎯 LoRA</span><span style="font:400 34px L,C;opacity:.85">سلوك ثابت؟ (أسلوب · تصنيف · لهجة)</span></div>
      ${chip('left', 60, 1190, '🦜', 'rgba(238,122,98,.3)', 'فخ الببغاء', 'أمثلة مكررة = بيحفظ مش بيفهم', -3)}` },

    { bg: 'vault.jpg', html: () => `
      <div class="ttl" style="top:185px">سكرين شوت 📸<br><span class="bx">3 قواعد</span></div>
      ${rule(640, '01', 'ابدأ بـ r صغير', 'r=8 بيكفي لأغلب الشغل', true)}
      ${rule(830, '02', 'نوّع أمثلتك', 'التكرار بيصنع ببغاء 🦜')}
      ${rule(1020, '03', 'احفظ الـAdapter لحاله', 'ملف صغير · بتبدّله متى بدك')}` },

    { bg: 'glow.jpg', html: () => `
      <div class="ttl" style="top:185px">مش لازم تغيّر النموذج كله…<br><span class="bx">كفاية اللمسة الأخيرة</span></div>
      ${chip('right', 40, 820, '💬', G, 'اكتب «لورا»', 'وبوصلك الكود عالخاص', 4)}
      ${chip('left', 40, 980, '➕', G, 'تابعني', 'بكرة: نموذجك تحسّن فعلًا؟', -4)}` },
  ],
};
