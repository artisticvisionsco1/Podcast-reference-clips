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
- Rejected style (owner did not like it): **premium minimal** podcast-clip editing. The full study is in `research/premium-minimal/STUDY.md`, and the per-reference breakdowns are in `research/premium-minimal/refXX.md`. The reference mp4s are in the owner's Drive folder "Reference folder podcast clips Claude" and are not committed.
- The process the owner wants followed: the @josephvideoediting (YouTube) method, i.e. AI/Claude editing of talking-head clips. YouTube blocks transcripts from the cloud, so the owner must paste them.
- Niche / topics: TBD
- Voice(s): TBD
- **Length (owner, 2026-12-18): every video at least 61 s (TikTok Creator Rewards needs >1 min).** Aim for 62-75 s: over 60 s for CRP, but short for completion rate (the 135-150 s clips were too long). One idea per clip.
- Post caption format: TBD

## Content rules (owner)
- **Never show women anywhere: not in b-roll, cut-aways, thumbnails or assets** (owner, 2026-11-18). Check every b-roll clip frame-by-frame before using it; skip any shot with a woman in it, even a partial one such as hands.
- Credit the original podcast in the post caption.
- **NO background music in any video** (owner, 2026-12-20: "Remove background music don't use it now in any video"). Run `python3 engine/tools/audio.py <v>` with no music file (voice + sfx only) and write `videos/<v>/music` = "none". crab01, jammer01, roblox01 were re-mixed without music.
  - History: 2026-12-07 no music; 2026-12-12 trial `nasheed_wonder.m4a`; 2026-12-17 voice-only nasheed `nasheed_darbuna.m4a` (CC0); 2026-12-20 "Wonder Where You Are" (vocals + daf), then removed the same day. If music ever comes back: halal only (vocals + daf/percussion, no melodic instruments, never adhan/Quran/zikr), and ask the owner first.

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
  every >=2.6 s). Checked with earshot (`/root/earshot-venv`, measure only: its listening model can't be installed here).
  `pop_light` is noisy (-29 dBFS floor), v2 uses `pop_hard` / earshot-made `es_*` sounds in assets/sfx (git-ignored; remake: `earshot make "tick/glass" -o x.wav`, ffmpeg to `assets/sfx/es_tick_glass.mp3`; same for keyboard/mechanical, boom/heavy, whoosh/low, whoosh/soft).
- Word timings for a clip: `engine/tools/clipwords.py sources/<podcast>.asr.json videos/<v>`.

## Layout
- `research/`: reference account studies and transcripts.
- `videos/<name>/`: per-video work (script, voice, timings, scene).
- `engine/`: this account's own pipeline code (written fresh here).
- `renders/`: final mp4s.

## Git
- Develop on branch `claude/amazing-meitner-wewys4`. Commit and push after each step.

## v3 rules (owner, 2026-12-13: one hook text, no long still cards)
- **Hook = ONE text only**: the question typed into a single orange pill at the top: `overlay: typeHook('Is NVIDIA a buy at this price?', t1)` (cards2d.js). No big two-liner, no second pill (`hookOverlay` is retired). Write hooks like "Is NVIDIA a buy at this price?": a short, direct question.
- **No still card for long**: set `cardBreaks: 4.5` in every scene. A card longer than ~6.5 s is cut into card / framed host-guest face / card automatically (core.js `cardBreaks`): the card shows around its reveals (the sfx times in its range) and the speaker comes back in the quiet gaps (framed = top of the source only, so DOAC boxes stay hidden). Every card also gets a push kick on each reveal. Still keep cards short when writing the scene (≤ ~6 s between reveals).
- **SFX v3 (owner, 2026-12-13: use earshot + Openverse)**: set `sfx3: true`. Real recorded CC0 sounds from Freesound found via the Openverse API (`api.openverse.org/v1/audio/?q=...&license=cc0`), sliced/normalized into `assets/sfx/ov_*.mp3` (git-ignored; raw downloads in `assets/ov_raw/`) and checked with `earshot measure` (noise floor, clipping, peak). Map: typed hook = one `ov_key1-8` typewriter keystroke per character (from `typeHook().typing`); hook start `ov_whoosh_deep`; whip cuts `ov_whip` (softer on cardBreaks); reveal hits `ov_hit1-3` (rotate); list ticks `ov_tick1`; caption emphasis `ov_pop` / keys / `ov_whoosh_soft`. CC0 only, so no credit line is needed. Sources: Freesound 164807 (typewriter), 382689 (trailer hits), 329593 (boom), 538236 (UI pack), 327963 / 351256 / 423798 / 607250 (whooshes).

## v4 rules (owner, 2026-12-14: stronger spoken hook, more detailed motion graphics)
- **Spoken cold open (the first 3-7 s)**: one COMPLETE, punchy sentence from the speaker: a bold claim or a contradiction
  ("The US dollar is a contract. It's a promise." / "The main issue we will face in the next 20 years is not oil. It's water.").
  Start at a sentence start (never "that's", "it's", "and", "so" mid-thought), end on the strong word, cut on word boundaries.
  Prefer a shot of the speaker. The typed pill question adds to it, it does not repeat it.
- **cardFx: 3** in every scene: HUD corner brackets, a dashed orbit ring + travelling dot, scan line, tick rulers, bokeh depth;
  on every reveal (sfx time) a shockwave ring + spark burst + glint; big words/counters get a shimmer + drawn underline;
  bars get a glowing tip, a moving shine and scale ticks.
- New cards: `flowCard` (countries/actors as nodes; links draw on and carry packets like `$`, `OIL`, `CHIPS`) and
  `gaugeCard` (ring gauges that fill and count up). Use them to replace burned-in DOAC map graphics (`noBreaks: true` on
  those cards so no framed break shows the graphic).
- Avoid clips that are inflammatory or speculative-violent (war strategy, attacks, sieges); pick explainers with real numbers.

## v5 rules (owner, 2026-12-18: not going viral -> shorter clips, stronger first frame, 4K)
- Every video 61+ s (TikTok Creator Rewards), aim 62-75 s, ONE idea per clip. Face-heavy: cards only on the key word / number / diagram (~1/3 of the time).
- Hook question readable from frame 0: `typeHook(text, t1, { instant: true })` (no empty pill, no typing).
- Best available source: compare files, take the highest-quality copy (podcast07: 1080p 0.85 Mbps replaced 720p 0.35 Mbps).
- **4K delivery**: `touch videos/<v>/4k` -> encode.sh first runs `engine/tools/encode4k.sh` (2160x3840 lanczos + CAS sharpen, HEVC crf 14 10-bit, no size cap, ~130 MB per 70 s) into `renders4k/` (git-ignored). Deliver the 4K file; the 94 MB 1080p copy stays in git as backup.
- Genuine look (owner 2026-12-18): natural colours and faces, no random colour washes: leak .12, vignette .3; check a raw-vs-prepped frame before rendering.

## v6 rules (owner, 2026-12-19: TikTok analytics review, CRP pays $0)
- Diagnosis: every eligible clip (car alarm 6.5K, Mac 4.8K...) shows RPM $0.00 since July, small clips show "Insufficient views" (<~1K qualified views per video). Plain re-posted podcast clips are not paid as original content; psychology topics flop with this audience (US men 35+); most viewers leave at 0:01.
- **Format "text commentary + clip"** (owner chose: NO voiceover, never the owner's voice, no AI voice): an original on-screen hook/claim at frame 0, our own explainer cards/diagrams between short clip parts ("Here's how this works ↓", numbers, step diagrams), and a takeaway card at the end ("Do this today: ..."). The clip is a part of the video, not all of it. Trial: 3 videos; keep only if they perform.
- **Topics only**: hacking / scams / security, and money / tax / billionaires. No psychology, self-help or generic AI.
- **No AI upscaling (SR off)**: a post got the "Likely contains AI-generated media" label. Plain lanczos 4K only.
- Frame 0 = guest face toward camera + big bold number/shock text. 62-75 s. Guest name + topic keyword in the caption.
- Posting: 1 (max 2) strong videos per day, not 3-4.

## v7 rules (owner, 2026-12-30: analytics review of Dec 20-29 posts + 4K sources)
- **First second decides everything** (every post dropped at 0:01-0:02): the clip's first spoken word must be a number or a
  strong noun ("2.8 billion records…", "2.2 million cars…", "Apple doesn't…"), never "so / and / but / when / oh my gosh / all right".
  Check the audio energy at the cut: ASR word starts can be ~0.3 s off, a leftover "and"/"were" must not be heard.
  clipwords drops a word that starts before the cut: re-add it to words.json by hand (s ≈ 0.04).
- **Frame 0 = the real thing**: guest face or the live demo (phone with the pop-up, the gadget), never a blurry hand or an
  empty wide. If the hook's own shot is weak, show a clean demo shot under the hook audio with `face(0, t1, { src: <s> })`
  (only for shots without a talking face: no lip-sync issue).
- **Topics that work** (views): Ryan Montgomery gadgets / attacks (airplane mode 2,150, screen crab 1,398, WiFi 1,179,
  $9 tracker 1,115; car alarm 6.5K earlier). Scam clips retain well but get fewer views. Avoid dark/child-crime segments (764).
- **Caption**: hook line + credit + `#ryanmontgomery` (guest name, people search it) + 2 topic tags + `#cybersecurity #fyp`.
- **Posting**: 2:00 AM France = 8 PM US ET (audience is US), via TikTok Studio Schedule, desktop upload with HD on.
- **4K sources** (the owner's Muse agent uploads them to the DOAC Drive folder, sometimes as 500 MB `part.000…` pieces in a
  `*_parts_temp` subfolder: download each with `drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`
  and `cat` them in order; never run the notebook that comes with them). prep3 detects a ≥2000 px tall source and crops
  the 9:16 window from native pixels (1215 px wide) then downscales to 1080x1920: real detail instead of upscaling a
  608 px crop (fixes TikTok's "enhance resolution" warning). build_src: `SRC_CRF=14` for 4K sources (disk).
- YouTube cannot be downloaded from the cloud session (googlevideo needs a residential IP; "Sign in to confirm you're not a bot").
- Drive copies for "Podcast clips motion head" must be < 7 MB (connector limit): size-targeted 2-pass x264, 540p for > 2 min clips.
