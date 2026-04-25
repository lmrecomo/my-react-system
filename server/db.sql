-- Run this in phpMyAdmin or MySQL CLI
CREATE DATABASE IF NOT EXISTS dentacare;
USE dentacare;

CREATE TABLE IF NOT EXISTS appointments (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  phone      VARCHAR(20)  NOT NULL,
  email      VARCHAR(100),
  doctor     VARCHAR(100) NOT NULL,
  service    VARCHAR(100) NOT NULL,
  date       DATE         NOT NULL,
  time       VARCHAR(20)  NOT NULL,
  notes      TEXT,
  status     ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data
INSERT INTO appointments (name, phone, email, doctor, service, date, time, status) VALUES
('Maria Santos',   '09171234567', 'maria@email.com', 'Dr. Reyes',  'Cleaning',  '2026-04-22', '9:30 AM',  'confirmed'),
('Juan dela Cruz', '09281234567', '',                'Dr. Santos', 'X-Ray',     '2026-04-24', '11:00 AM', 'pending'),
('Ana Gonzales',   '09091234567', 'ana@email.com',   'Dr. Cruz',   'Whitening', '2026-04-25', '2:30 PM',  'confirmed');
