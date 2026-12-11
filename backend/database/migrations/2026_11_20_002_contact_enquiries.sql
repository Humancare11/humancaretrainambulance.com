-- Contact enquiry storage for the public contact form and authenticated admin CMS.
-- Safe for repeat application. Back up the database before production migrations.

CREATE TABLE IF NOT EXISTS contact_enquiries (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    service VARCHAR(40) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'contacted', 'in_progress', 'resolved', 'closed') NOT NULL DEFAULT 'new',
    email_status ENUM('pending', 'sent', 'failed') NOT NULL DEFAULT 'pending',
    admin_notes TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_contact_status_created (status, created_at),
    KEY idx_contact_created (created_at),
    KEY idx_contact_email (email),
    KEY idx_contact_phone (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
