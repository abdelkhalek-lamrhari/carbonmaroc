#!/usr/bin/env python3
"""Local Stable Diffusion on the GTX 1050 Ti (4 GB, Pascal sm_61 → needs torch ≤ 2.7).
Run with the venv:  ~/.venvs/sd/bin/python scripts/gen.py out.png "prompt" [--w 768 --h 432 --steps 24 --seed 1]
Model: Lykon/dreamshaper-8 (SD1.5 finetune, fp16 ≈ 2 GB VRAM) — good at stylised art.
"""
import argparse, torch
torch.backends.cudnn.enabled = False  # Pascal + cuDNN 9 fp16 convs fail with "unable to find an engine"
from diffusers import StableDiffusionPipeline, DPMSolverMultistepScheduler

p = argparse.ArgumentParser()
p.add_argument("out"); p.add_argument("prompt")
p.add_argument("--neg", default="text, watermark, logo, signature, blurry, lowres, deformed, extra limbs, bad anatomy, cropped, frame, border")
p.add_argument("--w", type=int, default=768); p.add_argument("--h", type=int, default=432)
p.add_argument("--steps", type=int, default=24); p.add_argument("--cfg", type=float, default=7.0)
p.add_argument("--seed", type=int, default=0); p.add_argument("--n", type=int, default=1)
a = p.parse_args()

pipe = StableDiffusionPipeline.from_pretrained("Lykon/dreamshaper-8", dtype=torch.float16, safety_checker=None)
pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config, algorithm_type="dpmsolver++", use_karras_sigmas=True, final_sigmas_type="sigma_min")
pipe = pipe.to("cuda")
pipe.enable_attention_slicing()
pipe.vae.enable_tiling()

for i in range(a.n):
    g = torch.Generator("cuda").manual_seed(a.seed + i)
    img = pipe(a.prompt, negative_prompt=a.neg, width=a.w, height=a.h, num_inference_steps=a.steps, guidance_scale=a.cfg, generator=g).images[0]
    out = a.out if a.n == 1 else a.out.replace(".png", f"-{i}.png")
    img.save(out); print("saved", out)
