CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  meeting_type TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  date_key TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  attendee_name TEXT NOT NULL,
  attendee_email TEXT NOT NULL,
  attendee_phone TEXT,
  notes TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT 'Google Meet / Video Call',
  google_event_id TEXT,
  google_meet_link TEXT,
  status TEXT NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Confirmed', 'Cancelled')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_bookings_date_slot ON bookings(date_key, time_slot, status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);
