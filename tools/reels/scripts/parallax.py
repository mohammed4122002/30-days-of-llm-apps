# صورة -> فيديو 3D (عمق + حركة كاميرا) — python3 parallax.py in.jpg out.mp4 [mode] [secs]
import sys, subprocess, numpy as np, cv2, os
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from transformers import pipeline
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
mode = sys.argv[3] if len(sys.argv) > 3 else 'push'
secs = float(sys.argv[4]) if len(sys.argv) > 4 else 12
img = cv2.imread(src); H, W = img.shape[:2]
dp = pipeline('depth-estimation', model='depth-anything/Depth-Anything-V2-Small-hf', device='cpu')
d = np.asarray(dp(Image.open(src).convert('RGB'))['depth'].resize((W, H))).astype(np.float32)
d = cv2.GaussianBlur(d, (0, 0), 6); d = (d - d.min()) / (d.max() - d.min() + 1e-6)  # 1 = قريب
# هامش عشان الحواف ما تبين: نكبّر شوي
FPS = 30; N = int(secs * FPS)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); cx, cy = W / 2, H / 2
P = {'push': (0.10, 0.06, 0, 0), 'left': (0.05, 0.03, 40, 0), 'right': (0.05, 0.03, -40, 0), 'rise': (0.06, 0.04, 0, 40), 'pull': (-0.06, -0.04, 0, 0)}[mode]
zoom, par, tx, ty = P
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for i in range(N):
    t = i / (N - 1); e = t * t * (3 - 2 * t)  # ease
    base = 1.08 + (zoom * e if zoom > 0 else -zoom * (1 - e))
    dd = d
    for _ in range(2):  # تقريب للعمق عند نقطة المصدر
        s = base * (1 + (par if par > 0 else -par) * (e if par > 0 else 1 - e) * (dd - 0.5) * 2 * 0.5)
        sh_x = tx * (e - 0.5) * (dd - 0.3) * 2; sh_y = ty * (e - 0.5) * (dd - 0.3) * 2
        mx = cx + (xx - cx) / s - sh_x; my = cy + (yy - cy) / s - sh_y
        dd = cv2.remap(d, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    fr = cv2.remap(img, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    # ضو حي: نبض خفيف
    fl = 1 + 0.035 * np.sin(i / 7.0) + 0.02 * np.sin(i / 2.3)
    fr = np.clip(fr.astype(np.float32) * fl, 0, 255).astype(np.uint8)
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait(); print('ok', out, N)
