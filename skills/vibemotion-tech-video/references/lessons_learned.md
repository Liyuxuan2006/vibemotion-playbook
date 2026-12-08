# Vibe Motion Lessons Learned (Living Log)

A concise, continuously updated log of real pitfalls hit and proven engineering fixes discovered during production. Entries guide future decisions without locking down creative direction.

---

## Audio, BGM & SFX

### 1. Don't neglect real BGM arrangement & mixing (Avoid flat placeholder drones)
- **What went wrong**: In our first 20s sample, a simple Python sine-wave pad was used at low volume as background audio. It lacked rhythm, musical progression, and emotional lift—making the video feel noticeably flat compared to professional tech channels.
- **Better approach**: Treat BGM and SFX as first-class production elements. Real royalty-free studio music & sampled SFX libraries (e.g., Mixkit) often beat AI-generated tracks or basic synthetic tones in timbre, punch, and dynamic range—consider real stock libraries first unless a specific synthetic/AI sound is intentionally desired.
- **Mixing essentials**: Never just drop raw BGM volume and forget it. Inspect the BGM energy curve to align beat drops with visual climaxes, carve the vocal presence band (`~1.8kHz–3.2kHz`), and apply FFmpeg `sidechaincompress` driven by the voiceover so music ducks during speech and swells in pauses/reveals.

### 2. Align real SFX by measured transient peak, not file start
- **What went wrong / risk**: Studio SFX files (especially cinematic impacts, risers, and whooshes) often have 0.2s–2.5s of lead-in air before the actual impact peak (e.g., Mixkit `impact_boom.mp3` peaks at `0.551s`, `riser.mp3` at `2.535s`). Placing them directly at the visual cue frame makes sound lag noticeably behind motion.
- **Better approach**: Run `scripts/analyze_audio_cues.py sfx <dir>` to measure each clip's exact peak time, and schedule `<Sequence from={cueFrame - peakFrames}>`.

---

## MiniMax TTS & Timing Alignment

### 3. Don't block on MiniMax external OSS subtitle URLs
- **What went wrong**: MiniMax `t2a_v2` returns `data.audio` inline as hex (fast and reliable), but `data.subtitle_file` points to an Alibaba Cloud OSS URL that can fail SSL handshake (`SSLEOFError` / curl exit 35) under local proxy configurations.
- **Better approach**: Save `data.audio` immediately and use local `ffmpeg silencedetect` (`scripts/analyze_audio_cues.py vo <file.mp3>`) to extract exact millisecond speech/pause boundaries offline. Pair with deliberate `<#x#>` pause tags in the TTS script and a small start offset (e.g., `0.15s` / 9 frames) so frame 0 opens cleanly without clipping the first word.

### 4. MiniMax key endpoint routing & env var persistence on Windows
- **What we learned**: The user's `sk-api-...` key belongs to China mainland (`https://api.minimaxi.com`), while `api.minimax.io` returns `2049 invalid api key`. Also, calling `[Environment]::SetEnvironmentVariable(..., 'User')` in Windows PowerShell writes `HKCU:\Environment` immediately but may block on `WM_SETTINGCHANGE` broadcast if a background window is unresponsive—verify directly against `HKCU:\Environment` if needed.

---

## Remotion Visual Craft & Layout

### 5. Never let animated title shimmers escape or clip `drop-shadow` boxes
- **What went wrong**:
  1. An unclipped shimmer `<div>` sweeping across a hero title escaped outside the text and rendered as a stray white diagonal bar on the right side of the canvas.
  2. Adding `overflow: hidden` tightly around a title with `filter: drop-shadow(...)` clipped the outer glow into a harsh visible rectangle.
- **Better approach**: Animate specular metallic shimmer directly inside the text's `background: linear-gradient(...)` with `WebkitBackgroundClip: "text"` and keep container `overflow: visible`.

### 6. Always visually inspect rendered stills before full MP4 export
- **What we learned**: TypeScript compilation passing does not catch visual defects (overlapping 2.5D labels, unintended text wrapping, awkward optical off-centering, large empty dark voids in lower-middle 9:16 frames, or glow clipping).
- **Better approach**: Always render 1 still per major Act via `remotion still` and inspect each PNG with `read_file`. Fix layout balance (e.g., single-line `whiteSpace: "nowrap"` labels placed cleanly outside 3D slabs, secondary telemetry cards to balance vertical weight) before spending time on full 60fps MP4 encoding.

### 7. Douyin 9:16 optical centering vs. right-side UI clearance
- **What we learned**: Shifting the entire stage heavily left (e.g., `left: 64, width: 872`) looks noticeably lopsided during standalone preview. Using an optically centered container (e.g., `left: 72, width: 936`) with generous inner card padding (`~36px`) keeps critical text clear of Douyin's right-side buttons while looking symmetrical and refined.

---

## Visual Direction, Style Transfer & Review Discipline

### 8. Style transfer must serve content logic (No decorative non-sequiturs)
- **What went wrong (historical lesson)**: Applying a rich visual style (such as oil painting or soft 3D) by inserting irrelevant decorative metaphors (e.g., waves, whirlpools, sailboats) broke alignment with the actual technical/workflow actions being explained.
- **Better approach**: Keep the concrete causal story intact across any style change. Style should transform composition, material, motion curves, and lighting—never replace real explanatory logic with decorative filler. Always run a **mute pass** (hide subtitles & audio) to confirm the visuals alone communicate the state change.

### 9. Multi-library stock sound sourcing & fair BGM auditioning
- **What we learned**: Beyond Mixkit, **Freesound**, **Kenney Interface Sounds (CC0)**, and **Pixabay** expand coverage for physical Foley and crisp UI feedback. When auditioning BGM for an episode, loudness-match 2–3 musical directions (plus a no-music control) over the same voiceover clip, and keep VO / BGM / SFX on separate tracks so vocal consonants and sentence endings stay crisp.

### 10. Critique by timestamp and A/B sentence diff, not vague scores
- **Better approach**: Frame review checks as *"timestamp → observed issue → desired change → pass condition"*. For hard-to-catch motion defects (smooth card moves, masked reveals, single-frame flashes), inspect dense continuous frame strips rather than relying solely on hard-cut detection.

### 11. Breaking the "Fancy UI PPT" Ceiling: Physicalized 3D Stages & Optical Texture
- **What we learned (from tearing down 浙大猫学长 & 漫士沉思录)**: Even clean dark-mode 2D glass cards still read slightly like "high-end PPT slides" when elements simply float in empty black space.
- **High-leverage upgrades that create true cinematic/tactile craft**:
  1. **Physicalized 3D stage over empty void**: Mount diagrams, UI, and typography onto real 3D physical carriers—extruded 3D devices (`@react-three/drei` `<Html>`), freestanding matte museum display boards with ground soft shadows, 3D desk props, or floor-arranged timelines viewed by a moving 3D camera.
  2. **Optical macro realism**: Simulate slight angled screen photography with subtle LCD glare, warm paper macro with vignette + translucent highlighter + directional motion blur on fast text transitions.
  3. **Polarity & typography breathing**: Alternate light/dark coordinate grids across beats (for energetic tech tutorials), mix crisp tools with quick hand-drawn callout circles, and avoid heavy opaque black boxes behind subtitles when clean high-contrast borderless text reads better.

### 12. Hybrid Talking-Head + Demo Videos: Rotate Visual Containers & Anchor a Reusable IP
- **What we learned (from full 6-minute teardown of `Xuan酱` AI Focus Supervisor)**: Long hybrid tech videos stay gripping without feeling repetitive by rotating 6–7 distinct visual containers every few seconds: medium talking-head, real B-roll/hardware shots, dark-grid neon architecture diagrams (`A + B = C`), zoomed-in screen demos with sweeping highlighter bars & oversized cursors (never raw tiny full-screen recordings), bold geometric chapter title cards, clean data-result cards, and a **consistent recurring channel IP** appearing in both 3D cutaway scenes and 2D comic alert popups.

### 13. Three.js Vertical 9:16 Camera Framing (`fov` is Vertical, Not Horizontal!)
- **What went wrong**: Placing 3D boards (width `4.35`) at camera distance `d = 7.2` with `fov = 44°` caused left/right edges to crop harshly in `1080×1920` (aspect `0.5625`), because Three.js `fov` defines vertical field-of-view—so horizontal visible width is only `2 * d * tan(fov/2) * aspect ≈ 0.4545 * d`.
- **Better approach**: Always compute `d >= targetWidth / (2 * tan(fov/2) * aspect * 0.84)` for 9:16 vertical 3D scenes (e.g., `d ≈ 11.2–12.2` for a `4.25`-wide board at `fov = 44°`). Keep volumetric vertical beams bounded within the 3D object's height so they never pierce overlapping top 2D titles.

### 14. Balance Custom Code with Open-Source Motion References + Own Skill/Repo Compounding
- **What we learned (from REF-04 teardown & user calibration)**:
  1. Don't confuse industry-level framing ("70% video-gen / 25% code") with actual execution—full Vibe Motion pipelines can carry an entire explainer end-to-end when suited to the topic.
  2. Combine **from-scratch custom animation** and **adapting open-source web effects** (GSAP/CodePen, ECharts, Three.js/`drei`) pragmatically rather than dogmatically avoiding either.
  3. Keep `create-vibe-motion` workbench setup and **`ProRes 4444` transparent alpha export** as ready-to-use technical knowledge to pull in only when a project actually needs them.
  4. **Long-term direction**: Build our **own GitHub repo & custom Skills** to version, organize, and compound our own reusable motion components, Style Cards, 3D IP, and physics modules.

---

## Reference Baseline (Proven Once — Not Locked)
- *Transformer Explainer EP01 (2026-12)*: Douyin 9:16 (`1080×1920`, 60fps), ~2.5 min engineering-intuitive depth, Linear/Apple dark aesthetic, MiniMax `speech-02-hd` (`male-qn-jingying-jingpin`, `1.05x`), Mixkit `Deep Urban` + studio SFX. Reuse selectively when fitting, or freely swap for other video styles.
