#!/usr/bin/env python3
"""Build this account's real-SFX library from Openverse (CC0 only, Freesound recordings only).

Usage: python3 engine/tools/fetch_sfx_library.py [out_dir]   (default assets/sfx-library, git-ignored)
       python3 engine/tools/fetch_sfx_library.py --from-credits [out_dir]   (re-download exactly the committed list)

Writes <out>/<type>/<slug>.mp3 plus <out>/catalog.csv (real-sfx skill format: file,type,source,hit,hits_in_source)
and research/sfx-library/credits.csv (committed, so the library can be rebuilt and credited).
No music: anything tagged/titled music, loop, song, beat, melody or longer than the type's max length is skipped.
"""
import csv, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ARGS = [a for a in sys.argv[1:] if a != "--from-credits"]
FROM_CREDITS = "--from-credits" in sys.argv
OUT = os.path.abspath(ARGS[0]) if ARGS else os.path.join(ROOT, "assets", "sfx-library")
CREDITS = os.path.join(ROOT, "research", "sfx-library", "credits.csv")
API = "https://api.openverse.org/v1/audio/"

# type -> (queries, max seconds, how many to keep)
TYPES = {
    "whoosh": (["whoosh", "swoosh", "swish"], 3.5, 14),
    "transition": (["transition whoosh", "swipe"], 3.0, 8),
    "impact": (["impact hit", "punch impact", "thud"], 3.5, 12),
    "boom": (["boom", "sub boom", "low impact"], 5.0, 8),
    "riser": (["riser", "rise tension", "reverse cymbal"], 8.0, 8),
    "pop": (["pop", "bubble pop", "cork pop"], 1.5, 10),
    "click": (["click", "mouse click", "switch click"], 1.0, 10),
    "tick": (["tick", "glass tick", "clock tick"], 1.5, 8),
    "ding": (["ding", "glass ting", "bell ding"], 3.0, 8),
    "shutter": (["camera shutter"], 2.0, 4),
    "paper": (["paper swipe", "page turn"], 2.5, 6),
    "typing": (["keyboard typing", "typewriter key"], 4.0, 6),
    "cash": (["cash register", "coins drop"], 3.0, 4),
}
BAD = re.compile(r"\b(music|loop|song|beat|melody|chord|vocal|voice|speech|ambien|atmos|drone|soundscape)\w*", re.I)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "sfx-library-fetch/1.0"})
    for i in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:  # rate limit / network: back off
            if i == 3:
                raise
            time.sleep(2 ** (i + 1))


def slug(s):
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")[:40] or "sfx"


def write_catalog(rows):
    with open(os.path.join(OUT, "catalog.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["file", "type", "source", "hit", "hits_in_source"])
        for r in rows:
            w.writerow([r["file"], r["type"], r["page"], 1, 1])


def from_credits():
    rows = list(csv.DictReader(open(CREDITS)))
    for r in rows:
        path = os.path.join(OUT, r["file"])
        os.makedirs(os.path.dirname(path), exist_ok=True)
        if not os.path.exists(path):
            try:
                open(path, "wb").write(get(r["url"]))
            except Exception as e:
                print("skip", r["url"], e)
    write_catalog(rows)
    print(len(rows), "sounds ->", OUT)


def main():
    if FROM_CREDITS:
        return from_credits()
    os.makedirs(os.path.dirname(CREDITS), exist_ok=True)
    seen, rows = set(), []
    for typ, (queries, maxs, keep) in TYPES.items():
        os.makedirs(os.path.join(OUT, typ), exist_ok=True)
        got = 0
        for q in queries:
            if got >= keep:
                break
            params = urllib.parse.urlencode({"q": q, "license": "cc0", "page_size": 20, "mature": "false", "source": "freesound"})
            res = json.loads(get(API + "?" + params))["results"]
            for r in res:
                if got >= keep:
                    break
                dur = (r.get("duration") or 0) / 1000
                tags = " ".join(t.get("name", "") for t in r.get("tags") or [])
                if r["id"] in seen or not r.get("url") or not (0.08 < dur <= maxs):
                    continue
                if BAD.search(r.get("title", "") + " " + tags) or r.get("license") != "cc0":
                    continue
                seen.add(r["id"])
                name = f"{slug(r['title'])}_{r['id'][:6]}.mp3"
                path = os.path.join(OUT, typ, name)
                if not os.path.exists(path):
                    try:
                        data = get(r["url"])
                    except Exception as e:
                        print("skip", r["url"], e)
                        continue
                    open(path, "wb").write(data)
                got += 1
                rows.append({"file": f"{typ}/{name}", "type": typ, "title": r["title"], "creator": r.get("creator", ""),
                             "source": r.get("source", ""), "license": "CC0", "duration_s": round(dur, 2),
                             "page": r.get("foreign_landing_url", ""), "url": r["url"]})
        print(f"{typ:11s} {got}")
    with open(CREDITS, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader(); w.writerows(rows)
    write_catalog(rows)
    print(len(rows), "sounds ->", OUT)


if __name__ == "__main__":
    main()
