ALTER TABLE organizers ADD COLUMN phone VARCHAR(40) NULL AFTER name;
ALTER TABLE organizers ADD COLUMN website VARCHAR(255) NULL AFTER phone;
ALTER TABLE organizers ADD COLUMN experience TEXT NULL AFTER website;
ALTER TABLE organizers ADD COLUMN application_note TEXT NULL AFTER experience;
