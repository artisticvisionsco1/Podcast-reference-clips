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
- Length: TBD
- Post caption format: TBD

## Content rules (owner)
- **Never show women anywhere: not in b-roll, cut-aways, thumbnails or assets** (owner, 2026-11-18). Check every b-roll clip frame-by-frame before using it; skip any shot with a woman in it, even a partial one such as hands.
- Credit the original podcast in the post caption.
- **No background music** (owner, 2026-12-07): the audio is voice + soft whooshes/impacts only. `engine/tools/audio.py` adds no music unless a music file is passed as its 2nd arg.

## Quality + captions rules (owner, 2026-12-09: TikTok flagged low quality; captions were missing words)
- **Word-by-word captions on every clip**: `captions: true` in scene.js (engine/web/captions.js, from words.json). Old keyword lockups are not drawn when captions are on; their hl/bo/sc/b words become caption keywords.
- Quality: `grain: 0`, `punchToggle: true` (punches go in/out, never compound), face zoom 1.0→1.05, punches ≤1.07. Encode is 2-pass HEVC (engine/tools/encode.sh), ~94 MB.
- The biggest quality factor is the source: ask the owner for the highest-quality download (4K, or 1080p with a high bitrate). podcast03–05 were 1080p at only ~1 Mbps.
- Prep: SR only on face-shot ranges (`--sr-ranges`).

## Layout
- `research/`: reference account studies and transcripts.
- `videos/<name>/`: per-video work (script, voice, timings, scene).
- `engine/`: this account's own pipeline code (written fresh here).
- `renders/`: final mp4s.

## Git
- Develop on branch `claude/amazing-meitner-wewys4`. Commit and push after each step.
