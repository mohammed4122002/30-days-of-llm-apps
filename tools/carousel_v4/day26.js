// اليوم 26 — v4: واجهة Gradio. كل الصور خاصة بهاليوم: hook/check (ElevenLabs) + terminal/gradio/link/falafel/forget/history/separate/globe (FLUX) + circuit (مصممة).
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;
const G = 'rgba(242,196,90,.25)', R = 'rgba(238,122,98,.3)', OK = 'rgba(166,217,143,.3)';
const L = (x) => `<bdi dir="ltr">${x}</bdi>`;
const RED = 'background:linear-gradient(140deg,#FF8A7E,#FF4D42);color:#fff';

module.exports = {
  slides: [
    { bg: 'hook.jpg', html: () => `
      <div class="ttl" style="top:185px">من شاشة سودا…<br><span class="bx">لتطبيق بـ 5 أسطر 😎</span></div>
      ${chip('left', 40, 1010, '💬', G, 'تطبيق شات بالمتصفح', 'زر · مربع كتابة · جواب', -4)}
      <div class="sb" style="top:1190px">خليني أوريك كيف… <b>اسحب</b> 👈</div>` },

    { bg: 'terminal.jpg', html: () => `
      <div class="ttl" style="top:185px">مين رح يستعمل ${L('terminal')}؟<br><span class="bx" style="${RED}">ولا زبون! 🙅</span></div>
      ${chip('right', 40, 900, '🔘', G, 'الناس بدها زر', 'ومربع كتابة… وجواب', 4)}
      <div class="sb" style="top:1190px">الكود اللي ما حدا بيستعمله… <b>كأنه مش موجود</b></div>` },

    { bg: 'gradio.jpg', html: () => `
      <div class="ttl" style="top:185px">هون بيجي ${L('Gradio')}<br><span class="bx">بسيط لدرجة بتضحّك 😂</span></div>
      ${chip('right', 40, 840, '💬', G, 'بتعطيه دالة', 'بتاخد رسالة… وبترجّع جواب', 3)}
      ${chip('left', 40, 990, '✨', OK, 'وهو بيبني الواجهة', 'كلها… لحاله', -3)}` },

    { bg: 'circuit.jpg', html: () => `
      <div class="ttl" style="top:185px">الكود كله<br><span class="bx">5 أسطر بس 🔥</span></div>
      <div class="code" style="top:560px;left:60px;right:60px;font-size:29px"><span class="k">import</span> gradio <span class="k">as</span> gr

<span class="k">def</span> chat(msg, history):
    <span class="k">return</span> chain.invoke(msg)

gr.ChatInterface(chat).launch()</div>
      ${chip('left', 40, 1060, '⚙️', G, `${L('chain')} = النموذج`, 'من الأيام اللي فاتت', -3)}` },

    { bg: 'link.jpg', html: () => `
      <div class="ttl" style="top:185px">وبشغّل…<br><span class="bx">الرابط طلع! 🚀</span></div>
      ${chip('right', 40, 1000, '🔗', G, L('localhost:7860'), 'افتحه بالمتصفح… وجرّب', 3)}` },

    { bg: 'falafel.jpg', html: () => `
      <div class="ttl" style="top:185px">أول تجربة 😂<br><span class="bx">10 أسماء… عن الفلفل!</span></div>
      ${chip('left', 40, 840, '💬', G, '«اقترح اسم لمطعم فلافل في غزة»', 'سؤالي للبوت', -3)}
      ${chip('right', 40, 990, '🌶️', R, 'أغلبها عن الفلفل الحار', 'بس التطبيق شغّال ✅', 3)}` },

    { bg: 'forget.jpg', html: () => `
      <div class="ttl" style="top:185px">بس في مشكلة…<br><span class="bx" style="${RED}">البوت بينسى 🤷</span></div>
      ${chip('left', 40, 860, '📜', R, `الدالة بتستقبل ${L('history')}`, 'سجل المحادثة… وأنا مش مستعمله', -3)}
      ${chip('right', 40, 1010, '💬', G, '«كمان اسم»', 'ما رح يعرف عن شو بحكي', 3)}` },

    { bg: 'history.jpg', html: () => `
      <div class="ttl" style="top:185px">الحل؟<br><span class="bx">ابعت ${L('history')} مع الرسالة</span></div>
      ${chip('right', 40, 1010, '🧠', OK, 'هيك بيتذكر', 'شو حكيتوا قبل', 3)}` },

    { bg: 'separate.jpg', html: () => `
      <div class="ttl" style="top:185px">نصيحة المحترفين<br><span class="bx">افصل الواجهة عن العقل</span></div>
      ${chip('left', 40, 900, '🖥️', G, `اليوم: ${L('Gradio')}`, 'بكرة: واتساب', -3)}
      ${chip('right', 40, 1040, '🧠', OK, 'والعقل نفسه', 'بتغيّر الواجهة بس', 3)}` },

    { bg: 'check.jpg', html: () => `
      <div class="ttl" style="top:185px">سكرين شوت 📸<br><span class="bx">3 قواعد</span></div>
      ${rule(640, '01', `${L('Gradio')} = دالة`, 'بتاخد رسالة… وبترجّع جواب', true)}
      ${rule(830, '02', `استعمل ${L('history')}`, 'وإلا البوت بينسى')}
      ${rule(1020, '03', 'افصل الواجهة عن النموذج', 'اليوم ويب… بكرة واتساب')}` },

    { bg: 'globe.jpg', html: () => `
      <div class="ttl" style="top:185px">بكرة… من جهازك<br><span class="bx">للعالم كله 🌍</span></div>
      ${chip('right', 40, 900, '💬', G, 'اكتب «واجهة»', 'وبوصلك الكود عالخاص', 4)}
      ${chip('left', 40, 1050, '➕', G, 'تابعني', 'بكرة: برابط مجاني للعالم', -4)}` },
  ],
};
