#!/usr/bin/env python3
"""
Automated Algerian Fire News Crawler for GitHub Actions + BK FIRE Dashboard.
Outputs:
  - public/data/algeria_fire_news.csv  (full historical archive)
  - public/data/fires.json             (latest 100 incidents for the web UI)
  - public/data/latest_digest.md       (run summary)
"""

import csv
import email.utils
import hashlib
import json
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

DATA_DIR = Path("public/data")
CSV_PATH = DATA_DIR / "algeria_fire_news.csv"
JSON_PATH = DATA_DIR / "fires.json"
DIGEST_PATH = DATA_DIR / "latest_digest.md"

USER_AGENT = "BKFireAlgeriaMonitor/1.0 (+https://bkfire.dz)"
TIMEOUT_SEC = 25
MAX_JSON_ITEMS = 100

DIRECT_RSS_FEEDS = [
    ("Ennahar Online", "https://www.ennaharonline.com/feed/", "ar"),
    ("Algérie 360", "https://www.algerie360.com/feed/", "fr"),
]

GOOGLE_NEWS_QUERIES = [
    {
        "label": "AR - DGPC & Wildfires",
        "lang": "ar",
        "hl": "ar",
        "gl": "DZ",
        "ceid": "DZ:ar",
        "q": (
            '("حريق" OR "حرائق" OR "انفجار غاز") ("الحماية المدنية" OR "الجزائر") '
            '(site:aps.dz OR site:ennaharonline.com OR site:echoroukonline.com '
            'OR site:elkhabar.com OR site:elbilad.net) when:2d'
        ),
    },
    {
        "label": "AR - Breaking Fire Incidents",
        "lang": "ar",
        "hl": "ar",
        "gl": "DZ",
        "ceid": "DZ:ar",
        "q": '("اندلاع حريق" OR "إخماد حريق" OR "حرائق الغابات") الجزائر when:2d',
    },
    {
        "label": "FR - Protection Civile & Incendies",
        "lang": "fr",
        "hl": "fr",
        "gl": "DZ",
        "ceid": "DZ:fr",
        "q": (
            '("incendie" OR "incendies" OR "feux de forêt" OR "explosion de gaz") '
            '("protection civile" OR "Algérie") '
            '(site:aps.dz OR site:tsa-algerie.com OR site:algerie360.com '
            'OR site:elwatan-dz.com OR site:lexpressiondz.com OR site:horizons.dz) when:2d'
        ),
    },
]

FIRE_KEYWORDS = [
    "حريق", "حرائق", "إخماد", "اندلاع", "انفجار غاز", "نيران", "غابات",
    "incendie", "incendies", "feu de forêt", "feux de forêt", "flammes",
    "explosion de gaz", "départ de feu", "maquis",
]

CATEGORY_RULES = [
    ("Gas Explosion / Fire", [
        "انفجار غاز", "تسرب غاز", "قارورة غاز", "غاز المدينة",
        "explosion de gaz", "fuite de gaz", "bouteille de gaz",
    ]),
    ("Wildfire / Vegetation", [
        "غابة", "غابات", "أدغال", "أحراش", "جبل", "حرائق الغابات",
        "forêt", "foret", "maquis", "broussaille", "massif",
    ]),
    ("Agricultural / Palm", [
        "محاصيل", "واحة", "نخيل", "أشجار مثمرة", "زيتون", "قمح", "تبن", "فلاحي",
        "agricole", "palmeraie", "récolte", "olivier", "blé", "botte de foin",
    ]),
    ("Industrial / Warehouse", [
        "مصنع", "مستودع", "ورشة", "مخزن", "منطقة صناعية", "وقود", "محطة بنزين",
        "usine", "entrepôt", "entrepot", "atelier", "dépôt", "industriel", "carburant",
    ]),
    ("Vehicle / Transport", [
        "سيارة", "شاحنة", "حافلة", "مركبة", "قطار", "دراجة نارية",
        "véhicule", "vehicule", "voiture", "camion", "bus", "train",
    ]),
    ("Urban / Residential", [
        "شقة", "منزل", "عمارة", "مسكن", "محل", "سوق", "بناية", "مبنى",
        "appartement", "maison", "immeuble", "logement", "magasin", "marché", "habitation",
    ]),
]

WILAYA_PATTERNS = {
    "Adrar": ["أدرار", "adrar"],
    "Chlef": ["الشلف", "chlef"],
    "Laghouat": ["الأغواط", "laghouat"],
    "Oum El Bouaghi": ["أم البواقي", "oum el bouaghi"],
    "Batna": ["باتنة", "batna"],
    "Béjaïa": ["بجاية", "béjaïa", "bejaia"],
    "Biskra": ["بسكرة", "biskra"],
    "Béchar": ["بشار", "béchar", "bechar"],
    "Blida": ["البليدة", "blida"],
    "Bouira": ["البويرة", "bouira"],
    "Tamanrasset": ["تمنراست", "tamanrasset"],
    "Tébessa": ["تبسة", "tébessa", "tebessa"],
    "Tlemcen": ["تلمسان", "tlemcen"],
    "Tiaret": ["تيارت", "tiaret"],
    "Tizi Ouzou": ["تيزي وزو", "tizi ouzou", "tizi-ouzou"],
    "Algiers": ["الجزائر العاصمة", "العاصمة", "alger"],
    "Djelfa": ["الجلفة", "djelfa"],
    "Jijel": ["جيجل", "jijel"],
    "Sétif": ["سطيف", "sétif", "setif"],
    "Saïda": ["سعيدة", "saïda", "saida"],
    "Skikda": ["سكيكدة", "skikda"],
    "Sidi Bel Abbès": ["سيدي بلعباس", "sidi bel abbès", "sidi bel abbes"],
    "Annaba": ["عنابة", "annaba"],
    "Guelma": ["قالمة", "guelma"],
    "Constantine": ["قسنطينة", "constantine"],
    "Médéa": ["المدية", "médéa", "medea"],
    "Mostaganem": ["مستغانم", "mostaganem"],
    "M'Sila": ["المسيلة", "m'sila", "msila"],
    "Mascara": ["معسكر", "mascara"],
    "Ouargla": ["ورقلة", "ouargla"],
    "Oran": ["وهران", "oran"],
    "El Bayadh": ["البيض", "el bayadh"],
    "Illizi": ["إليزي", "illizi"],
    "Bordj Bou Arréridj": ["برج بوعريريج", "bordj bou arréridj", "bordj bou arreridj"],
    "Boumerdès": ["بومرداس", "boumerdès", "boumerdes"],
    "El Tarf": ["الطارف", "el tarf", "el-tarf"],
    "Tindouf": ["تندوف", "tindouf"],
    "Tissemsilt": ["تيسمسيلت", "tissemsilt"],
    "El Oued": ["الوادي", "el oued"],
    "Khenchela": ["خنشلة", "khenchela"],
    "Souk Ahras": ["سوق أهراس", "souk ahras"],
    "Tipaza": ["تيبازة", "tipaza"],
    "Mila": ["ميلة", "mila"],
    "Aïn Defla": ["عين الدفلى", "aïn defla", "ain defla"],
    "Naâma": ["النعامة", "naâma", "naama"],
    "Aïn Témouchent": ["عين تموشنت", "aïn témouchent", "ain temouchent"],
    "Ghardaïa": ["غرداية", "ghardaïa", "ghardaia"],
    "Relizane": ["غليزان", "relizane"],
}

CSV_FIELDS = [
    "item_id",
    "fetched_utc",
    "published_utc",
    "lang",
    "source_name",
    "wilaya",
    "fire_type",
    "status_hint",
    "title",
    "url",
]


def fetch_xml(url: str) -> ET.Element | None:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SEC) as resp:
            return ET.fromstring(resp.read())
    except Exception as exc:
        print(f"[WARN] Failed to fetch {url}: {exc}")
        return None


def strip_html(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", text or "")).strip()


def parse_pubdate(raw: str | None) -> str:
    if not raw:
        return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    try:
        dt = email.utils.parsedate_to_datetime(raw)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    except Exception:
        return raw.strip()


def is_fire_related(text: str) -> bool:
    low = text.lower()
    return any(kw in low for kw in FIRE_KEYWORDS)


def classify_fire_type(text: str) -> str:
    low = text.lower()
    for category, keywords in CATEGORY_RULES:
        if any(kw in low for kw in keywords):
            return category
    return "General / Unspecified Fire"


def detect_wilayas(text: str) -> str:
    low = text.lower()
    found = [name for name, variants in WILAYA_PATTERNS.items() if any(v in low for v in variants)]
    return ", ".join(found) if found else "National / Unspecified"


def detect_status(text: str) -> str:
    low = text.lower()
    if any(k in low for k in ["إخماد", "تم إخماده", "السيطرة", "éteint", "maîtrisé", "maitrise"]):
        return "Extinguished / Contained"
    if any(k in low for k in ["تحت الحراسة", "sous surveillance"]):
        return "Under Surveillance"
    if any(k in low for k in ["قيد الإخماد", "لا يزال", "متواصل", "en cours", "se propage"]):
        return "Active"
    return "Reported"


def make_id(title: str, source: str) -> str:
    norm = re.sub(r"\W+", "", f"{title.lower()}|{source.lower()}")
    return hashlib.sha256(norm.encode("utf-8")).hexdigest()[:16]


def parse_feed(root: ET.Element, default_source: str, lang: str, require_keyword: bool) -> list[dict]:
    now_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    items = []
    for node in root.iter("item"):
        raw_title = strip_html(node.findtext("title") or "")
        link = (node.findtext("link") or "").strip()
        desc = strip_html(node.findtext("description") or "")
        pub_raw = node.findtext("pubDate") or ""
        source_el = node.find("source")
        source_name = source_el.text.strip() if (source_el is not None and source_el.text) else default_source

        if source_name and raw_title.endswith(f" - {source_name}"):
            title = raw_title[: -(len(source_name) + 3)].strip()
        else:
            title = raw_title

        combined = f"{title} {desc}"
        if not title or not link:
            continue
        if require_keyword and not is_fire_related(combined):
            continue

        items.append({
            "item_id": make_id(title, source_name),
            "fetched_utc": now_utc,
            "published_utc": parse_pubdate(pub_raw),
            "lang": lang,
            "source_name": source_name,
            "wilaya": detect_wilayas(combined),
            "fire_type": classify_fire_type(combined),
            "status_hint": detect_status(combined),
            "title": title,
            "url": link,
        })
    return items


def load_existing_rows() -> dict[str, dict]:
    rows_by_id: dict[str, dict] = {}
    if not CSV_PATH.exists():
        return rows_by_id
    with CSV_PATH.open("r", encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            if row.get("item_id"):
                rows_by_id[row["item_id"]] = row
    return rows_by_id


def save_outputs(all_rows: list[dict], new_rows: list[dict], feeds_checked: int) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    now_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    all_rows.sort(key=lambda r: r.get("published_utc", ""), reverse=True)

    # 1. Full CSV archive
    with CSV_PATH.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=CSV_FIELDS)
        writer.writeheader()
        writer.writerows(all_rows)

    # 2. Dashboard JSON payload (latest 100 incidents)
    json_payload = {
        "updated_utc": now_utc,
        "feeds_checked": feeds_checked,
        "incidents": [
            {
                "item_id": r["item_id"],
                "published_utc": r["published_utc"],
                "lang": r["lang"],
                "source_name": r["source_name"],
                "wilaya": r["wilaya"],
                "fire_type": r["fire_type"],
                "status_hint": r["status_hint"],
                "title": r["title"],
                "url": r["url"],
            }
            for r in all_rows[:MAX_JSON_ITEMS]
        ],
    }
    JSON_PATH.write_text(json.dumps(json_payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 3. Markdown run digest
    lines = [
        f"# Algeria Fire News Digest ({now_utc})",
        "",
        f"- **Feeds checked:** {feeds_checked}",
        f"- **New incidents this run:** {len(new_rows)}",
        f"- **Total archived incidents:** {len(all_rows)}",
        "",
    ]
    if new_rows:
        lines.extend([
            "| Published (UTC) | Wilaya | Fire Type | Status | Headline |",
            "| --- | --- | --- | --- | --- |",
        ])
        for r in new_rows:
            title = r["title"].replace("|", "-")
            lines.append(
                f"| {r['published_utc']} | {r['wilaya']} | {r['fire_type']} "
                f"| {r['status_hint']} | [{title}]({r['url']}) ({r['source_name']}) |"
            )
    else:
        lines.append("No new fire news items detected since the previous run.")
    DIGEST_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    rows_by_id = load_existing_rows()
    new_rows: list[dict] = []
    feeds_checked = 0

    for name, url, lang in DIRECT_RSS_FEEDS:
        feeds_checked += 1
        root = fetch_xml(url)
        if root is None:
            continue
        for item in parse_feed(root, name, lang, require_keyword=True):
            if item["item_id"] not in rows_by_id:
                rows_by_id[item["item_id"]] = item
                new_rows.append(item)

    for cfg in GOOGLE_NEWS_QUERIES:
        feeds_checked += 1
        url = (
            "https://news.google.com/rss/search?q="
            + urllib.parse.quote(cfg["q"], safe="")
            + f"&hl={cfg['hl']}&gl={cfg['gl']}&ceid={cfg['ceid']}"
        )
        root = fetch_xml(url)
        if root is None:
            continue
        for item in parse_feed(root, cfg["label"], cfg["lang"], require_keyword=False):
            if item["item_id"] not in rows_by_id:
                rows_by_id[item["item_id"]] = item
                new_rows.append(item)

    save_outputs(list(rows_by_id.values()), new_rows, feeds_checked)
    print(f"[INFO] Done. New: {len(new_rows)}, Total archived: {len(rows_by_id)}.")


if __name__ == "__main__":
    main()
