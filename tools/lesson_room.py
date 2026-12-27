"""lesson/room/<책>.json 만들기 — ‘공과책 한 쪽’에서 성경 장면마다 보여 줄 자료실 자료

2026-12-27 Claude. 지훈 님 요청(12-25 11:24 “나중에 우리가 모아놓은 자료실쪽으로 연결해줘야 할 수도 잇겠어요”,
12:46 “추가로 자료들이 들어오는대로 자료실에 정리하고, 이를 카본이 분류해주는 작업이 꼭 필요합니다”).

쓰는 법: python tools/lesson_room.py "...\\카본_일감_1225\\10_짝\\공과_자료.json" "...\\cardbook\\site\\stories\\room\\data.json" "...\\10_짝\\본_자료.txt"

- 앞의 파일은 카본(안티그래비티)이 성경 1,189장을 장면으로 나누고 장면마다 맞는 자료를 이은 것이다. 새 자료가 이어지면 다시 돌린다.
- ‘아직’으로 나뉜 것과 지금 자료실에 없는 것은 뺀다. 제목·사진·때는 담지 않는다. 화면이 자료실의 지금 목록에서 가져온다.
- seen.json은 카본이 이미 본 카드 번호다. 여기 없는 새 카드는 화면이 ‘선생님이 먼저 읽어 보시면 좋은 자료’로 접어 둔다. 다시 돌린 뒤에는 lesson/room.js의 v= 글자를 바꾼다.
- 꼴: {"장": [[첫 절, 끝 절, 장면 이름, 장면 한 줄, [[자료 번호, 꼭 1/0, 선생님 먼저 1/0, 이어 주는 말], ...]], ...]}
"""
import json
import pathlib
import re
import sys

OUT = pathlib.Path(__file__).resolve().parent.parent / 'lesson' / 'room'
ID = re.compile(r'^[a-z0-9][a-z0-9-]{1,23}$')
# 개역한글의 낱말 가운데 오늘 듣기에 아픈 말은 개역개정처럼 바꾼다(지훈 님 12-26 12:45 “불편해 할 수 있을만한 단어나 언어에 대한 배려”).
# 낱말 자체를 풀이하느라 따옴표 안에 둔 것은 그대로 둔다.
KIND = [('성전 미문의 앉은뱅이', '성전 미문에 앉은 사람'), ('벙어리 귀신과', '말 못 하게 하는 귀신과'), ('눈 멀고 벙어리 된', '눈멀고 말 못 하는'),
        ('귀머거리가', '듣지 못하는 사람이'), ('두 소경', '앞을 못 보는 두 사람'), ('문둥병 사람', '나병에 걸린 사람'), ('문둥병자', '나병 환자'), ('문둥병', '나병'), ('소경', '앞을 못 보는 사람'), ('계집아이', '소녀')]


def kind(s):
    for a, b in KIND:
        s = re.sub('(?<!‘)' + a, b, s)
    return s.strip()


def main(pairs, room, seen):
    P = json.loads(pathlib.Path(pairs).read_text(encoding='utf-8'))
    have = {d['id'] for d in json.loads(pathlib.Path(room).read_text(encoding='utf-8'))}
    B, n, gone = {}, 0, set()
    for key, scenes in P.items():
        book, ch = key.split('-')
        L = []
        for a, b, name, line, _mark, items in scenes:
            I = []
            for fit, pile, i, say in items:
                if pile == '아직':
                    continue
                if i not in have:
                    gone.add(i)
                    continue
                assert ID.match(i) and '<' not in say, (key, i, say)
                I.append([i, int(fit == '꼭'), int(pile == '선생님 먼저'), kind(say)])
                n += 1
            assert 1 <= a <= b <= 176 and '<' not in name + line, (key, a, b, name)
            L.append([a, b, kind(name), kind(line), I])
        B.setdefault(book, {})[str(int(ch))] = L
    assert len(B) == 66 and sum(map(len, B.values())) == 1189
    OUT.mkdir(parents=True, exist_ok=True)
    for book, chapters in B.items():
        (OUT / f'{book}.json').write_text(json.dumps(chapters, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8', newline='\n')
    ids = sorted(have & set(pathlib.Path(seen).read_text(encoding='utf-8').split()))
    (OUT / 'seen.json').write_text(json.dumps(ids, separators=(',', ':')) + '\n', encoding='utf-8', newline='\n')
    size = sum(f.stat().st_size for f in OUT.glob('*.json'))
    print(f'책 {len(B)}권 · 자료가 있는 장 {sum(any(s[4] for s in c) for b in B.values() for c in b.values())} · 이은 줄 {n} · 자료실에 없어서 뺀 자료 {len(gone)} · 카본이 아직 안 본 새 카드 {len(have) - len(ids)} · {size:,}바이트')


if __name__ == '__main__':
    main(*sys.argv[1:4])
