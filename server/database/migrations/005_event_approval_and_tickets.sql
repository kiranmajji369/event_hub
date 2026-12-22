ALTER TABLE events MODIFY status ENUM('draft','pending','approved','published','rejected','cancelled') DEFAULT 'draft';
ALTER TABLE events ADD COLUMN seating_capacity INT NULL AFTER price;

