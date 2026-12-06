CREATE DATABASE IF NOT EXISTS bantuin_bindala
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE bantuin_bindala;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  google_sub VARCHAR(128) NOT NULL,
  email VARCHAR(254) NOT NULL,
  name VARCHAR(150) NOT NULL,
  avatar_url TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_google_sub (google_sub),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_code VARCHAR(32) NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  service_name VARCHAR(160) NOT NULL,
  package_name VARCHAR(160) NULL,
  notes TEXT NULL,
  amount DECIMAL(14, 2) NOT NULL,
  status ENUM(
    'PENDING_PAYMENT',
    'QRIS_EXPIRED',
    'WAITING_VERIFICATION',
    'IN_PROGRESS',
    'COMPLETED',
    'CANCELLED'
  ) NOT NULL DEFAULT 'PENDING_PAYMENT',
  qris_expires_at DATETIME NULL,
  qris_cooldown_until DATETIME NULL,
  payment_confirmed_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_orders_order_code (order_code),
  KEY idx_orders_user_created (user_id, created_at),
  KEY idx_orders_user_status (user_id, status),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS qris_sessions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  shown_at DATETIME NOT NULL,
  expires_at DATETIME NOT NULL,
  cooldown_until DATETIME NOT NULL,
  ip_address VARCHAR(45) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_qris_sessions_order_shown (order_id, shown_at),
  CONSTRAINT fk_qris_sessions_order FOREIGN KEY (order_id) REFERENCES orders (id),
  CONSTRAINT fk_qris_sessions_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB;

ALTER TABLE orders
  ADD COLUMN admin_note TEXT NULL AFTER payment_confirmed_at,
  ADD COLUMN verified_by VARCHAR(150) NULL AFTER admin_note,
  ADD COLUMN verified_at DATETIME NULL AFTER verified_by;
