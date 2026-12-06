"""يبني خطة ريل صوتي (src/voiceDayNN.json) من تفريغ Whisper + تصحيحات الكلمات + المشاهد.
الاستخدام: python3 scripts/mkplan.py specs/day09.py
ملف المواصفات (بايثون) فيه:
  DAY, SRC (اسم التسجيل بـ n8n video/public/voice), FIX {رقم_الكلمة: "نص" | "" (حذف)},
  SCENES [(مفتاح, بداية)], EXTRA {حقول إضافية للخطة}, CUT [(من, إلى)] اختياري لقص مقاطع من الصوت
"""
import json, os, re, shutil, subprocess, sys, runpy

HERE = os.path.dirname(os.path.abspath(__file__)); REELS = os.path.join(HERE, '..')
VID = '/home/user/n8n-automation-portfolio/video'
S = runpy.run_path(sys.argv[1])
day = S['DAY']; src = S['SRC']; fix = S.get('FIX', {}); cut = S.get('CUT', [])
W = json.load(open(f'{VID}/public/voice/{src}.captions.json', encoding='utf-8'))

wav_in = f'{VID}/public/voice/{src}.wav'
wav_out = os.path.join(REELS, 'public', 'audio', 'voice', f'day-{day:02d}-voice.wav')
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav_in]).decode())
# قص مقاطع (إعادات) من الصوت وإزاحة التوقيت
if cut:
    keep, t = [], 0.0
    for a, b in cut:
        if a > t: keep.append((t, a))
        t = b
    keep.append((t, dur))
    flt = '+'.join(f'between(t,{a:.3f},{b:.3f})' for a, b in keep)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav_in, '-af', f"aselect='{flt}',asetpts=N/SR/TB", wav_out], check=True)
    def shift(x):
        s = 0.0
        for a, b in cut:
            if x >= b: s += b - a
            elif x > a: return None
        return x - s
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav_out]).decode())
else:
    shutil.copy(wav_in, wav_out)
    shift = lambda x: x

words = []
for i, w in enumerate(W):
    txt = fix.get(i, w['text'].strip())
    if txt == '': continue
    s = shift(w['startMs'] / 1000); e = shift(w['endMs'] / 1000)
    if s is None: continue
    if e is None: e = s + 0.3
    parts = txt.split(' ')
    for k, p in enumerate(parts):   # كلمة مصححة لأكثر من كلمة: نوزع الزمن
        ss = s + (e - s) * k / len(parts)
        words.append([p, round(ss, 2), round(max(ss + 0.08, s + (e - s) * (k + 1) / len(parts)), 2)])
for txt, a, b in S.get('ADD', []): words.append([txt, a, b])   # كلمات بإيدنا (بعد القص)
# ترتيب ومنع التداخل
words.sort(key=lambda x: x[1])
for a, b in zip(words, words[1:]):
    if b[1] <= a[1]: b[1] = round(a[1] + 0.05, 2)

SPEED = S.get('SPEED', 1)
if SPEED != 1:   # تسريع الصوت بدون ما تتغير النبرة، وكل الأزمنة بتنقسم
    tmp = wav_out + '.tmp.wav'; shutil.move(wav_out, tmp)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'atempo={SPEED}', wav_out], check=True); os.remove(tmp)
    for w in words: w[1] = round(w[1] / SPEED, 2); w[2] = round(w[2] / SPEED, 2)
    dur = dur / SPEED
# صفحات: 2-3 كلمات، كسر عند فجوة > 0.3ث، أو > 16 حرف، أو علامة ترقيم
pages, cur = [], []
def flush():
    if cur: pages.append({'s': cur[0][1], 'e': cur[-1][2], 'w': [[w, t] for w, t, _ in cur]})
for w in words:
    if cur and (w[1] - cur[-1][2] > 0.3 or len(cur) >= 3 or sum(len(x[0]) for x in cur) + len(w[0]) > 16):
        flush(); cur = []
    cur.append(w)
    if re.search(r'[؟?!.،…:]$', w[0]): flush(); cur = []
flush()
for a, b in zip(pages, pages[1:]):
    a['e'] = round(min(b['s'], max(a['e'], a['s'] + 0.35)), 2)

scenes = S['SCENES']
voice_end = round(dur, 2)
sc = []
for i, (k, a) in enumerate(scenes):
    b = scenes[i + 1][1] if i + 1 < len(scenes) else voice_end * SPEED
    sc.append([k, round(a / SPEED, 3), round(b / SPEED, 3), a] if SPEED != 1 else [k, a, b])
sc.append(['outro', voice_end, round(voice_end + 1.1, 2)])
off = 0.2
plan = {'off': off, 'voiceDur': voice_end, 'end': round(voice_end + off + 1.1, 2), 'pro': True, 'sound': 'soft', 'captionStyle': 'story'}
plan.update(S.get('EXTRA', {}))
if SPEED != 1: plan['speed'] = SPEED
plan['scenes'] = sc; plan['pages'] = pages
json.dump(plan, open(os.path.join(REELS, 'src', f'voiceDay{day:02d}.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print(f'day {day}: {len(words)} words, {len(pages)} pages, voice {voice_end}s')
