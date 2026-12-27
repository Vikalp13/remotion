# OpenHiggsfield-Inspired Cinematic Workflow (Reference Only)

This project uses the public OpenHiggsfield repository as a design and workflow reference. It does **not** install or embed the OpenHiggsfield application, call its generation API, or require a paid model key.

## What we borrow
- Treat each shot as a generation/edit unit with a clear prompt, visual subject, camera move, aspect ratio, duration, and continuity notes.
- Use start-frame / end-frame thinking to keep adjacent shots visually consistent.
- Keep recurring characters, wardrobe, lighting direction, color palette, and lens language consistent across scenes.
- Plan edits around motion continuity: match direction and scale across cuts, use restrained dissolves, and avoid abrupt camera changes.
- Review each clip for flicker, warping, inconsistent geometry, and unwanted text before accepting it.

## What we implement locally without a generation API
- Remotion scene crossfades: 18 frames (0.6 seconds) between adjacent scenes.
- Gentle camera push-in / scale animation to add motion to illustrated scenes.
- Existing vector scenes, narration, and foley remain locally rendered.
- Final MP4 is encoded by the existing GitHub Actions workflow.

## What is not enabled
OpenHiggsfield's README describes a free/open-source studio, but generation still requires a compatible provider platform key in `id:secret` format and a configured generation API base URL. Upload features can also require a Vercel Blob token. No credentials were supplied, so no external generation calls are enabled and no paid generation is triggered.

## Future clip prompt template
For each shot, document:
1. Subject and historical period.
2. Exact action and beginning/end pose.
3. Camera framing and movement.
4. Lighting, palette, atmosphere, and environment.
5. Continuity anchors from the previous and next shots.
6. Negative constraints: no modern objects in ancient shots, no text/logo artifacts, no extra limbs, no geometry morphing.
7. Target duration and aspect ratio.

## Quality-control checklist
- Check first, middle, and last frames for visual continuity.
- Check motion for jitter, flicker, melting, and sudden scale changes.
- Confirm every cut follows action or camera direction where possible.
- Keep narration intelligible above music and effects.
- Verify final frame size, frame rate, duration, and audio streams with ffprobe.
