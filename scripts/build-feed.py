"""Build feed.xml from data/updates.json. Run from anywhere: python scripts/build-feed.py"""
import html
import json
from datetime import datetime
from email.utils import format_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://warithh.github.io/lof9x/"


def published(value):
    for fmt in ("%b %d, %Y", "%B %d, %Y", "%b %Y", "%B %Y"):
        try:
            return format_datetime(datetime.strptime(value, fmt))
        except ValueError:
            continue
    return format_datetime(datetime(2026, 1, 1))


def main():
    updates = json.loads((ROOT / "data" / "updates.json").read_text(encoding="utf-8"))
    items = []
    for item in updates:
        title = html.escape(item["title"]["en"])
        summary = html.escape(item["summary"]["en"])
        link = html.escape(item["link"], quote=True)
        guid = html.escape(item["link"] + "#" + item["title"]["en"], quote=True)
        items.append(
            "\n".join(
                [
                    "    <item>",
                    f"      <title>{title}</title>",
                    f"      <link>{link}</link>",
                    f'      <guid isPermaLink="false">{guid}</guid>',
                    f"      <pubDate>{published(item['date'])}</pubDate>",
                    f"      <description>{summary}</description>",
                    f"      <category>{html.escape(item.get('organization', ''))}</category>",
                    "    </item>",
                ]
            )
        )
    feed = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Warith Al-Awadi — AI updates</title>
    <link>{SITE}</link>
    <description>Dated AI model and tool releases curated by Warith Al-Awadi on lof9x.</description>
    <language>en</language>
    <lastBuildDate>{format_datetime(datetime(2026, 11, 19))}</lastBuildDate>
{chr(10).join(items)}
  </channel>
</rss>
"""
    (ROOT / "feed.xml").write_text(feed, encoding="utf-8")
    print(f"wrote {len(updates)} items")


if __name__ == "__main__":
    main()
