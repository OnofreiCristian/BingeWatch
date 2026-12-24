CREATE TABLE IF NOT EXISTS shows (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    imdb_link TEXT NOT NULL UNIQUE,
    last_season INTEGER NOT NULL DEFAULT 0,
    last_episode INTEGER NOT NULL DEFAULT 0,
    last_watch_date TEXT,
    score REAL DEFAULT 0 CHECK (score >= 0.0 AND score <= 10.0),
    snoozed INTEGER NOT NULL DEFAULT 0 CHECK (snoozed in (0,1)),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_series_score_snoozed
    ON shows (snoozed, score DESC);    