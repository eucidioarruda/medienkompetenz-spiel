CREATE TABLE players (id TEXT PRIMARY KEY, username TEXT NOT NULL COLLATE BINARY UNIQUE, city TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE admins (username TEXT PRIMARY KEY, password_hash TEXT NOT NULL, email TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, subject TEXT NOT NULL, role TEXT NOT NULL, expires_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX session_expiry ON sessions(expires_at);
--> statement-breakpoint
CREATE TABLE attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE resets (token_hash TEXT PRIMARY KEY, username TEXT NOT NULL, expires_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE lesson_config (id INTEGER PRIMARY KEY, minutes INTEGER NOT NULL, paused INTEGER NOT NULL, task_timers INTEGER NOT NULL, epoch INTEGER NOT NULL);
