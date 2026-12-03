"""Sync live @RohitRidesTejas YouTube stats and latest video into data/public_metrics.json."""
import datetime
import json
import pathlib
import re
import urllib.request
import xml.etree.ElementTree as ET

CHANNEL_HANDLE = "RohitRidesTejas"
CHANNEL_ID = "UCMzSsYlStL_3QzDQJHFbx3g"
METRICS_PATH = pathlib.Path(__file__).resolve().parent.parent / "data" / "public_metrics.json"


def parse_compact_count(raw: str) -> int | None:
    raw = raw.strip().replace(",", "")
    mult = 1
    if raw.endswith("K"):
        mult, raw = 1_000, raw[:-1]
    elif raw.endswith("M"):
        mult, raw = 1_000_000, raw[:-1]
    try:
        return int(float(raw) * mult)
    except ValueError:
        return None


def main() -> None:
    data = json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    yt = data.setdefault("youtube", {})

    req = urllib.request.Request(
        f"https://www.youtube.com/@{CHANNEL_HANDLE}",
        headers={"User-Agent": "Mozilla/5.0", "Accept-Language": "en"},
    )
    html = urllib.request.urlopen(req, timeout=15).read().decode("utf-8", "ignore")

    subs_match = re.search(r'"([\d.,KMB]+)\s*subscribers"', html)
    vids_match = re.search(r'"([\d,]+)\s*videos"', html)
    if subs_match:
        val = parse_compact_count(subs_match.group(1))
        if val is not None:
            yt["subscribers"] = val
    if vids_match:
        val = parse_compact_count(vids_match.group(1))
        if val is not None:
            yt["total_videos"] = val

    rss_url = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
    xml_txt = urllib.request.urlopen(rss_url, timeout=15).read().decode("utf-8", "ignore")
    root = ET.fromstring(xml_txt)
    ns = {"atom": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    entry = root.find("atom:entry", ns)
    if entry is not None:
        vid = entry.findtext("yt:videoId", namespaces=ns) or ""
        title = entry.findtext("atom:title", namespaces=ns) or ""
        published = entry.findtext("atom:published", namespaces=ns) or ""
        if vid:
            yt["latest_video"] = {
                "id": vid,
                "title": title,
                "published": published,
                "url": f"https://www.youtube.com/watch?v={vid}",
                "thumbnail": f"https://i.ytimg.com/vi/{vid}/mqdefault.jpg",
            }

    data["timestamp"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    METRICS_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
