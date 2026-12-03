-- CV seal (service one): the jobseeker's order, the verifier's work per CV line, the issued
-- report and its access code, and employers who view it. Three Eyes is the controller of
-- this data; no customer company can read it unless the jobseeker shares the code.

CREATE TABLE seal_orders (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users (id),
  status TEXT NOT NULL DEFAULT 'awaiting_payment' CHECK (status IN ('awaiting_payment','ai_check','waiting_jobseeker','human_checks','draft_review','issued','revoked')),
  price_minor INTEGER NOT NULL,
  currency TEXT NOT NULL,
  paid_at TEXT,
  cv_storage_key TEXT NOT NULL,
  cv_filename TEXT NOT NULL,
  cv_mime_type TEXT NOT NULL,
  cv_size_bytes INTEGER NOT NULL,
  cv_language TEXT NOT NULL DEFAULT 'en',
  assigned_to TEXT REFERENCES users (id),
  -- 10 working days from the jobseeker's last answer. Null while the clock is paused.
  due_on TEXT,
  report_number TEXT,
  issued_at TEXT,
  expires_at TEXT,
  issued_by TEXT REFERENCES users (id),
  revoked_at TEXT,
  revoked_reason TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (status <> 'issued' OR (report_number IS NOT NULL AND issued_at IS NOT NULL AND expires_at IS NOT NULL))
);
CREATE INDEX seal_orders_user ON seal_orders (user_id);
CREATE INDEX seal_orders_queue ON seal_orders (status, due_on);
CREATE UNIQUE INDEX seal_orders_report_number ON seal_orders (report_number);

-- One statement on the CV. The report shows only Verified or Not verified.
CREATE TABLE seal_lines (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  position INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('experience','education','language','certificate','other')),
  title TEXT NOT NULL,
  organisation TEXT NOT NULL DEFAULT '',
  period TEXT NOT NULL DEFAULT '',
  source_text TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'unchecked' CHECK (status IN ('unchecked','verified','not_verified')),
  method TEXT NOT NULL DEFAULT '' CHECK (method IN ('','registry','document','call','email')),
  finding TEXT NOT NULL DEFAULT '',
  checked_at TEXT,
  checked_by TEXT REFERENCES users (id),
  -- Four-eyes: a Verified based only on a phone call needs a second verifier before issue.
  needs_second INTEGER NOT NULL DEFAULT 0,
  approved_by TEXT REFERENCES users (id),
  approved_at TEXT,
  created_at TEXT NOT NULL,
  CHECK (approved_by IS NULL OR approved_by <> checked_by)
);
CREATE INDEX seal_lines_order ON seal_lines (order_id, position);

-- Every call or email a verifier makes. Written notes only, no recordings.
CREATE TABLE seal_contacts (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  line_id TEXT NOT NULL REFERENCES seal_lines (id),
  contacted_on TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('call','email')),
  organisation TEXT NOT NULL,
  contact_role TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('confirmed','contradicted','no_answer','declined')),
  summary TEXT NOT NULL DEFAULT '',
  -- Name and details are shown to employers only if the contact agreed when contacted.
  consent_to_show INTEGER NOT NULL DEFAULT 0,
  contact_name TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  logged_by TEXT NOT NULL REFERENCES users (id),
  created_at TEXT NOT NULL
);
CREATE INDEX seal_contacts_line ON seal_contacts (line_id);

-- The code a jobseeker shares with employers. One active code per order at a time.
CREATE TABLE report_codes (
  code TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  created_at TEXT NOT NULL,
  deactivated_at TEXT
);
CREATE INDEX report_codes_order ON report_codes (order_id, created_at);

-- People at employers who look up reports. Registered once, after signing in with a work email.
CREATE TABLE employer_viewers (
  user_id TEXT PRIMARY KEY REFERENCES users (id),
  company_name TEXT NOT NULL,
  org_number TEXT NOT NULL,
  country TEXT NOT NULL CHECK (country IN ('SE','FI','NO','DK','EE','LV','LT','PL')),
  hiring_for TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE report_views (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  code TEXT NOT NULL,
  viewer_user_id TEXT NOT NULL REFERENCES users (id),
  company_name TEXT NOT NULL,
  hiring_for TEXT NOT NULL,
  viewed_at TEXT NOT NULL
);
CREATE INDEX report_views_order ON report_views (order_id, viewed_at);
