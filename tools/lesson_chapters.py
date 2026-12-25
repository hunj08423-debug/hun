"""공과책 한 쪽(lesson.html)이 쪽머리 없는 사진에서도 장을 찾도록, 개역한글 본문의 글자 무늬를 작은 파일로 만든다.

2026-12-25 지훈 님 요청(“실제로 성경 장면을 찍어 올려보니 제대로 인식이 되는지조차 의문이네요”), Claude.
장마다 세 글자씩 자른 조각이 있는지 없는지만 256바이트에 적는다. 본문을 되살릴 수는 없다.
쓰는 법: python tools/lesson_chapters.py <cardbook의 site/bible/data/books 폴더>
"""
import json
import re
import sys
from pathlib import Path

SIZE = 2048
CODES = ('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN '
         'HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH '
         '1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV').split()


def bucket(gram):
    """lesson/chapters.js의 bucket과 같은 셈이어야 한다."""
    v = 0
    for c in gram:
        v = (v * 31 + ord(c) - 0xAC00) & 0xFFFFFFFF
    v ^= v >> 13
    v = (v * 0x5BD1E995) & 0xFFFFFFFF
    v ^= v >> 15
    return v % SIZE


def main(folder):
    out, chapters = bytearray(), 0
    for code in CODES:
        book = json.loads((Path(folder) / f'{code}.json').read_text(encoding='utf-8'))
        for chapter in book['chapters']:
            text = re.sub(r'[^가-힣]', '', ' '.join(v[1] for v in chapter['verses']))
            row = bytearray(SIZE // 8)
            for i in range(len(text) - 2):
                b = bucket(text[i:i + 3])
                row[b >> 3] |= 1 << (b & 7)
            out += row
            chapters += 1
    assert chapters == 1189, chapters
    target = Path(__file__).resolve().parents[1] / 'lesson' / 'chapters.bin'
    target.write_bytes(out)
    print(target, len(out))


if __name__ == '__main__':
    main(sys.argv[1])
