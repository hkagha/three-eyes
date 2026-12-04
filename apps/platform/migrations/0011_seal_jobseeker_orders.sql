-- CV seal, jobseeker side: ordering online, and the jobseeker's answer to the draft report.
-- During the pilot the seal is free, so orders skip payment; `payment` records how an order was
-- settled so paid orders can be told apart once checkout is added.

ALTER TABLE seal_orders ADD COLUMN payment TEXT NOT NULL DEFAULT 'none' CHECK (payment IN ('none','pilot_free','paid'));
-- Set when the jobseeker accepts the draft. Cleared whenever the case goes back to checking.
ALTER TABLE seal_orders ADD COLUMN draft_accepted_at TEXT;
-- Consent to immediate start (Directive 2011/83/EU Art. 16(m)): when it was given, and the exact text.
ALTER TABLE seal_orders ADD COLUMN start_consent_at TEXT;
ALTER TABLE seal_orders ADD COLUMN start_consent_text TEXT;

-- A line the jobseeker removed from their CV at draft review. It is left out of the report.
ALTER TABLE seal_lines ADD COLUMN removed_at TEXT;

-- What the jobseeker asked for at draft review: correct a line (the verifiers check it again)
-- or remove it from the CV.
CREATE TABLE seal_draft_requests (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES seal_orders (id),
  line_id TEXT NOT NULL REFERENCES seal_lines (id),
  kind TEXT NOT NULL CHECK (kind IN ('correct','remove')),
  message TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX seal_draft_requests_order ON seal_draft_requests (order_id, created_at);
