$ErrorActionPreference = "Stop"
$EngineRoot = Join-Path $HOME ".cache\doorlessai\explainer-video"
$EngineParent = Split-Path $EngineRoot -Parent
$PinnedCommit = "59c67820c7d50dedc981f2fb9fe688d1c129d707"
Write-Host "Explainer Video 3D engine setup"
Write-Host "Install location: $EngineRoot"
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Git is required. Install Git for Windows and rerun." }
if (-not (Get-Command node -ErrorAction SilentlyContinue) -or -not (Get-Command npm -ErrorAction SilentlyContinue)) { throw "Node.js 20+ is required. Install the LTS release and rerun." }
if (-not (Get-Command python -ErrorAction SilentlyContinue)) { throw "Python 3.10+ is required. Install Python and enable Add Python to PATH." }
New-Item -ItemType Directory -Force -Path $EngineParent | Out-Null
if (-not (Test-Path (Join-Path $EngineRoot ".git"))) {
  if (Test-Path $EngineRoot) {
    $backup = "$EngineRoot-existing-$(Get-Date -Format yyyyMMdd-HHmmss)"
    Write-Host "Preserving existing folder at $backup"
    Move-Item $EngineRoot $backup
  }
  git clone https://github.com/doorlessai/explainer-video.git $EngineRoot
}
Push-Location $EngineRoot
try {
  git fetch origin main
  git checkout $PinnedCommit
  npm install
  python -m pip install --upgrade pip
  python -m pip install edge-tts numpy pillow
  $chromeCandidates = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "$env:ProgramFiles(x86)\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe")
  $browser = $chromeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
  if (-not $browser) { Write-Warning "Chrome or Edge was not found. Install Chrome or Edge before rendering." } else { Write-Host "Browser found: $browser" }
  node core/cli.mjs --help
  node -e "import('three').then(()=>console.log('Three.js import: OK'))"
  Write-Host "Engine dependencies installed."
  Write-Host "Engine root: $EngineRoot"
} finally { Pop-Location }
