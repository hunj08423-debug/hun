"""절기 코스 여섯 쪽의 그림 30점을 feel-art.js로 뽑아요 (2026-12-15)

왜: 자료 도우미가 '성탄 주간에 볼 그림' 같은 물음에 절기 코스의 그림을 골라 건네려면 그림 목록이 필요해요.
    글의 원본은 절기 쪽(advent.html …)이고, 이 파일은 거기서 그림 이름 · 화가 · 여는 질문 · 본문 · 한 줄 · 조심할 점만 그대로 옮겨 적어요.
    (지훈님이 16:27에 전해 주신 '두 군데 따로 적지 않아요' — 그래서 feel-art.js는 손으로 고치지 않고 늘 이걸로 다시 만들어요)

쓰는 법 (hun 폴더에서)
  python tools/feel/make-art.py            # 절기 쪽의 그림 글을 고친 뒤 다시 만들기
  python tools/feel/make-art.py --check    # 절기 쪽과 feel-art.js가 같은지 보기만(다르면 알려 줘요)
"""
import html, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
PAGES = [("advent", "advent.html", "advent"), ("christmas", "christmas.html", "christmas"), ("epiphany", "after-epiphany.html", "afterEpiphany"),
         ("lent", "lent.html", "lent"), ("easter", "easter.html", "easter"), ("pentecost", "after-pentecost.html", "afterPentecost")]
txt = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", re.sub(r"<br\s*/?>", " · ", s or "")))).strip()
def one(rx, s):
    m = re.search(rx, s, re.S); return m.group(1) if m else ""
def card(c):
    cap = one(r'<figcaption class="cap">(.*?)</figcaption>', c); name = txt(one(r"<b>(.*?)</b>", cap)).strip("「」“”\"")
    rest = txt(re.sub(r"<b>.*?</b>", "", cap, count=1, flags=re.S)).strip(" ,·")
    tag = one(r'<div class="tag">(.*?)</div>', c); spans = re.sub(r'<span data-wd[^>]*>.*?</span>', "", re.sub(r'<span class="chip">.*?</span>', "", tag, count=1, flags=re.S), flags=re.S)
    return {"t": name, "a": rest, "q": txt(one(r'<div class="opener">.*?<h2>(.*?)</h2>', c)), "w": txt(spans).strip(" ·"), "k": txt(one(r'<span class="chip">(.*?)</span>', tag)),
            "l": txt(one(r'<p class="line">(.*?)</p>', c)), "c": txt(re.sub(r"<b>.*?</b>", "", one(r'<div class="care">(.*?)</div>', c), count=1, flags=re.S))}
rows, bad = [], []
for key, page, course in PAGES:
    s = (ROOT / page).read_text(encoding="utf-8").replace("\r\n", "\n"); ko, en = {}, {}
    for m in re.finditer(r'<article class="card"([^>]*)>(.*?)</article>', s, re.S):
        w = one(r'data-week="([^"]+)"', m.group(1)) or one(r'id="([^"]+)"', m.group(1)); (ko if 'id="' in m.group(1) else en)[w] = m.group(2)
    pos = dict(re.findall(r'<a class="wk" href="#([^"]+)"[^>]*><img src="[^"]+" alt="" style="object-position:([^"]+)"', s))
    for w, c in ko.items():
        img = one(r'<figure class="fig">\s*<img [^>]*?src="([^"]+)"', c); small = next((x for x in (img.replace(".jpg", "-t.jpg"), img.replace(".jpg", "-s.jpg"), img) if (ROOT / x).exists()), "")
        r = {"id": f"{key}-{w}", "p": page, "h": w, "s": course, "img": small, "pos": pos.get(w, "50% 40%"), "ko": card(c), "en": card(en.get(w, ""))}
        for lang in ("ko", "en"):
            if not r["img"]: bad.append(r["id"] + " img")
            for k in ("t", "a", "q", "w", "l"):
                if not r[lang][k]: bad.append(f"{r['id']} {lang}.{k}")
        rows.append(r)
J = lambda x: json.dumps(x, ensure_ascii=False)
out = ("/* 절기 코스의 그림 30점 (feel-art.js) — 손으로 고치지 마세요.\n"
       "   여섯 절기 쪽(advent.html …)에서 tools/feel/make-art.py가 뽑아 만든 목록이에요. 글을 고칠 때는 절기 쪽을 고치고 다시 만들어요.\n"
       "   t 그림 이름 · a 화가와 해, 있는 곳 · q 여는 질문 · w 주일과 본문 · k 주차 이름 · l 한 줄 · c 조심할 점. 자료 도우미(ask-more.js)가 읽어요. (2026-12-15) */\n"
       "window.FEEL_ART = [\n" + ",\n".join(" " + J(r) for r in rows) + "\n];\n")
f = ROOT / "feel-art.js"
if "--check" in sys.argv:
    same = f.exists() and f.read_text(encoding="utf-8").replace("\r\n", "\n") == out
    print("같아요" if same else "절기 쪽과 달라요. python tools/feel/make-art.py 로 다시 만들어 주세요."); sys.exit(0 if same else 1)
f.write_text(out, encoding="utf-8", newline="\n"); print(len(rows), "점 ·", len(out), "자", "· 빈 칸:", bad or "없음")
