-- Three Eyes platform, initial schema.
-- Portable SQL: SQLite (D1) today, PostgreSQL later. Text ids, ISO-8601 UTC timestamps as TEXT,
-- no D1-only features. Every company-owned row carries company_id and every query filters on it.

CREATE TABLE companies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  org_number TEXT NOT NULL,
  country TEXT NOT NULL CHECK (country IN ('SE','FI','NO','DK','EE','LV','LT','PL')),
  status TEXT NOT NULL DEFAULT 'trial' CHECK (status IN ('trial','active','expired')),
  trial_ends_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE UNIQUE INDEX companies_org ON companies (country, org_number);

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  created_at TEXT NOT NULL,
  last_login_at TEXT
);
CREATE UNIQUE INDEX users_email ON users (email);

CREATE TABLE memberships (
  user_id TEXT NOT NULL REFERENCES users (id),
  company_id TEXT NOT NULL REFERENCES companies (id),
  role TEXT NOT NULL CHECK (role IN ('admin','hr','hiring_manager')),
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, company_id)
);
CREATE INDEX memberships_company ON memberships (company_id);

-- Three Eyes staff (verifiers, super admins). Never tied to a customer company.
CREATE TABLE staff (
  user_id TEXT PRIMARY KEY REFERENCES users (id),
  role TEXT NOT NULL CHECK (role IN ('verifier','super_admin')),
  created_at TEXT NOT NULL
);

-- Sign-in links and sessions. Only hashes are stored.
CREATE TABLE login_tokens (
  token_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX login_tokens_email ON login_tokens (email);

CREATE TABLE sessions (
  id_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users (id),
  company_id TEXT REFERENCES companies (id),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX sessions_user ON sessions (user_id);

CREATE TABLE jobs (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  title TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT '',
  employment_type TEXT NOT NULL DEFAULT 'full_time' CHECK (employment_type IN ('full_time','part_time','temporary','internship')),
  work_mode TEXT NOT NULL DEFAULT 'on_site' CHECK (work_mode IN ('on_site','hybrid','remote')),
  description TEXT NOT NULL DEFAULT '',
  salary_min INTEGER,
  salary_max INTEGER,
  salary_currency TEXT,
  salary_period TEXT CHECK (salary_period IN ('month','year','hour')),
  closes_on TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','closed')),
  published_at TEXT,
  created_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX jobs_company ON jobs (company_id, status);

-- A candidate as known to one company. The same person can be a candidate at several companies.
CREATE TABLE candidates (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  user_id TEXT REFERENCES users (id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  headline TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX candidates_company ON candidates (company_id);
CREATE UNIQUE INDEX candidates_company_email ON candidates (company_id, email);

CREATE TABLE applications (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  job_id TEXT NOT NULL REFERENCES jobs (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  stage TEXT NOT NULL DEFAULT 'applied' CHECK (stage IN ('applied','screening','interview','offer','hired','rejected','withdrawn')),
  stage_changed_at TEXT NOT NULL,
  hired_start_date TEXT,
  source TEXT NOT NULL DEFAULT 'career_page',
  created_at TEXT NOT NULL,
  CHECK (stage <> 'hired' OR hired_start_date IS NOT NULL)
);
CREATE UNIQUE INDEX applications_job_candidate ON applications (job_id, candidate_id);
CREATE INDEX applications_company_job ON applications (company_id, job_id, stage);

CREATE TABLE cv_documents (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  storage_key TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX cv_documents_candidate ON cv_documents (company_id, candidate_id);

-- One statement on a CV, the unit that gets verified.
CREATE TABLE cv_lines (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  candidate_id TEXT NOT NULL REFERENCES candidates (id),
  kind TEXT NOT NULL CHECK (kind IN ('experience','education','language','certificate','other')),
  title TEXT NOT NULL,
  organisation TEXT NOT NULL DEFAULT '',
  period TEXT NOT NULL DEFAULT '',
  source_text TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'unchecked' CHECK (status IN ('unchecked','checking','waiting','verified','not_verified')),
  method TEXT NOT NULL DEFAULT '',
  checked_at TEXT,
  checked_by TEXT REFERENCES users (id),
  created_at TEXT NOT NULL
);
CREATE INDEX cv_lines_candidate ON cv_lines (company_id, candidate_id, position);

-- Append-only record of who did what. Required for personal data and AI actions.
CREATE TABLE audit_log (
  id TEXT PRIMARY KEY,
  at TEXT NOT NULL,
  actor_user_id TEXT,
  company_id TEXT,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id TEXT,
  detail TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX audit_company_at ON audit_log (company_id, at);

-- Outgoing email. Written in the same transaction as the action, sent by a background job.
CREATE TABLE email_outbox (
  id TEXT PRIMARY KEY,
  to_address TEXT NOT NULL,
  subject TEXT NOT NULL,
  body_text TEXT NOT NULL,
  created_at TEXT NOT NULL,
  sent_at TEXT
);
