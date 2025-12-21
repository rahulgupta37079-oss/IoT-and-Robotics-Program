-- Migration: Create demo_bookings table for K-12 Labs
-- Description: Stores demo booking requests with school details and meeting information

CREATE TABLE IF NOT EXISTS demo_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    demo_id TEXT UNIQUE NOT NULL,
    
    -- School Information
    school_name TEXT NOT NULL,
    board TEXT NOT NULL,
    student_strength TEXT NOT NULL,
    
    -- Contact Information
    contact_person TEXT NOT NULL,
    designation TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    location TEXT NOT NULL,
    
    -- Demo Details
    interested_labs TEXT,
    notes TEXT,
    demo_date TEXT NOT NULL,
    demo_time TEXT NOT NULL,
    
    -- Meeting Information
    meet_link TEXT NOT NULL,
    
    -- Status & Tracking
    status TEXT DEFAULT 'scheduled', -- scheduled, completed, cancelled, rescheduled
    notification_sent INTEGER DEFAULT 0, -- 0 = not sent, 1 = sent
    
    -- Timestamps
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_demo_bookings_email ON demo_bookings(email);
CREATE INDEX IF NOT EXISTS idx_demo_bookings_status ON demo_bookings(status);
CREATE INDEX IF NOT EXISTS idx_demo_bookings_demo_date ON demo_bookings(demo_date);
CREATE INDEX IF NOT EXISTS idx_demo_bookings_created_at ON demo_bookings(created_at);
CREATE INDEX IF NOT EXISTS idx_demo_bookings_demo_id ON demo_bookings(demo_id);

-- Create trigger to update updated_at timestamp
CREATE TRIGGER IF NOT EXISTS update_demo_bookings_timestamp 
AFTER UPDATE ON demo_bookings
BEGIN
    UPDATE demo_bookings SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;
