# Verified Royalty-Free Audio Library (Mixkit)

All tracks and SFX below are sourced from **Mixkit** (royalty-free license, real studio productions & real sampled Foley/UI SFX) and cached locally inside the reference project:
`./examples/transformer-sample/public\`

Reuse these local files directly when starting a new Vibe Motion project to save download time, or re-download from the verified URLs below.

## Multi-Library Sourcing Guide (Expandable Beyond Mixkit)

When a specific physical Foley, UI sound, or musical mood isn't covered by the cached Mixkit tracks above, check these additional royalty-free / CC0 libraries (always log license, author, trim points, and measured peak offset):
- **Kenney Interface Sounds** (`https://kenney.nl/assets/interface-sounds`) — CC0 crisp digital UI clicks, switches, confirms.
- **Freesound** (`https://freesound.org/`) — Real-world physical Foley (search by `object + action + material + duration`, check CC0/CC-BY license).
- **Pixabay Audio** (`https://pixabay.com/music/` & `/sound-effects/`) — Broad commercial royalty-free BGM and SFX catalog.
- **Scott Buckley** (`https://www.scottbuckley.com.au/library/`) — Cinema-grade CC-BY ambient/sci-fi/tech scores (e.g., *Machina*, *Decoherence*).

> **Auditioning best practice**: When picking BGM for a new episode, loudness-match 2–3 distinct directions (plus a no-music baseline) under the same real voiceover clip before locking the track.

## Curated Tech / Minimal Electronic BGM (`public/audio/bgm_library/`)

| Local File | Track Title | Duration | Vibe & Energy Notes | Direct URL |
| :--- | :--- | :--- | :--- | :--- |
| `04_deep_urban.mp3` | **Deep Urban** *(Default)* | 4:48 (288.7s) | Logic Pro X mastered; restrained intro (`0–14s`), beat drop at **`15.0–15.5s`**, energy peak at **`17.0s`** (`0.328` RMS). Ideal for 2–3 min tech explainers. | `https://assets.mixkit.co/music/623/623.mp3` |
| `01_deep_techno_ambience.mp3` | **Deep Techno Ambience** | 2:02 (122.5s) | Darker, steady hypnotic techno pulse (`~0.42` RMS throughout). | `https://assets.mixkit.co/music/134/134.mp3` |
| `02_digital_clouds.mp3` | **Digital Clouds** | 1:41 (101.0s) | Airy minimal modern electronic; lifts from `0.15` to `0.24` RMS around `30s`. | `https://assets.mixkit.co/music/175/175.mp3` |
| `03_cyberpunk_city.mp3` | **Cyberpunk City** | 1:39 (99.7s) | Tighter sci-fi electronic pulse (`0.14 → 0.21` RMS). | `https://assets.mixkit.co/music/140/140.mp3` |

## Real-Sampled Studio SFX (`public/sfx/studio/`)

Peak offsets below are measured at 60fps (`peak_frames = round(peak_sec * 60)`). Place each SFX at `<Sequence from={visualCueFrame - peak_frames}>`.

| Local File | Mixkit Name | Duration | Onset | Exact Peak | 60fps Offset | Recommended Use | Direct URL |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ui_pop.mp3` | Explainer video light pop | 0.18s | 0.014s | 0.034s | `-2f` | Crisp capsule / keyword pop-ins | `https://assets.mixkit.co/active_storage/sfx/3005/3005-preview.mp3` |
| `ui_select.mp3` | Modern technology select | 0.50s | 0.000s | 0.015s | `-1f` | Card expansion / hero focus tones | `https://assets.mixkit.co/active_storage/sfx/3124/3124-preview.mp3` |
| `ui_click.mp3` | Cool interface click tone | 0.20s | 0.000s | 0.001s | `0f` | Token stream ticks / data steps | `https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3` |
| `whoosh_fast.mp3` | Cinematic whoosh fast transition | 1.33s | 0.522s | 1.079s | `-58f` | Fast scene transitions & card collapse | `https://assets.mixkit.co/active_storage/sfx/1492/1492-preview.mp3` |
| `whoosh_deep.mp3` | Cinematic tunnel reverb whoosh | 6.75s | 0.289s | 0.621s | `-37f` | Deep spatial zoom / camera fly-through | `https://assets.mixkit.co/active_storage/sfx/1486/1486-preview.mp3` |
| `riser.mp3` | Cinematic trailer riser | 2.58s | 1.272s | 2.535s | `-152f` | Tension build leading into climax reveal | `https://assets.mixkit.co/active_storage/sfx/790/790-preview.mp3` |
| `impact_boom.mp3` | Cinematic whoosh deep impact | 4.06s | 0.272s | 0.551s | `-33f` | Climax title / architecture light-beam reveal | `https://assets.mixkit.co/active_storage/sfx/1143/1143-preview.mp3` |
