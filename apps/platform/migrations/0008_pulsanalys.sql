-- PulsAnalys profiles as a paid option for every workspace, including Three Eyes' own.
-- PulsAnalys sets the prices; a Three Eyes super admin enters them here.
CREATE TABLE pulsanalys_prices (
  product TEXT PRIMARY KEY CHECK (product IN ('person','recruitment')),
  amount_minor INTEGER,
  currency TEXT NOT NULL DEFAULT 'SEK',
  updated_by TEXT REFERENCES users (id),
  updated_at TEXT
);
INSERT INTO pulsanalys_prices (product) VALUES ('person'), ('recruitment');
INSERT OR IGNORE INTO platform_config (key, value, updated_at) VALUES ('pulsanalys_contact', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));

ALTER TABLE company_settings ADD COLUMN pulsanalys INTEGER NOT NULL DEFAULT 0;

-- One order. The row stays for billing when the candidate is deleted; the person's data and the result do not.
CREATE TABLE pulsanalys_orders (
  id TEXT PRIMARY KEY,
  company_id TEXT NOT NULL REFERENCES companies (id),
  product TEXT NOT NULL CHECK (product IN ('person','recruitment')),
  candidate_id TEXT REFERENCES candidates (id),
  job_id TEXT REFERENCES jobs (id),
  subject TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'ordered' CHECK (status IN ('ordered','delivered','cancelled')),
  amount_minor INTEGER NOT NULL,
  currency TEXT NOT NULL,
  ordered_by TEXT REFERENCES users (id),
  ordered_at TEXT NOT NULL,
  result_key TEXT,
  result_filename TEXT,
  result_size INTEGER,
  delivered_by TEXT REFERENCES users (id),
  delivered_at TEXT,
  cancelled_at TEXT,
  billed_at TEXT
);
CREATE INDEX pulsanalys_orders_company ON pulsanalys_orders (company_id, ordered_at);
CREATE INDEX pulsanalys_orders_candidate ON pulsanalys_orders (company_id, candidate_id);
CREATE INDEX pulsanalys_orders_job ON pulsanalys_orders (company_id, job_id);
