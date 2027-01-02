"""Fetch and parse IMDb episode lists using only the Python stdlib."""

import argparse
from dataclasses import dataclass
from datetime import date, datetime
from html.parser import HTMLParser
import json
import logging
from pathlib import Path
import re
from typing import Any, Optional, Sequence
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import Request, urlopen

IMDB_TITLE_ID_RE = re.compile(r"^/title/(tt\d+)(?:/|$)")
WEEKDAY_PREFIX_RE = re.compile(r"^[A-Za-z]{3},\s*")
ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}")
DATE_FORMATS = (
    "%b %d, %Y",
    "%B %d, %Y",
    "%d %b %Y",
    "%d %B %Y",
    "%b. %d, %Y",
)
REQUEST_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}

logger = logging.getLogger(__name__)


class WafBlockedError(RuntimeError):
    """Raised when IMDb responds with an AWS WAF bot challenge."""


@dataclass(frozen=True)
class Episode:
    """Structured metadata for a single TV episode."""

    season: int
    episode: int
    title: str
    air_date: Optional[date]
    raw_date: str = ""
    imdb_id: Optional[str] = None

    @property
    def code(self) -> str:
        """Return zero-padded episode code (for example, 'S01E04')."""
        return f"S{self.season:02d}E{self.episode:02d}"

    @property
    def display_date(self) -> str:
        """Return ISO date when known, otherwise raw text or 'Unknown'."""
        if self.air_date is not None:
            return self.air_date.isoformat()
        return self.raw_date or "Unknown"


class NextDataParser(HTMLParser):
    """HTMLParser subclass that extracts the __NEXT_DATA__ script body."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=False)
        self._in_next_data = False
        self._chunks: list[str] = []
        self._raw_json: Optional[str] = None

    def handle_starttag(
        self,
        tag: str,
        attrs: list[tuple[str, Optional[str]]],
    ) -> None:
        """Start buffering when the __NEXT_DATA__ script tag opens."""
        if self._raw_json is not None or tag.lower() != "script":
            return
        attr_map = {k.lower(): v for k, v in attrs if v is not None}
        if attr_map.get("id") == "__NEXT_DATA__":
            self._in_next_data = True
            self._chunks = []

    def handle_data(self, data: str) -> None:
        """Append raw JSON text inside the __NEXT_DATA__ script tag."""
        if self._in_next_data:
            self._chunks.append(data)

    def handle_endtag(self, tag: str) -> None:
        """Finalize the captured JSON string when the script tag closes."""
        if self._in_next_data and tag.lower() == "script":
            self._raw_json = "".join(self._chunks).strip()
            self._in_next_data = False

    def get_json(self) -> Optional[dict[str, Any]]:
        """Decode and return the __NEXT_DATA__ JSON dict, or None."""
        if self._raw_json is None or not self._raw_json:
            return None
        try:
            parsed = json.loads(self._raw_json)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid __NEXT_DATA__ JSON: {exc}") from exc
        if not isinstance(parsed, dict):
            raise ValueError("__NEXT_DATA__ payload is not a JSON object.")
        return parsed


def extract_title_id(imdb_link: str) -> str:
    """Extract the 'tt...' title ID from an IMDb show URL."""
    parsed = urlparse(imdb_link.strip())
    match = IMDB_TITLE_ID_RE.match(parsed.path)
    if not match:
        raise ValueError(f"Could not extract IMDb title ID from '{imdb_link}'.")
    return match.group(1)


def build_episodes_url(imdb_link: str, season: Optional[int] = None) -> str:
    """Build the IMDb episodes list URL for a show and optional season."""
    title_id = extract_title_id(imdb_link)
    base_url = f"https://www.imdb.com/title/{title_id}/episodes/"
    if season is None:
        return base_url
    if season < 0:
        raise ValueError("Season number must be 0 or greater.")
    return f"{base_url}?season={season}"


def fetch_episodes_html(
    imdb_link: str,
    season: Optional[int] = None,
    timeout: int = 15,
) -> str:
    """Fetch an IMDb episodes HTML page via urllib.

    Raises:
        WafBlockedError: If IMDb returns an AWS WAF challenge (HTTP 202).
        RuntimeError: On HTTP or network errors.
    """
    url = build_episodes_url(imdb_link, season)
    req = Request(url, headers=REQUEST_HEADERS)
    try:
        with urlopen(req, timeout=timeout) as resp:
            waf_action = resp.headers.get("x-amzn-waf-action")
            body = resp.read().decode("utf-8", errors="replace")
            if resp.status == 202 or waf_action:
                logger.warning(
                    "IMDb WAF block for %s (status=%s, waf=%s)",
                    url,
                    resp.status,
                    waf_action,
                )
                raise WafBlockedError(
                    f"IMDb returned a WAF challenge (HTTP {resp.status}, "
                    f"x-amzn-waf-action={waf_action}). Use a saved HTML file."
                )
            return body
    except HTTPError as exc:
        logger.error("HTTP error fetching %s: %s %s", url, exc.code, exc.reason)
        raise RuntimeError(f"HTTP {exc.code} fetching {url}: {exc.reason}") from exc
    except URLError as exc:
        logger.error("Network error fetching %s: %s", url, exc.reason)
        raise RuntimeError(f"Network error fetching {url}: {exc.reason}") from exc


def load_html_file(file_path: Path) -> str:
    """Read a locally saved IMDb episodes HTML file."""
    return file_path.read_text(encoding="utf-8", errors="replace")


def safe_path(data: Any, *keys: str, default: Any = None) -> Any:
    """Walk nested dicts safely, returning default if any step is missing."""
    current = data
    for key in keys:
        if not isinstance(current, dict) or key not in current:
            return default
        current = current[key]
    return current


def _to_int(value: Any) -> Optional[int]:
    """Convert an int or numeric string to int, rejecting booleans."""
    if isinstance(value, bool) or value is None:
        return None
    if isinstance(value, int):
        return value
    if isinstance(value, str):
        cleaned = value.strip()
        if cleaned.isdigit():
            return int(cleaned)
    return None


def _extract_title(item: dict[str, Any]) -> str:
    """Extract an episode title from common IMDb JSON shapes."""
    for key in ("titleText", "originalTitleText", "title"):
        raw = item.get(key)
        if isinstance(raw, str) and raw.strip():
            return raw.strip()
        if isinstance(raw, dict):
            text = raw.get("text")
            if isinstance(text, str) and text.strip():
                return text.strip()
    return "Untitled"


def parse_release_date(raw: Any) -> tuple[Optional[date], str]:
    """Parse an IMDb release date dict or string into (date | None, raw)."""
    if raw is None:
        return None, ""
    if isinstance(raw, dict):
        year = _to_int(raw.get("year"))
        month = _to_int(raw.get("month"))
        day = _to_int(raw.get("day"))
        if year is not None and month is not None and day is not None:
            try:
                parsed = date(year, month, day)
                return parsed, parsed.isoformat()
            except ValueError:
                return None, f"{year:04d}-{month:02d}-{day:02d}"
        if year is not None and month is not None:
            return None, f"{year:04d}-{month:02d}"
        if year is not None:
            return None, f"{year:04d}"
        return None, ""
    if isinstance(raw, str):
        text = raw.strip()
        if not text:
            return None, ""
        cleaned = WEEKDAY_PREFIX_RE.sub("", text)
        if ISO_DATE_RE.match(cleaned):
            try:
                parsed = date.fromisoformat(cleaned[:10])
                return parsed, text
            except ValueError:
                return None, text
        for fmt in DATE_FORMATS:
            try:
                parsed = datetime.strptime(cleaned, fmt).date()
                return parsed, text
            except ValueError:
                continue
        return None, text
    return None, str(raw)


def _try_parse_episode(node: dict[str, Any]) -> Optional[Episode]:
    """Return an Episode if node matches a TV episode dict, else None."""
    season = _to_int(node.get("season", node.get("seasonNumber")))
    episode_num = _to_int(node.get("episode", node.get("episodeNumber")))
    if season is None or episode_num is None or season < 0 or episode_num < 1:
        return None

    has_episode_fields = any(
        key in node for key in ("titleText", "title", "releaseDate")
    )
    node_id = node.get("id")
    imdb_id = (
        node_id if isinstance(node_id, str) and node_id.startswith("tt") else None
    )
    if not has_episode_fields and imdb_id is None:
        return None

    air_date, raw_date = parse_release_date(node.get("releaseDate"))
    title = _extract_title(node)
    return Episode(
        season=season,
        episode=episode_num,
        title=title,
        air_date=air_date,
        raw_date=raw_date,
        imdb_id=imdb_id,
    )


def _walk_for_episodes(node: Any, found: dict[tuple[int, int], Episode]) -> None:
    """Recursively scan parsed JSON for episode objects, deduplicating."""
    if isinstance(node, dict):
        parsed = _try_parse_episode(node)
        if parsed is not None:
            key = (parsed.season, parsed.episode)
            existing = found.get(key)
            if existing is None or (
                existing.air_date is None and parsed.air_date is not None
            ):
                found[key] = parsed
            return
        for value in node.values():
            _walk_for_episodes(value, found)
    elif isinstance(node, list):
        for item in node:
            _walk_for_episodes(item, found)


def extract_next_data(html: str) -> Optional[dict[str, Any]]:
    """Extract the __NEXT_DATA__ JSON dict from an HTML string."""
    parser = NextDataParser()
    parser.feed(html)
    parser.close()
    return parser.get_json()


def parse_episodes_html(html: str) -> list[Episode]:
    """Parse episode entries from IMDb episodes page HTML."""
    next_data = extract_next_data(html)
    if next_data is None:
        raise ValueError(
            "No __NEXT_DATA__ script tag found in the provided HTML."
        )

    found: dict[tuple[int, int], Episode] = {}
    page_props = safe_path(next_data, "props", "pageProps", default={})
    _walk_for_episodes(page_props, found)

    if not found:
        top_keys = sorted(page_props.keys()) if isinstance(page_props, dict) else []
        logger.warning(
            "Parsed __NEXT_DATA__ but found 0 episodes. pageProps keys: %s",
            top_keys,
        )
    return sorted(found.values(), key=lambda ep: (ep.season, ep.episode))


def find_new_episodes(
    episodes: Sequence[Episode],
    last_season: int,
    last_episode: int,
    as_of: Optional[date] = None,
    include_unknown_dates: bool = True,
) -> list[Episode]:
    """Return released episodes newer than (last_season, last_episode)."""
    cutoff = as_of or date.today()
    marker = (last_season, last_episode)
    new_episodes: list[Episode] = []

    for ep in episodes:
        if (ep.season, ep.episode) <= marker:
            continue
        if ep.air_date is not None and ep.air_date > cutoff:
            continue
        if ep.air_date is None and not include_unknown_dates:
            continue
        new_episodes.append(ep)

    return sorted(new_episodes, key=lambda ep: (ep.season, ep.episode))


def _print_diagnostic_keys(html: str) -> None:
    """Print top-level pageProps keys to help inspect unexpected layouts."""
    next_data = extract_next_data(html)
    page_props = safe_path(next_data, "props", "pageProps", default={})
    if isinstance(page_props, dict):
        print("pageProps keys:", sorted(page_props.keys()))
        content = page_props.get("contentData")
        if isinstance(content, dict):
            print("contentData keys:", sorted(content.keys()))


def main() -> int:
    """Run a quick CLI test against a saved HTML file or live IMDb URL."""
    logging.basicConfig(level=logging.INFO)
    parser = argparse.ArgumentParser(
        description="Test IMDb episode parsing for Phase 2."
    )
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--file", type=Path, help="Path to saved HTML file.")
    source.add_argument("--url", help="IMDb show URL to fetch via urllib.")
    parser.add_argument("--season", type=int, default=1)
    parser.add_argument("--last-season", type=int, default=0)
    parser.add_argument("--last-episode", type=int, default=0)
    args = parser.parse_args()

    try:
        html = (
            load_html_file(args.file)
            if args.file is not None
            else fetch_episodes_html(args.url, season=args.season)
        )
        episodes = parse_episodes_html(html)
    except (OSError, ValueError, RuntimeError) as exc:
        print(f"Error: {exc}")
        return 1

    print(f"Extracted {len(episodes)} episode(s).")
    if not episodes:
        _print_diagnostic_keys(html)
        return 1

    new_eps = find_new_episodes(episodes, args.last_season, args.last_episode)
    print(
        f"New episodes after S{args.last_season:02d}E{args.last_episode:02d}: "
        f"{len(new_eps)}"
    )
    for ep in new_eps:
        print(f"  {ep.code} | {ep.display_date:<12} | {ep.title}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())