-- Demo data for local development only. Never run against production.
-- Every person, company and school here is fictional. Emails use the reserved example.com domain.
-- Sign in locally as demo.admin@example.com (the dev sign-in page shows the link).

INSERT INTO companies (id, name, org_number, country, status, trial_ends_at, created_at) VALUES
  ('co_demo', 'Lindqvist Byggteknik AB', '559900-0001', 'SE', 'trial', '2027-03-01T00:00:00.000Z', '2026-12-01T08:00:00.000Z');

INSERT INTO users (id, email, name, created_at) VALUES
  ('us_admin', 'demo.admin@example.com', 'Maja Ekdahl', '2026-12-01T08:00:00.000Z'),
  ('us_hm', 'demo.manager@example.com', 'Oskar Wennberg', '2026-12-01T08:05:00.000Z');

INSERT INTO memberships (user_id, company_id, role, created_at) VALUES
  ('us_admin', 'co_demo', 'admin', '2026-12-01T08:00:00.000Z'),
  ('us_hm', 'co_demo', 'hiring_manager', '2026-12-01T08:05:00.000Z');

INSERT INTO jobs (id, company_id, title, location, employment_type, work_mode, description, salary_min, salary_max, salary_currency, salary_period, closes_on, status, published_at, created_by, created_at, updated_at) VALUES
  ('jb_pm', 'co_demo', 'Project manager, civil works', 'Uppsala', 'full_time', 'hybrid', 'Lead civil works projects from tender to handover.', 52000, 62000, 'SEK', 'month', '2027-01-15', 'published', '2026-12-01T09:00:00.000Z', 'us_admin', '2026-12-01T08:30:00.000Z', '2026-12-01T09:00:00.000Z'),
  ('jb_est', 'co_demo', 'Cost estimator', 'Västerås', 'full_time', 'on_site', 'Prepare cost estimates for tenders.', NULL, NULL, NULL, NULL, NULL, 'draft', NULL, 'us_admin', '2026-12-02T10:00:00.000Z', '2026-12-02T10:00:00.000Z');

INSERT INTO candidates (id, company_id, name, email, headline, location, created_at) VALUES
  ('cd_1', 'co_demo', 'Elin Sandgren', 'elin.sandgren@example.com', 'Site manager, 9 years', 'Uppsala', '2026-12-01T11:00:00.000Z'),
  ('cd_2', 'co_demo', 'Tomas Kivelä', 'tomas.kivela@example.com', 'Project engineer', 'Stockholm', '2026-12-01T12:00:00.000Z'),
  ('cd_3', 'co_demo', 'Agnieszka Wróbel', 'agnieszka.wrobel@example.com', 'Construction project manager', 'Uppsala', '2026-12-02T09:00:00.000Z');

INSERT INTO applications (id, company_id, job_id, candidate_id, stage, stage_changed_at, source, created_at) VALUES
  ('ap_1', 'co_demo', 'jb_pm', 'cd_1', 'interview', '2026-12-02T14:00:00.000Z', 'career_page', '2026-12-01T11:00:00.000Z'),
  ('ap_2', 'co_demo', 'jb_pm', 'cd_2', 'screening', '2026-12-02T08:00:00.000Z', 'career_page', '2026-12-01T12:00:00.000Z'),
  ('ap_3', 'co_demo', 'jb_pm', 'cd_3', 'applied', '2026-12-02T09:00:00.000Z', 'referral', '2026-12-02T09:00:00.000Z');

INSERT INTO cv_lines (id, company_id, candidate_id, kind, title, organisation, period, position, status, method, checked_at, created_at) VALUES
  ('cl_1', 'co_demo', 'cd_1', 'experience', 'Site manager', 'Norrström Bygg AB', '2019 to present', 0, 'verified', 'Confirmed by employer HR', '2026-12-02T13:00:00.000Z', '2026-12-01T11:00:00.000Z'),
  ('cl_2', 'co_demo', 'cd_1', 'experience', 'Supervisor', 'Fyrisvägen Entreprenad AB', '2015 to 2019', 1, 'waiting', '', NULL, '2026-12-01T11:00:00.000Z'),
  ('cl_3', 'co_demo', 'cd_1', 'education', 'MSc Civil Engineering', 'Mälardalen Institute of Technology', '2010 to 2015', 2, 'verified', 'Checked against the degree register', '2026-12-02T13:30:00.000Z', '2026-12-01T11:00:00.000Z'),
  ('cl_4', 'co_demo', 'cd_1', 'language', 'English, fluent', '', '', 3, 'unchecked', '', NULL, '2026-12-01T11:00:00.000Z');
