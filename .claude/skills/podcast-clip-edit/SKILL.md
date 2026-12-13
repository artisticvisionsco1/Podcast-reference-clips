---
name: podcast-clip-edit
description: Edit a podcast / talking-head episode into vertical TikTok clips for THIS account (Podcast-reference-clips) in the owner-approved "warm-dark cinematic" style - pick clips, cut, face-track 9:16, grade, lockup captions for every word, hook overlay, cards, real SFX (no music), loudness check with earshot, HEVC encode, post caption with podcast credit. Use whenever the owner gives a podcast video/link and asks for clips, edits, reels, shorts, or to "edit like the references". Never use for CentMind (Motion-money-videos-) or the 3D toon channel.
---

# podcast-clip-edit (this account only)

Read `CLAUDE.md` first: its owner rules override everything here. Never take anything from or give anything to the other two channels.

## Style: "warm-dark cinematic" (v3, 2026-12-12)
Study: `research/style3/STUDY.md` (5 references scored; R5 "dark + neon keyword" won). It keeps the owner's style2 warmth.
- **Grade**: `grade4`, low-key: deep blacks, slate shadows, warm skin, a lot of dark space around the speaker.
- **Captions**: every spoken word, `captions: 'lockup'` (small white lead words + ONE big amber/bold keyword per lockup).
  The keyword can be a glowing serif italic (R5 look) or a condensed bold uppercase (R1 look). One accent colour: amber `#ff9a1f`.
- **Hook (0-4 s)**: a cold-open line from the clip + `hookOverlay([line1, LINE2], t1, {key, pill})` that shrinks into the top pill.
- **Lower-third** (first face shot): an amber bar + the SPEAKER NAME in uppercase mono + the role/podcast. This is also the podcast credit.
  Code: `overlays(hookOverlay(...), lowerThird(name, role, t0, t1))` in `cards2d.js`. Serif glow keyword: `capKinds: ['gi', 'b', 'gi', ...]`.
  First v3 sample: `videos/now01` (its `nowCard` is a PAST - NOW - FUTURE neon timeline).
- **Cut-aways** every 4-8 s: `cards2d.js` cards (list, word, counter, chart, type, chat, profile...) on the warm dark background with neon line icons (`lineIcon`, `iconed`).
  One **recurring "set" scene** per clip (a stylised silhouette of the speakers at a lit table, MEN ONLY) is where the key lines glow.
- **Extra beats (max 1-2 per clip each)**: a word behind the speaker (segmentation), giant background letters behind a cut-out, a cream "paper quote" card for the best quote.
- **Motion**: `handheld: 1`, `autoPunch: true`, `punchToggle: true`, `cardFx: 2`, face zoom 1.0→1.05, punches ≤ 1.07, `grain: 0`. Never a still frame.
- **Audio**: voice + real SFX only. **No music, ever.**

## Hard rules (owner)
- **No women anywhere** (b-roll, cut-aways, thumbnails, icons, generated images). Check every asset frame by frame; skip a shot even for partial hands.
- No music. No film/TV b-roll (copyright). Vertical 1080x1920 only.
- Credit the original podcast in the post caption.
- Ask for the highest-quality source (4K or a high-bitrate 1080p). A low bitrate is what got the account flagged as low quality.

## Pipeline (`videos/<name>/`)
1. **Source**: put the episode in `sources/<podcast>.mp4` (git-ignored). Drive files over 10 MB can't come through the Drive connector:
   the Drive connector also can't share the owner's uploads, so ask the owner to set "Anyone with the link" (Viewer), then
   `curl -L -o sources/x.mp4 "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t"` (works, 789 MB in ~1 min).
   YouTube downloads are blocked from the cloud. Missing tools in a fresh session: `pip install faster-whisper "opencv-python-headless<5" onnxruntime`,
   `cd engine && npm install`, and the SR model `engine/models/realesr-general-x4v3.onnx` from
   huggingface.co/CoderViking/realesr-general-x4v3-onnx (git-ignored).
2. **Transcript**: `python3 engine/tools/asr_full.py sources/<p>.mp4 sources/<p>.asr.json` (faster-whisper, word timings).
3. **Pick clips** (30-75 s): a controversial line or a question for the cold open, one clear idea, an ending that lands. Write `cuts.txt`
   (`a b  note` per line, the hook line first), then `python3 engine/tools/build_src.py sources/<p>.mp4 videos/<name>`.
4. **Words**: `python3 engine/tools/clipwords.py sources/<p>.asr.json videos/<name>`. Check the spelling of names.
5. **Prep frames** (build_src writes `src.mov`; pass `--fps 30` for 29.97 sources): `python3 engine/tools/prep3.py videos/<name>/src.mov videos/<name> --sr-ranges "<face ranges>"` (face-tracked 9:16, grade, SR on faces only).
6. **Scene**: `videos/<name>/scene.js`, copied from the latest good one (e.g. `videos/waymo01/scene.js`): `face()` shots + `kind:'2d'` cards,
   `hookOverlay` on shot 1, `keywords`, `sfx`. Cover any burned-in podcast graphics with cards or `framed`.
7. **Stills**: `node engine/render.mjs <name> --stills`, then tile and LOOK at them (captions inside the safe zone, no women, no empty frames).
8. **Render**: `node engine/render.mjs <name>` → `out/<name>.silent.mp4` + `out/<name>.events.json`.
9. **Audio**: `python3 engine/tools/audio.py <name>` (voice + SFX on events, no music) → `renders/<name>.mp4`.
   - SFX sources, in order: `assets/sfx/es_*` (earshot-made, clean), then `assets/sfx-library/` (106 CC0 real recordings; rebuild:
     `python3 engine/tools/fetch_sfx_library.py --from-credits`; in `sfx:` use `n: 'whoosh/<file without .mp3>'`), then `earshot make "<type/variant>"` for anything missing.
   - Optional: the **real-sfx** skill (`~/.claude/skills/real-sfx`, library `podcast_cc0` already registered) for a second-opinion placement
     plus its `critique.py` / `levels.py` scoreboard on the result.
10. **Check the sound with earshot** (the listening models are installed):
    `earshot timeline renders/<name>.mp4` (no "music" section, SFX on the cuts), `earshot measure renders/<name>.mp4`
    (target about -14 LUFS integrated, true peak ≤ -1 dBTP), `earshot critique renders/<name>.mp4` for a scorecard.
11. **Encode**: `engine/tools/encode.sh <name>` (2-pass HEVC, ~94 MB).
12. **Verify**: make a tile sheet of the final mp4 and look at it. Then write `caption.txt`: a hook line + emoji, a 🎙️ credit line, 5 hashtags with `#fyp` last.
13. Commit and push after each step.

## Assets
- **Images / b-roll**: Openverse (`https://api.openverse.org/v1/images/?q=...&license=cc0`, page_size ≤ 20 without a key). CC0 only. Check for women.
- **Generated images** (the set scene, icons): only men or no people. Check every output before use.
- Fonts / cards: `engine/web/` (`cards2d.js`, `captions.js`, `lockup.js`).

## Not used (checked 2026-12-12)
- `Generative-Media-Skills`, `Open-Generative-AI`: they need a paid MuAPI key. They are downloaded in `/home/user/downloaded-skills` only.
- The "Claude video editing" paid skill (the setup-guide PDF): its .zip was never provided.
