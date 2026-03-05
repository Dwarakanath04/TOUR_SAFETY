-- Add user_name column and user_id to scam reports for better display and ownership tracking

-- First, add user_name column to scam_reports if it doesn't exist
ALTER TABLE scam_reports ADD COLUMN IF NOT EXISTS user_name VARCHAR(255);

-- Update existing scam reports with dummy user names and user_ids
UPDATE scam_reports SET user_name = 'Michael Chen', user_id = 1 WHERE location = 'Times Square';
UPDATE scam_reports SET user_name = 'Sophie Laurent', user_id = 2 WHERE location = 'Eiffel Tower';
UPDATE scam_reports SET user_name = 'Carlos Rodriguez', user_id = 3 WHERE location = 'Venice Beach';
UPDATE scam_reports SET user_name = 'Elena Rossi', user_id = 4 WHERE location = 'Colosseum';
UPDATE scam_reports SET user_name = 'Yuki Tanaka', user_id = 5 WHERE location = 'Shibuya Crossing';
UPDATE scam_reports SET user_name = 'Pedro Santos', user_id = 6 WHERE location = 'Copacabana Beach';

-- Add more dummy scam reports with user information
INSERT INTO scam_reports (location, city, country, latitude, longitude, scam_type, severity, description, report_count, user_name, user_id) VALUES
('Grand Bazaar', 'Istanbul', 'Turkey', 41.0108, 28.9680, 'Fake Merchandise', 'medium', 'Many shops selling counterfeit designer goods at inflated prices', 56, 'Ayşe Demir', 7),
('Khan el-Khalili', 'Cairo', 'Egypt', 30.0478, 31.2625, 'Aggressive Vendors', 'low', 'Very pushy vendors who follow tourists and pressure them to buy', 34, 'Omar Hassan', 8),
('Pike Place Market', 'Seattle', 'United States', 47.6097, -122.3425, 'Parking Scam', 'medium', 'Fake parking attendants collecting money from tourists', 28, 'Jennifer Brown', 9),
('La Boca', 'Buenos Aires', 'Argentina', -34.6345, -58.3632, 'Tango Show Scam', 'medium', 'Overpriced tango shows with poor quality performances', 41, 'Diego Fernández', 10),
('Temple Bar', 'Dublin', 'Ireland', 53.3456, -6.2639, 'Drink Price Scam', 'low', 'Some pubs charge tourists much higher prices than locals', 19, 'Patrick O\'Brien', 11),
('Marina Bay', 'Singapore', 'Singapore', 1.2839, 103.8607, 'Money Exchange', 'high', 'Unlicensed money changers offering terrible rates and fake bills', 73, 'Wei Lin', 12),
('Myeongdong', 'Seoul', 'South Korea', 37.5636, 126.9834, 'Street Food Scam', 'low', 'Some vendors charge foreigners double the local price', 25, 'Ji-hoon Park', 13),
('Camden Market', 'London', 'United Kingdom', 51.5413, -0.1460, 'ATM Fee Scam', 'medium', 'ATMs charging hidden fees up to £5 per withdrawal', 38, 'Emma Wilson', 14),
('Waikiki Beach', 'Honolulu', 'United States', 21.2793, -157.8293, 'Timeshare Scam', 'high', 'Aggressive timeshare salespeople offering fake discounts', 92, 'Keanu Nakamura', 15);

-- Update community_reports to ensure they have user_id as well
UPDATE community_reports SET user_id = 1 WHERE user_name = 'Sarah M.';
UPDATE community_reports SET user_id = 2 WHERE user_name = 'John D.';
UPDATE community_reports SET user_id = 3 WHERE user_name = 'Maria G.';
UPDATE community_reports SET user_id = 4 WHERE user_name = 'Ahmed K.';
UPDATE community_reports SET user_id = 5 WHERE user_name = 'Lisa T.';
UPDATE community_reports SET user_id = 6 WHERE user_name = 'David R.';
