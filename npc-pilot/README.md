# Born as an NPC: Pilot (Remotion)

Pilot scene, 75 s (2,250 frames), 1920×1080, 30 fps. Everything is drawn in code (SVG/CSS): no external images, videos, audio or fonts.

```bash
npm install
npx remotion render NpcPilot out/npc-pilot.mp4
npx remotion studio            # live preview
```

## Structure
- `src/data/pilot.ts`: **all episode text and timing**:
  - scene table, locations, events (spawn, dragon, bell, fade);
  - NPC line and dialogue events (typewriter + SKIP cut-offs);
  - `[E] Talk` prompts and quest toasts;
  - narration + staged captions;
  - shop items + pickups;
  - Baldur path (linear) and Hero path (eased).
- `src/NpcPilot.tsx`: assembles locations, camera, depth order (counter/post) and UI layers.
- `src/lib/anim.ts`: deterministic helpers (linear vs eased, seeded random, flicker).
- `src/lib/paths.ts`: computes Baldur/Hero position and pose plus dialogue state from the data.
- `src/components/`:
  - `Baldur.tsx`: NPC rig. Idle bob, blink every 4 s, stiff walk, wave, 45° head turns, dialogue nod, sleep.
  - `Hero.tsx`: player rig. Run, sprint, jump, land, sneak, grab, reach; poses blend smoothly.
  - `BackgroundNpcs.tsx`: villager on a fixed loop around the well, and a guard who never moves.
  - `QuestMarker.tsx`: bouncing "!" with a "ding" pulse.
  - `Shop.tsx`: shop interior (day/night), street through the window, dragon, bell, exterior at night, back room + cutaway.
  - `Items.tsx`: shop items.
  - `GameUI.tsx`: HP/stamina bars, minimap, `[E] Talk`, quest toasts, pickup labels.
  - `DialogueBox.tsx`: typewriter, ▼, `SKIP »` that lights up and gets pressed.
  - `Captions.tsx`: 2–5 word narration captions with pop-in, below the dialogue box.
  - `CharacterCreation.tsx`: fake character-creation screen.

## Adding the voiceover later
Put the narration in `public/narration.mp3`, then uncomment the `<Audio>` block at the top of `NpcPilot.tsx`.
If the VO timing differs, adjust only the caption `chunks`, `DIALOGUE`, and `BALDUR`/`HERO` keys in `src/data/pilot.ts`.

## Reusable for episode 2
- These can be reused as-is:
  - all UI (`GameUI`, `DialogueBox`, `Captions`, `QuestMarker`);
  - the Baldur/Hero rigs and background NPCs;
  - the backgrounds (shop day/night, street, exterior at night, back room);
  - `CharacterCreation`.
- What changes per episode lives only in `src/data/pilot.ts` (copy it to `episode2.ts`).
