import sys, shutil, json, os
from gradio_client import Client
c=Client("black-forest-labs/FLUX.1-schnell")
S=", cinematic advertising poster, black background with gold and amber neon glow, volumetric god rays, dramatic rim lighting, high contrast, photorealistic 3D render, octane render, ultra detailed, sharp focus, large empty dark area in the top third, no text, no letters, no watermark"
P=json.load(open(sys.argv[1]))
for k,p in P.items():
  for seed in (11,42):
    out=f'gen/{k}_{seed}.webp'
    if os.path.exists(out): continue
    try:
      r=c.predict(prompt=p+S,seed=seed,randomize_seed=False,width=864,height=1152,num_inference_steps=4,api_name="/infer")
      shutil.copy(r[0],out); print('ok',out,flush=True)
    except Exception as e: print('ERR',out,str(e)[:200],flush=True)
