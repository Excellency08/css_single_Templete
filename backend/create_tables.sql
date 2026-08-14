-- Create the database and consultation_requests table for Node.js backend
CREATE DATABASE IF NOT EXISTS `css_website` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `css_website`;

CREATE TABLE IF NOT EXISTS `consultation_requests` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `company` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100) NOT NULL,
  `industry` VARCHAR(100) NOT NULL,
  `topic` VARCHAR(100) NOT NULL,
  `timeline` VARCHAR(100) NOT NULL,
  `employees` VARCHAR(50) NOT NULL,
  `message` TEXT NOT NULL,
  `urgent` TINYINT(1) NOT NULL DEFAULT 0,
  `priority` VARCHAR(20) NOT NULL DEFAULT 'NORMAL',
  `status` VARCHAR(50) NOT NULL DEFAULT 'pending',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX (`email`),
  INDEX (`priority`),
  INDEX (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
