# Podcast reference clips (third TikTok account)

The owner speaks Hinglish. Reply in Hinglish (Roman Urdu/Hindi), short and clear.

## Separation rule (most important)
This account is **completely separate** from the other two channels:
- `TikTok-ai-videos` (3D toon channel, HERO character)
- `Motion-money-videos-` (CentMind, monochrome line-art money psychology)

**Never mix them.** Do not take anything from those repos: no styles, characters, scripts, rules, voice settings, captions or code. The reverse also holds: nothing from this account goes into them. Work for this account lives only in this repo.

## Account (to be filled in with the owner)
- Account name / username: TBD
- Format: short clips in a podcast style (reference clips).
- **Chosen style (owner, 2026-11-18): "warm cinematic kinetic"**. The study is in `research/style2/STUDY.md`, made from one reference; add more references there as the owner finds them.
- **The refs3 study (purple R1 / red R5) belongs to the NEW channel** (owner, 2026-12-13): repo `podcast-clips-motion-head-2`. This repo keeps style2 (warm amber, lockup captions, no music); the amber "v3" now01 sample was a test only.
  The project skill `.claude/skills/podcast-clip-edit/SKILL.md` holds the full editing pipeline for this account.
- Rejected style (owner did not like it): **premium minimal** podcast-clip editing. The full study is in `research/premium-minimal/STUDY.md`, and the per-reference breakdowns are in `research/premium-minimal/refXX.md`. The reference mp4s are in the owner's Drive folder "Reference folder podcast clips Claude" and are not committed.
- The process the owner wants followed: the @josephvideoediting (YouTube) method, i.e. AI/Claude editing of talking-head clips. YouTube blocks transcripts from the cloud, so the owner must paste them.
- Niche / topics: TBD
- Voice(s): TBD
- Length: TBD
- Post caption format: TBD

## Content rules (owner)
- **Never show women anywhere: not in b-roll, cut-aways, thumbnails or assets** (owner, 2026-11-18). Check every b-roll clip frame-by-frame before using it; skip any shot with a woman in it, even a partial one such as hands.
- Credit the original podcast in the post caption.
- **No background music** (owner, 2026-12-07): the audio is voice + soft whooshes/impacts only. `engine/tools/audio.py` adds no music unless a music file is passed as its 2nd arg.

## Quality + captions rules (owner, 2026-12-09: TikTok flagged low quality; captions were missing words)
- **Every word gets a caption** (2026-12-10: now in the lockup style, `captions: 'lockup'`, see v2 rules; `captions: true` = old uppercase style, not used) (engine/web/captions.js, from words.json). Old keyword lockups are not drawn when captions are on; their hl/bo/sc/b words become caption keywords.
- Quality: `grain: 0`, `punchToggle: true` (punches go in/out, never compound), face zoom 1.0→1.05, punches ≤1.07. Encode is 2-pass HEVC (engine/tools/encode.sh), ~94 MB.
- The biggest quality factor is the source: ask the owner for the highest-quality download (4K, or 1080p with a high bitrate). podcast03–05 were 1080p at only ~1 Mbps.
- Prep: SR only on face-shot ranges (`--sr-ranges`).

## v2 rules (owner, 2026-12-10: hooks, caption style, motion, grade, sfx)
- **Hook**: the first 3-5 s must stop the scroll: a controversial line or a question from the clip (cold open), plus a BIG
  two-line text hook (`hookOverlay(lines, t1, {key, pill})` in cards2d.js) that shrinks into the top pill.
- **Captions**: keep the ORIGINAL lockup style (small white lead words + one big orange/bold/highlight-box/brush word),
  but every spoken word: `captions: 'lockup'` (captions.js `buildLockups`). Do not use the uppercase word-by-word style.
- **Motion, never a still frame**: `handheld: 1` (face float), `autoPunch: true` (zoom step on emphasis words, >=1.6 s apart),
  `cardFx: 2` (card push + sway + light beam; list rows float, rail draws, newest row glows; big words breathe).
- Burned-in DOAC boxes/b-roll: cover with cards, or `framed: {crop, y}` on a face shot (top of the frame in a rounded card).
- **Grade**: `grade4` in prep (richer contrast, teal-slate shadows, golden highlights, natural warm skin, soft bloom).
- **SFX**: fewer but clean; placed where needed (hook hit, big numbers, list rows `es_tick_glass`, caption emphasis
  every >=2.6 s). Checked with earshot (`/root/earshot-venv`; since 2026-12-12 full install incl. listening models: describe/timeline/critique work; the earshot plugin MCP tools are live; the "CentMind videos" environment setup script installs it in every new session).
  `pop_light` is noisy (-29 dBFS floor), v2 uses `pop_hard` / earshot-made `es_*` sounds in assets/sfx (git-ignored; remake: `earshot make "tick/glass" -o x.wav`, ffmpeg to `assets/sfx/es_tick_glass.mp3`; same for keyboard/mechanical, boom/heavy, whoosh/low, whoosh/soft).
- Word timings for a clip: `engine/tools/clipwords.py sources/<podcast>.asr.json videos/<v>`.
- **real-sfx skill + real SFX library** (owner, 2026-12-12): the free clipwing `real-sfx` skill (`~/.claude/skills/real-sfx`,
  from clipwing.pro/skills/downloads/real-sfx.skill) places REAL recorded sounds on exact frames. Its library is
  `assets/sfx-library/` (git-ignored): 106 CC0 Freesound sounds via Openverse (whoosh, transition, impact, boom, riser,
  pop, click, tick, ding, shutter, paper, typing, cash), no music, no speech (checked with earshot rank). The list +
  credits are committed in `research/sfx-library/credits.csv`; rebuild with
  `python3 engine/tools/fetch_sfx_library.py --from-credits`. The environment setup script reinstalls both each session.

## Layout
- `research/`: reference account studies and transcripts.
- `videos/<name>/`: per-video work (script, voice, timings, scene).
- `engine/`: this account's own pipeline code (written fresh here).
- `renders/`: final mp4s.

## Git
- Develop on branch `claude/amazing-meitner-wewys4`. Commit and push after each step.
