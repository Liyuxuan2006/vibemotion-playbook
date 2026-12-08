# Multi-Engine Visual Tech Stack, Direction & QA Standards

## 1. Core Rendering Architecture: Deterministic `render(t)`

Whether building inside **Remotion** or a standalone **Motion Showreel / HTML + Playwright + FFmpeg** pipeline, every visual scene should obey deterministic time-driven rendering:
- `scene(t, seed, config) -> deterministic frame`: Particle positions, spring bounces, physics states, and brush jitter must derive from `(t, id, deterministicSeed)` rather than unseeded `Math.random()` or frame-dependent drift.
- Benefits: Instant scrubbing to any timestamp, parallel frame capture, partial re-rendering of only modified chapters/shots, and reproducible diff checks.
- **Content layer vs. texture/finish layer**: Keep narrative motion separate from post-process texture layers (CRT scanlines, grain, chromatic aberration, lighting mood) so visual finish can be swapped without breaking animation choreography.

## 2. Choosing the Right Visual Tool Per Shot (Hybrid Pipeline)

A single video should freely mix multiple visual engines—choose by what the shot needs to communicate:

| Visual Need | Recommended Engine / Tool | Typical Use Cases |
| :--- | :--- | :--- |
| UI layouts, cards, typography, 2D camera pans/zooms | **HTML / CSS** | Product UI, terminals, code blocks, Bento cards, kinetic typography |
| Icons, curves, diagrams, self-drawing lines | **SVG (`stroke-dasharray` / `stroke-dashoffset`)** | Attention arcs, flowcharts, math curves, clean vector callouts |
| Massive particles, pixel art, flat procedural motion | **HTML5 Canvas** | Particle-to-text aggregation, neural fields, high-count data points |
| Natural physical motion & organic creatures | **2D/3D Physics & Procedural Animation Engines** (e.g., Matter.js, verlet/boids/procedural spine kinematics) | Swimming fish, spring chains, dominoes, gravity collisions, cloth/fluids |
| Per-pixel visual finishes & stylized post-FX | **WebGL Shaders (GLSL)** | Scanlines, lens distortion, chromatic aberration, subtle film grain, glow |
| Real 3D space, occlusion, lighting, camera orbits, 3D IP | **Three.js + Blender (`.glb/.gltf`)** | Reusable 3D IP mascot, hardware teardowns, volumetric spatial diagrams |
| Hand-drawn, crayon, watercolor, organic wobble | **p5.brush** (change deterministic seed every N frames for subtle boil) | Illustrated explainers, whiteboard warmth, storytelling |
| Complex organic props, characters, stylized key art | **AI Image Generation** (verify true alpha transparency, consistent light direction & viewing angle) | Custom transparent props, hero backgrounds, concept style frames |

> **Pragmatic rule**: Start simple (HTML/CSS/SVG/Canvas) when 2D communicates clearly; bring in Three.js, physics engines, shaders, or generated image assets whenever genuine spatial depth, organic physics, or rich illustration makes the concept click faster.

## 2.5 Combining Custom Code with Open-Source Motion References & Optional Alpha Export

Treat custom-built animation and open-source adaptation as complementary tools (not either/or):
1. **Build From Scratch OR Adapt Open-Source Effects**: Write bespoke scenes from zero when the concept is unique, and freely borrow/adapt proven easing curves, typography rigs, charts, and optical FX from **GSAP / CodePen**, **ECharts**, **Three.js / `@react-three/drei`**, or open-source motion skills whenever it speeds up quality.
2. **Parameterize Reusable Effects**: Expose copy, colors, transparency, speed, and dimensions as clean props/parameters so adjustments don't require rewriting core animation logic.
3. **Optional `ProRes 4444` Alpha Export (Knowledge Reserve)**: When a future shot needs to be composited over live-action/talking-head footage in an NLE, Remotion/FFmpeg can render transparent Alpha overlays in **ProRes 4444 (`.mov`)** (`--codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le`); otherwise stick to compact `H.264 (.mp4)`.
4. **Local Workbench (`create-vibe-motion`)**: Keep as reference knowledge only for now—do not spin up extra workbench scaffolding until explicitly needed.
5. **Own GitHub Repo & Skills Roadmap**: Long-term, package our own verified components, Style Cards, 3D IP, physics modules, and scripts into a dedicated personal GitHub repository and custom Skill collection.

## 3. Visual Storytelling & Continuity Rules

- **Clarity before emphasis**: Show the full context first so viewers orient themselves, then zoom, spotlight, or dim surroundings on the focal element. Keep subtitles and chapter progress bars on an independent foreground layer unaffected by screen zooms.
- **One primary focal point per moment**: Use foreground focus, midground subject, and background context to create depth without clutter.
- **Show cause → action → visible result**: Avoid static title cards where motion could demonstrate the concept. For UI/demos, show cursor/trigger → click/contact → observable state change.
- **Cross-shot continuity**: Inherit an object, shape, color cue, or camera momentum across cuts (e.g., a circle morphs into the next scene's sun; a token card flies cleanly into the next diagram).
- **Metaphors must serve real meaning**: Never force decorative visuals (e.g., waves, sailboats, abstract swirls) that distract from or contradict what the narration is actually explaining.
- **Readable hold time is a design variable**: After a container morphs or arrives, give viewers a brief settle pause before new text appears or cuts away.

## 4. Automated QA & Review Checklist (Before Final Delivery)

Validate **looks good**, **easy to understand**, and **easy to revise** separately:

1. **Technical hard checks**:
   - Resolution, FPS, total duration, frame count, codec (`h264`, `yuv420p`), no unexpected black frames.
   - Reproducibility check: jumping to the same timestamp twice renders pixel-identical output.
   - Audio loudness (LUFS), true peak (< -1 dBTP), and clear voice intelligibility.
2. **Visual inspection (Mandatory)**:
   - Render keyframe stills / contact sheet (`sheet`) covering all scenes + short continuous frame strips (`strip`) around fast transitions or complex motion.
   - Inspect images via `read_file` for text clipping, overlap, glow box cutoffs, label collisions, and mobile screen readability.
3. **Two-pass playback review**:
   - **Mute pass**: Hide subtitles/sound—can the eye follow the story and state transitions from visuals alone?
   - **Real-time sound pass**: Verify lip/voice sync, pause breathing, BGM ducking, and SFX contact alignment.
4. **Actionable revision format**: Pin every critique to exact timestamp + what happened + desired change + pass criterion. Compare old vs. new on the same sentence/clip rather than giving vague overall scores.
