ALTER TABLE bookings MODIFY status ENUM('pending','pending_payment','confirmed','cancelled','refunded') DEFAULT 'pending';
ALTER TABLE bookings ADD COLUMN merchant_order_id VARCHAR(80) NULL AFTER booking_code;
ALTER TABLE bookings ADD COLUMN payment_provider VARCHAR(30) NULL AFTER merchant_order_id;
ALTER TABLE bookings ADD COLUMN payment_status VARCHAR(30) NULL AFTER payment_provider;
ALTER TABLE bookings ADD COLUMN payment_checkout_url VARCHAR(1000) NULL AFTER payment_status;
ALTER TABLE bookings ADD COLUMN paid_at DATETIME NULL AFTER payment_checkout_url;
ALTER TABLE bookings ADD COLUMN hold_reference VARCHAR(40) NULL AFTER paid_at;
ALTER TABLE bookings ADD UNIQUE KEY unique_booking_merchant_order (merchant_order_id);
