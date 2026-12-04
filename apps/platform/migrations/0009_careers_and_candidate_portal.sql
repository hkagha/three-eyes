-- Phase 2: a career page per company, applications with per-job questions, clarification
-- questions, keep-in-bank consent and a self-service page for candidates.

-- Career page. The slug is the company's address: app.threeeyes.work/careers/<slug>/
ALTER TABLE company_settings ADD COLUMN careers_on INTEGER NOT NULL DEFAULT 1;
ALTER TABLE company_settings ADD COLUMN careers_slug TEXT;
ALTER TABLE company_settings ADD COLUMN careers_intro TEXT NOT NULL DEFAULT '';
ALTER TABLE company_settings ADD COLUMN careers_color TEXT NOT NULL DEFAULT '#1b2a41';
ALTER TABLE company_settings ADD COLUMN careers_website TEXT NOT NULL DEFAULT '';
ALTER TABLE company_settings ADD COLUMN careers_logo_key TEXT;
ALTER TABLE company_settings ADD COLUMN privacy_contact TEXT NOT NULL DEFAULT '';
-- 'ask': candidates choose whether they stay in the CV bank after a process ends. 'notify': they are told.
ALTER TABLE company_settings ADD COLUMN bank_consent_mode TEXT NOT NULL DEFAULT 'ask' CHECK (bank_consent_mode IN ('ask','notify'));
CREATE UNIQUE INDEX company_settings_slug ON company_settings (careers_slug) WHERE careers_slug IS NOT NULL;

-- Questions a job asks applicants.
CREATE TABLE job_questions (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  job_id TEXT NOT NULL REFERENCES jobs (id),
  label TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'text' CHECK (kind IN ('text','long','yesno','choice')),
  options TEXT NOT NULL DEFAULT '[]',
  required INTEGER NOT NULL DEFAULT 0,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE INDEX job_questions_job ON job_questions (company_id, job_id, position);

CREATE TABLE application_answers (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  application_id TEXT NOT NULL REFERENCES applications (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  question TEXT NOT NULL,
  answer TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX application_answers_app ON application_answers (company_id, application_id, position);
ALTER TABLE applications ADD COLUMN cover_letter TEXT NOT NULL DEFAULT '';

-- Keeping a person in the CV bank after their process ends.
ALTER TABLE candidates ADD COLUMN bank_consent TEXT NOT NULL DEFAULT 'unknown' CHECK (bank_consent IN ('unknown','yes','no'));
ALTER TABLE candidates ADD COLUMN bank_consent_at TEXT;
ALTER TABLE candidates ADD COLUMN bank_asked_at TEXT;

-- Questions a recruiter sends the candidate about their CV.
CREATE TABLE clarifications (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  line_id TEXT REFERENCES cv_lines (id),
  question TEXT NOT NULL,
  answer TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','answered','cancelled')),
  asked_by TEXT REFERENCES users (id),
  created_at TEXT NOT NULL,
  sent_at TEXT,
  answered_at TEXT
);
CREATE INDEX clarifications_candidate ON clarifications (company_id, candidate_id, created_at);

-- Links that open the candidate's own page at one company. Only hashes are stored.
CREATE TABLE candidate_links (
  token_hash TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  last_used_at TEXT
);
CREATE INDEX candidate_links_candidate ON candidate_links (company_id, candidate_id);

-- Requests a candidate makes about their data: a copy, a correction or deletion.
CREATE TABLE data_requests (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT REFERENCES candidates (id),
  kind TEXT NOT NULL CHECK (kind IN ('delete','correct','copy')),
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','done','declined')),
  created_at TEXT NOT NULL,
  due_at TEXT NOT NULL,
  handled_by TEXT REFERENCES users (id),
  handled_at TEXT,
  reply TEXT NOT NULL DEFAULT ''
);
CREATE INDEX data_requests_company ON data_requests (company_id, status, created_at);
