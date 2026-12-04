-- Questions in rounds, with documents. A company sends questions to a candidate in rounds; each
-- round has the message the HR manager approved. The candidate answers on their page and can
-- attach documents. The CV seal gets the same: verifiers ask the jobseeker, who answers, attaches
-- documents and names references the verifiers can contact.

ALTER TABLE clarifications ADD COLUMN round INTEGER NOT NULL DEFAULT 1;
ALTER TABLE clarifications ADD COLUMN wants_document INTEGER NOT NULL DEFAULT 0;
-- Where the question came from: written by a person, the CV analysis or the online check.
ALTER TABLE clarifications ADD COLUMN origin TEXT NOT NULL DEFAULT 'manual' CHECK (origin IN ('manual','analysis','online'));

CREATE TABLE question_rounds (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  round INTEGER NOT NULL,
  message TEXT NOT NULL,
  sent_by TEXT REFERENCES users (id),
  sent_at TEXT NOT NULL
);
CREATE INDEX question_rounds_candidate ON question_rounds (company_id, candidate_id, round);

-- Documents a candidate attached to an answer.
CREATE TABLE clarification_files (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  clarification_id TEXT NOT NULL REFERENCES clarifications (id),
  storage_key TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  -- Text the candidate's browser read from the document, so the AI can take it into account.
  text_content TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX clarification_files_candidate ON clarification_files (company_id, candidate_id);

-- CV seal: questions from verifiers to the jobseeker.
CREATE TABLE seal_questions (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  line_id TEXT REFERENCES seal_lines (id),
  question TEXT NOT NULL,
  wants_document INTEGER NOT NULL DEFAULT 0,
  round INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','answered','cancelled')),
  answer TEXT,
  asked_by TEXT REFERENCES users (id),
  created_at TEXT NOT NULL,
  sent_at TEXT,
  answered_at TEXT
);
CREATE INDEX seal_questions_order ON seal_questions (order_id, created_at);

CREATE TABLE seal_rounds (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  round INTEGER NOT NULL,
  message TEXT NOT NULL,
  sent_by TEXT REFERENCES users (id),
  sent_at TEXT NOT NULL
);

-- Documents the jobseeker sent: attached to an answer, or to a CV line.
CREATE TABLE seal_files (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  question_id TEXT REFERENCES seal_questions (id),
  line_id TEXT REFERENCES seal_lines (id),
  storage_key TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  text_content TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX seal_files_order ON seal_files (order_id);

-- People the jobseeker names who can confirm a CV line. Verifiers contact them and log the contact.
CREATE TABLE seal_references (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  line_id TEXT REFERENCES seal_lines (id),
  name TEXT NOT NULL,
  relation TEXT NOT NULL DEFAULT '',
  organisation TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX seal_references_order ON seal_references (order_id);

-- Links that open the jobseeker's page for one seal order. Only hashes are stored.
CREATE TABLE seal_links (
  token_hash TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  last_used_at TEXT
);
CREATE INDEX seal_links_order ON seal_links (order_id);
