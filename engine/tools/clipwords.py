"""words.json for a clip from the podcast's word-level ASR + the clip's cuts.json. Usage: clipwords.py <asr.json> <videos/name>"""
import sys, json
asr, d = sys.argv[1], sys.argv[2]
W = [w for s in json.load(open(asr)) for w in s["words"]]
out = []
for c in json.load(open(f"{d}/cuts.json")):
    for w in W:
        if c["a"] - .05 <= w["s"] < c["b"] - .04:
            s = max(0, w["s"] - c["a"]) + c["off"]; e = min(w["e"], c["b"]) - c["a"] + c["off"]
            out.append({"w": w["w"], "s": round(s, 3), "e": round(max(e, s + .05), 3)})
json.dump(out, open(f"{d}/words.json", "w"), indent=0)
print(d, len(out), "words")
