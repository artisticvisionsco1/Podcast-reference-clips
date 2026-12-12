"""words.json for a clip from the podcast's word-level ASR + the clip's cuts.json. Usage: clipwords.py <asr.json> <videos/name>"""
import sys, json
asr, d = sys.argv[1], sys.argv[2]
W = [w for s in json.load(open(asr)) for w in s["words"]]
# ASR inserted fake speaker names as zero-length words ("Mason Cushman", "Paul Jay"): drop them
JUNK = {"Mason", "Cushman", "Paul", "Jay"}
W = [w for w in W if w["w"].strip(",.") not in JUNK]
out = []
for c in json.load(open(f"{d}/cuts.json")):
    for w in W:
        if c["a"] - .05 <= w["s"] < c["b"] - .04:
            s = max(0, w["s"] - c["a"]) + c["off"]; e = min(w["e"], c["b"]) - c["a"] + c["off"]
            out.append({"w": w["w"], "s": round(s, 3), "e": round(max(e, s + .05), 3)})
# glue ASR fragments like ".com" onto the previous word
o2 = []
for w in out:
    if o2 and w["w"][:1] == "." and len(w["w"]) > 1: o2[-1]["w"] += w["w"]; o2[-1]["e"] = w["e"]
    else: o2.append(w)
out = o2
# optional per-clip ASR fixes: videos/<v>/fixes.json = [["the video?", "NVIDIA?"], ...] (word runs -> one word)
import os
if os.path.exists(f"{d}/fixes.json"):
    for a, b in json.load(open(f"{d}/fixes.json")):
        aw = a.split(); i = 0
        while i <= len(out) - len(aw):
            if [x["w"] for x in out[i:i + len(aw)]] == aw: out[i:i + len(aw)] = [{"w": b, "s": out[i]["s"], "e": out[i + len(aw) - 1]["e"]}]
            i += 1
json.dump(out, open(f"{d}/words.json", "w"), indent=0)
print(d, len(out), "words")
