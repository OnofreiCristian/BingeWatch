"""Command-line interface for the BingeWatch TV series tracker."""

import argparse
import logging
import math
import re
import sqlite3
import sys
from datetime import date
from pathlib import Path
from typing import Optional, Sequence
from urllib.parse import urlparse

import db
import imdb_fetcher
import repository

LOG_PATH = Path("bingewatch.log")
IMDB_PATH_PATTERN = re.compile(r"^/title/tt\d+/?$")
DATE_PATTERN = re.compile(r"^\d{4}-\d{2}-\d{2}$")

logger = logging.getLogger(__name__)


def configure_logging(log_path: Path = LOG_PATH) -> None:
    """Configure file logging for BingeWatch operations and errors.

    Args:
        log_path: Path to the log file where entries will be appended.
    """
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
        handlers=[logging.FileHandler(log_path, encoding="utf-8")],
    )


def validate_name(name: str) -> str:
    """Validate that a show name is not empty or whitespace-only."""
    cleaned = name.strip()
    if not cleaned:
        raise ValueError("Show name cannot be empty.")
    return cleaned


def validate_imdb_link(link: str) -> str:
    """Validate that a URL points to an IMDB title page."""
    cleaned = link.strip()
    parsed = urlparse(cleaned)
    valid_hosts = {"imdb.com", "www.imdb.com", "m.imdb.com"}
    if (
        parsed.scheme not in {"http", "https"}
        or parsed.netloc.lower() not in valid_hosts
        or not IMDB_PATH_PATTERN.match(parsed.path)
    ):
        raise ValueError(
            "Invalid IMDB link. Expected format: "
            "https://www.imdb.com/title/tt1234567/"
        )
    return cleaned


def validate_non_negative_int(value: int, field_name: str) -> int:
    """Validate that an integer field is zero or greater."""
    if value < 0:
        raise ValueError(f"{field_name} must be 0 or greater.")
    return value


def validate_show_id(show_id: int) -> int:
    """Validate that a show ID is a positive integer."""
    if show_id < 1:
        raise ValueError("Show ID must be a positive integer.")
    return show_id


def validate_score(score: float) -> float:
    """Validate that a priority score is finite and between 0.0 and 10.0."""
    if not math.isfinite(score) or score < 0.0 or score > 10.0:
        raise ValueError("Score must be a number between 0.0 and 10.0.")
    return score


def validate_watch_date(value: Optional[str]) -> Optional[str]:
    """Validate an optional ISO-8601 date string ('YYYY-MM-DD')."""
    if value is None:
        return None
    cleaned = value.strip()
    if not DATE_PATTERN.match(cleaned):
        raise ValueError(
            "Invalid date format. Use ISO-8601 format: YYYY-MM-DD."
        )
    try:
        date.fromisoformat(cleaned)
    except ValueError as exc:
        raise ValueError(f"Invalid calendar date '{cleaned}'.") from exc
    return cleaned


def handle_add(args: argparse.Namespace) -> int:
    """Validate inputs and add a new TV show to the database."""
    name = validate_name(args.name)
    imdb_link = validate_imdb_link(args.imdb_link)
    last_season = validate_non_negative_int(args.last_season, "Last season")
    last_episode = validate_non_negative_int(
        args.last_episode, "Last episode"
    )
    last_watch_date = validate_watch_date(args.last_watch_date)
    score = validate_score(args.score)

    show_id = repository.add_show(
        name=name,
        imdb_link=imdb_link,
        last_season=last_season,
        last_episode=last_episode,
        last_watch_date=last_watch_date,
        score=score,
    )
    logger.info("Added show id=%d name='%s' (%s)", show_id, name, imdb_link)
    print(f"Added '{name}' with ID {show_id}.")
    return 0


def handle_delete(args: argparse.Namespace) -> int:
    """Delete a TV show by its ID."""
    show_id = validate_show_id(args.show_id)
    if not repository.delete_show(show_id):
        logger.warning("Delete failed: no show found with id=%d", show_id)
        print(f"Error: No show found with ID {show_id}.", file=sys.stderr)
        return 1
    logger.info("Deleted show id=%d", show_id)
    print(f"Deleted show with ID {show_id}.")
    return 0


def handle_update_score(args: argparse.Namespace) -> int:
    """Update the priority score for a TV show."""
    show_id = validate_show_id(args.show_id)
    score = validate_score(args.score)
    if not repository.update_score(show_id, score):
        logger.warning("Score update failed: no show id=%d", show_id)
        print(f"Error: No show found with ID {show_id}.", file=sys.stderr)
        return 1
    logger.info("Updated show id=%d score=%.1f", show_id, score)
    print(f"Updated score for ID {show_id} to {score:.1f}.")
    return 0


def handle_set_snoozed(args: argparse.Namespace, snoozed: bool) -> int:
    """Snooze or unsnooze a TV show by its ID."""
    show_id = validate_show_id(args.show_id)
    if not repository.set_snoozed(show_id, snoozed):
        logger.warning(
            "Snooze update failed: no show found with id=%d", show_id
        )
        print(f"Error: No show found with ID {show_id}.", file=sys.stderr)
        return 1
    action = "Snoozed" if snoozed else "Unsnoozed"
    logger.info("%s show id=%d", action, show_id)
    print(f"{action} show with ID {show_id}.")
    return 0


def handle_list() -> int:
    """Print all tracked shows ordered by score descending."""
    shows = repository.list_shows()
    if not shows:
        print("No shows tracked yet.")
        return 0

    header = (
        f"{'ID':<4} {'Score':<6} {'Snoozed':<8} "
        f"{'Last Ep':<9} {'Watched':<12} {'Name'}"
    )
    print(header)
    print("-" * len(header))
    for show in shows:
        snooze_text = "Yes" if show["snoozed"] else "No"
        last_ep = f"S{show['last_season']:02d}E{show['last_episode']:02d}"
        watched = show["last_watch_date"] or "-"
        print(
            f"{show['id']:<4} {show['score']:<6.1f} {snooze_text:<8} "
            f"{last_ep:<9} {watched:<12} {show['name']}"
        )
    return 0


def _check_single_show(
    show: sqlite3.Row,
    html_file: Optional[Path] = None,
    season: Optional[int] = None,
) -> bool:
    """Check one show for new episodes and print results.

    Args:
        show: Database row representing the TV show.
        html_file: Optional saved IMDb episodes HTML file path.
        season: Optional season number for live fetching.

    Returns:
        True if the check succeeded, False on WAF, I/O, or parse errors.
    """
    show_id = show["id"]
    name = show["name"]
    last_season = show["last_season"]
    last_episode = show["last_episode"]

    try:
        if html_file is not None:
            html = imdb_fetcher.load_html_file(html_file)
            source_label = str(html_file)
        else:
            target_season = (
                season if season is not None else max(last_season, 1)
            )
            html = imdb_fetcher.fetch_episodes_html(
                show["imdb_link"], season=target_season
            )
            source_label = f"IMDb season {target_season}"

        episodes = imdb_fetcher.parse_episodes_html(html)
    except imdb_fetcher.WafBlockedError as exc:
        logger.warning(
            "WAF block checking show id=%d '%s': %s", show_id, name, exc
        )
        print(
            f"Warning: {name} (ID {show_id}) blocked by IMDb WAF challenge. "
            "Save the episodes page in a browser and re-run with "
            f"`check {show_id} --html-file <path>`.",
            file=sys.stderr,
        )
        return False
    except (OSError, ValueError, RuntimeError) as exc:
        logger.error("Failed checking show id=%d '%s': %s", show_id, name, exc)
        print(
            f"Error checking '{name}' (ID {show_id}): {exc}",
            file=sys.stderr,
        )
        return False

    if not episodes:
        logger.warning(
            "No episodes extracted for show id=%d '%s' from %s",
            show_id,
            name,
            source_label,
        )
        print(
            f"Warning: No episodes found for '{name}' (ID {show_id}) "
            f"in {source_label}.",
            file=sys.stderr,
        )
        return False

    new_episodes = imdb_fetcher.find_new_episodes(
        episodes, last_season, last_episode
    )
    marker = f"S{last_season:02d}E{last_episode:02d}"
    logger.info(
        "Checked show id=%d '%s' (%s): %d parsed, %d new after %s",
        show_id,
        name,
        source_label,
        len(episodes),
        len(new_episodes),
        marker,
    )

    print(
        f"{name} (ID {show_id}) — {len(new_episodes)} new episode(s) "
        f"after {marker} [{source_label}]"
    )
    if not new_episodes:
        print("  Up to date — no new episodes.")
        return True

    for ep in new_episodes:
        print(f"  {ep.code} | {ep.display_date:<12} | {ep.title}")
    return True


def handle_check(args: argparse.Namespace) -> int:
    """Check one or all tracked shows for newly released episodes."""
    if args.html_file is not None:
        if args.show_id is None:
            raise ValueError("--html-file requires a specific show ID.")
        if args.season is not None:
            raise ValueError(
                "--season only applies to live fetches, not --html-file."
            )

    season: Optional[int] = None
    if args.season is not None:
        season = validate_non_negative_int(args.season, "Season")

    if args.show_id is not None:
        show_id = validate_show_id(args.show_id)
        show = repository.get_show_by_id(show_id)
        if show is None:
            logger.warning("Check failed: no show found with id=%d", show_id)
            print(f"Error: No show found with ID {show_id}.", file=sys.stderr)
            return 1
        shows: list[sqlite3.Row] = [show]
    else:
        shows = repository.list_shows()
        if not shows:
            print("No shows tracked yet.")
            return 0

    all_ok = True
    for show in shows:
        if not _check_single_show(show, args.html_file, season):
            all_ok = False
    return 0 if all_ok else 1


def build_parser() -> argparse.ArgumentParser:
    """Build and return the top-level CLI argument parser."""
    parser = argparse.ArgumentParser(
        prog="bingewatch",
        description="Track favorite TV series, scores, and new episodes.",
    )
    subparsers = parser.add_subparsers(dest="command", required=True)

    add_parser = subparsers.add_parser("add", help="Add a new TV show.")
    add_parser.add_argument("name", help="Display name of the TV show.")
    add_parser.add_argument(
        "imdb_link",
        help="IMDB title URL (e.g., https://www.imdb.com/title/tt0141842/).",
    )
    add_parser.add_argument(
        "--last-season",
        type=int,
        default=0,
        help="Last watched season number (default: 0).",
    )
    add_parser.add_argument(
        "--last-episode",
        type=int,
        default=0,
        help="Last watched episode number (default: 0).",
    )
    add_parser.add_argument(
        "--last-watch-date",
        default=None,
        help="Last watch date in YYYY-MM-DD format.",
    )
    add_parser.add_argument(
        "--score",
        type=float,
        default=0.0,
        help="Priority score from 0.0 to 10.0 (default: 0.0).",
    )

    delete_parser = subparsers.add_parser(
        "delete", help="Delete a TV show by ID."
    )
    delete_parser.add_argument("show_id", type=int, help="ID of the show.")

    score_parser = subparsers.add_parser(
        "update-score", help="Update a show's priority score."
    )
    score_parser.add_argument("show_id", type=int, help="ID of the show.")
    score_parser.add_argument(
        "score", type=float, help="New priority score from 0.0 to 10.0."
    )

    snooze_parser = subparsers.add_parser(
        "snooze", help="Snooze a TV show by ID."
    )
    snooze_parser.add_argument("show_id", type=int, help="ID of the show.")

    unsnooze_parser = subparsers.add_parser(
        "unsnooze", help="Unsnooze a TV show by ID."
    )
    unsnooze_parser.add_argument("show_id", type=int, help="ID of the show.")

    subparsers.add_parser("list", help="List all tracked TV shows.")

    check_parser = subparsers.add_parser(
        "check", help="Check one or all tracked shows for new episodes."
    )
    check_parser.add_argument(
        "show_id",
        type=int,
        nargs="?",
        default=None,
        help="Optional ID of a single show to check (checks all if omitted).",
    )
    check_parser.add_argument(
        "--season",
        type=int,
        default=None,
        help="Season number to fetch live (defaults to max(last_season, 1)).",
    )
    check_parser.add_argument(
        "--html-file",
        type=Path,
        default=None,
        help="Path to a saved IMDb episodes HTML file (requires show_id).",
    )
    return parser


def main(argv: Optional[Sequence[str]] = None) -> int:
    """Run the BingeWatch CLI entry point and return an exit status code.

    Args:
        argv: Optional list of command-line arguments (defaults to sys.argv).

    Returns:
        0 on success, 1 on validation, lookup, fetch, or database errors.
    """
    configure_logging()
    parser = build_parser()
    args = parser.parse_args(argv)

    try:
        db.init_db()
    except (OSError, sqlite3.Error) as exc:
        logger.error("Failed to initialize database: %s", exc)
        print(f"Error: Could not initialize database: {exc}", file=sys.stderr)
        return 1

    try:
        if args.command == "add":
            return handle_add(args)
        if args.command == "delete":
            return handle_delete(args)
        if args.command == "update-score":
            return handle_update_score(args)
        if args.command == "snooze":
            return handle_set_snoozed(args, snoozed=True)
        if args.command == "unsnooze":
            return handle_set_snoozed(args, snoozed=False)
        if args.command == "list":
            return handle_list()
        if args.command == "check":
            return handle_check(args)
    except ValueError as exc:
        logger.error("Validation error for '%s': %s", args.command, exc)
        print(f"Validation error: {exc}", file=sys.stderr)
        return 1
    except sqlite3.IntegrityError as exc:
        logger.error(
            "Database constraint error for '%s': %s", args.command, exc
        )
        print(
            "Error: Database constraint failed (for example, duplicate IMDB "
            "link or invalid value).",
            file=sys.stderr,
        )
        return 1
    except sqlite3.Error as exc:
        logger.error("Database error for '%s': %s", args.command, exc)
        print(f"Database error: {exc}", file=sys.stderr)
        return 1

    logger.error("Unknown command: %s", args.command)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())