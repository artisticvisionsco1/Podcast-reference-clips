#!/bin/bash
# 4K delivery encode (owner 2026-12-18: "4K, best high quality, size can be bigger than 94 MB").
# Reads the high-quality master renders/<name>.mp4 (x264 crf 14 from audio.py, BEFORE encode.sh shrinks it) and writes
# renders4k/<name>.mp4: 2160x3840, lanczos upscale + contrast-adaptive sharpening, HEVC crf 14 (no size cap),
# audio copied. renders4k/ is git-ignored (files > 100 MB); deliver it with SendUserFile.
set -e
v=$1; in=renders/$v.mp4; mkdir -p renders4k; out=renders4k/$v.mp4
ffmpeg -nostdin -v error -y -i "$in" -vf "scale=2160:3840:flags=lanczos+accurate_rnd+full_chroma_int,cas=strength=0.45" \
  -c:v libx265 -preset medium -crf 14 -x265-params "aq-mode=3:psy-rd=2.0:psy-rdoq=1.0:deblock=-1,-1:vbv-maxrate=60000:vbv-bufsize=90000:log-level=error" \
  -pix_fmt yuv420p10le -tag:v hvc1 -c:a copy -movflags +faststart "$out"
ls -la "$out"
