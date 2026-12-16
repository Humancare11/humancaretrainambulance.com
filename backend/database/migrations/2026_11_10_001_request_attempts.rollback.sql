-- Rollback for migration 001. Only removes the throttling table (no blog/admin data is affected).
-- WARNING: after rollback the login/contact endpoints fail closed until the table exists again
-- or the previous application version is restored.
DROP TABLE IF EXISTS request_attempts;
