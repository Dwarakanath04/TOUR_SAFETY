-- Create tables for TourSafe application

-- Scam Reports Table
CREATE TABLE IF NOT EXISTS scam_reports (
  id SERIAL PRIMARY KEY,
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  scam_type VARCHAR(100) NOT NULL,
  severity VARCHAR(20) NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  description TEXT NOT NULL,
  report_count INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Community Reports Table
CREATE TABLE IF NOT EXISTS community_reports (
  id SERIAL PRIMARY KEY,
  user_name VARCHAR(100) NOT NULL,
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Scam Alert', 'Warning', 'Safety Tip', 'Good Experience')),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  comment_count INTEGER DEFAULT 0,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Emergency Contacts Table
CREATE TABLE IF NOT EXISTS emergency_contacts (
  id SERIAL PRIMARY KEY,
  country VARCHAR(100) NOT NULL UNIQUE,
  police VARCHAR(20) NOT NULL,
  ambulance VARCHAR(20) NOT NULL,
  fire VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Emergency Contacts Table
CREATE TABLE IF NOT EXISTS user_emergency_contacts (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) NOT NULL,
  contact_name VARCHAR(100) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  relationship VARCHAR(50),
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SOS Alerts Table
CREATE TABLE IF NOT EXISTS sos_alerts (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  status VARCHAR(20) NOT NULL CHECK (status IN ('active', 'resolved', 'cancelled')),
  activated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- City Fare Rates Table
CREATE TABLE IF NOT EXISTS city_fare_rates (
  id SERIAL PRIMARY KEY,
  city VARCHAR(100) NOT NULL UNIQUE,
  country VARCHAR(100) NOT NULL,
  base_fare DECIMAL(10, 2) NOT NULL,
  per_km_rate DECIMAL(10, 2) NOT NULL,
  per_min_rate DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Comments Table
CREATE TABLE IF NOT EXISTS comments (
  id SERIAL PRIMARY KEY,
  report_id INTEGER NOT NULL,
  report_type VARCHAR(20) NOT NULL CHECK (report_type IN ('scam', 'community')),
  user_name VARCHAR(100) NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_scam_reports_location ON scam_reports(city, country);
CREATE INDEX IF NOT EXISTS idx_scam_reports_severity ON scam_reports(severity);
CREATE INDEX IF NOT EXISTS idx_community_reports_location ON community_reports(city, country);
CREATE INDEX IF NOT EXISTS idx_community_reports_category ON community_reports(category);
CREATE INDEX IF NOT EXISTS idx_community_reports_created ON community_reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sos_alerts_user ON sos_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_sos_alerts_status ON sos_alerts(status);
CREATE INDEX IF NOT EXISTS idx_comments_report ON comments(report_id, report_type);
