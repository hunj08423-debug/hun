"""자료 길잡이 도우미 점검 (2026-12-15 지훈님 요청 10:06 '자료 길잡이 도우미의 기능도 고도화 할 게 있다면 … 지금은 그래봐야 270건이지만 나중에 더 늘어나게 될 수도 있어요')

하는 일
  - questions.json의 선생님 물음을 library.html 도우미에 하나씩 넣고, AI에게 보내려던 글(자료 목록)을 가로채서
    '꼭 보여야 할 자료(expect)'가 목록 몇 번째에 있는지 셉니다. AI는 부르지 않아요(돈이 들지 않음).
  - 앞 20개(set "tune")는 고르는 순서를 고칠 때 보며 맞춘 물음이고, 뒤 10개(set "hold")는 고친 뒤 처음 재 본 물음이에요
    (그 뒤 '성경은 누가 어떻게 만들었나' 말 묶음 하나만 더 넣었어요).
    2026-12-15 고치기 전: 기대 자료 41개 가운데 자세히 20개 · 빠짐 2개 → 고친 뒤: 자세히 38개 · 빠짐 0개.
    자료를 더하거나 도우미를 고친 뒤 돌려서, 숫자가 나빠지지 않았는지 봐요. 실제 사용에서 나온 물음을 계속 더해 주세요.

쓰는 법 (hun 폴더에서)
  python -m http.server 8765 --bind 127.0.0.1      # 다른 창에서 켜 두기
  python tools/ask-check/check.py                  # pip install playwright && playwright install chromium 이 먼저 필요

읽는 법
  자세히 = AI에게 소개까지 자세히 보이는 앞쪽 자료(지금 20개) · 짧게 = 제목만 · 빠짐 = 목록에 아예 없음(AI가 고를 수 없음)
"""
import asyncio, json, re, sys, pathlib
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).parent
URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8765/library.html"
QS = json.load(open(HERE / "questions.json", encoding="utf-8"))

async def main():
    rows = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 1280, "height": 900}, timezone_id="Asia/Seoul")
        await ctx.route(re.compile(r".*(ytimg|youtube|googlevideo|googleusercontent|fonts\.g).*"), lambda r: r.abort())
        cur = {}
        async def fake(route):  # AI 대신 빈 답 — 보내려던 글만 기록
            cur["body"] = route.request.post_data or ""
            await route.fulfill(status=200, content_type="application/json", body=json.dumps({"text": json.dumps({"say": "점검", "picks": [], "about": "", "more": []})}))
        await ctx.route(re.compile(r".*workers\.dev.*"), fake)
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(URL, wait_until="domcontentloaded"); await page.wait_for_timeout(1500)
        for x in QS:
            cur.clear()
            await page.evaluate("() => document.getElementById('askNew').click()"); await page.wait_for_timeout(150)
            await page.evaluate("q => { const t = document.getElementById('askQ'); t.value = q; document.getElementById('askForm').requestSubmit(); }", x["q"])
            await page.wait_for_timeout(700)
            body = cur.get("body", "")
            inp = json.loads(body)["input"] if body else ""
            seg = inp[inp.index("[자료 목록]"):] if "[자료 목록]" in inp else ""
            lines = [l for l in seg.split("\n")[1:] if re.match(r"^[a-z0-9]+(-[a-z0-9]+)* \|", l)]
            ids = [l.split(" | ")[0] for l in lines]
            ndet = sum(1 for l in lines if len(l.split(" | ")) > 5)
            rows.append((x, ids, ndet, len(inp)))
        await b.close()
    tot = hit = drop = 0
    for x, ids, ndet, n in rows:
        marks = []
        for e in x["expect"]:
            tot += 1
            if e not in ids: drop += 1; marks.append(f"{e}=빠짐")
            else:
                i = ids.index(e); hit += i < ndet; marks.append(f"{e}={i + 1}번째({'자세히' if i < ndet else '짧게'})")
        print(f"[{x['set']}] {x['key']:<9} {n:>6}자  {' · '.join(marks) or '(기대 자료 없음 — 답을 눈으로 보기)'}  앞 3개: {', '.join(ids[:3])}")
    print(f"\n기대 자료 {tot}개 가운데 자세히 {hit}개 · 빠짐 {drop}개" + (f"\n페이지 오류: {errs}" if errs else ""))

asyncio.run(main())
