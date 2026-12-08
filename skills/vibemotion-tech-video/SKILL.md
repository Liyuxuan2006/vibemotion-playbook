---
name: vibemotion-tech-video
description: >-
  Flexible, self-evolving engineering playbook and asset architecture for AI
  motion-graphics & tech video production (Remotion / Motion Showreel / multi-engine
  render(t) pipelines). Covers hybrid visual rendering (HTML/CSS, SVG, Canvas,
  physics engines, WebGL shaders, Three.js/3D IP models, p5.brush, image generation),
  reference video teardown & Style Card replication, reusable component/IP vaults,
  audio-first timeline & studio mixing, and automated QA inspection. Use whenever
  planning, tearing down references, building reusable visual components/IPs,
  scripting, voicing, scoring, or rendering videos, and append new learnings to
  references/lessons_learned.md.
---

# AI Motion Video Production Playbook (Living Architecture)

This playbook consolidates proven engineering workflows across **Remotion** and **Motion Showreel (`render(t)` + browser capture + FFmpeg)** without locking creative style, aspect ratio, voice, or tooling. Treat past aesthetics as baselines, never rigid rules.

## 1. End-to-End Production Cadence (Low-Cost to High-Cost)

1. **Brief & Narrative Alignment**: Clarify audience, core question, hook, concrete example/evidence, aspect ratio, duration, and audio sources. Compare 2–3 visual narrative angles (journey / before-after contrast / single-object morph) when unsure.
2. **Reference Teardown & Style Cards** *(when replicating or borrowing a visual direction)*: Follow [style_cards_and_teardown.md](./references/style_cards_and_teardown.md) to dissect reference videos into reusable **Style Cards** and runnable shot templates.
3. **Audio-First Timeline Lock**:
   - **With narration/VO**: Lock real speech first (human recording or MiniMax TTS), measure true sentence/word timestamps offline via [analyze_audio_cues.py](./scripts/analyze_audio_cues.py), then build visuals to the speech timeline.
   - **No narration**: Lock music beat grid first (e.g., 120 BPM = 0.5s/beat), then align cuts and motion.
4. **Style Frames & Representative Short Sample (~10–20s)**: Validate composition, typography, motion feel, and audio mix on one real segment of the current episode before scaling to full length.
5. **Modular Scene Build & Reusable Assets**: Pick the right rendering engine per shot ([tech_stack_and_visuals.md](./references/tech_stack_and_visuals.md)) and pull from / contribute back to the **Reusable Asset & IP Vault** ([reusable_assets.md](./references/reusable_assets.md)). For videos > 2 minutes, build & cache by chapter so edits only re-render affected segments.
6. **Multi-Track Mixing & Pre-Render QA**:
   - Keep VO, BGM, and SFX on separate controllable tracks; master BGM with [mix_bgm_ducked.py](./scripts/mix_bgm_ducked.py) and peak-align SFX using measured transient offsets.
   - Run automated technical checks + visual contact-sheet/still inspection (`read_file`) + mute-watch & sound-watch checks before final HD export.

## 2. Knowledge Modules (Read On Demand)

- **Multi-Engine Rendering, Continuity & QA**: [tech_stack_and_visuals.md](./references/tech_stack_and_visuals.md)
- **Motion Showreel Reference Teardown & Style Cards**: [style_cards_and_teardown.md](./references/style_cards_and_teardown.md)
- **Reusable Asset & IP Component Vault**: [reusable_assets.md](./references/reusable_assets.md)
- **Verified Stock Audio & SFX Library**: [audio_library.md](./references/audio_library.md)
- **Living Lessons Learned (Pitfalls & Fixes)**: [lessons_learned.md](./references/lessons_learned.md)

## 3. Reusable Scripts

- [fetch_douyin_ref.py](./scripts/fetch_douyin_ref.py) — Download & integrity-check public Douyin reference MP4s (via public web player metadata + `ffprobe`/`ffmpeg -xerror`) for offline frame/audio teardown.
- [analyze_audio_cues.py](./scripts/analyze_audio_cues.py) — Offline VO silence/clause detector (`vo`), SFX exact transient peak locator (`sfx`), and BGM energy curve scanner (`bgm`).
- [mix_bgm_ducked.py](./scripts/mix_bgm_ducked.py) — Loudness normalization (`-16 LUFS`), vocal-band EQ carving, and FFmpeg sidechain ducking keyed by VO.

## 4. Auto-Evolution Protocol

Whenever a future session uncovers a meaningful pitfall, user aesthetic correction, reusable component, or better workflow:
1. Append a concise **Context → Issue → Better Approach** entry to [lessons_learned.md](./references/lessons_learned.md).
2. Register any newly built reusable 3D IP, physics animation module, style card, or verified audio asset in [reusable_assets.md](./references/reusable_assets.md) / [audio_library.md](./references/audio_library.md).
3. Never lock one-off project choices as mandatory rules for unrelated future videos.
