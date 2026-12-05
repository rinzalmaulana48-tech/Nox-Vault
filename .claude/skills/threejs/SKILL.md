---
name: threejs
description: Official three.js reference (mrdoob/three.js r187): instructions for LLMs, full API/TSL docs, and the source plus examples from the original repo. Use when writing 3D scenes with three.js / React Three Fiber / @remotion/three, e.g. the stickman-video project (3D environment, toon shading, outlines, bloom, god rays, bokeh/depth of field).
---

# three.js (official, mrdoob/three.js)

Sources taken from the official repo https://github.com/mrdoob/three.js (commit `7f139c6`, version 0.187.0, MIT license, see `LICENSE`).

## Files in this skill
- `llms.txt`: official guidance from three.js for AI (import pattern, WebGLRenderer vs WebGPURenderer, TSL). **Read this first.**
- `llms-full.txt` (±380 KB): complete docs including TSL. Do not read the whole thing; `grep -n "^## \|^### "` for the table of contents, then read the relevant section with offset/limit.

## Full repo (source code + examples)
Clone location in this container: `/home/user/three.js` (outside the project repo, ±580 MB, so it is not committed).
If it is missing because the container was reset, clone it again:
```bash
git clone --depth 1 https://github.com/mrdoob/three.js.git /home/user/three.js
```
Important parts:
- `examples/jsm/`: addons (imported as `three/addons/...`). For the cartoon-cinematic style:
  - `effects/OutlineEffect.js`: cartoon edge lines;
  - `postprocessing/UnrealBloomPass.js`: glow of lamps and windows;
  - `postprocessing/BokehPass.js`: background blur (depth of field);
  - `postprocessing/OutlinePass.js`, `FilmPass.js` (grain), `OutputPass.js`.
- `examples/*.html`: working examples. The relevant ones:
  - `webgl_materials_toon.html`
  - `webgl_postprocessing_godrays.html` / `webgpu_postprocessing_godrays.html` (light beams)
  - `webgl_postprocessing_outline.html`
  - `webgl_postprocessing_unreal_bloom(_selective).html`
- `src/`: core library (if you need to check actual API behaviour).

## Rules for use in Remotion (`stickman-video`)
- The `three` npm version in `stickman-video` = 0.187.0 (same as this repo).
- Render with `--gl=swangle --concurrency=1` (WebGL via SwiftShader). Use **WebGLRenderer** (the `ThreeCanvas` default); WebGPU is not available in headless Chromium here.
- Animation must be deterministic: drive everything from `useCurrentFrame()`. Do not use `useFrame`/`clock` for time, so every frame renders identically.
- Addons are imported from `three/addons/...` (not `three/examples/jsm/...`).
