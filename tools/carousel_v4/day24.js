// اليوم 24 — v4: Accuracy vs F1. كل الصور خاصة بهاليوم: hook/lazy (ElevenLabs) + target/envelopes/net/coin/scale/headset/ruler (FLUX) + rings (مصممة).
const chip = (side, x, y, emoji, bg, t, s, rot = 0) => `<div class="gl" style="${side}:${x}px;top:${y}px;transform:rotate(${rot}deg)">
 <span class="dot" style="background:${bg}">${emoji}</span><span>${t}<small>${s}</small></span></div>`;
const rule = (y, n, t, s, hot) => `<div class="pill3${hot ? ' hot' : ''}" style="top:${y}px;padding:20px 32px;font-size:40px;backdrop-filter:blur(14px)"><span class="n">${n}</span><span>${t}<small>${s}</small></span></div>`;
const G = 'rgba(242,196,90,.25)', R = 'rgba(238,122,98,.3)', OK = 'rgba(166,217,143,.3)';
const L = (x) => `<bdi dir="ltr">${x}</bdi>`;

module.exports = {
  slides: [
    { bg: 'hook.jpg', html: () => `
      <div class="ttl" style="top:185px">نموذج دقته ${L('90%')}…<br><span class="bx" style="background:linear-gradient(140deg,#FF8A7E,#FF4D42);color:#fff">كارثة! 🚨</span></div>
      ${chip('right', 40, 980, '😶', R, 'ولا شكوى وحدة', 'انلقطت', 4)}
      <div class="sb" style="top:1190px">كيف رقم عالي… يكون <b>كذّاب</b>؟ اسحب 👈</div>` },

    { bg: 'target.jpg', html: () => `
      <div class="ttl" style="top:185px">${L('Accuracy')} ببساطة<br><span class="bx">كم مرة صبت؟ 🎯</span></div>
      ${chip('left', 40, 900, '✅', OK, '90 جواب صح', 'من 100 سؤال', -4)}
      ${chip('right', 40, 1040, '📊', G, `يعني ${L('90%')}`, 'سهلة… صح؟', 4)}` },

    { bg: 'envelopes.jpg', html: () => `
      <div class="ttl" style="top:185px">عندك 100 رسالة<br><span class="bx">10 منها شكاوى 🔴</span></div>
      ${chip('right', 40, 880, '✉️', G, '90 عادية', 'أسئلة · طلبات · شكر', 4)}
      ${chip('left', 40, 1020, '😡', R, '10 شكاوى', 'هدول اللي بيهموك!', -4)}` },

    { bg: 'lazy.jpg', html: () => `
      <div class="ttl" style="top:185px">نموذج كسول<br><span class="bx">قال: «كله عادي» 😴</span></div>
      ${chip('right', 40, 860, '✅', OK, L('Accuracy = 90%'), 'شكله ممتاز!', 4)}
      ${chip('left', 40, 1000, '❌', R, 'شكاوى انلقطت = 0', 'ولا وحدة', -4)}
      <div class="sb" style="top:1190px">الرقم <b>كذب عليك</b> 🤥</div>` },

    { bg: 'net.jpg', html: () => `
      <div class="ttl" style="top:185px">هون بيجي ${L('F1')}<br><span class="bx">بيلقط اللي بيهمك 🎣</span></div>
      ${chip('right', 40, 820, '🎯', G, 'لما قال «شكوى»… كان صح؟', L('Precision'), 3)}
      ${chip('left', 40, 960, '🎣', G, 'من كل الشكاوى… كم لقط؟', L('Recall'), -3)}
      <div class="sb" style="top:1190px">والنموذج الكسول؟ ${L('F1')} = <b>صفر</b> 🫠</div>` },

    { bg: 'coin.jpg', html: () => `
      <div class="ttl" style="top:185px">النموذج الأساسي<br><span class="bx">زي رمي عملة 🪙</span></div>
      ${chip('right', 40, 900, '📉', R, L('Accuracy = 50%'), L('F1 = 57%'), 4)}
      <div class="sb" style="top:1190px">نص المرات صح… ونص <b>غلط</b></div>` },

    { bg: 'scale.jpg', html: () => `
      <div class="ttl" style="top:185px">بعد الضبط<br><span class="bx">${L('83% · F1 85%')}</span></div>
      <div class="code" style="top:560px;left:60px;right:60px;font-size:26px"><span class="k">import</span> evaluate
acc = evaluate.load(<span class="st">"accuracy"</span>)
f1  = evaluate.load(<span class="st">"f1"</span>)
f1.compute(predictions=pred, references=y_true)</div>
      ${chip('left', 40, 1080, '⚖️', G, 'قارن قبل وبعد', 'على نفس الامتحان', -3)}` },

    { bg: 'headset.jpg', html: () => `
      <div class="ttl" style="top:185px">بوت شكاوى؟<br><span class="bx">${L('F1')} هو رقمك</span></div>
      ${chip('right', 40, 900, '🚨', R, 'أهم إشي', 'ما تفوتك ولا شكوى', 4)}
      ${chip('left', 40, 1040, '⚠️', G, 'الأرقام هون على 6 أمثلة', 'بمشروعك: مئات · من بيانات الامتحان', -4)}` },

    { bg: 'rings.jpg', html: () => `
      <div class="ttl" style="top:185px">سكرين شوت 📸<br><span class="bx">3 قواعد</span></div>
      ${rule(640, '01', `${L('Accuracy')} لحاله بيكذب`, 'لما البيانات مش متوازنة', true)}
      ${rule(830, '02', `${L('F1')} لما النادر هو المهم`, 'شكاوى · احتيال · أمراض')}
      ${rule(1020, '03', 'قارن قبل وبعد', 'على نفس الامتحان')}` },

    { bg: 'ruler.jpg', html: () => `
      <div class="ttl" style="top:185px">اللي ما بتقيسه…<br><span class="bx">ما بتقدر تحسّنه</span></div>
      ${chip('right', 40, 900, '💬', G, 'اكتب «قياس»', 'وبوصلك الكود عالخاص', 4)}
      ${chip('left', 40, 1050, '➕', G, 'تابعني', 'بكرة: بحاول أخرّب تطبيقي بجملة وحدة 😈', -4)}` },
  ],
};
