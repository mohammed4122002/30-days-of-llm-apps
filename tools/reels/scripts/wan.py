# صور -> مقاطع فيديو AI حقيقية (Wan 2.2 image-to-video على Hugging Face، مجاني ضمن الحصة اليومية)
# python3 wan.py jobs.json outdir   — jobs: {"name": ["image.jpg", "prompt"]}
import sys, json, shutil, os, time
from gradio_client import Client, handle_file
jobs = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
c = Client('zerogpu-aoti/wan2-2-fp8da-aoti-faster')
for name, (img, prompt) in jobs.items():
    dst = f'{out}/{name}_ai.mp4'
    if os.path.exists(dst): print('skip', name); continue
    t = time.time()
    try:
        r = c.predict(handle_file(img), prompt + ', cinematic, smooth motion, black and gold lighting', 6, duration_seconds=5, api_name='/generate_video')
        v = r[0]['video'] if isinstance(r[0], dict) else r[0]; shutil.copy(v, dst); print('ok', name, round(time.time() - t), flush=True)
    except Exception as e:
        print('ERR', name, str(e)[:160], flush=True)
        if 'exceeded' in str(e): break
