-- Visitor Analytics Table
CREATE TABLE IF NOT EXISTS visitor_analytics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_address TEXT,
  country TEXT,
  city TEXT,
  region TEXT,
  timezone TEXT,
  user_agent TEXT,
  page_url TEXT,
  referrer TEXT,
  visit_timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for analytics queries
CREATE INDEX IF NOT EXISTS idx_visitor_timestamp ON visitor_analytics(visit_timestamp);
CREATE INDEX IF NOT EXISTS idx_visitor_country ON visitor_analytics(country);
CREATE INDEX IF NOT EXISTS idx_visitor_page ON visitor_analytics(page_url);

-- Admin Users Table (for authentication)
CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  email TEXT,
  full_name TEXT,
  role TEXT DEFAULT 'admin',
  last_login DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create default admin user (password: PassionBots2026!)
-- Note: In production, hash this properly with bcrypt
INSERT OR IGNORE INTO admin_users (username, password_hash, email, full_name) 
VALUES ('admin', '$2a$10$rQZ3Qr5Z8X9wYqYqYqYqYuYqYqYqYqYqYqYqYqYqYqYqYqYqYqYqY', 'admin@passionbots.in', 'Admin User');

-- Student Portal Users Table
CREATE TABLE IF NOT EXISTS student_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  enrollment_id INTEGER,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  course_type TEXT,
  enrollment_date DATE,
  progress_percentage INTEGER DEFAULT 0,
  last_login DATETIME,
  status TEXT DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (enrollment_id) REFERENCES enrollments(id)
);

CREATE INDEX IF NOT EXISTS idx_student_email ON student_users(email);
CREATE INDEX IF NOT EXISTS idx_student_enrollment ON student_users(enrollment_id);

-- Course Progress Tracking
CREATE TABLE IF NOT EXISTS course_progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  course_name TEXT NOT NULL,
  module_name TEXT NOT NULL,
  module_number INTEGER,
  status TEXT DEFAULT 'not_started', -- 'not_started', 'in_progress', 'completed'
  completion_percentage INTEGER DEFAULT 0,
  time_spent_minutes INTEGER DEFAULT 0,
  last_accessed DATETIME,
  completed_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES student_users(id)
);

CREATE INDEX IF NOT EXISTS idx_progress_student ON course_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_progress_course ON course_progress(course_name);

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  author TEXT,
  category TEXT,
  tags TEXT, -- JSON array stored as text
  featured_image TEXT,
  status TEXT DEFAULT 'draft', -- 'draft', 'published', 'archived'
  views INTEGER DEFAULT 0,
  published_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_blog_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_published ON blog_posts(published_at);

-- Email Notifications Log
CREATE TABLE IF NOT EXISTS email_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  recipient_email TEXT NOT NULL,
  recipient_name TEXT,
  subject TEXT NOT NULL,
  body TEXT,
  template_type TEXT, -- 'enrollment_confirmation', 'welcome', 'admin_notification'
  status TEXT DEFAULT 'pending', -- 'pending', 'sent', 'failed'
  error_message TEXT,
  sent_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_email_status ON email_log(status);
CREATE INDEX IF NOT EXISTS idx_email_recipient ON email_log(recipient_email);

-- Payment Transactions Table
CREATE TABLE IF NOT EXISTS payment_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  enrollment_id INTEGER,
  razorpay_order_id TEXT UNIQUE,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  amount INTEGER NOT NULL, -- Amount in paise (₹14,999 = 1499900 paise)
  currency TEXT DEFAULT 'INR',
  status TEXT DEFAULT 'created', -- 'created', 'pending', 'captured', 'failed', 'refunded'
  payment_method TEXT,
  email TEXT,
  phone TEXT,
  description TEXT,
  notes TEXT, -- JSON stored as text
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (enrollment_id) REFERENCES enrollments(id)
);

CREATE INDEX IF NOT EXISTS idx_payment_order_id ON payment_transactions(razorpay_order_id);
CREATE INDEX IF NOT EXISTS idx_payment_status ON payment_transactions(status);
CREATE INDEX IF NOT EXISTS idx_payment_enrollment ON payment_transactions(enrollment_id);

-- Page Views Analytics (aggregated)
CREATE TABLE IF NOT EXISTS page_views (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  page_url TEXT NOT NULL,
  view_count INTEGER DEFAULT 1,
  unique_visitors INTEGER DEFAULT 1,
  date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(page_url, date)
);

CREATE INDEX IF NOT EXISTS idx_pageviews_url ON page_views(page_url);
CREATE INDEX IF NOT EXISTS idx_pageviews_date ON page_views(date);

-- Support Chat Messages (for live chat history)
CREATE TABLE IF NOT EXISTS chat_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  sender_type TEXT NOT NULL, -- 'visitor', 'admin'
  sender_name TEXT,
  sender_email TEXT,
  message TEXT NOT NULL,
  is_read INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_chat_session ON chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_timestamp ON chat_messages(created_at);
