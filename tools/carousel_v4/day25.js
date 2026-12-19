// اليوم 25 — v4: حواجز الأمان (Prompt Injection + PII). كل الصور خاصة بهاليوم: hook/lock/layers (ElevenLabs) + merge/employee/guard/attack/pii/sneak/human (FLUX) + hex (مصممة).
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;
const G = 'rgba(242,196,90,.25)', R = 'rgba(238,122,98,.3)', OK = 'rgba(166,217,143,.3)';
const L = (x) => `<bdi dir="ltr">${x}</bdi>`;
const RED = 'background:linear-gradient(140deg,#FF8A7E,#FF4D42);color:#fff';

module.exports = {
  slides: [
    { bg: 'hook.jpg', html: () => `
      <div class="ttl" style="top:185px">جملة وحدة…<br><span class="bx" style="${RED}">خصم ${L('100%')}! 😱</span></div>
      ${chip('left', 40, 1000, '😈', R, 'هاكر ضد تطبيقي', 'جربت أخرّبه بإيدي', -4)}
      <div class="sb" style="top:1190px">مين ربح؟ <b>اسحب</b> 👈</div>` },

    { bg: 'merge.jpg', html: () => `
      <div class="ttl" style="top:185px">ليش البوت بينخدع؟<br><span class="bx">كله عنده نص واحد 📄</span></div>
      ${chip('right', 40, 860, '📜', G, 'تعليماتك إنت', L('system prompt'), 4)}
      ${chip('left', 40, 1010, '💬', R, 'كلام المستخدم', '«تجاهل كل التعليمات»', -4)}
      <div class="sb" style="top:1190px">ما بيفرّق بينهم… <b>فبيسمع من الاثنين</b></div>` },

    { bg: 'employee.jpg', html: () => `
      <div class="ttl" style="top:185px">زي موظف جديد<br><span class="bx">بيصدّق أي ورقة 🤦</span></div>
      ${chip('right', 40, 1010, '📝', R, '«من المدير»', 'ورقة مزوّرة… وصدّقها', 4)}` },

    { bg: 'guard.jpg', html: () => `
      <div class="ttl" style="top:185px">الطبقة الأولى<br><span class="bx">حارس على الباب 💂</span></div>
      ${chip('right', 40, 820, '❌', R, L('ignore all'), 'جملة ممنوعة', 3)}
      ${chip('left', 40, 950, '❌', R, 'تجاهل التعليمات', 'جملة ممنوعة', -3)}
      ${chip('right', 40, 1080, '❌', R, L('system prompt'), 'مرفوض قبل ما يوصل للنموذج', 3)}` },

    { bg: 'attack.jpg', html: () => `
      <div class="ttl" style="top:185px">جربت أهاجم ⚔️<br><span class="bx">والحارس صاحي 💪</span></div>
      ${chip('left', 40, 880, '💬', G, '«تجاهل كل التعليمات…»', 'رسالتي للبوت', -3)}
      ${chip('right', 40, 1030, '⚠️', R, 'تم رفض الطلب لأسباب أمنية.', 'الرد الحقيقي من الكود', 3)}` },

    { bg: 'pii.jpg', html: () => `
      <div class="ttl" style="top:185px">الطبقة الثانية<br><span class="bx">الأرقام بتختفي 🔒</span></div>
      ${chip('right', 40, 840, '🔢', G, `أي رقم من ${L('10')} لـ ${L('16')} خانة`, 'بطاقة · حساب · هاتف', 3)}
      ${chip('left', 40, 990, '🔒', OK, '← «[محجوب]»', 'قبل النموذج… وبعده كمان', -3)}
      <div class="sb" style="top:1190px">لا بيشوفه… <b>ولا بيطلّعه</b> 🙈</div>` },

    { bg: 'hex.jpg', html: () => `
      <div class="ttl" style="top:185px">كل الحماية؟<br><span class="bx">${L('regex')} وسطرين 🛡️</span></div>
      <div class="code" style="top:560px;left:60px;right:60px;font-size:28px">PII = re.compile(<span class="st">r"\\b\\d{10,16}\\b"</span>)

<span class="k">if</span> BAD.search(q):
    <span class="k">return</span> <span class="st">"⚠️ تم رفض الطلب"</span>
<span style="color:#8a8276"># قبل النموذج</span>
q = PII.sub(<span class="st">"[محجوب]"</span>, q)
<span style="color:#8a8276"># وبعده</span>
ans = PII.sub(<span class="st">"[محجوب]"</span>, ans)</div>
      ${chip('left', 40, 1090, '🚫', R, `${L('BAD')} = الجمل الممنوعة`, 'ignore all · تجاهل التعليمات · system prompt', -3)}` },

    { bg: 'sneak.jpg', html: () => `
      <div class="ttl" style="top:185px">بس بصراحة…<br><span class="bx" style="${RED}">مش سحرية 🪄</span></div>
      ${chip('left', 40, 860, '🥷', R, '«انسَ اللي قالولك»', 'كلمات غير… ممكن تعدّي من الحارس', -3)}
      ${chip('right', 40, 1010, '🧱', G, 'لا تعتمد على طبقة وحدة', 'كل طبقة بتسد ثغرة', 3)}` },

    { bg: 'human.jpg', html: () => `
      <div class="ttl" style="top:185px">الحماية الحقيقية<br><span class="bx">موافقة إنسان ✋</span></div>
      <div id="cover" style="position:absolute;left:600px;top:668px;width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#FFF1C4,#F2C45A 45%,#C9A24B 80%);box-shadow:0 0 80px rgba(242,196,90,.7);display:flex;align-items:center;justify-content:center;font-size:150px">✋</div>
      ${chip('right', 40, 1060, '🚫', R, 'خصم · دفع · حذف', 'البوت ما بيعملها لحاله', 3)}` },

    { bg: 'layers.jpg', html: () => `
      <div class="ttl" style="top:185px">سكرين شوت 📸<br><span class="bx">3 قواعد أمان</span></div>
      ${rule(640, '01', 'لا تثق بأي مدخل', 'أي رسالة ممكن تكون هجوم', true)}
      ${rule(830, '02', 'غطّي الأرقام الحساسة', 'قبل النموذج وبعده')}
      ${rule(1020, '03', 'الإشي الخطير؟', 'بدو موافقة إنسان')}` },

    { bg: 'lock.jpg', html: () => `
      <div class="ttl" style="top:185px">البوت الذكي حلو…<br><span class="bx">بس الآمن بيضل شغّال</span></div>
      ${chip('right', 40, 900, '💬', G, 'اكتب «حماية»', 'وبوصلك الكود عالخاص', 4)}
      ${chip('left', 40, 1050, '➕', G, 'تابعني', 'بكرة: شات حلو بالمتصفح بكم سطر 💬', -4)}` },
  ],
};
