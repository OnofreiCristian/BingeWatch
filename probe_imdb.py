"""Quick probe to check if IMDb returns real episode HTML via urllib."""

from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

URL = "https://www.imdb.com/title/tt0141842/episodes/?season=1"
HEADERS = {
    "User-Agent": ( 
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}


def probe(url: str) -> None:
    """Fetch a URL and report status, WAF headers, and __NEXT_DATA__ presence."""
    req = Request(url, headers=HEADERS)
    try:
        with urlopen(req, timeout=15) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            print(f"Status: {resp.status}")
            print(f"WAF header: {resp.headers.get('x-amzn-waf-action', 'None')}")
            print(f"Body length: {len(body)} chars")
            print(f"Has __NEXT_DATA__: {'__NEXT_DATA__' in body}")

            with open("imdb_sample.html", "w", encoding="utf-8") as f:
                f.write(body)
            print("Saved response to imdb_sample.html")
    except HTTPError as exc:
        print(f"HTTP Error: {exc.code} {exc.reason}")
        print(f"WAF header: {exc.headers.get('x-amzn-waf-action', 'None')}")
    except URLError as exc:
        print(f"Network Error: {exc.reason}")


if __name__ == "__main__":
    probe(URL)