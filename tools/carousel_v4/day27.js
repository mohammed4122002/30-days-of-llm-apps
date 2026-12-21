// اليوم 27 — v4: نشر التطبيق على Hugging Face Spaces. كل الصور خاصة باليوم: FLUX (rocket/laptop/scale/robot/server/vault/cv/agent) + لقطات Three.js (globe/ribbon/core).
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;
const G = 'rgba(242,196,90,.25)', R = 'rgba(238,122,98,.3)', OK = 'rgba(166,217,143,.3)';
const L = (x) => `<bdi dir="ltr">${x}</bdi>`;
const RED = 'background:linear-gradient(140deg,#FF8A7E,#FF4D42);color:#fff';


module.exports = {
  slides: [
    { bg: 'rocket.jpg', html: () => `
      <div class="ttl" style="top:185px">من جهازي…<br><span class="bx">للعالم كله 🚀</span></div>
      ${chip('left', 40, 1010, '🌍', G, 'برابط · ببلاش · بدون سيرفر', 'أي حدا بالعالم بيفتحه', -4)}
      <div class="sb" style="top:1190px">خليني أوريك كيف… <b>اسحب</b> 👈</div>` },

    { bg: 'laptop.jpg', html: () => `
      <div class="ttl" style="top:185px">التطبيق على جهازك؟<br><span class="bx" style="${RED}">= مش موجود 🙅</span></div>
      ${chip('right', 40, 860, '🙅', R, 'صاحبك ما بيقدر يجربه', 'والزبون ما بيشوفه', 4)}
      <div class="sb" style="top:1190px">الرابط أقوى من الـ${L('CV')}… <b>دايمًا</b></div>` },

    { bg: 'globe.jpg', html: () => `
      <div class="ttl" style="top:185px">الحل 🤗<br><span class="bx">${L('Hugging Face Spaces')}</span></div>
      ${chip('right', 40, 900, '💸', G, 'مكان مجاني', 'بتحط فيه تطبيقك', 3)}
      ${chip('left', 40, 1050, '🔗', OK, 'وبياخد رابط', L('huggingface.co/spaces/…'), -3)}` },

    { bg: 'core.jpg', html: () => `
      <div class="ttl" style="top:185px">الحركة الذكية 🧠<br><span class="bx">النموذج جوّا متصفحك</span></div>
      ${chip('right', 40, 900, '🚫', G, 'ما في سيرفر أدفعله', 'بيشتغل على جهاز الزائر', 3)}
      ${chip('left', 40, 1050, '🔒', OK, 'كلامك ما بيطلع من جهازك', 'خصوصية كاملة', -3)}` },

    { bg: 'scale.jpg', html: () => `
      <div class="ttl" style="top:185px">بس كل إشي<br><span class="bx">إله ثمن ⚖️</span></div>
      ${chip('right', 40, 900, '⏳', R, 'أول تحميل بدّه صبر', 'النموذج بينزل على المتصفح', 3)}
      ${chip('left', 40, 1050, '🤏', R, 'النماذج لازم تكون صغيرة', 'وهون الثمن الحقيقي', -3)}` },

    { bg: 'ribbon.jpg', html: () => `
      <div class="ttl" style="top:185px">النشر كله<br><span class="bx">3 أسطر ⚡</span></div>
      <div class="code" style="top:540px;left:50px;right:50px;font-size:26px">api = HfApi()

api.create_repo(repo, repo_type=<span class="st">"space"</span>,
                space_sdk=<span class="st">"static"</span>)
api.upload_folder(folder_path=<span class="st">"space"</span>,
                  repo_id=repo, repo_type=<span class="st">"space"</span>)
<span class="k">print</span>(<span class="st">"…/spaces/"</span> + repo)</div>
      ${chip('right', 40, 1080, '🟢', OK, L('RUNNING'), 'تطبيقي صار online', 3)}` },

    { bg: 'robot.jpg', html: () => `
      <div class="ttl" style="top:185px">التجربة الصادقة 😂<br><span class="bx">اسم لمطعم فلافل؟</span></div>
      ${chip('right', 40, 840, '💬', G, 'النوم، المطبخ، الجيتار…', 'الغرفة، البرتقال!', 3)}
      ${chip('left', 40, 990, '🤏', R, 'نموذج صغير جدًا', 'هاد ثمن المجاني', -3)}` },

    { bg: 'server.jpg', html: () => `
      <div class="ttl" style="top:185px">بدك عقل أقوى؟<br><span class="bx">${L('Gradio')} على سيرفر</span></div>
      ${chip('right', 40, 900, '🧠', G, 'مع نموذج أكبر', `على سيرفر الـ${L('Space')}`, 3)}
      ${chip('left', 40, 1050, '🔗', OK, 'نفس الرابط', 'وعقل أقوى… بس بتدفع', -3)}` },

    { bg: 'vault.jpg', html: () => `
      <div class="ttl" style="top:185px">أخطر غلطة ⚠️<br><span class="bx" style="${RED}">الـ${L('token')} جوّا الكود</span></div>
      ${chip('right', 40, 900, '🔑', OK, `حطه بالـ${L('Secrets')}`, 'من إعدادات الـSpace', 3)}
      ${chip('left', 40, 1050, '🚫', R, 'مش بالكود أبدًا', 'وإلا بينسرق', -3)}` },

    { bg: 'cv.jpg', html: () => `
      <div class="ttl" style="top:185px">سكرين شوت 📸<br><span class="bx">3 قواعد</span></div>
      ${rule(640, '01', 'المتصفح: مجاني وخاص', 'بس النماذج صغيرة', true)}
      ${rule(830, '02', 'السيرفر: أذكى', 'بس بتدفع')}
      ${rule(1020, '03', `الـ${L('token')} بالـ${L('Secrets')}`, 'مش بالكود أبدًا')}` },

    { bg: 'agent.jpg', html: () => `
      <div class="ttl" style="top:185px">بكرة 🤖<br><span class="bx">${L('AI + n8n')} = موظف آلي</span></div>
      ${chip('right', 40, 900, '💬', G, 'اكتب «نشر»', 'وبوصلك الكود عالخاص', 4)}
      ${chip('left', 40, 1050, '➕', G, 'تابعني', 'بكرة: موظف آلي بيشتغل عنك', -4)}` },
  ],
};
