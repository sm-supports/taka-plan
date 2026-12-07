-- Accounts: Google sign-in, sessions, and each user's synced app data (one JSON blob per user).
CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,           -- Google "sub"
  email         TEXT NOT NULL,
  name          TEXT,
  picture       TEXT,
  created_at    TEXT NOT NULL,
  last_login_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_sessions (
  token_hash TEXT PRIMARY KEY,              -- SHA-256 of the cookie value; the cookie itself is never stored
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at INTEGER NOT NULL               -- epoch ms
);
CREATE INDEX IF NOT EXISTS user_sessions_user ON user_sessions(user_id);

CREATE TABLE IF NOT EXISTS user_data (
  user_id    TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data       TEXT NOT NULL,                 -- the app's persisted state, JSON
  version    INTEGER NOT NULL,              -- bumped on every save; a stale save gets 409
  updated_at TEXT NOT NULL
);
