# TikDecor — Midnight Architecture hero

**Delivery status:** implementation and still-photo UI preview, not a rendered architectural film. No villa GLB or authored camera film was provided. This package intentionally does not manufacture a blocky house or claim that unrelated interior photos are a camera path. The references included are from the supplied TikDecor images, not verified material SKUs. The final film, macro sequences, physical day/night lighting and final track calibration remain asset-production work. No change has been made to the GitHub repository.

## Start locally

Extract the ZIP. Run `python -m http.server 8000` inside the extracted folder and open `http://localhost:8000/`. Or upload this directory to a separate GitHub Pages preview branch/site. The module is static and has no build step. Internet is required for the pinned GSAP CDN and optional Three.js viewer, unless you vendor them locally. If GSAP is unavailable the scroll progress still works using native scroll. The optional WebGL viewer only initializes when a GLB is configured and clicked. The default mode uses still reference photos and shows a preview label.

## Install in existing site

Copy `hero/` into the root, include `<link rel="stylesheet" href="hero/hero.css">` and the two GSAP scripts from `index.html`, optionally include the import map for the material viewer. Create `<div id="cinema"></div>` where the old hero was. In a module script:

```js
import {mountCinema} from './hero/hero.js';
const cinema = mountCinema(document.querySelector('#cinema'), {
  headerOffset: '82px', // set to the actual sticky header height (use a CSS var if responsive)
  onProject({id,name}) {
    // Hook into your existing request/cart or material category route.
    location.hash = '#/contact';
  }
});
// SPA: cinema.destroy() before removing the route, remount after rendering home.
```

Existing app has its own routing and hero functions. Remove only the old hero and old villa initialization. The module does not replace shop, service or gallery pages. The demo header is illustrative and not a replacement for your navigation. `tikdecor:project` custom event provides the material selection; wire to real request persistence and backend, do not treat it as an order. Set `font` option to a licensed brand font CSS family. No fonts bundled. Demo loads Vazirmatn externally, system sans fallback. For offline preview use the separate self-contained HTML (native scroll, no GSAP or WebGL in offline mode).

## Media contract

- One continuous day camera sequence, 240 frames, 30 fps, 16:9, output numbered `0001.webp` through `0240.webp` in `hero/media/day/low/` and `/high/`. Night sequence: identical camera, frame count, lens, framing and dimensions in `hero/media/night/low/` and `/high/`. Use same exact final frame for start of macro clips. For mobile, compose the film with central action and test 9:16 cover crop; if necessary author a dedicated vertical camera and tracks in separate config.
- One poster and interior fallback: set `poster` and `weakPoster` in `hero/config.js` to your rendered exterior and interior images. Set chapter titles/copy and photos as desired. Use no placeholder pictures in production.
- For each material, set `macro` to `{frames:60,day:{low:'media/macro/parquet/day/low/',high:'media/macro/parquet/day/high/'},night:{low:'media/macro/parquet/night/low/',high:'media/macro/parquet/night/high/'}}`. Macro clip must start at the exact last frame of the main shot and end at the target material. Set `photo` to macro end still. The code does not extrapolate a camera from a photograph; if no clip is supplied, it displays a material still. Real film hotspots appear near the end to keep macro start consistent; the text/list stays accessible.
- `tools/export_tracks.py` exports camera-projected normalized 0–1 anchors from named Blender empties. Set `tracks:'media/tracks.json'`. Manually verify occlusion and safe areas, especially transparent glass; use separate tracks for different crops/cameras. Missing tracks disables spatial pins but preserves the material list.
- `tools/encode_frames.py` produces low (960px) and high (1920px) WebP from ordered PNGs. Review actual sizes and change target quality/count after testing. Total sizes are not a first-load requirement; bounded cache requests nearby frames. Image sequences are bandwidth-heavy on a full scroll. A poster is used for Save-Data and reduced motion. The low tier is selected on smaller screens or reported low memory. There is a 10-second initial loading timeout.
- Enable `mode:'film'` only after assets exist. Set `nightAvailable:true` only after both night sets are complete. The day/night toggle crossfades actual matched frames when available, otherwise the preview tint is not a lighting simulation.
- Optional GLB: set material `glb:'media/models/parquet.glb'`. `viewer.js` uses Three r170 PBR GLTFLoader, Draco, KTX2, environment lighting and ACES tone mapping. Default CDN decoder files can be self-hosted by changing decoderBase. No compressed model or textures are bundled; no SSAO or bloom in the lightweight material viewer. Use baked AO and an HDR environment in the production GLB/film. This hybrid uses offline Cycles effects for main scene, not runtime postprocessing.

## Production asset checklist

Custom modern villa architecture (Blender/architect), entrance doors and matching interior, sofa/cushions/rug, kitchen island/cabinetry/appliances, oak floor with real board geometry for macro, wall plaster/marble, glass/metal, foliage, HDRI for exterior, IES fixtures. Download only properly licensed assets; do not republish restricted raw assets. Poly Haven CC0 is suitable for HDRIs and PBR textures. See https://polyhaven.com/license ; https://www.blender.org/ ; https://sketchfab.com/ ; https://www.fab.com/ ; https://ambientcg.com/ .

Offline render targets: 3840x2160 master at 30fps, Cycles GPU, adaptive threshold .01–.02, 128–512 samples according to noise, denoise, 16-bit linear EXR master, AgX display-referred grading. 180° shutter for subtle cinematic blur; test lower shutter for scroll clarity. Match camera and focal settings for night. Main path 28–35mm, macro 85–100mm with subtle DOF. 240-frame main scene, 60-frame macros. Render passes for grade/glare; encode WebP, low and high as above. Optimize GLB separately: target 15–50k triangles per material sample; PBR 1–2K mobile / 2K desktop, 4K only if justified. Use glTF Transform or Blender export for Draco mesh compression, KTX2/Basis for textures (UASTC for normals/high-detail, ETC1S for lower-detail color maps). Validate compressed model before uploading. Never use Draco for video or frame sequences.

## QA / remaining release gates

JS syntax checked with Node; Blender script syntax checked with Python. No real film, macro clip or compressed GLB is available to test. Browser navigations in this execution environment were blocked by administrator policy. The self-contained preview was tested through Chromium document injection at 1440×900 and 390×844: scroll to interior, material panel, Escape, day/night switch, project callback, no horizontal overflow and reduced motion passed without JavaScript errors. The CDN GSAP path, real film assets and WebGL viewer remain untested; validate them on your hosted site. Measure memory, network and frame timing on actual target devices. 60fps is an interaction target, not a measured guarantee; footage is authored at 30fps and displayed in a 60Hz UI. Before public release verify ownership of reference photos and replace preview stills with production assets. Use your actual legal material names, prices, stock and contact workflow. No production deployment was made.
