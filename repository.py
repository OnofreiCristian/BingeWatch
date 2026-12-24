"""Data access layer for managing TV shows in the BingeWatch SQLite database."""

import sqlite3
import logging
from pathlib import Path
from typing import Optional

from db import DB_PATH, get_connection

logger = logging.getLogger(__name__)


def add_show(
  name: str,
  imdb_link: str,
  last_season: int = 0,
  last_episode: int = 0,
  last_watch_date: Optional[str] = None,
  score: float = 0.0,
  db_path: Path = DB_PATH,
) -> int:
    """Insert a new TV show into the database and return its generated ID.
    
    Args:
        name: Display title of the TV show.
        imdb_link: Unique IMDB URL for the show.
        last_season: Last watched season number (defaults to 0).
        last_watch_date: Optional ISO-8601 date string ('YYYY-MM-DD').
        score: User priority score between 0.0 and 10.0.
        db_path: Path to the SQLite database file.
        
    Returns:
        The interger primary key (id) of the newly inserted show.
        
    Raises:
        sqlite3.IntegrityError: If the imdb_link already exists or constraints fail.
        sqlite3.Error: For the other database errors.
    """
    
    query = """
        INSERT INTO shows (
            name, imdb_link, last_season, last_episode, last_watch_date, score
        )
        VALUES(?,?,?,?,?,?);
    """
    try:
        with get_connection(db_path) as conn:
            cursor = conn.execute(
                query,
                (name, imdb_link, last_season, last_episode, last_watch_date, score)
            )
            if cursor.lastrowid is None:
                raise sqlite3.OperationalError("Insert succeeded but no row ID was returned.")
            return cursor.lastrowid
    except sqlite3.Error as exc:
        logger.error("Failed to add show '%s (%s): %s", name, imdb_link, exc)
        raise


def delete_show(show_id: int, db_path: Path = DB_PATH) -> bool:
    """Delete a TV show by its ID.
    
    Args:
        show_id: Primary key of the show to remove.
        db_path: Path to the SQLite database file.
    
    Returns:
        True if a row was deleted, False if no show matched show_id.
    """
    
    query = "DELETE FROM shows WHERE id = ?;"
    try:
        with get_connection(db_path) as conn:
            cursor = conn.execute(query, (show_id,))
            return cursor.rowcount > 0
    except sqlite3.Error as exc:
        logger.error("Failed to delete show id=%d: %s", show_id, exc)
        raise
    
    
def update_score(show_id: int, score: float, db_path: Path = DB_PATH) -> bool:
    """Update the priority score for an existing TV show.
    
    Args:
        show_id: Primary key of the show to update.
        score: New priority score between 0.0 and 10.0.
        db_path: Path to the SQLite database file.
    
    Returns: 
        True if a row was updated, False if no show matched show_id.
    """
    
    query = "UPDATE shows SET score = ? WHERE id = ?;"
    try:
        with get_connection(db_path) as conn:
            cursor = conn.execute(query,(score,show_id))
            return cursor.rowcount > 0
    except sqlite3.Error as exc:
        logger.error("Failed to update score for show id=%d: %s", show_id, exc)
        raise


def set_snoozed(show_id: int, snoozed: bool, db_path: Path = DB_PATH) -> bool:
    """Set or clear the snooze flag for an existing TV show.

    Args:
        show_id (int): Primary key of the show to update.
        snoozed (bool): True to snooze the show, False to unsnooze it.
        db_path (Path, optional): Path to the SQLite database file.

    Returns:
        True if a row was updated, False if no show matched show_id.
    """
    
    query = "UPDATE shows SET snoozed = ? WHERE id = ?;"
    try:
        with get_connection(db_path) as conn:
            cursor = conn.execute(query,(int(snoozed), show_id))
            return cursor.rowcount > 0
    except sqlite3.Error as exc:
        logger.error("Failed to set snoozed=%s for show id=%d: %s", snoozed, show_id, exc)
        raise
    
def get_show_by_id(show_id: int, db_path: Path = DB_PATH) -> Optional[sqlite3.Row]:
    """Fetch a single TV show by its ID, or none if not found."""
    query = "SELECT * FROM shows WHERE id = ?;"
    with get_connection(db_path) as conn:
        return conn.execute(query, (show_id,)).fetchone()
    
def list_shows(db_path: Path = DB_PATH) -> list[sqlite3.Row]:
    """Return all TV shows ordered by score descending, then name."""
    query = "SELECT * FROM shows ORDER BY score DESC, name ASC;"
    with get_connection(db_path) as conn:
        return conn.execute(query).fetchall()
    
if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    shows = list_shows()
    print(f"Connected successfully. Currently tracking {len(shows)} show(s).")