CREATE DATABASE IF NOT EXISTS codex_chat
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE codex_chat;

CREATE TABLE IF NOT EXISTS messages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_created_at (created_at)
);

INSERT INTO messages (username, content)
VALUES ('System', 'Welcome to CODEX Chat 🚀')
ON DUPLICATE KEY UPDATE content = VALUES(content);
