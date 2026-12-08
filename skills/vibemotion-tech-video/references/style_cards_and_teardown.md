# Motion Showreel Reference Teardown & Style Card Replication

One of our core long-term capabilities is **analyzing standout reference videos and distilling them into reusable Motion Showreel Style Cards & runnable shot templates** that can be applied cleanly to new topics.

## 1. Reference Teardown Pipeline

**Source Acquisition → Full Coverage Scan → Automated Measurement → Continuous-Frame Verification → Transferable Decision**

1. **Inspect source metadata first**: Prefer local verified MP4s for frame-accurate teardown. For public Douyin share links, you may fetch and decode-verify the MP4 via [fetch_douyin_ref.py](../scripts/fetch_douyin_ref.py) (falls back cleanly to user-supplied MP4 if the endpoint is unavailable). Log duration, aspect ratio, FPS, audio tracks, embedded subtitles, and platform UI overlays (so platform buttons aren't mistaken for video design).
2. **Watch at 1x speed with audio**: Map narrative beats and why each visual change exists.
3. **Automated scan + dense frame inspection**:
   - Extract overview contact sheets (`sheet`), cut candidates (`grid`), audio waveform, and dense continuous frame strips (`strip`, e.g., every 1–2 frames) around key transitions, zooms, or masked reveals.
   - Note: Hard-cut detectors miss smooth in-shot motion (card slides, zooms, masked reveals)—always inspect dense strips inside long takes.
4. **Separate observed facts from implementation guesses**:
   - Record **fact** first: e.g., *"Dark card enters from bottom with overshoot, masks terminal at 03.20s–03.55s."*
   - Record **implementation hypothesis** separately: e.g., *"Can replicate via CSS spring translateY + clip-path inset."* Never assume the original creator's exact software/plugin solely from appearance.
5. **Analyze audio alongside visuals**: Note VO, ambient, BGM energy shifts, Foley/UI SFX, silence gaps, and J-cuts/L-cuts (audio leading or trailing picture).

## 2. Style Card Specification (How to Save a Replicated Style)

Store each replicated style in the shared vault (`vibemotion-assets/style-cards/<style-slug>/`) with:
- **`style_card.md`** containing:
  1. **Purpose & Best Fit**: What narrative relationship this style solves (e.g., *concept morph*, *data comparison*, *product demo*, *warm storytelling*) and **counter-examples** where it fails.
  2. **Visual Grammar (Not just colors!)**:
     - Palette & lighting/surface finish (matte clay, dark glass, paper/crayon, CRT glow)
     - Typography hierarchy & safe-area grid
     - Composition & spatial structure (symmetry, 2.5D depth, focal isolation)
     - Signature motion curves & transition grammar (e.g., spring overshoot, object-inherited morph, zoom-into-button)
  3. **Audio Signature**: BGM genre/tempo feel, SFX density & texture (organic Foley vs. crisp digital clicks vs. orchestral swells).
  4. **Transferable Parameters**: What gets swapped per episode (subject, copy, accent color, data values) vs. what stays invariant.
  5. **Evidence & Provenance**: Reference timestamps, keyframe contact sheet, and cross-topic test results.
- **`demo/`**: A **minimal runnable Motion Showreel / Remotion shot component** proving the style works deterministically via `render(t)`.

> **Core validation test**: Applying a Style Card to a new topic must transform composition, subject form, motion physics, material texture, and transitions—merely swapping borders or accent colors does **not** count as style replication.

## 3. Matching Styles to New Topics (Library Lookup)

When starting a new episode:
1. Ask *"What relationship does the viewer need to grasp here?"* (e.g., isolating 1 item from many, zooming from local detail to global system, fair side-by-side comparison, step-by-step causal chain).
2. Filter saved Style Cards & shot templates by communicative purpose, narration length, and available real footage/IP assets.
3. Generate **3 distinct style frames** (using the **actual content** of the current episode, never generic lorem ipsum) when the episode's visual direction is undecided.
