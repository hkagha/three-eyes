-- CV intake (bulk upload, CV bank, email per job) and a searchable CV bank.

-- Each company chooses which intake channels it uses and how long CVs are kept.
CREATE TABLE company_settings (
  company_id TEXT PRIMARY KEY REFERENCES companies (id),
  intake_bulk INTEGER NOT NULL DEFAULT 1,
  intake_bank INTEGER NOT NULL DEFAULT 1,
  intake_email INTEGER NOT NULL DEFAULT 0,
  -- Months a candidate who was not hired is kept, counted from their last activity.
  retention_months INTEGER NOT NULL DEFAULT 6 CHECK (retention_months BETWEEN 1 AND 36),
  ai_reading INTEGER NOT NULL DEFAULT 1,
  ai_provider TEXT,
  ai_model TEXT NOT NULL DEFAULT '',
  -- The company's own AI key, encrypted with the platform's key. Never shown again after saving.
  ai_key_enc TEXT,
  -- Recruiters search the whole CV bank (headhunting); off limits it to their own jobs' candidates.
  recruiters_see_bank INTEGER NOT NULL DEFAULT 1,
  updated_by TEXT REFERENCES users (id),
  updated_at TEXT NOT NULL
);

-- Where a candidate came from and what they were told.
ALTER TABLE candidates ADD COLUMN source TEXT NOT NULL DEFAULT 'added_by_recruiter';
ALTER TABLE candidates ADD COLUMN rating INTEGER CHECK (rating BETWEEN 1 AND 5);
ALTER TABLE candidates ADD COLUMN notice_sent_at TEXT;
ALTER TABLE candidates ADD COLUMN last_activity_at TEXT;
ALTER TABLE candidates ADD COLUMN links TEXT NOT NULL DEFAULT '';

ALTER TABLE cv_documents ADD COLUMN text_content TEXT NOT NULL DEFAULT '';

CREATE TABLE candidate_tags (
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  tag TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (candidate_id, tag)
);
CREATE INDEX candidate_tags_company ON candidate_tags (company_id, tag);

CREATE TABLE candidate_notes (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  author_id TEXT NOT NULL REFERENCES users (id),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX candidate_notes_candidate ON candidate_notes (company_id, candidate_id, created_at);

CREATE TABLE saved_searches (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  user_id TEXT NOT NULL REFERENCES users (id),
  name TEXT NOT NULL,
  query TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX saved_searches_user ON saved_searches (company_id, user_id);

-- Uploaded or emailed CVs waiting for someone to confirm them.
CREATE TABLE cv_intake (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  batch_id TEXT NOT NULL,
  job_id TEXT REFERENCES jobs (id),
  channel TEXT NOT NULL CHECK (channel IN ('bulk','bank','email')),
  uploaded_by TEXT REFERENCES users (id),
  storage_key TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  text_content TEXT NOT NULL DEFAULT '',
  parsed TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','discarded','failed')),
  error TEXT,
  candidate_id TEXT REFERENCES candidates (id),
  sender TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX cv_intake_batch ON cv_intake (company_id, batch_id);
CREATE INDEX cv_intake_pending ON cv_intake (company_id, status, created_at);

-- Each job can get its own intake address, apply+<code>@ the platform's mail domain.
ALTER TABLE jobs ADD COLUMN intake_code TEXT;
CREATE UNIQUE INDEX jobs_intake_code ON jobs (intake_code);

-- Full-text index of the CV bank. SQLite FTS5 on D1; the search module is the only code that
-- touches it, so a PostgreSQL tsvector index can replace it in one place.
CREATE VIRTUAL TABLE candidate_search USING fts5(
  candidate_id UNINDEXED,
  company_id UNINDEXED,
  name,
  headline,
  location,
  lines,
  tags,
  cv_text,
  tokenize = 'unicode61 remove_diacritics 2'
);

-- Index the candidates who already exist.
INSERT INTO candidate_search (candidate_id, company_id, name, headline, location, lines, tags, cv_text)
SELECT c.id, c.company_id, c.name, c.headline, c.location,
       COALESCE((SELECT group_concat(l.title || ' ' || l.organisation, ' ') FROM cv_lines l WHERE l.candidate_id = c.id), ''),
       '', ''
FROM candidates c;
UPDATE candidates SET last_activity_at = created_at WHERE last_activity_at IS NULL;
