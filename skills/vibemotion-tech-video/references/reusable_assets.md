# Reusable Visual Asset, Physics Engine & IP Component Vault

To accelerate future videos and build recognizable channel identity, reusable visual components, 3D IP characters, procedural/physics animation modules, Style Cards, and verified props/audio should be saved cleanly in a shared cross-project vault instead of being rebuilt from scratch.

## Shared Vault Location

Root directory: `~/.gemini/antigravity/scratch/vibemotion-assets/`

```text
vibemotion-assets/
├── 3d-ip/               # Reusable 3D IP character models (.glb/.gltf), Blender masters, rig/pose metadata
├── physics-engines/     # Reusable procedural & physics animation modules (e.g., swimming fish, particle text, cloth/springs)
├── motion-components/   # Reusable React/Remotion & Motion Showreel UI/diagram primitives (TokenRow, AttentionArcs, 2.5D glass stack)
├── style-cards/         # Replicated Motion Showreel Style Cards (spec + runnable demo + reference frames)
├── textures-props/      # AI-generated or crafted visual props (verified true-alpha PNGs, lighting/angle notes)
└── audio/               # Curated royalty-free BGM & real-sampled SFX with measured peak-offset metadata
```

## Asset Registration Standards

Whenever we create a reusable element worth keeping across videos, save it into the matching folder with a short `README.md` or manifest entry noting:
1. **Asset / Module Name & Path**
2. **Engine / Format** (e.g., Three.js `.glb`, Canvas 2D deterministic `render(t)`, Remotion TSX, Transparent PNG)
3. **Exposed Controls / Parameters** (e.g., `seed`, `speed`, `colorPalette`, `pose`, `cameraAngle`, `scale`)
4. **Determinism & Quality Checks**:
   - **3D IP / Mesh assets**: Keep original base mesh untouched; refine in a Blender working copy; verify clean topology, multi-angle consistency, neutral lighting compatibility, and standard `.glb` export for Three.js.
   - **Procedural / Physics animation modules** (e.g., swimming fish, boids, spring systems): Expose a pure time-indexed or deterministic seeded update API (`draw(ctx, t, params)`) so it renders identically under Remotion / Playwright frame-by-frame capture.
   - **AI-generated props**: Verify **real alpha transparency** (no fake checkerboard backgrounds), document light direction & camera perspective, and reuse the exact same prop file across shots for continuity.

## Long-Term Goal: Own GitHub Repository & Custom Skills
Once we accumulate our core reusable motion components, Style Cards, 3D IP, physics modules, and helper scripts, package and version them in our **own GitHub repository + custom Agent Skills** for clean cross-machine reuse and version history.

## Current Vault Inventory (Auto-Updated)

| Category | Asset / Component | Engine / Source | Status & Notes |
| :--- | :--- | :--- | :--- |
| `audio` | Mixkit Tech BGM (4 tracks) + Studio SFX (7 clips, peak-measured) | MP3 + FFmpeg metadata | Cached in `transformer-vibemotion/public/` & indexed in [audio_library.md](./audio_library.md) |
| `motion-components` | Linear Dark Stage, Dual Contrast Card, Gravity Collapse + Softmax Bar, 2.5D Isometric Glass Stack | Remotion TSX | Proven in `transformer-vibemotion/src/` (ready to extract on reuse) |
| `3d-ip` | *(Planned)* Channel 3D IP Character | Blender + Three.js `.glb` | Ready for creation & cross-episode reuse |
| `physics-engines` | *(Planned)* Procedural/Physics Modules (e.g., swimming fish, particle systems) | Canvas 2D / WebGL deterministic `render(t)` | Ready for creation & cross-episode reuse |
| `style-cards` | `01-geek-dual-grid-3d` (浙大猫学长·双极方格本+3D实体设备) | Spec + 6 reference keyframes | Stored in `vibemotion-assets/style-cards/01-geek-dual-grid-3d/` |
| `style-cards` | `02-dark-museum-physical-stage` (漫士沉思录·暗黑展厅3D实体+光学微距) | Spec + 5 reference keyframes | Stored in `vibemotion-assets/style-cards/02-dark-museum-physical-stage/` |
| `style-cards` | `03-hybrid-talkinghead-tech-demo` (Xuan酱·真人混合+精包录屏+固定IP剧场) | Full spec + `source.mp4` + 60-tile sheets + 7 hero frames | Stored in `vibemotion-assets/style-cards/03-hybrid-talkinghead-tech-demo/` |
| `reference-videos` | `catalog.md` (REF-01 / REF-02 / REF-03 index & source slots) | Links + local `source.mp4` slots | Stored in `vibemotion-assets/reference-videos/catalog.md` |
