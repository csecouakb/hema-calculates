CREATE TABLE IF NOT EXISTS entries (
  id TEXT PRIMARY KEY,
  updated_at INTEGER NOT NULL,
  payload TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_entries_updated_at ON entries(updated_at);
CREATE TABLE IF NOT EXISTS cash_counts (
  id TEXT PRIMARY KEY,
  updated_at INTEGER NOT NULL,
  payload TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_cash_counts_updated_at ON cash_counts(updated_at);
