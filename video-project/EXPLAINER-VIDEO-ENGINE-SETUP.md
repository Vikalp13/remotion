# Full Explainer Video 3D Engine Setup

The skill guides are stored in `.agents/skills/explainer-video/`. This installs the upstream runtime separately, without copying it over or changing the existing Remotion app.

## Windows 11 local setup
Requirements: Git for Windows, Node.js 20+, Python 3.10+, and Chrome or Edge for local rendering.

From the repository root in PowerShell run:

```powershell
powershell -ExecutionPolicy Bypass -File .\video-project\setup-explainer-engine.ps1
```

The script clones the engine to `$HOME\.cache\doorlessai\explainer-video`, checks out pinned upstream commit `59c67820c7d50dedc981f2fb9fe688d1c129d707`, installs npm and Python dependencies, and checks Three.js and the CLI. If a non-git folder already exists at the destination, it is moved aside with a timestamp rather than overwritten.

## GitHub Actions smoke test
`.github/workflows/setup-explainer-engine.yml` validates the engine on a temporary Ubuntu runner: Three.js, Playwright, headless Chromium, Python audio/QA dependencies and CLI. It does not install software on the user's Windows PC.

## Cost and credentials
- Three.js/Canvas rendering has no per-generation AI video fee.
- Default Edge TTS needs no API key.
- No paid model, OpenHiggsfield generation API or external billable video job is enabled.
- GitHub Actions usage remains subject to the account's plan limits.

## Engine location
`$HOME/.cache/doorlessai/explainer-video` on Windows.
