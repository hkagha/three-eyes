-- People and access: a recruiter role, job teams, email invitations, and an option to limit
-- a CV checker to the cases assigned to them.

-- Memberships gain the 'recruiter' role. SQLite can't change a CHECK in place, so the table is rebuilt.
CREATE TABLE memberships_new (
  user_id TEXT NOT NULL REFERENCES users (id),
  company_id TEXT NOT NULL REFERENCES companies (id),
  role TEXT NOT NULL CHECK (role IN ('admin','hr','recruiter','hiring_manager')),
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, company_id)
);
INSERT INTO memberships_new (user_id, company_id, role, created_at) SELECT user_id, company_id, role, created_at FROM memberships;
DROP TABLE memberships;
ALTER TABLE memberships_new RENAME TO memberships;
CREATE INDEX memberships_company ON memberships (company_id);

-- Who works on a job. Recruiters and hiring managers see only the jobs they are on.
CREATE TABLE job_members (
  job_id TEXT NOT NULL REFERENCES jobs (id),
  company_id TEXT NOT NULL REFERENCES companies (id),
  user_id TEXT NOT NULL REFERENCES users (id),
  added_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  PRIMARY KEY (job_id, user_id)
);
CREATE INDEX job_members_user ON job_members (user_id, company_id);

-- An invitation to a company workspace (optionally one job) or to the Three Eyes staff.
CREATE TABLE invitations (
  id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  company_id TEXT REFERENCES companies (id),
  role TEXT CHECK (role IN ('admin','hr','recruiter','hiring_manager')),
  job_id TEXT REFERENCES jobs (id),
  staff_role TEXT CHECK (staff_role IN ('verifier','super_admin')),
  invited_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  accepted_at TEXT,
  revoked_at TEXT,
  CHECK ((company_id IS NOT NULL AND role IS NOT NULL AND staff_role IS NULL) OR (company_id IS NULL AND role IS NULL AND staff_role IS NOT NULL))
);
CREATE INDEX invitations_company ON invitations (company_id, accepted_at);

ALTER TABLE staff ADD COLUMN case_scope TEXT NOT NULL DEFAULT 'all' CHECK (case_scope IN ('all','assigned'));
