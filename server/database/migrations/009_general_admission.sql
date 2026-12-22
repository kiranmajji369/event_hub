ALTER TABLE events ADD COLUMN seating_mode ENUM('general','reserved') NOT NULL DEFAULT 'general' AFTER seating_capacity;
ALTER TABLE ticket_hold_items ADD COLUMN ticket_type_id BIGINT UNSIGNED NULL AFTER seat_id;
ALTER TABLE ticket_hold_items ADD CONSTRAINT fk_hold_item_ticket_type FOREIGN KEY(ticket_type_id) REFERENCES ticket_types(id) ON DELETE SET NULL;
