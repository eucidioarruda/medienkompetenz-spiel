ALTER TABLE lesson_config ADD COLUMN ended INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE lesson_config ADD COLUMN limit_action TEXT NOT NULL DEFAULT 'pause';
