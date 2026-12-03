-- Three Eyes' own recruitment workspace is a company like any other, marked internal:
-- no trial, no billing. Customer companies are 'customer'.
ALTER TABLE companies ADD COLUMN kind TEXT NOT NULL DEFAULT 'customer' CHECK (kind IN ('customer','internal'));
