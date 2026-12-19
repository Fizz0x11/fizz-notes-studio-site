"""Read-only NotesStudio search. Python 3.9+, standard library only."""
import re, argparse, gzip, json, sys, zipfile
from pathlib import Path

LIMIT = 260_000_000

def lines(stream):
    size = 0
    for raw in stream:
        size += len(raw)
        if size > LIMIT or len(raw) > 16_000_000:
            raise ValueError("File too large")
        if raw.strip():
            yield json.loads(raw.decode("utf-8-sig"))

def package(stream):
    with gzip.open(stream, "rb") as f:
        it = lines(f)
        if next(it, {}).get("format") != "notes-kb-v1":
            raise ValueError("Unknown knowledge format")
        yield from it

def records(path):
    if path.stat().st_size > LIMIT:
        raise ValueError("File too large")
    ext = path.suffix.lower()
    if ext == ".zip":
        with zipfile.ZipFile(path) as z:
            name = "NotesStudio.nskb" if "NotesStudio.nskb" in z.namelist() else "notes.jsonl"
            with z.open(name) as f:
                yield from (package(f) if name.endswith(".nskb") else lines(f))
    elif ext == ".nskb":
        yield from package(path)
    elif ext == ".jsonl":
        with path.open("rb") as f:
            yield from lines(f)
    elif ext == ".json":
        data = json.loads(path.read_text(encoding="utf-8-sig"))
        if isinstance(data, dict) and data.get("format") == "notes-backup-v1":
            data = data["items"]
        if not isinstance(data, list):
            raise ValueError("Expected backup or list")
        yield from data
    else:
        raise ValueError("Expected ZIP, NSKB, JSONL or JSON")

def parts(row):
    text = row.get("text") or ""
    split = row.get("kbSplit")
    if type(split) is int and 0 <= split <= len(text.encode("utf-16-le")) // 2:
        raw = text.encode("utf-16-le")
        return [("原文或转写", raw[:split*2].decode("utf-16-le").removeprefix("原文或转写\n")),
                ("AI 笔记", raw[split*2:].decode("utf-16-le").lstrip().removeprefix("AI 笔记\n"))]
    original = row.get("original") or ""
    ai = row.get("ai") or ""
    if original or ai:
        return [("原文或转写", original), ("AI 笔记", ai)]
    return [("笔记", row.get("note") or text), ("来源文本", row.get("source") or "")]

def search(path, queries, limit=3):
    groups = [list(dict.fromkeys(q.lower().split())) for q in queries]
    if not all(groups):
        raise ValueError("Empty query")
    hits = [[] for _ in queries]
    n = 0
    for n, row in enumerate(records(path), 1):
        title = row.get("title") or ""
        for kind, body in parts(row):
            if not isinstance(body, str) or not body.strip():
                continue
            low = body.lower()
            for terms, group in zip(groups, hits):
                if not all(t in low for t in terms):
                    continue
                positions = (m.start() for m in re.finditer(re.escape(terms[-1]),low))
                def weight(pos):
                    window = low[max(0,pos-90):pos+165]
                    return (sum(t in window for t in terms),-window.count("#"),-window.count("[话题]"))
                pos = max(positions,key=weight)
                left = max(0, pos-90)
                excerpt = body[left:pos+165]
                score = (sum(t in excerpt.lower() for t in terms), excerpt.count("#") < 4, sum(t in title.lower() for t in terms),
                         kind == "原文或转写", min(6, low.count(terms[-1])), title, excerpt)
                if any(x[1]["row"] == n and x[0] >= score for x in group):
                    continue
                group[:] = [x for x in group if x[1]["row"] != n]
                group.append((score,dict(row=n,title=title[:150],kind=kind,offset=left,excerpt=excerpt)))
                group.sort(key=lambda x:x[0], reverse=True)
                del group[limit:]
    return dict(records=n, results={q:[x[1] for x in group] for q,group in zip(queries,hits)})

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("file", type=Path)
    parser.add_argument("queries", nargs="+")
    parser.add_argument("--limit", type=int, choices=range(1,11), default=3)
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(search(args.file,args.queries,args.limit),ensure_ascii=False))
