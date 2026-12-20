# Long-episode transcript in chunks (whole 5 h files run out of memory). Usage: asr_chunked.py in.mp4 out.json [chunk_min] [model]
# Same output as asr_full.py: [{s, e, text, words:[{w,s,e}]}], times in source seconds. Resumes from out.json.
import sys, json, os, subprocess, numpy as np
from faster_whisper import WhisperModel
f, out = sys.argv[1], sys.argv[2]
CH = float(sys.argv[3]) * 60 if len(sys.argv) > 3 else 1800.0
model = sys.argv[4] if len(sys.argv) > 4 else "small.en"
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
res = json.load(open(out)) if os.path.exists(out) else []
done = res[-1]["e"] if res else 0.0
m = WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=0)
t0 = (int(done // CH)) * CH
res = [r for r in res if r["e"] <= t0]
while t0 < dur:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t0), "-t", str(CH), "-i", f, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32)
    segs, _ = m.transcribe(a, word_timestamps=True, beam_size=1, vad_filter=True)
    for s in segs:
        res.append({"s": round(t0 + s.start, 2), "e": round(t0 + s.end, 2), "text": s.text.strip(),
                    "words": [{"w": w.word.strip(), "s": round(t0 + w.start, 2), "e": round(t0 + w.end, 2)} for w in s.words]})
    t0 += CH
    json.dump(res, open(out, "w")); print(f"{t0/60:.0f} min", flush=True)
print("DONE", flush=True)
