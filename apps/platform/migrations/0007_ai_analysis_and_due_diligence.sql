-- The company's own AI, used for more than reading: CV analysis and online due diligence.
-- Every AI operation is logged (EU AI Act record-keeping), and findings stay proposals until a
-- person accepts or dismisses them.

-- Where the company's AI runs, which model does which task, and what it is allowed to do.
ALTER TABLE company_settings ADD COLUMN ai_region TEXT NOT NULL DEFAULT 'global';
ALTER TABLE company_settings ADD COLUMN ai_base_url TEXT NOT NULL DEFAULT '';
ALTER TABLE company_settings ADD COLUMN ai_model_analysis TEXT NOT NULL DEFAULT '';
ALTER TABLE company_settings ADD COLUMN ai_model_research TEXT NOT NULL DEFAULT '';
ALTER TABLE company_settings ADD COLUMN ai_analysis INTEGER NOT NULL DEFAULT 1;
ALTER TABLE company_settings ADD COLUMN ai_research INTEGER NOT NULL DEFAULT 0;
-- An admin's acknowledgement that CV data goes outside the EU/EEA, for the provider+region saved.
ALTER TABLE company_settings ADD COLUMN ai_region_ack TEXT;
ALTER TABLE company_settings ADD COLUMN ai_region_ack_by TEXT REFERENCES users (id);
ALTER TABLE company_settings ADD COLUMN ai_region_ack_at TEXT;
-- Due diligence scope and the company's own choices on each legal limit. Each switch is advice
-- in the screen; the company decides, and the audit log records who changed it.
ALTER TABLE company_settings ADD COLUMN dd_scope TEXT NOT NULL DEFAULT 'full';
ALTER TABLE company_settings ADD COLUMN dd_criminal INTEGER NOT NULL DEFAULT 0;
ALTER TABLE company_settings ADD COLUMN dd_private INTEGER NOT NULL DEFAULT 0;
ALTER TABLE company_settings ADD COLUMN dd_skip_approval INTEGER NOT NULL DEFAULT 0;
ALTER TABLE company_settings ADD COLUMN dd_skip_notice INTEGER NOT NULL DEFAULT 0;

-- Settings that Three Eyes sets for every company, such as the countries that need the
-- candidate's approval before an online search.
CREATE TABLE platform_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
INSERT INTO platform_config (key, value, updated_at) VALUES ('consent_countries', 'FI', '2026-12-04T00:00:00Z');

-- One row per call to a company's AI.
CREATE TABLE ai_operations (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT,
  task TEXT NOT NULL CHECK (task IN ('read','analyse','research','test')),
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  region TEXT NOT NULL,
  prompt_version TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ok','error')),
  error TEXT,
  input_chars INTEGER NOT NULL DEFAULT 0,
  output TEXT,
  requested_by TEXT REFERENCES users (id),
  started_at TEXT NOT NULL,
  finished_at TEXT NOT NULL
);
CREATE INDEX ai_operations_company ON ai_operations (company_id, started_at);
CREATE INDEX ai_operations_candidate ON ai_operations (company_id, candidate_id);

-- Work for the company's AI, done in the background by the scheduled run or when someone waits.
CREATE TABLE ai_jobs (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  kind TEXT NOT NULL CHECK (kind IN ('analyse','research')),
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','running','done','error','awaiting_approval','cancelled')),
  attempts INTEGER NOT NULL DEFAULT 0,
  error TEXT,
  requested_by TEXT REFERENCES users (id),
  created_at TEXT NOT NULL,
  started_at TEXT,
  finished_at TEXT
);
CREATE INDEX ai_jobs_queue ON ai_jobs (status, created_at);
CREATE INDEX ai_jobs_candidate ON ai_jobs (company_id, candidate_id, kind, created_at);

-- The latest AI analysis of a candidate's CV. Proposals for people to read, never decisions.
CREATE TABLE candidate_analysis (
  candidate_id TEXT PRIMARY KEY REFERENCES candidates (id),
  company_id TEXT NOT NULL REFERENCES companies (id),
  summary TEXT NOT NULL DEFAULT '',
  years_experience REAL,
  seniority TEXT NOT NULL DEFAULT '',
  highest_education TEXT NOT NULL DEFAULT '',
  average_tenure_months REAL,
  gaps TEXT NOT NULL DEFAULT '[]',
  industries TEXT NOT NULL DEFAULT '[]',
  suggested_titles TEXT NOT NULL DEFAULT '[]',
  flags TEXT NOT NULL DEFAULT '[]',
  operation_id TEXT REFERENCES ai_operations (id),
  created_at TEXT NOT NULL
);

-- A due diligence report: what the company's AI found online about the statements in a CV.
CREATE TABLE dd_reports (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  job_id TEXT REFERENCES ai_jobs (id),
  profile_summary TEXT NOT NULL DEFAULT '',
  searched TEXT NOT NULL DEFAULT '[]',
  -- The 360° profile: one section per topic, each with its sources.
  profile TEXT NOT NULL DEFAULT '[]',
  scope TEXT NOT NULL DEFAULT 'full',
  operation_id TEXT REFERENCES ai_operations (id),
  notice_sent_at TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX dd_reports_candidate ON dd_reports (company_id, candidate_id, created_at);

CREATE TABLE dd_findings (
  id TEXT PRIMARY KEY,
  report_id TEXT NOT NULL REFERENCES dd_reports (id),
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  line_id TEXT REFERENCES cv_lines (id),
  statement TEXT NOT NULL,
  verdict TEXT NOT NULL CHECK (verdict IN ('supported','partly','contradicted','not_found')),
  explanation TEXT NOT NULL DEFAULT '',
  sources TEXT NOT NULL DEFAULT '[]',
  position INTEGER NOT NULL DEFAULT 0,
  review TEXT NOT NULL DEFAULT 'pending' CHECK (review IN ('pending','accepted','dismissed')),
  reviewed_by TEXT REFERENCES users (id),
  reviewed_at TEXT
);
CREATE INDEX dd_findings_report ON dd_findings (report_id, position);
CREATE INDEX dd_findings_line ON dd_findings (company_id, line_id);

-- A candidate's approval of an online search, where the law asks for it first (Finland).
CREATE TABLE candidate_consents (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  kind TEXT NOT NULL CHECK (kind IN ('online_search')),
  token_hash TEXT NOT NULL UNIQUE,
  text_version TEXT NOT NULL,
  requested_at TEXT NOT NULL,
  approved_at TEXT,
  approved_ip TEXT
);
CREATE INDEX candidate_consents_candidate ON candidate_consents (company_id, candidate_id, kind);
