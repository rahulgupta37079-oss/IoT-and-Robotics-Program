-- Shopping Cart Table
CREATE TABLE IF NOT EXISTS shopping_cart (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  course_type TEXT NOT NULL,
  course_name TEXT NOT NULL,
  price INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_cart_session ON shopping_cart(session_id);
CREATE INDEX IF NOT EXISTS idx_cart_expires ON shopping_cart(expires_at);

-- Coupon Codes Table
CREATE TABLE IF NOT EXISTS coupon_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  discount_percentage INTEGER NOT NULL,
  discount_type TEXT DEFAULT 'percentage', -- 'percentage' or 'fixed'
  max_uses INTEGER,
  current_uses INTEGER DEFAULT 0,
  valid_from DATETIME DEFAULT CURRENT_TIMESTAMP,
  valid_until DATETIME,
  min_purchase_amount INTEGER,
  applicable_courses TEXT, -- JSON array of course types
  is_active INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_coupon_code ON coupon_codes(code);
CREATE INDEX IF NOT EXISTS idx_coupon_active ON coupon_codes(is_active);

-- Coupon Usage Tracking
CREATE TABLE IF NOT EXISTS coupon_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  coupon_id INTEGER NOT NULL,
  enrollment_id INTEGER,
  payment_id INTEGER,
  discount_amount INTEGER NOT NULL,
  used_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (coupon_id) REFERENCES coupon_codes(id),
  FOREIGN KEY (enrollment_id) REFERENCES enrollments(id),
  FOREIGN KEY (payment_id) REFERENCES payment_transactions(id)
);

CREATE INDEX IF NOT EXISTS idx_usage_coupon ON coupon_usage(coupon_id);
CREATE INDEX IF NOT EXISTS idx_usage_enrollment ON coupon_usage(enrollment_id);

-- Add discount fields to payment_transactions
ALTER TABLE payment_transactions ADD COLUMN coupon_code TEXT;
ALTER TABLE payment_transactions ADD COLUMN discount_amount INTEGER DEFAULT 0;
ALTER TABLE payment_transactions ADD COLUMN original_amount INTEGER;

-- Insert default 15% discount coupon (30 minutes validity)
INSERT OR IGNORE INTO coupon_codes 
(code, discount_percentage, discount_type, max_uses, valid_from, valid_until, min_purchase_amount, applicable_courses, is_active)
VALUES 
('WELCOME15', 15, 'percentage', NULL, datetime('now'), datetime('now', '+30 days'), 0, '["premium", "learning-only"]', 1);

-- Insert other promotional coupons
INSERT OR IGNORE INTO coupon_codes 
(code, discount_percentage, discount_type, max_uses, valid_from, valid_until, min_purchase_amount, applicable_courses, is_active)
VALUES 
('EARLYBIRD20', 20, 'percentage', 50, datetime('now'), datetime('now', '+7 days'), 10000, '["premium"]', 1);

INSERT OR IGNORE INTO coupon_codes 
(code, discount_percentage, discount_type, max_uses, valid_from, valid_until, min_purchase_amount, applicable_courses, is_active)
VALUES 
('NEWYEAR2026', 25, 'percentage', 100, datetime('now'), datetime('2026-01-31'), 0, '["premium", "learning-only"]', 1);
