---
videomd: 1
name: ref
description: 'A 14-minute animated "If you were born as..." biography of a video-game character, told in second person ("you"), split into 9 named chapters, that turns scattered game lore into one chronological lif Made with (inferred): 2D animation 84%, still image + pan/zoom 10%, code / template render 6%, 3D render 0%'
source:
  file: ref.mp4
  sha256: 5ea57935756aef449a2fdeef6e8c2860765cf8ef1cd9c55dbc0d94dba1f72f28
  duration: 856.533
  size: 1920x1080
  fps: 30.0
  aspect: '16:9'
shots: 322
scenes: 25
tracks:
  transcript: video/transcript.vtt
lang: en
made_mix:
  anim_2d: 0.837
  still_motion: 0.1017
  code_render: 0.0609
  cg_3d: 0.0005
confidence: 0.701
readers:
- tools
- agent
open_questions: 305
generator:
  name: rea-video
  version: 0.1.0
---

# ref.mp4

**Verdict** (inferred): Mixed production: 2D animation 84% + still image + pan/zoom 10% + code / template render 6% + 3D render 0% (84% of the duration rests on the visual check, with no AIGC label or frame-rate evidence behind it); overlays: animated sticker / GIF, styled text, text labels, static graphics, static sticker, subtitles, title (composited in code / an editor); audio: voice + music 117.5BPM (to confirm, leaning stock library music) + 136 sound effects; packaging: 69 subtitle lines, styled text ×4, text labels ×249, stickers / GIFs ×26, 32 sound effects land on text / sticker pops
**What it says**: A 14-minute animated "If you were born as..." biography of a video-game character, told in second person ("you"), split into 9 named chapters, that turns scattered game lore into one chronological lif
**Narrative**: #01-09 grab attention → #10-24 set the scene → #25-48 add information → #49 set the scene → #50-93 add information → #94 set the scene → #95-121 add information → #122 set the scene → #123-156 add information → #157 call to action → #158 set the scene → #159-181 turn → #182 set the mood → #183 turn → #184 set the mood → #185-186 turn → #187 set the scene → #188-213 add information → #214 set the scene → #215-243 deliver the conclusion → #244 set the scene → #245-286 turn → #287 set the scene → #288-320 deliver the conclusion → #321-322 call to action
**Made with** (inferred, by duration): 2D animation 84%, still image + pan/zoom 10%, code / template render 6%, 3D render 0%
**Remake**: 272 2D animation shots + 1 3D render shot → 89 generation units, 89 MiniMax H3 / H3 Max calls; code render / screen capture 13 shots → 1 code project (12 parts); still-image move / static frame 36 shots → rebuilt locally

## Next steps

- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- Shot #1 (0.0–1.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #2 (1.5–2.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #3 (2.5–3.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #4 (3.0–5.9s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #5 (5.9–9.1s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #6 (9.1–10.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion …
- Shot #7 (10.0–13.8s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion…
- Shot #8 (13.8–14.4s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion…
- 297 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 27885 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/scenes.md | 703 | Scenes: the parts of a long video · read first for a long video, then open the shots you need
video/content.md | 11575 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 667 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 1780 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 12859 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/packaging.md | 5276 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 100787 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/transcript.vtt | 5272 | Transcript: who says what, when · quoting speech, subtitles and voice-over
video/shots/*.md | 708 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 1325726 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
