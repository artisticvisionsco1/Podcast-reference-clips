#!/bin/bash
# Two-pass HEVC (x265) upload encode that fills the ~94 MB budget (GitHub's 100 MB file limit).
# owner 2026-12-09: TikTok flagged low quality -> HEVC gives ~40 % more quality than x264 at the same size.
# usage: engine/tools/encode.sh <name>   (reads renders/<name>.mp4, writes it back)
set -e
v=$1; in=renders/$v.mp4; [ -f videos/$v/4k ] && bash engine/tools/encode4k.sh $v  # 4K master first (owner 2026-12-18)
 tmp=out/$v.upload.mp4; log=out/$v.x265
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
A=$(ffprobe -v error -select_streams a:0 -show_entries stream=bit_rate -of csv=p=0 "$in"); A=${A:-192000}
VB=$(python3 -c "print(min(16000, int((94e6*8/$D - $A)/1000*0.985)))")
echo "encode $v: ${D}s hevc ${VB}k"
P="preset=medium:aq-mode=3:psy-rd=2.0:psy-rdoq=1.0:deblock=-1,-1:vbv-maxrate=$((VB*2)):vbv-bufsize=$((VB*3))"
ffmpeg -nostdin -v error -y -i "$in" -c:v libx265 -b:v ${VB}k -x265-params "$P:pass=1:stats=$log:log-level=error" -pix_fmt yuv420p -an -f mp4 /dev/null
ffmpeg -nostdin -v error -y -i "$in" -c:v libx265 -b:v ${VB}k -x265-params "$P:pass=2:stats=$log:log-level=error" -pix_fmt yuv420p -tag:v hvc1 -c:a copy -movflags +faststart "$tmp"
rm -f $log*; mv "$tmp" "$in"; ls -la "$in"
