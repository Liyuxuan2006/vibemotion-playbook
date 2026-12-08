---
description: Global API environment setup and living Vibe Motion workflow guidance
---

# Global User Configuration & Living Experience Rules

## MiniMax API Environment
- Read the MiniMax API key from the user environment variable `MINIMAX_API_KEY` (`$env:MINIMAX_API_KEY` / `os.environ["MINIMAX_API_KEY"]` / `process.env.MINIMAX_API_KEY`; on Windows fallback to `[Environment]::GetEnvironmentVariable('MINIMAX_API_KEY', 'User')`).
- China mainland endpoint: `https://api.minimaxi.com`.
- **Security rule**: Never hardcode or echo the raw `MINIMAX_API_KEY` value into source files, scripts, logs, or git commits.

## Vibe Motion Video Workflow (Flexible, Non-Rigid)
- For Vibe Motion / Remotion / Motion Showreel video projects, activate the global skill `~/.gemini/config/skills/vibemotion-tech-video/SKILL.md` and consult `references/lessons_learned.md`.
- **Keep options open**: Do not lock down visual style, aspect ratio, narration tone, voice ID, or audio source across projects—adapt them to each topic.

## Continuous Experience Accumulation
- Whenever a session uncovers a meaningful pitfall, user correction, or reusable workflow insight, proactively append a concise entry to `~/.gemini/config/skills/vibemotion-tech-video/references/lessons_learned.md` (and sync back to this GitHub repo when convenient).
