#!/usr/bin/env python3
"""
Fetch 100% public-domain historical portraits, paintings, and scientific artifacts
from Wikimedia Commons API for 'Art & Question Notes' (hun/img/thinkers/).

Strict verification:
- Enforces Public Domain / CC0 license metadata on every asset
- Verifies filename/description keyword match so search fallbacks never mismatch
"""

import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

API_URL = "https://commons.wikimedia.org/w/api.php"
USER_AGENT = "ArtAndQuestionNotes/2.0 (Educational Museum Editorial Project; contact: askjihun@gmail.com) Python-urllib/3.x"

OUT_DIR = Path(__file__).resolve().parent.parent / "img" / "thinkers"

TARGETS = [
    {
        "slug": "augustine-botticelli",
        "label": "Sandro Botticelli, Saint Augustine in His Study (1480, Chiesa di Ognissanti, Florence)",
        "candidates": [
            "File:Sandro Botticelli 050.jpg",
            "File:Botticelli - St. Augustine in His Study (Ognissanti).jpg",
            "File:Sant'Agostino nello studio, Botticelli.jpg",
            "File:Sandro Botticelli - Saint Augustine in His Study.jpg",
        ],
        "search": "Sandro Botticelli Augustine Ognissanti -detail filetype:bitmap",
        "must_contain": ["botticelli"],
        "exclude_title": ["051", "052", "detail"],
        "width": 1200,
    },
    {
        "slug": "pascal-portrait",
        "label": "17th-century portrait of Blaise Pascal (after François II Quesnel)",
        "candidates": [
            "File:Blaise Pascal Versailles.JPG",
            "File:Blaise pascal.jpg",
        ],
        "search": "\"Blaise Pascal\" portrait Versailles filetype:bitmap",
        "must_contain": ["pascal"],
        "exclude_title": [],
        "width": 1000,
    },
    {
        "slug": "pascal-pascaline",
        "label": "Pascaline mechanical calculator by Blaise Pascal (1642/1652)",
        "candidates": [
            "File:Pascaline-CnAM 823-1-IMG 1506-black.jpg",
            "File:La Pascaline.jpg",
            "File:Pascal's calculator.jpg",
        ],
        "search": "Pascaline calculator Pascal filetype:bitmap",
        "must_contain": ["pascal"],
        "exclude_title": [],
        "width": 1200,
    },
    {
        "slug": "maxwell-portrait",
        "label": "Portrait photograph of James Clerk Maxwell (c. 1870)",
        "candidates": [
            "File:James-Clerk-Maxwell-1831-1879.jpg",
            "File:James and Katherine Clerk Maxwell (cropped).jpg",
            "File:James Clerk Maxwell.png",
        ],
        "search": "\"James Clerk Maxwell\" portrait filetype:bitmap",
        "must_contain": ["maxwell"],
        "exclude_title": [],
        "width": 1000,
    },
    {
        "slug": "maxwell-tartan-ribbon",
        "label": "Tartan Ribbon (1861), world's first durable color photograph by James Clerk Maxwell & Thomas Sutton",
        "candidates": [
            "File:Tartan Ribbon.jpg",
        ],
        "search": "\"Tartan Ribbon\" Maxwell 1861 filetype:bitmap",
        "must_contain": ["tartan"],
        "exclude_title": [],
        "width": 1100,
    },
    {
        "slug": "lemaitre-einstein-1933",
        "label": "Georges Lemaître and Albert Einstein at Caltech, Pasadena (January 1933)",
        "candidates": [
            "File:MillikanLemaitreEinstein.jpg",
            "File:Lemaitre Einstein.jpg",
        ],
        "search": "Lemaitre Einstein 1933 filetype:bitmap",
        "must_contain": ["lemaitre"],
        "exclude_title": [],
        "width": 1200,
    },
    {
        "slug": "dostoevsky-perov-1872",
        "label": "Vasily Perov, Portrait of Fyodor Dostoevsky (1872, State Tretyakov Gallery)",
        "candidates": [
            "File:Vasily Perov - Портрет Ф.М.Достоевского - Google Art Project.jpg",
        ],
        "search": "Vasily Perov Dostoevsky 1872 filetype:bitmap",
        "must_contain": ["perov"],
        "exclude_title": [],
        "width": 1100,
    },
    {
        "slug": "simone-weil-portrait",
        "label": "Historical lifetime portrait photograph of Simone Weil",
        "candidates": [
            "File:Simone Weil 02.jpg",
            "File:Simone Weil (1943).jpg",
            "File:Simone Weil, 1921.jpg",
            "File:Simone Weil - 1943.jpg",
        ],
        "search": "intitle:\"Simone Weil\" filetype:bitmap",
        "must_contain": ["simone weil"],
        "exclude_title": ["grave", "tombe", "plaque", "stamp", "statue", "street", "rue", "bridge", "lycee", "school"],
        "width": 960,
    },
]


def api_get(params: dict) -> dict:
    params = dict(params)
    params["format"] = "json"
    url = API_URL + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def strip_html(raw: str) -> str:
    if not raw:
        return ""
    text = re.sub(r"<[^>]+>", "", str(raw))
    return re.sub(r"\s+", " ", text).strip()


def is_public_domain(lic: str) -> bool:
    s = (lic or "").lower()
    return ("public domain" in s) or s.startswith("pd") or ("cc0" in s) or ("no restrictions" in s)


def query_file_info(title: str, width: int, must_contain=None, exclude_title=None, require_pd=True):
    data = api_get(
        {
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": str(width),
        }
    )
    pages = data.get("query", {}).get("pages", {})
    for pid, page in pages.items():
        if int(pid) < 0 or "imageinfo" not in page:
            continue
        ii = page["imageinfo"][0]
        mime = ii.get("mime", "")
        if not mime.startswith("image/"):
            continue
        ext = ii.get("extmetadata", {})
        lic = strip_html(ext.get("LicenseShortName", {}).get("value", ""))
        desc = strip_html(ext.get("ImageDescription", {}).get("value", ""))
        page_title = page.get("title", title)
        t_low = page_title.lower()
        hay = (page_title + " " + desc).lower()

        if exclude_title and any(ex.lower() in t_low for ex in exclude_title):
            continue
        if must_contain and not all(k.lower() in hay for k in must_contain):
            continue
        if require_pd and not is_public_domain(lic):
            continue

        return {
            "title": page_title,
            "thumb_url": ii.get("thumburl") or ii.get("url"),
            "orig_url": ii.get("url"),
            "description_url": ii.get("descriptionurl", ""),
            "mime": mime,
            "width": ii.get("thumbwidth") or ii.get("width"),
            "height": ii.get("thumbheight") or ii.get("height"),
            "license": lic,
            "artist": strip_html(ext.get("Artist", {}).get("value", "")),
            "date": strip_html(ext.get("DateTimeOriginal", {}).get("value", "")),
        }
    return None


def search_candidates(query_str: str):
    data = api_get(
        {
            "action": "query",
            "list": "search",
            "srnamespace": "6",
            "srlimit": "20",
            "srsearch": query_str,
        }
    )
    return [hit["title"] for hit in data.get("query", {}).get("search", [])]


def download_binary(url: str) -> bytes:
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=45) as resp:
                return resp.read()
        except Exception:
            if attempt == 2:
                raise
            time.sleep(1.5 * (attempt + 1))
    return b""


def ext_for_bytes(buf: bytes) -> str:
    if buf.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if buf.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if buf[:4] == b"RIFF" and buf[8:12] == b"WEBP":
        return ".webp"
    return ".jpg"


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for stale in OUT_DIR.glob("simone-weil-portrait.*"):
        stale.unlink(missing_ok=True)

    manifest = []

    for item in TARGETS:
        slug = item["slug"]
        width = item["width"]
        must = item.get("must_contain", [])
        excl = item.get("exclude_title", [])
        tried = list(item["candidates"])
        info = None

        for cand in tried:
            info = query_file_info(cand, width, must, excl, require_pd=True)
            if info:
                break

        if not info:
            for cand in search_candidates(item["search"]):
                if cand in tried:
                    continue
                cand_info = query_file_info(cand, width, must, excl, require_pd=True)
                if cand_info:
                    info = cand_info
                    break

        if not info:
            print(f"[FAIL] Could not resolve PD Wikimedia file for {slug}", file=sys.stderr)
            return 1

        for old in OUT_DIR.glob(f"{slug}.*"):
            old.unlink(missing_ok=True)

        dl_url = info["thumb_url"]
        raw = download_binary(dl_url)
        if len(raw) < 8192:
            raw = download_binary(info["orig_url"])
            dl_url = info["orig_url"]

        ext = ext_for_bytes(raw)
        out_file = OUT_DIR / f"{slug}{ext}"
        out_file.write_bytes(raw)

        record = {
            "slug": slug,
            "file": f"img/thinkers/{out_file.name}",
            "bytes": len(raw),
            "width": info["width"],
            "height": info["height"],
            "label": item["label"],
            "commons_title": info["title"],
            "commons_page": info["description_url"],
            "download_url": dl_url,
            "license": info["license"],
            "artist": info["artist"],
            "date": info["date"],
        }
        manifest.append(record)
        print(f"[OK] {out_file.name} ({len(raw):,} bytes, {info['width']}x{info['height']}, {info['license']}) <- {info['title']}")
        time.sleep(0.4)

    manifest_path = OUT_DIR / "MANIFEST.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[DONE] Saved {len(manifest)} verified 100% Public Domain plates + {manifest_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
