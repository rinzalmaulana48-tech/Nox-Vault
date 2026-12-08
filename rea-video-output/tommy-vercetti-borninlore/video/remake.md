---
videomd: 1
part: remake
tokens: 100775
---

## Remake plan

### Step by step

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 25 steps as the original (narrative line under “Content and structure”)
2. **Generate**: 89 calls (717 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
3. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
4. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
5. **Stills with moves**: swap in your images; the agent moves them the way the original does
6. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS; 312 lines with their pace in the script table under “Sound”
7. **Edit**: follow the order and lengths in the shot list; the original has 322 shots at 2.7s each; 90 transitions under “Edit”
8. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
9. **Music**: find a track at the same tempo and mood (source: to confirm, about 118 BPM, F major)
10. **Sound effects**: 136; place similar ones from a library at the times under “Sound”
11. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**272 2D animation shots + 1 3D render shot → 89 generation units, 89 MiniMax H3 / H3 Max calls; code render / screen capture 13 shots → 1 code project (12 parts); still-image move / static frame 36 shots → rebuilt locally**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1–#4 | 0.0–5.9s | 5.9s | reference images |
| G2 | #5–#8 | 5.9–14.4s | generate 9s, trim to 8.5s | reference images |
| G3 | #9–#12 | 14.4–21.6s | generate 8s, trim to 7.2s | reference images |
| G4 | #13–#15 | 21.6–30.9s | generate 10s, trim to 9.3s | reference images |
| G5 | #16, #17 | 30.9–39.4s | generate 9s, trim to 8.5s | reference images |
| G6 | #19, #20 | 43.2–48.3s | generate 6s, trim to 5.1s | reference images |
| G7 | #22, #23, #26 | 52.0–59.1s, 64.7–66.9s | generate 10s, trim to 9.4s | reference images |
| G8 | #27, #29, #30 | 66.9–69.2s, 72.6–75.1s | 4.8s | reference images |
| G9 | #33–#36 | 77.2–80.3s | generate 4s, trim to 3.2s | reference images |
| G10 | #37, #39–#41 | 80.3–80.5s, 80.7–86.3s | 5.8s | reference images |
| G11 | #42–#45 | 86.3–95.4s | generate 10s, trim to 9.1s | reference images |
| G12 | #46, #47 | 95.4–101.7s | generate 7s, trim to 6.3s | reference images |
| G13 | #48 | 101.7–107.0s | generate 6s, trim to 5.3s | reference images |
| G14 | #50–#53 | 109.1–118.3s | generate 10s, trim to 9.2s | reference images |
| G15 | #54–#56 | 118.3–127.6s | generate 10s, trim to 9.4s | reference images |
| G16 | #57, #58 | 127.6–137.5s | 9.9s | reference images |
| G17 | #59–#61 | 137.5–143.8s | generate 7s, trim to 6.3s | reference images |
| G18 | #62, #63 | 143.8–152.7s | 8.9s | reference images |
| G19 | #64, #66, #67 | 152.7–154.6s, 157.0–162.6s | generate 8s, trim to 7.5s | reference images |
| G20 | #68–#70 | 162.6–172.2s | 9.6s | reference images |
| G21 | #71–#74 | 172.2–181.6s | generate 10s, trim to 9.4s | reference images |
| G22 | #75–#78 | 181.6–190.5s | 8.9s | reference images |
| G23 | #79–#81 | 190.5–197.2s | 6.7s | reference images |
| G24 | #82–#84 | 197.2–204.9s | 7.7s | reference images |
| G25 | #85–#88 | 204.9–213.5s | 8.6s | reference images |
| G26 | #89–#91 | 213.5–220.4s | 6.8s | reference images |
| G27 | #92, #95, #96 | 220.4–224.4s, 228.2–233.9s | 9.7s | reference images |
| G28 | #97–#99 | 233.9–241.9s | generate 9s, trim to 8.0s | reference images |
| G29 | #100–#103 | 241.9–251.4s | generate 10s, trim to 9.4s | reference images |
| G30 | #104–#107 | 251.4–257.9s | generate 7s, trim to 6.5s | reference images |
| G31 | #108, #111–#113 | 257.9–261.7s, 264.1–269.7s | generate 10s, trim to 9.5s | reference images |
| G32 | #114, #115 | 269.7–275.9s | generate 7s, trim to 6.2s | reference images |
| G33 | #116, #117 | 275.9–285.5s | 9.6s | reference images |
| G34 | #118, #120, #121 | 285.5–289.8s, 291.1–293.8s | 7.0s | reference images |
| G35 | #123, #125, #126 | 295.6–300.4s, 303.6–308.4s | 9.6s | reference images |
| G36 | #127–#130 | 308.4–315.3s | 6.9s | reference images |
| G37 | #131–#133 | 315.3–324.1s | 8.8s | reference images |
| G38 | #134–#136 | 324.1–333.7s | 9.5s | reference images |
| G39 | #137–#139 | 333.7–342.1s | generate 9s, trim to 8.4s | reference images |
| G40 | #140–#142 | 342.1–349.9s | 7.8s | reference images |
| G41 | #143, #145, #147 | 349.9–353.3s, 355.2–359.3s, 362.1–364.0s | generate 10s, trim to 9.4s | reference images |
| G42 | #148, #150 | 364.0–366.8s, 370.1–371.8s | generate 5s, trim to 4.5s | reference images |
| G43 | #151–#154 | 371.8–381.5s | 9.7s | reference images |
| G44 | #156, #159, #161 | 385.0–389.0s, 402.8–405.4s, 407.0–410.2s | 9.8s | reference images |
| G45 | #162–#164 | 410.2–419.6s | generate 10s, trim to 9.4s | reference images |
| G46 | #165–#167 | 419.6–427.4s | 7.8s | reference images |
| G47 | #168, #169, #171 | 427.4–433.6s, 435.3–438.2s | generate 10s, trim to 9.1s | reference images |
| G48 | #172–#174 | 438.2–444.9s | 6.7s | reference images |
| G49 | #175–#178 | 444.9–454.1s | generate 10s, trim to 9.2s | reference images |
| G50 | #179–#181, #183 | 454.1–459.5s, 460.2–462.0s | generate 8s, trim to 7.3s | reference images |
| G51 | #185, #186 | 462.6–467.8s | generate 6s, trim to 5.2s | reference images |
| G52 | #188–#190 | 469.2–477.5s | generate 9s, trim to 8.3s | reference images |
| G53 | #191, #192 | 477.5–484.2s | 6.8s | reference images |
| G54 | #193, #196 | 484.2–492.4s, 498.9–500.0s | generate 10s, trim to 9.2s | reference images |
| G55 | #197–#199 | 500.0–507.4s | generate 8s, trim to 7.4s | reference images |
| G56 | #200–#202 | 507.4–515.7s | generate 9s, trim to 8.2s | reference images |
| G57 | #203–#205 | 515.7–524.5s | 8.8s | reference images |
| G58 | #206, #207 | 524.5–534.3s | 9.8s | reference images |
| G59 | #208–#210 | 534.3–541.5s | generate 8s, trim to 7.2s | reference images |
| G60 | #212 | 544.5–551.3s | 6.8s | reference images |
| G61 | #213 | 551.3–559.3s | 8.0s | reference images |
| G62 | #215–#217, #220 | 561.3–570.3s, 573.8–574.2s | generate 10s, trim to 9.4s | reference images |
| G63 | #223–#226 | 579.5–589.0s | 9.5s | reference images |
| G64 | #227–#229 | 589.0–598.9s | 9.8s | reference images |
| G65 | #230–#232 | 598.9–603.6s | 4.7s | reference images |
| G66 | #233–#235 | 603.6–611.3s | 7.7s | reference images |
| G67 | #236–#239 | 611.3–619.7s | generate 9s, trim to 8.5s | reference images |
| G68 | #240–#243 | 619.7–628.3s | 8.6s | reference images |
| G69 | #245, #246 | 630.2–639.5s | generate 10s, trim to 9.3s | reference images |
| G70 | #247–#249 | 639.5–647.5s | generate 9s, trim to 8.0s | reference images |
| G71 | #250, #251, #253 | 647.5–653.7s, 656.9–659.9s | generate 10s, trim to 9.2s | reference images |
| G72 | #254, #255, #259, #260 | 659.9–665.3s, 675.0–678.0s | generate 9s, trim to 8.3s | reference images |
| G73 | #261–#263 | 678.0–687.8s | 9.8s | reference images |
| G74 | #264–#267 | 687.8–697.6s | 9.8s | reference images |
| G75 | #268–#270 | 697.6–706.3s | 8.7s | reference images |
| G76 | #271–#274 | 706.3–715.0s | 8.7s | reference images |
| G77 | #275–#277 | 715.0–723.5s | generate 9s, trim to 8.5s | reference images |
| G78 | #279, #280 | 725.6–731.9s | generate 7s, trim to 6.3s | reference images |
| G79 | #281–#283 | 731.9–740.3s | generate 9s, trim to 8.4s | reference images |
| G80 | #284–#286, #289 | 740.3–744.4s, 752.1–755.4s | generate 8s, trim to 7.4s | reference images |
| G81 | #291, #292, #294 | 757.3–762.4s, 764.7–766.7s | generate 8s, trim to 7.2s | reference images |
| G82 | #295, #297, #298 | 766.7–770.3s, 770.8–776.2s | 8.9s | reference images |
| G83 | #299–#301 | 776.2–783.1s | 7.0s | reference images |
| G84 | #302–#304 | 783.1–792.3s | generate 10s, trim to 9.2s | reference images |
| G85 | #305, #306 | 792.3–801.5s | generate 10s, trim to 9.2s | reference images |
| G86 | #307–#309 | 801.5–808.9s | generate 8s, trim to 7.4s | reference images |
| G87 | #310–#312 | 808.9–817.5s | 8.6s | reference images |
| G88 | #313–#316 | 817.5–824.2s | 6.7s | reference images |
| G89 | #318–#320, #322 | 825.5–834.6s, 856.1–856.5s | generate 10s, trim to 9.5s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the generated stretches have spoken lines: write them into the prompt in the model's format so the model speaks them with the picture, or record them separately and lip-sync afterwards; voice in the live-action stretches is recorded as before
- Packaging: the subtitle, text label, counter, sticker, styled text on the generated shots is post-production packaging: keep it out of the prompts (erased from source references) and lay it back on from the packaging timeline after generation

**Frames to make first (273)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |
| #3 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_003_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #8 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_008_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot008.png` |
| #9 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_009_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot009.png` |
| #10 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_010_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot010.png` |
| #11 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_011_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot011.png` |
| #12 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_012_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot012.png` |
| #13 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_013_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot013.png` |
| #14 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_014_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot014.png` |
| #15 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_015_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot015.png` |
| #16 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_016_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot016.png` |
| #17 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_017_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot017.png` |
| #19 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_019_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot019.png` |
| #20 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_020_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot020.png` |
| #22 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_022_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot022.png` |
| #23 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_023_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot023.png` |
| #26 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_026_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot026.png` |
| #27 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_027_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot027.png` |
| #29 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_029_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot029.png` |
| #30 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_030_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot030.png` |
| #33 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_033_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot033.png` |
| #34 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_034_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot034.png` |
| #35 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_035_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot035.png` |
| #36 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_036_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot036.png` |
| #37 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_037_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot037.png` |
| #39 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_039_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot039.png` |
| #40 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_040_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot040.png` |
| #41 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_041_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot041.png` |
| #42 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_042_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot042.png` |
| #43 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_043_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot043.png` |
| #44 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_044_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot044.png` |
| #45 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_045_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot045.png` |
| #46 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_046_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot046.png` |
| #47 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_047_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot047.png` |
| #48 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_048_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot048.png` |
| #50 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_050_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot050.png` |
| #51 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_051_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot051.png` |
| #52 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_052_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot052.png` |
| #53 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_053_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot053.png` |
| #54 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_054_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot054.png` |
| #55 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_055_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot055.png` |
| #56 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_056_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot056.png` |
| #57 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_057_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot057.png` |
| #58 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_058_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot058.png` |
| #59 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_059_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot059.png` |
| #60 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_060_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot060.png` |
| #61 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_061_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot061.png` |
| #62 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_062_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot062.png` |
| #63 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_063_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot063.png` |
| #64 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_064_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot064.png` |
| #66 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_066_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot066.png` |
| #67 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_067_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot067.png` |
| #68 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_068_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot068.png` |
| #69 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_069_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot069.png` |
| #70 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_070_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot070.png` |
| #71 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_071_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot071.png` |
| #72 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_072_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot072.png` |
| #73 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_073_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot073.png` |
| #74 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_074_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot074.png` |
| #75 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_075_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot075.png` |
| #76 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_076_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot076.png` |
| #77 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_077_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot077.png` |
| #78 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_078_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot078.png` |
| #79 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_079_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot079.png` |
| #80 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_080_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot080.png` |
| #81 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_081_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot081.png` |
| #82 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_082_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot082.png` |
| #83 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_083_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot083.png` |
| #84 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_084_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot084.png` |
| #85 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_085_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot085.png` |
| #86 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_086_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot086.png` |
| #87 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_087_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot087.png` |
| #88 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_088_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot088.png` |
| #89 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_089_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot089.png` |
| #90 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_090_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot090.png` |
| #91 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_091_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot091.png` |
| #92 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_092_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot092.png` |
| #95 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_095_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot095.png` |
| #96 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_096_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot096.png` |
| #97 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_097_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot097.png` |
| #98 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_098_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot098.png` |
| #99 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_099_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot099.png` |
| #100 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_100_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot100.png` |
| #101 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_101_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot101.png` |
| #102 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_102_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot102.png` |
| #103 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_103_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot103.png` |
| #104 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_104_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot104.png` |
| #105 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_105_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot105.png` |
| #106 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_106_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot106.png` |
| #107 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_107_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot107.png` |
| #108 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_108_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot108.png` |
| #111 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_111_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot111.png` |
| #112 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_112_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot112.png` |
| #113 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_113_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot113.png` |
| #114 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_114_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot114.png` |
| #115 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_115_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot115.png` |
| #116 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_116_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot116.png` |
| #117 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_117_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot117.png` |
| #118 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_118_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot118.png` |
| #120 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_120_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot120.png` |
| #121 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_121_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot121.png` |
| #123 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_123_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot123.png` |
| #125 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_125_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot125.png` |
| #126 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_126_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot126.png` |
| #127 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_127_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot127.png` |
| #128 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_128_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot128.png` |
| #129 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_129_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot129.png` |
| #130 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_130_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot130.png` |
| #131 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_131_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot131.png` |
| #132 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_132_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot132.png` |
| #133 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_133_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot133.png` |
| #134 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_134_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot134.png` |
| #135 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_135_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot135.png` |
| #136 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_136_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot136.png` |
| #137 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_137_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot137.png` |
| #138 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_138_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot138.png` |
| #139 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_139_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot139.png` |
| #140 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_140_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot140.png` |
| #141 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_141_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot141.png` |
| #142 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_142_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot142.png` |
| #143 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_143_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot143.png` |
| #145 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_145_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot145.png` |
| #147 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_147_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot147.png` |
| #148 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_148_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot148.png` |
| #150 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_150_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot150.png` |
| #151 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_151_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot151.png` |
| #152 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_152_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot152.png` |
| #153 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_153_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot153.png` |
| #154 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_154_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot154.png` |
| #156 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_156_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot156.png` |
| #159 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_159_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot159.png` |
| #161 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_161_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot161.png` |
| #162 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_162_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot162.png` |
| #163 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_163_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot163.png` |
| #164 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_164_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot164.png` |
| #165 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_165_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot165.png` |
| #166 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_166_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot166.png` |
| #167 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_167_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot167.png` |
| #168 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_168_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot168.png` |
| #169 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_169_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot169.png` |
| #171 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_171_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot171.png` |
| #172 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_172_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot172.png` |
| #173 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_173_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot173.png` |
| #174 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_174_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot174.png` |
| #175 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_175_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot175.png` |
| #176 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_176_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot176.png` |
| #177 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_177_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot177.png` |
| #178 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_178_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot178.png` |
| #179 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_179_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot179.png` |
| #180 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_180_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot180.png` |
| #181 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_181_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot181.png` |
| #183 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_183_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot183.png` |
| #185 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_185_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot185.png` |
| #186 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_186_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot186.png` |
| #188 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_188_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot188.png` |
| #189 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_189_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot189.png` |
| #190 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_190_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot190.png` |
| #191 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_191_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot191.png` |
| #192 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_192_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot192.png` |
| #193 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_193_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot193.png` |
| #196 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_196_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot196.png` |
| #197 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_197_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot197.png` |
| #198 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_198_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot198.png` |
| #199 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_199_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot199.png` |
| #200 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_200_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot200.png` |
| #201 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_201_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot201.png` |
| #202 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_202_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot202.png` |
| #203 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_203_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot203.png` |
| #204 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_204_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot204.png` |
| #205 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_205_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot205.png` |
| #206 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_206_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot206.png` |
| #207 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_207_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot207.png` |
| #208 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_208_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot208.png` |
| #209 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_209_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot209.png` |
| #210 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_210_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot210.png` |
| #212 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_212_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot212.png` |
| #213 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_213_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot213.png` |
| #215 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_215_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot215.png` |
| #216 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_216_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot216.png` |
| #217 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_217_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot217.png` |
| #220 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_220_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot220.png` |
| #223 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_223_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot223.png` |
| #224 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_224_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot224.png` |
| #225 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_225_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot225.png` |
| #226 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_226_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot226.png` |
| #227 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_227_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot227.png` |
| #228 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_228_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot228.png` |
| #229 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_229_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot229.png` |
| #230 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_230_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot230.png` |
| #231 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_231_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot231.png` |
| #232 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_232_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot232.png` |
| #233 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_233_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot233.png` |
| #234 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_234_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot234.png` |
| #235 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_235_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot235.png` |
| #236 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_236_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot236.png` |
| #237 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_237_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot237.png` |
| #238 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_238_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot238.png` |
| #239 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_239_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot239.png` |
| #240 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_240_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot240.png` |
| #241 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_241_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot241.png` |
| #242 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_242_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot242.png` |
| #243 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_243_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot243.png` |
| #245 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_245_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot245.png` |
| #246 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_246_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot246.png` |
| #247 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_247_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot247.png` |
| #248 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_248_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot248.png` |
| #249 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_249_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot249.png` |
| #250 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_250_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot250.png` |
| #251 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_251_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot251.png` |
| #253 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_253_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot253.png` |
| #254 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_254_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot254.png` |
| #255 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_255_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot255.png` |
| #259 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_259_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot259.png` |
| #260 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_260_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot260.png` |
| #261 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_261_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot261.png` |
| #262 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_262_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot262.png` |
| #263 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_263_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot263.png` |
| #264 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_264_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot264.png` |
| #265 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_265_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot265.png` |
| #266 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_266_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot266.png` |
| #267 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_267_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot267.png` |
| #268 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_268_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot268.png` |
| #269 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_269_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot269.png` |
| #270 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_270_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot270.png` |
| #271 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_271_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot271.png` |
| #272 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_272_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot272.png` |
| #273 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_273_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot273.png` |
| #274 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_274_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot274.png` |
| #275 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_275_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot275.png` |
| #276 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_276_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot276.png` |
| #277 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_277_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot277.png` |
| #279 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_279_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot279.png` |
| #280 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_280_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot280.png` |
| #281 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_281_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot281.png` |
| #282 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_282_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot282.png` |
| #283 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_283_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot283.png` |
| #284 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_284_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot284.png` |
| #285 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_285_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot285.png` |
| #286 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_286_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot286.png` |
| #289 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_289_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot289.png` |
| #291 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_291_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot291.png` |
| #292 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_292_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot292.png` |
| #294 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_294_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot294.png` |
| #295 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_295_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot295.png` |
| #297 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_297_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot297.png` |
| #298 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_298_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot298.png` |
| #299 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_299_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot299.png` |
| #300 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_300_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot300.png` |
| #301 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_301_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot301.png` |
| #302 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_302_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot302.png` |
| #303 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_303_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot303.png` |
| #304 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_304_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot304.png` |
| #305 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_305_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot305.png` |
| #306 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_306_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot306.png` |
| #307 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_307_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot307.png` |
| #308 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_308_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot308.png` |
| #309 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_309_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot309.png` |
| #310 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_310_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot310.png` |
| #311 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_311_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot311.png` |
| #312 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_312_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot312.png` |
| #313 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_313_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot313.png` |
| #314 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_314_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot314.png` |
| #315 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_315_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot315.png` |
| #316 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_316_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot316.png` |
| #318 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_318_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot318.png` |
| #319 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_319_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot319.png` |
| #320 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_320_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot320.png` |
| #322 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_322_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot322.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper left of the frame, camera pull-out. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#8 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Illustrated book page "The Life of Tommy Vercetti – Prologue: Liberty City" on the press. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#11 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#13 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#14 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera pull-out. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#15 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera pan / track. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#16 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#17 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#19 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera pull-out. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#20 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#22 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#23 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#26 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper left of the frame, camera push-in. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#27 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera pull-out. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#29 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#30 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#33 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#34 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#35 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#36 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#37 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#39 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#40 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#41 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#42 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#43 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#44 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#45 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#46 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera push-in. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#47 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#48 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#50 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#51 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#52 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#53 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera pull-out. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#54 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera pan / track. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#55 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#56 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#57 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#58 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#59 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#60 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#61 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#62 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#63 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#64 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper left of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#66 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#67 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#68 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#69 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#70 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#71 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#72 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera pull-out. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#73 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#74 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#75 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera pan / track. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#76 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#77 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#78 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#79 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#80 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#81 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#82 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#83 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#84 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#85 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#86 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#87 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#88 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#89 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#90 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#91 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera pan / track. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#92 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera pull-out. Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#95 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#96 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#97 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#98 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#99 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#100 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#101 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#102 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#103 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#104 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#105 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#106 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#107 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#108 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#111 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#112 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#113 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#114 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#115 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#116 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#117 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#118 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#120 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#121 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#123 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#125 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#126 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#127 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#128 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pan / track. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#129 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#130 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#131 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#132 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#133 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#134 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#135 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#136 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#137 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#138 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower right of the frame. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#139 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#140 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#141 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#142 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#143 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#145 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#147 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#148 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#150 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#151 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#152 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#153 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#154 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#156 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper left of the frame, camera push-in. Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#159 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#161 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#162 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera pull-out. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#163 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#164 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera pull-out. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#165 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#166 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#167 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#168 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#169 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#171 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#172 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#173 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#174 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#175 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#176 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#177 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#178 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#179 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#180 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#181 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#183 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#185 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#186 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera pull-out. Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#188 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#189 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#190 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#191 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#192 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#193 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#196 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#197 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#198 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera pan / track. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#199 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#200 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#201 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#202 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#203 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#204 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#205 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#206 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#207 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#208 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#209 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#210 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#212 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#213 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#215 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#216 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#217 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#220 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper left of the frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#223 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#224 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#225 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#226 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#227 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#228 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#229 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#230 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#231 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera pan / track. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#232 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#233 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#234 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#235 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#236 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#237 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#238 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#239 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#240 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#241 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#242 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#243 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#245 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper left of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#246 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#247 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#248 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#249 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#250 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#251 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#253 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#254 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#255 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#259 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#260 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#261 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#262 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#263 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#264 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pan / track. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#265 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera pull-out. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#266 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#267 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#268 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#269 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#270 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#271 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#272 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#273 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#274 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#275 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#276 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame, camera pull-out. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#277 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera pull-out. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#279 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#280 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#281 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#282 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#283 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#284 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#285 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#286 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#289 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#291 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#292 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#294 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#295 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#297 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#298 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#299 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#300 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper right of the frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#301 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#302 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#303 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#304 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#305 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the left of the frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#306 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#307 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#308 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#309 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower middle of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#310 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#311 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#312 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the lower left of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#313 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#314 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#315 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject centred in frame. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#316 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#318 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Opening image of the hero at the printing press again; childhood photo with tally marks. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#319 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the upper middle of the frame, camera push-in. Opening image of the hero at the printing press again; childhood photo with tally marks. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#320 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. subject in the right of the frame, camera push-in. Opening image of the hero at the printing press again; childhood photo with tally marks. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette
- **#322 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Horizontal 16:9. medium shot, subject in the left of the frame, camera pull-out. Fade to black at the end. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette

**G1 · shots #1–#4 · 5.9s**

- reference images: source frames of shots #1, #2, #3, #4 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.500, the camera cuts to: Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:02.533, the camera cuts to: Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:03.000, the camera cuts to: Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G2 · shots #5–#8 · 8.5s**

- reference images: source frames of shots #5, #6, #7, #8 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.167, the camera cuts to: Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.067, the camera cuts to: Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:07.900, the camera cuts to: Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G3 · shots #9–#12 · 7.2s**

- reference images: source frames of shots #9, #10, #11, #12 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Cold-open montage: adult protagonist in front of a printing press under a neon palm-tree poster, name title pops in; newspaper "VERCETTI TO DIE" slams onto the press; then childhood photo of two boys with the friend circled in red. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.267, the camera cuts to: Illustrated book page "The Life of Tommy Vercetti – Prologue: Liberty City" on the press. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:02.767, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:04.334, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G4 · shots #13–#15 · 9.3s**

- reference images: source frames of shots #13, #14, #15 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.133, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.666, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G5 · shots #16, #17 · 8.5s**

- reference images: source frames of shots #16, #17 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.833, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G6 · shots #19, #20 · 5.1s**

- reference images: source frames of shots #19, #20 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.133, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G7 · shots #22, #23, #26 · 9.4s**

- reference images: source frames of shots #22, #23, #26 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.867, the camera cuts to: Chibi big-head child version of the hero: crib with wanted-poster style shirts on the wall, Liberty City brick street, father at the printing press, hands wiping ink rollers, two boys side by side, teen hero entering a mob back room. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:07.100, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G8 · shots #27, #29, #30 · 4.8s**

- reference images: source frames of shots #27, #29, #30 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.267, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:03.400, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G9 · shots #33–#36 · 3.2s**

- reference images: source frames of shots #33, #34, #35, #36 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.533, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:02.766, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:02.966, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G10 · shots #37, #39–#41 · 5.8s**

- reference images: source frames of shots #37, #39, #40, #41 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:00.200, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:00.400, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:01.400, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G11 · shots #42–#45 · 9.1s**

- reference images: source frames of shots #42, #43, #44, #45 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.300, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.700, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.667, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G12 · shots #46, #47 · 6.3s**

- reference images: source frames of shots #46, #47 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.933, the camera cuts to: Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G13 · shots #48 · 5.3s**

- reference images: source frames of shots #48 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Adult hero in brown suit; envelope "HARWOOD" handed over; night street hit shown with silhouettes and a counter 1→11; handcuffed wrists with police car; courtroom; newspaper; prison corridor, tally marks, deal paper refused; numbers 1 / 11 / 15 beside the hero. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G14 · shots #50–#53 · 9.2s**

- reference images: source frames of shots #50, #51, #52, #53 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.300, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.633, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.800, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G15 · shots #54–#56 · 9.4s**

- reference images: source frames of shots #54, #55, #56 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.000, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.233, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G16 · shots #57, #58 · 9.9s**

- reference images: source frames of shots #57, #58 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.367, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G17 · shots #59–#61 · 6.3s**

- reference images: source frames of shots #59, #60, #61 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.767, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.234, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G18 · shots #62, #63 · 8.9s**

- reference images: source frames of shots #62, #63 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:05.267, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G19 · shots #64, #66, #67 · 7.5s**

- reference images: source frames of shots #64, #66, #67 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.900, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.633, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G20 · shots #68–#70 · 9.6s**

- reference images: source frames of shots #68, #69, #70 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.067, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:07.300, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G21 · shots #71–#74 · 9.4s**

- reference images: source frames of shots #71, #72, #73, #74 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.400, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.500, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:08.667, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G22 · shots #75–#78 · 8.9s**

- reference images: source frames of shots #75, #76, #77, #78 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.100, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.667, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.267, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G23 · shots #79–#81 · 6.7s**

- reference images: source frames of shots #79, #80, #81 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.600, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.800, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G24 · shots #82–#84 · 7.7s**

- reference images: source frames of shots #82, #83, #84 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.900, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.933, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G25 · shots #85–#88 · 8.6s**

- reference images: source frames of shots #85, #86, #87, #88 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.867, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.900, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:05.967, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G26 · shots #89–#91 · 6.8s**

- reference images: source frames of shots #89, #90, #91 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.500, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.933, the camera cuts to: Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G27 · shots #92, #95, #96 · 9.7s**

- reference images: source frames of shots #92, #95, #96 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Prison gate 1986; mob boss in leopard shirt in restaurant back room with old newspaper on the wall; plane to Vice City; airport with the lawyer; sunset docks deal ambushed by silhouette gunmen; split-screen phone call; phone thrown on the floor. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.000, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:07.100, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G28 · shots #97–#99 · 8.0s**

- reference images: source frames of shots #97, #98, #99 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.267, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.334, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G29 · shots #100–#103 · 9.4s**

- reference images: source frames of shots #100, #101, #102, #103 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.500, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.133, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.866, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G30 · shots #104–#107 · 6.5s**

- reference images: source frames of shots #104, #105, #106, #107 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.433, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.400, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:05.233, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G31 · shots #108, #111–#113 · 9.5s**

- reference images: source frames of shots #108, #111, #112, #113 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.867, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.467, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:05.867, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G32 · shots #114, #115 · 6.2s**

- reference images: source frames of shots #114, #115 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.033, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G33 · shots #116, #117 · 9.6s**

- reference images: source frames of shots #116, #117 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:06.233, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G34 · shots #118, #120, #121 · 7.0s**

- reference images: source frames of shots #118, #120, #121 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.300, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.900, the camera cuts to: Lawyer's office with map; suit fitting in mirror; yacht party with name-arrow labels (Colonel Cortez, Mercedes, Avery Carrington, Ricardo Diaz); "MR. COKE" title; Malibu club; alley; Lance introduced in white suit; helicopter memory with "VIC" label; game-box cameo card. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G35 · shots #123, #125, #126 · 9.6s**

- reference images: source frames of shots #123, #125, #126 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.800, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.700, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G36 · shots #127–#130 · 6.9s**

- reference images: source frames of shots #127, #128, #129, #130 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.733, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.266, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:05.566, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G37 · shots #131–#133 · 8.8s**

- reference images: source frames of shots #131, #132, #133 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.433, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.833, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G38 · shots #134–#136 · 9.5s**

- reference images: source frames of shots #134, #135, #136 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.533, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:08.000, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G39 · shots #137–#139 · 8.4s**

- reference images: source frames of shots #137, #138, #139 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.267, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.267, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G40 · shots #140–#142 · 7.8s**

- reference images: source frames of shots #140, #141, #142 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.700, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.900, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G41 · shots #143, #145, #147 · 9.4s**

- reference images: source frames of shots #143, #145, #147 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.400, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:07.500, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G42 · shots #148, #150 · 4.5s**

- reference images: source frames of shots #148, #150 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.800, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G43 · shots #151–#154 · 9.7s**

- reference images: source frames of shots #151, #152, #153, #154 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.600, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.467, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:07.867, the camera cuts to: Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G44 · shots #156, #159, #161 · 9.8s**

- reference images: source frames of shots #156, #159, #161 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Colonel's yacht; Diaz's office with TV and bookshelves; split-screen calls; helipad; helicopter cockpit with neon "LANCE VANCE" sign; speedboat; split screen of the two men. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.033, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.600, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G45 · shots #162–#164 · 9.4s**

- reference images: source frames of shots #162, #163, #164 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.700, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.033, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G46 · shots #165–#167 · 7.8s**

- reference images: source frames of shots #165, #166, #167 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.033, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.733, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G47 · shots #168, #169, #171 · 9.1s**

- reference images: source frames of shots #168, #169, #171 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.567, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.167, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G48 · shots #172–#174 · 6.7s**

- reference images: source frames of shots #172, #173, #174 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.667, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.734, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G49 · shots #175–#178 · 9.2s**

- reference images: source frames of shots #175, #176, #177, #178 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:04.200, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.533, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:07.300, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G50 · shots #179–#181, #183 · 7.3s**

- reference images: source frames of shots #179, #180, #181, #183 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.033, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.033, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:05.433, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G51 · shots #185, #186 · 5.2s**

- reference images: source frames of shots #185, #186 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.400, the camera cuts to: Supercar at mansion gate; Kent Paul at the club; junkyard rescue of Lance tied to a chair; trunk with two rifles; mansion assault on red carpet staircase; drug lord falls; white muzzle-flash frames; sepia memory card of the docks; hero on the balcony over the city. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G52 · shots #188–#190 · 8.3s**

- reference images: source frames of shots #188, #189, #190 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.467, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.367, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G53 · shots #191, #192 · 6.8s**

- reference images: source frames of shots #191, #192 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.800, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G54 · shots #193, #196 · 9.2s**

- reference images: source frames of shots #193, #196 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:08.133, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G55 · shots #197–#199 · 7.4s**

- reference images: source frames of shots #197, #198, #199 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.833, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.600, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G56 · shots #200–#202 · 8.2s**

- reference images: source frames of shots #200, #201, #202 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.833, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.400, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G57 · shots #203–#205 · 8.8s**

- reference images: source frames of shots #203, #204, #205 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.000, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.033, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G58 · shots #206, #207 · 9.8s**

- reference images: source frames of shots #206, #207 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:05.767, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G59 · shots #208–#210 · 7.2s**

- reference images: source frames of shots #208, #209, #210 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.167, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:03.867, the camera cuts to: Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G60 · shots #212 · 6.8s**

- reference images: source frames of shots #212 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G61 · shots #213 · 8.0s**

- reference images: source frames of shots #213 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mall storefront grid; shattered shop window; deeds on a corkboard; taxi company with dispatcher and chalk board; "VERCETTI GANG" sign; biker bar; newspaper callback; split-screen threatening phone calls. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G62 · shots #215–#217, #220 · 9.4s**

- reference images: source frames of shots #215, #216, #217, #220 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.033, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.566, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:08.966, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G63 · shots #223–#226 · 9.5s**

- reference images: source frames of shots #223, #224, #225, #226 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.300, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.900, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.933, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G64 · shots #227–#229 · 9.8s**

- reference images: source frames of shots #227, #228, #229 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.233, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.633, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G65 · shots #230–#232 · 4.7s**

- reference images: source frames of shots #230, #231, #232 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.233, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:02.666, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G66 · shots #233–#235 · 7.7s**

- reference images: source frames of shots #233, #234, #235 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.833, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.600, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G67 · shots #236–#239 · 8.5s**

- reference images: source frames of shots #236, #237, #238, #239 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.167, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.200, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.333, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G68 · shots #240–#243 · 8.6s**

- reference images: source frames of shots #240, #241, #242, #243 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.967, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.400, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.033, the camera cuts to: Ledger "OWED – FORELLI"; Print Works building; old printer at the press; hands on ink rollers (callback to childhood); sepia flashback card; printing plates; fake banknotes; bikers collecting; old printer hurt; night hunt of the collectors; "THE HARWOOD BUTCHER" title returns. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G69 · shots #245, #246 · 9.3s**

- reference images: source frames of shots #245, #246 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:06.433, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G70 · shots #247–#249 · 8.0s**

- reference images: source frames of shots #247, #248, #249 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.067, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:07.167, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G71 · shots #250, #251, #253 · 9.2s**

- reference images: source frames of shots #250, #251, #253 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.100, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.200, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G72 · shots #254, #255, #259, #260 · 8.3s**

- reference images: source frames of shots #254, #255, #259, #260 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.667, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.334, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.934, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G73 · shots #261–#263 · 9.8s**

- reference images: source frames of shots #261, #262, #263 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.167, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:07.467, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G74 · shots #264–#267 · 9.8s**

- reference images: source frames of shots #264, #265, #266, #267 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.600, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:03.367, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:05.934, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G75 · shots #268–#270 · 8.7s**

- reference images: source frames of shots #268, #269, #270 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.300, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.867, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G76 · shots #271–#274 · 8.7s**

- reference images: source frames of shots #271, #272, #273, #274 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.667, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.300, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:06.400, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G77 · shots #275–#277 · 8.5s**

- reference images: source frames of shots #275, #276, #277 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.100, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.667, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G78 · shots #279, #280 · 6.3s**

- reference images: source frames of shots #279, #280 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.800, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G79 · shots #281–#283 · 8.4s**

- reference images: source frames of shots #281, #282, #283 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.733, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.433, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G80 · shots #284–#286, #289 · 7.4s**

- reference images: source frames of shots #284, #285, #286, #289 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.700, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:02.200, the camera cuts to: Mansion office with safe; old boss arrives at the mansion; counter card 10→11; flashback cards of the night street; childhood photo; partner pointing out the real cash; "REMEMBER" stamps; helipad rooftop chase; speech bubbles "I own you, Tommy" and "Those fifteen years were mine to spend!"; gunfight. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:04.133, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G81 · shots #291, #292, #294 · 7.2s**

- reference images: source frames of shots #291, #292, #294 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.667, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.134, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G82 · shots #295, #297, #298 · 8.9s**

- reference images: source frames of shots #295, #297, #298 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.600, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.133, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G83 · shots #299–#301 · 7.0s**

- reference images: source frames of shots #299, #300, #301 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.100, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.633, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G84 · shots #302–#304 · 9.2s**

- reference images: source frames of shots #302, #303, #304 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.733, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:04.566, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G85 · shots #305, #306 · 9.2s**

- reference images: source frames of shots #305, #306 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:05.933, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G86 · shots #307–#309 · 7.4s**

- reference images: source frames of shots #307, #308, #309 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:01.733, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:05.066, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G87 · shots #310–#312 · 8.6s**

- reference images: source frames of shots #310, #311, #312 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.967, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.100, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G88 · shots #313–#316 · 6.7s**

- reference images: source frames of shots #313, #314, #315, #316 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:02.867, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:03.734, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:04.934, the camera cuts to: Hero sitting on the staircase; lawyer mourning the suit; balcony over the city (grey then colour); ink roller and banknote callback; split-screen call with the old printer; rehab; San Andreas cameo with CJ; recording booth "REC" with a script page "TOMMY:"; empty mansion hall. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G89 · shots #318–#320, #322 · 9.5s**

- reference images: source frames of shots #318, #319, #320, #322 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Horizontal 16:9; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] Opening image of the hero at the printing press again; childhood photo with tally marks. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 1>)
[Shot 2] At 00:03.967, the camera cuts to: Opening image of the hero at the printing press again; childhood photo with tally marks. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 2>)
[Shot 3] At 00:06.800, the camera cuts to: Opening image of the hero at the printing press again; childhood photo with tally marks. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 3>)
[Shot 4] At 00:09.033, the camera cuts to: Fade to black at the end. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**Prompt guides for MiniMax H3 / H3 Max**

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #24 (59.1–61.1s)
- Part 2: shots #49 (107.0–109.1s)
- Part 3: shots #94 (226.3–228.2s)
- Part 4: shots #122 (293.8–295.6s)
- Part 5: shots #157, #158 (389.0–402.8s)
- Part 6: shots #182 (459.5–460.2s)
- Part 7: shots #184 (462.0–462.6s)
- Part 8: shots #187 (467.8–469.2s)
- Part 9: shots #214 (559.3–561.3s)
- Part 10: shots #244 (628.3–630.2s)
- Part 11: shots #287 (744.4–747.0s)
- Part 12: shots #321 (834.6–856.1s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded
- glow on dark: Dark ground + gradient-filled text / lines, glow from two stacked CSS drop-shadows or an SVG feGaussianBlur, brightness breathing per frame

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #24 | 59.1–61.1s | particles / point cloud | Chapter I card "The Harwood Butcher" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #040002 · #000000 · drawn #ebd9cb #81655f #503b35 #bb9987 | CHAPTERI / The Harwood Butcher / @borninlore |
| #49 | 107.0–109.1s | particles / point cloud | Chapter II card "An Old Friend" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #040002 · #000000 · drawn #543d36 #ecdbcb #866965 #c89d87 | 11115 / REMEMBER / An Old Friend / @borninlore |
| #94 | 226.3–228.2s | particles / point cloud | Chapter III card "Mr. Coke" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #040002 · #000000 #0b0809 · drawn #6d5654 #3e2c25 #b78b73 #e9d8c9 | CHAPTER III / @borninlore |
| #122 | 293.8–295.6s | particles / point cloud | Chapter IV card "The Stinking Mafia" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #0f0a06 · #0f1317 #080a0e #0e0f10 #091016 · drawn #e9d8c8 #856a64 #563f38 #bf9b86 | CHAPTER IV / The Stinking mafia / @borninlore |
| #157 | 389.0–401.0s | kinetic type | UI-style card "Keep the lore going" with channel-member tiers, like and subscribe checklist over a blurred background. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #080610 · #1b091e #2c0f28 #22191b #461c29 · drawn #422e2d #745140 #9b8365 #cab7a0 | Subscribe / Which character should be born next? |
| #158 | 401.0–402.8s | particles / point cloud | Chapter V card "Rub Out" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #000204 · #040006 #07060c #020005 #060004 #010308 · drawn #533d36 #846663 #e9d7c9 #cf8e6b | Rub Out / @borninlore |
| #182 | 459.5–460.2s | UI / document | Full white flash frame (gunshot / impact transition). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #fdfbfe · #fffdff #fffdfe · drawn #cca2a6 #eaccce #e2afb3 #c8baba | — |
| #184 | 462.0–462.6s | UI / document | Full white flash frame (gunshot / impact transition). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #fdfbfe · #fffdff #fffdfe · drawn #d5a2a8 #bea8aa #e1b6ba #e9d1d3 | — |
| #187 | 467.8–469.2s | particles / point cloud | Chapter VI card "Remember the Name" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #020005 · #000000 · drawn #ecdaca #543f38 #866962 #c09e8b | CHAPTER VI / Remember the Name / @borninlore |
| #214 | 559.3–561.3s | particles / point cloud | Chapter VII card "The Print Works" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #040002 · #000000 #060304 · drawn #e9d7c8 #6b5450 #372822 #b08975 | The Print Works. / @borninlore |
| #244 | 628.3–630.2s | particles / point cloud | Chapter VIII card "Keep Your Friends Close..." in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #040002 · #060004 #000102 · drawn #ead9ca #826761 #543f37 #be9c88 | CHAPTER VIII / Keep Your Friends Close... / @borninlore |
| #287 | 744.4–747.0s | glow on dark | Chapter IX card "All Down South" in small serif type on black with the channel logo and handle; fades in and out (motion-graphics title card). Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #020002 · #191210 · drawn #453824 #dfceae #6d5a56 #b7977f | CHAPTER IX / All Down South / @borninlore |
| #321 | 834.6–856.1s | kinetic type | Open book end card "Would you have talked?" with comment prompt, channel logo and subscribe seal, candle; fade to black. Style: flat 2D vector illustration, clean dark outlines, cel shading with one shadow tone, 80s synthwave palette | static | ground #0e0602 · #f3e3c9 #dfcaaa #2d150a #422815 · drawn #f6e5cb #e5cca8 | Would you / have talked? / B / the next life |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #24 | 59.1–61.1s | #010101 | #27211e, centre (0.50, 0.56), radius 0.13 | #535377 #cf7765 #712132 | 2 | 0.43 0.30 0.52 0.70 | zoom out 10%/s, turns anticlockwise 0.9°/s, pans (+0.2%, -0.9%)/s |
| scene_07 | #49 | 107.0–109.1s | #010101 | #292320, centre (0.49, 0.56), radius 0.11 | #795c7b #562b43 #e6855d | 2 | 0.43 0.30 0.52 0.70 | zoom out 10%/s, turns clockwise 1.0°/s, pans (+0.1%, -0.8%)/s |
| scene_10 | #94 | 226.3–228.2s | #010101 | #26201d, centre (0.49, 0.55), radius 0.10 | #5d5479 #d87e60 #692232 | 2 | 0.43 0.30 0.52 0.70 | zoom in 8%/s, pans (-0.1%, +0.7%)/s |
| scene_14 | #122 | 293.8–295.6s | #010101 | #2b2521, centre (0.50, 0.56), radius 0.12 | #483954 #93516d #ea8c5c | 2 | 0.43 0.30 0.52 0.70 | zoom in 11%/s, turns anticlockwise 3.5°/s, pans (-0.2%, +0.6%)/s |
| scene_15 | #157 | 389.0–398.8s | #0c0413 | #241f1b, centre (0.46, 0.42), radius 0.25 | #4a2c33 #352528 #665745 | 39 | 0.07 0.23 0.94 0.81 | near still |
| scene_16 | #157 | 398.8–401.0s | #0c0414 | #2b2521, centre (0.46, 0.45), radius 0.20 | #402a2d #6a5a43 #b6a176 | 56 | 0.07 0.24 0.92 0.82 | morphs in from the last scene |
| scene_17 | #158 | 401.0–402.8s | #010101 | #27211e, centre (0.49, 0.55), radius 0.09 | #412d31 #355f67 #a27f66 | 2 | 0.48 0.36 0.57 0.46 | near still |
| scene_20 | #182 | 459.5–460.2s | #fefefe | #f9f6f6, centre (0.96, 0.05), radius 0.04 | — | — | — | — |
| scene_21 | #184 | 462.0–462.6s | #fefefe | #f9f6f7, centre (0.95, 0.05), radius 0.05 | — | — | — | — |
| scene_23 | #187 | 467.8–469.2s | #010101 | #29221f, centre (0.49, 0.56), radius 0.13 | #3f4261 #905776 #ec8a53 | 1 | 0.48 0.30 0.52 0.38 | zoom in 10%/s |
| scene_27 | #214 | 559.3–561.3s | #010101 | #28221f, centre (0.50, 0.56), radius 0.12 | #473a54 #92516e #eb8c5d | 2 | 0.43 0.30 0.52 0.70 | near still |
| scene_32 | #244 | 628.3–630.2s | #010101 | #28221f, centre (0.48, 0.56), radius 0.14 | #cd7665 #4d547a #712437 | 2 | 0.43 0.30 0.52 0.70 | near still |
| scene_36 | #287 | 744.4–747.0s | #010101 | #1c1816, centre (0.49, 0.56), radius 0.11 | #44394e #561a23 #a05740 | 2 | 0.43 0.31 0.52 0.70 | near still |
| scene_40 | #321 | 834.6–856.1s | #160905 | #eadbbf, centre (0.49, 0.51), radius 0.28 | #f5e7cd #e2cda9 | 32 | 0.09 0.18 0.80 0.86 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #24 59.1–61.1s (flash cut: the picture opens bright and settles in 0.0s) · 3 events**

- Ground #040002; other main colours #000000; drawn layer #ebd9cb #81655f #503b35 #bb9987
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_024_ly_01.jpg) [crop L2](shots/shot_024_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 27%–73%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 59.20–59.27s · middle (x 0%–100%, y 0%–100%) · disappears, instant · #0e1113 · text “CHAPTERI / The Harwood Butcher / @borninlore” · [crop](shots/shot_024_el_01.jpg)
2. 60.67–61.00s · middle (x 31%–73%, y 28%–68%) · disappears, moves upward, linear · #000000 · text “CHAPTERI / The Harwood Butcher / @borninlore” · [crop](shots/shot_024_el_02.jpg)
3. 61.00–61.07s · middle (x 20%–80%, y 16%–100%) · appears, instant · #170f0c · text “CHAPTERI / The Harwood Butcher / @borninlore” · [crop](shots/shot_024_el_03.jpg)

**Motion #49 107.0–109.1s (dissolve in) · 1 events**

- Ground #040002; other main colours #000000; drawn layer #543d36 #ecdbcb #866965 #c89d87
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 56%–62%, y 44%–52% · #131417 · [crop](shots/shot_049_st_01.jpg)
- S2. never moves: shape / text block · x 40%–44%, y 48%–52% · #131417 · [crop](shots/shot_049_st_02.jpg)
- [crop L1](shots/shot_049_ly_01.jpg) [crop L2](shots/shot_049_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 36%–64%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 107.07–107.13s · middle (x 38%–40%, y 40%–52%) · disappears, instant · #0d0a10 · [crop](shots/shot_049_el_01.jpg)

**Motion #94 226.3–228.2s (blur in) · 2 events**

- Ground #040002; other main colours #000000 #0b0809; drawn layer #6d5654 #3e2c25 #b78b73 #e9d8c9
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_094_ly_01.jpg) [crop L2](shots/shot_094_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 40%–60%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 226.37–226.43s · middle (x 0%–100%, y 0%–100%) · disappears, instant · #1f152f · text “CHAPTER III / Mr. Coke. / @borninlore” · [crop](shots/shot_094_el_01.jpg)
2. 227.90–228.10s · middle (x 47%–60%, y 28%–68%) · disappears, moves rightward, ease-out · #564742 · text “CHAPTER III / Mr. Coke. / @borninlore” · [crop](shots/shot_094_el_02.jpg)

**Motion #122 293.8–295.6s (fade in) · 2 events**

- Ground #0f0a06; other main colours #0f1317 #080a0e #0e0f10 #091016; drawn layer #e9d8c8 #856a64 #563f38 #bf9b86
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_122_ly_01.jpg) [crop L2](shots/shot_122_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 29%–71%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 295.23–295.50s · middle (x 0%–100%, y 0%–100%) · disappears, moves rightward, ease-in · #000000 · text “CHAPTER IV / The Stinking mafia / @borninlore” · [crop](shots/shot_122_el_01.jpg)
2. 295.50–295.57s · bottom left (x 9%–33%, y 92%–100%) · changes, instant · #100906 · [crop](shots/shot_122_el_02.jpg)

**Motion #157 389.0–401.0s · 2 events**

- Ground #080610; other main colours #1b091e #2c0f28 #22191b #461c29; drawn layer #422e2d #745140 #9b8365 #cab7a0
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

1. 389.07–389.27s · middle (x 0%–100%, y 0%–100%) · disappears, moves upward, ease-in · #5f2e5f · text “Which character should be born next? /  Keep the lore going / Become a channel member” · [crop](shots/shot_157_el_01.jpg)
2. 400.60–400.93s · middle (x 0%–100%, y 0%–100%) · disappears, moves upward, ease-in-out · #220c20 · text “Which character should be born next? /  Keep the lore going / Become a channel member” · [crop](shots/shot_157_el_02.jpg)

**Motion #158 401.0–402.8s (blur in) · 3 events**

- Ground #000204; other main colours #040006 #07060c #020005 #060004 #010308; drawn layer #533d36 #846663 #e9d7c9 #cf8e6b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_158_ly_01.jpg) [crop L2](shots/shot_158_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 40%–60%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 401.03–401.10s · middle (x 0%–100%, y 28%–56%) · changes, instant · #000000 · text “CHAPTER / Rub Out” · [crop](shots/shot_158_el_01.jpg)
2. 401.03–401.10s · bottom (x 18%–82%, y 80%–84%) · changes, instant · #000000 · [crop](shots/shot_158_el_02.jpg)
3. 402.70–402.77s · top (x 4%–100%, y 0%–60%) · appears, unfolds rightward (draw-on / grow / wipe), instant · #181017 · text “CHAPTER / Rub Out” · [crop](shots/shot_158_el_03.jpg)

**Motion #182 459.5–460.2s (blur in) · 0 events**

- Ground #fdfbfe; other main colours #fffdff #fffdfe; drawn layer #cca2a6 #eaccce #e2afb3 #c8baba
- No element motion measured (still picture or only slight changes)

**Motion #184 462.0–462.6s (blur in) · 1 events**

- Ground #fdfbfe; other main colours #fffdff #fffdfe; drawn layer #d5a2a8 #bea8aa #e1b6ba #e9d1d3
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

1. 462.47–462.53s · middle (x 0%–100%, y 0%–100%) · appears, instant · #d7c0c1 · [crop](shots/shot_184_el_01.jpg)

**Motion #187 467.8–469.2s (fade in) · 1 events**

- Ground #020005; other main colours #000000; drawn layer #ecdaca #543f38 #866962 #c09e8b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_187_ly_01.jpg) [crop L2](shots/shot_187_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 29%–71%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 468.80–469.13s · middle (x 0%–100%, y 0%–100%) · disappears, moves upward, ease-in · #000000 · text “CHAPTER VI / Remember the Name / @borninlore” · [crop](shots/shot_187_el_01.jpg)

**Motion #214 559.3–561.3s (blur in) · 1 events**

- Ground #040002; other main colours #000000 #060304; drawn layer #e9d7c8 #6b5450 #372822 #b08975
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_214_ly_01.jpg) [crop L2](shots/shot_214_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 33%–67%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 559.33–559.40s · middle (x 0%–100%, y 0%–100%) · disappears, instant · #1d0d1f · text “CHAPTER VII / The Print Works. / @borninlore” · [crop](shots/shot_214_el_01.jpg)

**Motion #244 628.3–630.2s (fade in) · 5 events**

- Ground #040002; other main colours #060004 #000102; drawn layer #ead9ca #826761 #543f37 #be9c88
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_244_ly_01.jpg) [crop L2](shots/shot_244_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 22%–76%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 628.40–628.47s · top (x 0%–100%, y 0%–52%) · disappears, unfolds rightward (draw-on / grow / wipe), instant · #0e080f · text “CHAPTER VIII” · [crop](shots/shot_244_el_01.jpg)
2. 628.40–628.47s · bottom (x 0%–100%, y 60%–100%) · disappears, instant · #140907 · text “@borninlore” · [crop](shots/shot_244_el_02.jpg)
3. 629.80–630.13s · top (x 18%–80%, y 0%–56%) · disappears, moves upward, ease-in · #000000 · text “CHAPTER VIII / Keep Your Friends Close...” · [crop](shots/shot_244_el_03.jpg)
4. 630.13–630.20s · middle left (x 2%–20%, y 44%–68%) · appears, instant · #15110f · [crop](shots/shot_244_el_04.jpg)
5. 630.13–630.20s · bottom (x 22%–78%, y 60%–92%) · changes, instant · #130f0c · text “@borninlore” · [crop](shots/shot_244_el_05.jpg)

**Motion #287 744.4–747.0s (flash cut: the picture opens bright and settles in 0.7s) · 4 events**

- Ground #020002; other main colours #191210; drawn layer #453824 #dfceae #6d5a56 #b7977f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_287_ly_01.jpg) [crop L2](shots/shot_287_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 33%–67%, y 28%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 744.50–745.30s · middle (x 0%–100%, y 0%–100%) · disappears, moves leftward, ease-out · #d5c0b0 · text “CHAPTER IX / All Down South / @borninlore” · [crop](shots/shot_287_el_01.jpg)
2. 745.17–745.23s · middle (x 31%–89%, y 4%–100%) · disappears, instant · #1a0c12 · text “CHAPTER IX / All Down South / @borninlore” · [crop](shots/shot_287_el_02.jpg)
3. 746.70–746.90s · middle (x 40%–60%, y 28%–68%) · disappears, linear · #69514f · text “CHAPTER IX / All Down South / @borninlore” · [crop](shots/shot_287_el_03.jpg)
4. 746.97–747.03s · top (x 22%–73%, y 12%–52%) · changes, instant · #0d0504 · text “CHAPTER IX” · [crop](shots/shot_287_el_04.jpg)

**Motion #321 834.6–856.1s (dissolve in) · 1 events**

- Ground #0e0602; other main colours #f3e3c9 #dfcaaa #2d150a #422815; drawn layer #f6e5cb #e5cca8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

1. 834.63–834.70s · top right (x 62%–84%, y 0%–8%) · changes, instant · #150804 · [crop](shots/shot_321_el_01.jpg)

### Local rebuild

- #18 still image + pan/zoom 3.8s; #21 still image + pan/zoom 3.8s; #25 still image + pan/zoom 3.6s; #28 still image + pan/zoom 3.4s; #31 still image + pan/zoom 0.6s; #32 still image + pan/zoom 1.4s; #38 still image + pan/zoom 0.2s; #65 still image + pan/zoom 2.4s; #93 still image + pan/zoom 1.9s; #109 still image + pan/zoom 2.2s; #110 still image + pan/zoom 0.2s; #119 still image + pan/zoom 1.3s; #124 still image + pan/zoom 3.2s; #144 still image + pan/zoom 1.9s; #146 still image + pan/zoom 2.8s; #149 still image + pan/zoom 3.3s; #155 still image + pan/zoom 3.5s; #160 still image + pan/zoom 1.6s; #170 still image + pan/zoom 1.7s; #194 still image + pan/zoom 3.8s; #195 still image + pan/zoom 2.8s; #211 still image + pan/zoom 3.0s; #218 still image + pan/zoom 2.1s; #219 still image + pan/zoom 1.4s; #221 still image + pan/zoom 2.5s; #222 still image + pan/zoom 2.8s; #252 still image + pan/zoom 3.2s; #256 still image + pan/zoom 2.9s; #257 still image + pan/zoom 4.0s; #258 still image + pan/zoom 2.9s; #278 still image + pan/zoom 2.0s; #288 still image + pan/zoom 5.1s; #290 still image + pan/zoom 1.9s; #293 still image + pan/zoom 2.2s; #296 still image + pan/zoom 0.5s; #317 still image + pan/zoom 1.3s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg
