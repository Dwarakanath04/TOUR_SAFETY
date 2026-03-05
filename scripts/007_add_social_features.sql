-- Create report_likes table if it doesn't exist
CREATE TABLE IF NOT EXISTS report_likes (
  id SERIAL PRIMARY KEY,
  report_id INTEGER NOT NULL REFERENCES community_reports(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(report_id, user_id)
);

-- Add index for faster lookups
CREATE INDEX IF NOT EXISTS idx_report_likes_report_id ON report_likes(report_id);
CREATE INDEX IF NOT EXISTS idx_report_likes_user_id ON report_likes(user_id);
