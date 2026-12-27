---
name: gaurav-gyro-history-clone
description: गौरव जायरो हिस्ट्री क्लोन — Combined 2.5D historical map animation and chibi map comedy skill. Merges physical 2.5D maps (ships, iron chains, timber planks, barrels, flames, stick-arm prop rigging) with chibi map comedy (jaw-drops, overhead thought callouts, visual gags, satellite zooms, dioramas, territory tints) plus smooth word-synced motion, Hindi/Hinglish/English scriptwriting, and 30 FPS MP4 rendering. Use whenever the user mentions गौरव जायरो हिस्ट्री क्लोन, gaurav-gyro-history-clone, Gyro history skill, Ziro history skill, historical animation, animated history shorts, 2.5D map animation, chibi history videos, or provides a history topic, script, or voiceover audio to render.
allowed-tools: image_gen default_api google
file_names:
    - SKILL.md
---
# गौरव जायरो हिस्ट्री क्लोन

Combined vertical (`9:16`, `720x1280`, `30 FPS`) historical map animation engine uniting **Physical 2.5D Maps** (Style 1) and **Chibi Map Comedy & Visual Gags** (Style 2) in one workflow.

## How the User Starts

1. Start the reply with one line: **"गौरव जायरो हिस्ट्री क्लोन loaded."**
2. If no topic is given, present **10 viral historical map animation ideas** (Stage 1). If a topic or title is given, skip straight to Stage 2 (script + storyboard).
3. After the storyboard, ask: *"Kuch change karna hai, ya voice over script copy karke aage badhein?"* (match user language: Hindi/Hinglish or English).
4. If the user asks for the **voice over script without beats**, give ONLY the clean narration text in one copy-ready block (no timestamps, scene numbers, or stage directions). It MUST still contain the cold-open hook + rewind bridge and the payoff + impact + punch + outro CTA.
5. When the user uploads a voiceover `.mp3`/`.wav` (or asks to generate AI voiceover and render), build the word-synced beat map, generate clean plates and sprites, render the `.mp4`, run visual & motion QA, and deliver `<topic>_short.mp4` with **no watermark, logo, or channel tag**.

## Script Structure (Mandatory)

Every voiceover script (timed AND clean copy-ready) MUST include all three parts:

### 1. Cold-Open Hook (first 2-3 s, max ~20 words)

- Open with the **most shocking moment, twist, or result**, never a plain date or setup.
- Follow with a **rewind bridge** (vary wording every video): e.g. *"Rukiye, shuru se samajhte hain."* / *"Par ye hua kaise?"* / *"Wait, let's rewind."*
- Pick ONE hook type and rotate each video: Twist-first, Impossible number, Direct question, "Nobody believed", Villain's mistake, or Object hook.
- Pair the hook with the strongest visual plus a VHS rewind (`<<<`) transition into the first chronological scene.

### 2. Story (middle)

- Chronological, one idea per sentence, a new visual event every 1.5-3 s.
- Keep one open question alive until the payoff and add 1 mini-cliffhanger in the middle (*"Lekin asli khel toh ab shuru hua..."*).

### 3. Ending (last 8-12 s)

1. **Payoff line**: callback closing the hook's promise.
2. **Big-impact line**: why it mattered in history.
3. **Closing punch**: one short moral/punchline or engagement question (*"Aap hote toh kya karte? Comment mein batao."*).
4. **Outro CTA (1-2 short spoken lines)**:
   - **Complete in one video (~2:10 / ~350 words)**: ask for like + subscribe, and show a generic **"SUBSCRIBE"** pill in the last 3 s.
   - **Too long for one video**: split into Part 1 + Part 2, tell the user before the script, end Part 1 on a cliffhanger, and show **"PART 2 -> SUBSCRIBE"** in the last 3 s.

### Language

- Match the user's language. For Hindi/Hinglish requests, write VO in simple Hindi (Devanagari) with common English nouns (army, ship, map, empire) so TTS reads naturally.
- Subtitles follow VO language (Roman/Hinglish or English, 2-4 words per card). Map labels stay in English.

## Hybrid Visual Architecture (Physical 2.5D + Chibi Comedy)

Combine both styles depending on the beat:

- **Mode A: Top-Down 3D Relief Map (~80-85% screen time)**: Warm parchment-tan terrain (`#B59F78`), snow-capped peaks (`#F4F7FA`), slate-teal water (`#4B7282`), day and moonlit-night lighting plates, subtle flat translucent territory tints with bold ink borders, and smooth satellite-style regional zooms.
- **Mode B: Ground-Level 2.5D Cutout Diorama (~15-20% screen time)**: High-impact human/action beats (decks, war tents, beaches, city walls, boardrooms) with shallow depth-of-field backgrounds and a clear foreground plane for 2D cutout characters.
- **Physical 2.5D Props (Style 1 - no neon route lines)**: Show movement and strategy with tangible objects: locking iron chains, greased timber plank bridges, 3D wooden barrels, isometric cargo crates, watchtowers, camp banners, flying scrolls, and alpha-composited translucent flame/ember clusters.
- **Chibi Map Comedy & Gags (Style 2)**: Add expressive *OverSimplified*-style humor where it fits the story:
  - Extreme cartoon jaw-drops on shocking twists
  - Hidden daggers behind smiling handshakes
  - Literal visual puns (e.g. baguette, empty cobweb wallet, "FOR SALE" -> "SOLD" signs)
  - Overhead thought clouds and 2-4 word pill badges (`draw_overhead_message`)
  - Dynamic eyebrows (`neutral`, `angry`, `shocked`) and seasick green/yellow face tints
  - Articulated black stick-arms with white-gloved hands holding props (`pointer`, `sword`, `banner`, `scroll`, `torch`)

## 4-Stage Workflow

### Stage 1: 10 Viral Ideas (if no topic given)

For each idea provide:

- **Title**: High-curiosity title.
- **Cold-Open Hook (00:00-00:10)**: Sharpest twist.
- **Visual Map & Gag**: Signature physical 2.5D prop construction plus chibi comedy gag.

### Stage 2: Timed Voiceover Script & Storyboard

Deliver:

1. Timed VO script (`00:00-02:15`, ~320-350 words) following HOOK + STORY + ENDING.
2. Scene-by-scene storyboard table (`10-14 scenes`) listing timestamp/VO beat, Layer 0 plate (reusing 3-4 plates with continuous pans), Layer 1-2 physical props/labels, Layer 3 cutout sprites/gags/callouts, and Layer 4 camera trajectory + foley cue.

Wait for the user's audio file (or explicit request to generate AI voiceover and render) before Stages 3 and 4.

### Stage 3: Clean Plates & Isolated `#00FF00` Sprites

Generate empty `9:16` plates (`NO characters, NO ships, NO text, NO watermarks`):

- **Day 3D Relief Map**: Top-down 3D shaded topographic relief map of `[REGION]`, parchment-tan and olive terrain (`#B59F78`), snow peaks (`#F4F7FA`), slate-teal water (`#4B7282`), optional flat translucent territory tint with dark ink borders.
- **Night 3D Relief Map**: Same region under cool silver-blue moonlight, dark-parchment land, deep navy-teal water, dramatic cliffs.
- **2.5D Ground Diorama**: Ground-level cel-shaded environment of `[PLACE]` with clear foreground plane and misty background depth.

Generate isolated `1:1` sprites on solid flat `#00FF00` neon green (`NO shadow, NO text, NO green on subject`):

- **Chibi Peg-Doll Character**: Bell-shaped legless pawn body (flat bottom, NO legs/feet), 1:2 head-to-body ratio, large round head, two black dot eyes, no nose, simple line mouth, bold dark outlines, armless torso so procedural stick-arms attach cleanly.
- **Vessel / Vehicle / Prop**: 2D cel-shaded side-3/4 view with bold black ink outlines.

Alternatively, for full-scene keyframes, extract moving sprites and fill the background using `cv2.inpaint(..., cv2.INPAINT_TELEA)`.

### Stage 4: Smooth Rendering, Foley & QA

Use Python 3 (`cv2`, `PIL`, `numpy`, `scipy`) piping `30 FPS` `720x1280` RGB24 frames into `ffmpeg` (`libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`).

#### Smooth Motion & Word-Visual Rules

- **Beat rule**: A new visual event starts at least every **2-2.5 s**. Verify `check_beat_gaps(events, duration, max_gap=2.5) == []` before rendering.
- **Never-still camera**: Use `CameraTrack` with `ease_in_out_cubic` keyframes plus slow built-in drift. Warp with OpenCV `cv2.warpAffine` (fast, sub-pixel) or PIL `EXTENT` bicubic.
- **Alive sprites**: Every non-acting sprite runs `idle_motion(t, seed)` (breathing scale, gentle bob, sway).
- **Smooth travel**: Curved A-to-B moves use `move_along()` (Catmull-Rom spline) and `parabolic_hop()`; pop-ins use `ease_out_back` / `spring_pop`; counters use `count_up()` with `ease_out_expo`.
- **Word-synced visuals**: Extract word/segment timestamps (e.g. via `faster_whisper`), trigger `word_pop` labels and counters `0.05-0.1 s` before the spoken keyword, keep max 2 labels visible at once.
- **Crossfades**: Use `0.4-0.6 s` `crossfade()` between plates; hard cuts only on hook punch line.

#### Audio & Foley

- Keep narration clear (`0 dB` / ~96% gain).
- Add sparse, unique one-shot procedural foley hits (`0.20-0.28` gain) synced to major visual beats: whooshes, pawn bounces, cork pops, iron clanks, timber thuds, splashes, cannon booms, sword clashes, jaw-drop clatters, tape rewind, somber bells. Never loop repetitive background synth music or robotic chatter beeps.

#### Core Helpers Checklist

- `extract_green_screen_sprite(img_path, out_png, max_dim)`: HSV mask `[32,65,65]..[90,255,255]` + morph open/close + erode + Gaussian alpha + green spill suppression.
- `paste_subpixel(canvas, sprite, x, y)`: float coordinates for zero 1-px pan stutter.
- `draw_flame_cluster(canvas, cx, cy, t, intensity, seed)`: render translucent fire glow onto a separate RGBA patch and `alpha_composite` onto the canvas (never draw translucent fills directly onto RGBA).
- `draw_stick_arms_and_prop(canvas, cx, cy, scale, left_ang, right_ang, prop)`: anchor shoulders at `cx +- 40*scale, cy + 36*scale`; keep outward-raised angles between `-45` and `-68` deg on right (and `-112` to `-135` deg on left) so arms never cross the face.
- `draw_subtitle(canvas, text, font_big, font_small)`: auto-fit with `textbbox()`, stepping down `34pt -> 28pt` if width exceeds `W - 56`.
- `draw_overhead_message(canvas, cx, cy, text, prog_in, font, style="cloud"|"badge")`: compact 2-4 word thought cloud or pill badge.

## Critical Gotchas & Motion QA

- Zero neon route lines unless specifically requested for a river trace gag; prefer tangible 2.5D props.
- Close `ffmpeg` pipe cleanly: `proc.stdin.close()`, `proc.stderr.read()`, `proc.wait()`.
- Save 5-7 QA keyframes across major scenes and inspect with `view_file` for green halos, arm placement collisions, subtitle clipping, label overlaps, or black rotation corners before delivering.
- Zero watermarks, channel names, or logos anywhere in the rendered video.
