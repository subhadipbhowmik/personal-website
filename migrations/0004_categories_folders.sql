CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  slug TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS media_folders (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO categories (id, name, slug) VALUES
  ('cat-js-web', 'JavaScript & Web', 'javascript-web'),
  ('cat-ai-eng', 'AI & Engineering', 'ai-engineering'),
  ('cat-backend', 'Backend & Infra', 'backend-infra'),
  ('cat-cloud', 'Cloud & DevOps', 'cloud-devops'),
  ('cat-life', 'Life & Stories', 'life-stories'),
  ('cat-career', 'Career & Growth', 'career-growth'),
  ('cat-projects', 'Projects & Tools', 'projects-tools');

INSERT OR IGNORE INTO media_folders (id, slug, name) VALUES
  ('fld-blogs', 'blogs', 'Blogs'),
  ('fld-memories', 'memories', 'Memories'),
  ('fld-projects', 'projects', 'Projects'),
  ('fld-certifications', 'certifications', 'Certifications'),
  ('fld-work', 'work', 'Work'),
  ('fld-runner', 'runner', 'Runner'),
  ('fld-general', 'general', 'General');
