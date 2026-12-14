// اليوم 22 — v4: Dataset ونشره على Hugging Face. صور: table/split (ElevenLabs جديدة) + hook (كنز) + صور اليوم 21.
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;

module.exports = {
  slides: [
    { bg: 'hook.jpg', html: () => `
      <div class="ttl" style="top:185px">نفس النماذج…<br><span class="bx">ليش ناس بتكسب؟</span></div>
      <div class="sb" style="top:1180px">الجواب كلمة وحدة… و<b>غلطة بكودي أنا</b> بالآخر 👀</div>` },

    { bg: 'pile21.jpg', html: () => `
      <div class="ttl" style="top:185px">الجواب:<br><span class="g">بياناتك 💎</span></div>
      ${chip('right', 40, 820, '⭐', 'rgba(242,196,90,.25)', 'تعليقات زباينك', 'Instagram · Google', 4)}
      ${chip('left', 40, 960, '💬', 'rgba(242,196,90,.25)', 'رسايل الواتساب', 'أسئلة بتتكرر كل يوم', -4)}
      <div class="sb" style="top:1180px">ذهب… بس وهو <b>مبعثر</b> ولا نموذج بيستفيد منه</div>` },

    { bg: 'table.jpg', html: () => `
      <div class="ttl" style="top:185px">شو يعني Dataset؟<br><span class="bx">جدول عمودين</span></div>
      ${chip('right', 40, 840, '✅', 'rgba(166,217,143,.3)', 'إيجابي', '«خدمة رائعة»', 4)}
      ${chip('left', 40, 990, '❌', 'rgba(238,122,98,.3)', 'سلبي', '«تأخر الطلب»', -4)}
      <div class="sb" style="top:1180px">عمود <b>النص</b> · وعمود <b>الجواب</b> · بس!</div>` },

    { bg: 'split.jpg', html: () => `
      <div class="ttl" style="top:185px">حركة المحترفين<br><span class="bx"><bdi dir="ltr">80 / 20</bdi></span></div>
      ${chip('right', 40, 860, '📒', 'rgba(242,196,90,.25)', '80% للمذاكرة', 'TRAIN · النموذج بيتعلم منه', 4)}
      ${chip('left', 40, 1000, '🔒', 'rgba(242,196,90,.25)', '20% للامتحان', 'TEST · ممنوع يشوفه', -4)}
      <div class="sb" style="top:1180px">إذا امتحنته بنفس الأسئلة… <b>رح يجيب 100% وهو ما فهم</b></div>` },

    { bg: 'laptop21.jpg', html: () => `
      <div class="ttl" style="top:185px">كل الشغل<br><span class="bx">سطرين</span></div>
      <div class="code" style="top:800px;left:60px;right:60px;font-size:27px"><span class="k">from</span> datasets <span class="k">import</span> Dataset

ds = Dataset.from_list(rows)
ds = ds.train_test_split(test_size=<span class="st">0.2</span>)
ds.push_to_hub(<span class="st">"user/arabic-sentiment"</span>)</div>
      <div class="sb" style="top:1190px">قسّم… وارفع على <b>Hugging Face</b> 🤗</div>` },

    { bg: 'brain21.jpg', bgStyle: 'filter:hue-rotate(-28deg) saturate(1.5) brightness(.9)', html: () => `
      <div class="ttl" style="top:185px">الغلطة اللي بكودي<br><span class="bx" style="background:linear-gradient(140deg,#FF8A7E,#FF4D42);color:#fff"><bdi dir="ltr">×50</bdi></span></div>
      <div class="code" style="top:780px;left:60px;right:60px;font-size:27px">rows = [<span class="st">"<bdi dir=rtl>خدمة رائعة</bdi>"</span>, …] <span style="color:#FF6B5F">* 50</span></div>
      ${chip('right', 40, 960, '👀', 'rgba(238,122,98,.3)', 'نفس الجملة بالامتحان', 'الطالب شاف الأسئلة قبل', 4)}
      <div class="sb" style="top:1180px">النتيجة عالية… بس هاد <b>مش امتحان، هاد غش!</b></div>` },

    { bg: 'brain321.jpg', html: () => `
      <div class="ttl" style="top:185px">سكرين شوت 📸<br><span class="bx">3 قواعد</span></div>
      ${rule(700, '01', 'كل مثال: نص + جواب واضح', 'عمود text وعمود label', true)}
      ${rule(880, '02', 'شيل المكرر قبل ما تقسم', 'drop_duplicates() → split')}
      ${rule(1060, '03', 'نوّع أمثلتك', 'لهجات · قصيرة وطويلة · حالات صعبة')}` },

    { bg: 'hook21.jpg', html: () => `
      <div class="ttl" style="top:185px">بدك الكود؟<br><span class="bx">اكتب «بيانات»</span></div>
      ${chip('right', 40, 760, '📩', 'rgba(242,196,90,.25)', 'بوصلك عالخاص', 'الكود كامل مع الشرح', 4)}
      ${chip('left', 40, 1010, '➕', 'rgba(242,196,90,.25)', 'تابعني', 'بكرة: ندرّب نموذج بدون كرت شاشة', -4)}` },
  ],
};
