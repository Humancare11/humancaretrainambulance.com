-- Migration 001: request_attempts (login + contact-form throttling)
-- Additive and backward compatible: creates ONE new table, touches nothing else.
-- Run once as a privileged DB user (the application user only needs SELECT/INSERT/DELETE on it):
--   mysql -u PRIVILEGED_USER -p DATABASE_NAME < backend/database/migrations/2026_11_10_001_request_attempts.sql
-- Rollback: 2026_11_10_001_request_attempts.rollback.sql

CREATE TABLE IF NOT EXISTS request_attempts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    scope VARCHAR(20) NOT NULL,              -- 'login' | 'contact' | 'contact_dup'
    ip_hash CHAR(64) NOT NULL,               -- sha256 of the client IP (no raw IPs stored)
    subject_hash CHAR(64) NULL,              -- sha256 of the e-mail / payload the attempt was about
    success TINYINT(1) NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_attempts_ip (scope, ip_hash, created_at),
    KEY idx_attempts_subject (scope, subject_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
