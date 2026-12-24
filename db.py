import sqlite3
from pathlib import Path

DB_PATH = Path("bingewatch.db")
SCHEMA_PATH = Path("schema.sql")


def get_connection(db_path: Path = DB_PATH) -> sqlite3.Connection:
    """Open an SQLite connection with row access by column name and foreign keys enabled."""
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db(db_path: Path = DB_PATH, schema_path: Path = SCHEMA_PATH) -> None:
    """Initialize the database schema from schema.sql"""
    schema_sql = schema_path.read_text(encoding="utf-8")
    with get_connection(db_path) as conn:
        conn.executescript(schema_sql)



if __name__ == "__main__":
    init_db()
    print(f"Database initialised at {DB_PATH.resolve()}")