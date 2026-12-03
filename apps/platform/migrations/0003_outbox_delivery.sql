-- Delivery tracking for outgoing email, so failed sends are retried and visible.
ALTER TABLE email_outbox ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE email_outbox ADD COLUMN last_error TEXT;
ALTER TABLE email_outbox ADD COLUMN provider_id TEXT;
CREATE INDEX email_outbox_pending ON email_outbox (sent_at, created_at);
