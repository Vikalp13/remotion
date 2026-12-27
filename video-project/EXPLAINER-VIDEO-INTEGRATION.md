# Explainer Video Skill Integration

The Explainer Video skill is installed at `.agents/skills/explainer-video/` with its reference guides.

Upstream project: https://github.com/doorlessai/explainer-video
License: MIT

## Important architecture note
This repository stores the agent skill and its production guides. The upstream rendering engine (Three.js/Canvas runtime, 133 style templates, TTS alignment, renderer and readcheck QA) is intentionally not copied wholesale into this Remotion repository. The skill bootstraps the upstream engine separately into `$HOME/.cache/doorlessai/explainer-video` when needed, as documented in SKILL.md.

## Default cost profile
- Local Three.js/Canvas rendering: no per-video AI video generation API fee.
- Default Edge TTS workflow: no API key required.
- External studio TTS and live-action video services are optional and must not be used without explicit approval and a cost check.
- No paid service or generation key has been enabled by this integration.

## Usage
Ask the production agent to use `explainer-video`, select a style from the style catalog, create a shot plan, generate aligned narration/captions, run dual-aspect readcheck, render, and inspect representative frames before delivery.
