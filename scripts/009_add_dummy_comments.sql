-- Add dummy comments to community reports
-- Using the 'comment' column and 'report_type' to match the actual database schema

-- Comments for Sarah M.'s report about Fake Police Officers at Las Ramblas
INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Michael R.', 'This happened to me last month! They looked very convincing with fake badges.', NOW() - INTERVAL '2 days'
FROM community_reports WHERE title = 'Fake Police Officers at Las Ramblas'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Emily S.', 'Thanks for the warning! Going to Barcelona next week.', NOW() - INTERVAL '1 day'
FROM community_reports WHERE title = 'Fake Police Officers at Las Ramblas'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Carlos V.', 'Local here - always ask for official ID if stopped by police. Real officers carry proper credentials.', NOW() - INTERVAL '12 hours'
FROM community_reports WHERE title = 'Fake Police Officers at Las Ramblas'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Jennifer K.', 'I saw two guys doing this yesterday near La Boqueria market. Be careful everyone!', NOW() - INTERVAL '6 hours'
FROM community_reports WHERE title = 'Fake Police Officers at Las Ramblas'
LIMIT 1;

-- Comments for John D.'s report about Tuk-Tuk Drivers
INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Rachel P.', 'Yes! They took us to 3 gem shops. Total waste of time.', NOW() - INTERVAL '3 days'
FROM community_reports WHERE title = 'Tuk-Tuk Drivers Offering Free Tours'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Tom H.', 'Use the metered taxis or Grab app instead. Much safer!', NOW() - INTERVAL '2 days'
FROM community_reports WHERE title = 'Tuk-Tuk Drivers Offering Free Tours'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Suda W.', 'Thai local here. Legitimate tuk-tuk tours should cost 200-300 baht per hour. Free tours are always scams.', NOW() - INTERVAL '18 hours'
FROM community_reports WHERE title = 'Tuk-Tuk Drivers Offering Free Tours'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Mark T.', 'They make commission from shops. That''s why it''s "free". Nothing is actually free.', NOW() - INTERVAL '8 hours'
FROM community_reports WHERE title = 'Tuk-Tuk Drivers Offering Free Tours'
LIMIT 1;

-- Comments for Maria G.'s positive report about Honest Taxi Driver
INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Anna L.', 'Great to hear positive stories! Can you share the taxi number?', NOW() - INTERVAL '5 hours'
FROM community_reports WHERE title = 'Honest Taxi Driver Near Termini'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Marco B.', 'Yellow official taxis are generally trustworthy in Rome. White ones can be sketchy.', NOW() - INTERVAL '3 hours'
FROM community_reports WHERE title = 'Honest Taxi Driver Near Termini'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Patricia F.', 'This gives me hope! I was worried about taxis in Rome.', NOW() - INTERVAL '2 hours'
FROM community_reports WHERE title = 'Honest Taxi Driver Near Termini'
LIMIT 1;

-- Comments for Ahmed K.'s report about Restaurant Bill Scam
INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Sophia K.', 'This is a common scam in tourist areas. Always ask for prices upfront!', NOW() - INTERVAL '1 day'
FROM community_reports WHERE title = 'Restaurant Bill Scam in Taksim'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'James W.', 'Which restaurant was it? We should name and shame.', NOW() - INTERVAL '6 hours'
FROM community_reports WHERE title = 'Restaurant Bill Scam in Taksim'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Mehmet Y.', 'As a Turkish person, I''m so sorry this happened. Not all restaurants are like this!', NOW() - INTERVAL '4 hours'
FROM community_reports WHERE title = 'Restaurant Bill Scam in Taksim'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Linda M.', 'Same thing happened to us! They charged for water we never ordered.', NOW() - INTERVAL '2 hours'
FROM community_reports WHERE title = 'Restaurant Bill Scam in Taksim'
LIMIT 1;

-- Comments for Lisa T.'s report about Pickpockets on Metro
INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Pierre D.', 'Line 1 is notorious for this. Keep your bags in front of you!', NOW() - INTERVAL '4 days'
FROM community_reports WHERE title = 'Pickpockets on Metro Line 1'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Jennifer M.', 'I lost my phone on this line last year. They are VERY good at what they do.', NOW() - INTERVAL '2 days'
FROM community_reports WHERE title = 'Pickpockets on Metro Line 1'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Luis G.', 'Use a money belt or anti-theft bag. Worth the investment.', NOW() - INTERVAL '1 day'
FROM community_reports WHERE title = 'Pickpockets on Metro Line 1'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Sophie L.', 'Parisienne here - always watch for people who bump into you "accidentally". That''s when they strike.', NOW() - INTERVAL '14 hours'
FROM community_reports WHERE title = 'Pickpockets on Metro Line 1'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Robert K.', 'They work in teams of 3-4 people. One distracts, another pickpockets, and the rest block your view.', NOW() - INTERVAL '8 hours'
FROM community_reports WHERE title = 'Pickpockets on Metro Line 1'
LIMIT 1;

-- Comments for David R.'s report about Bike Rental Tips
INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Nina V.', 'Smart advice! Also video the bike condition before leaving the shop.', NOW() - INTERVAL '8 hours'
FROM community_reports WHERE title = 'Bike Rental Tips for Tourists'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Hans M.', 'Most rental shops are honest, but better safe than sorry!', NOW() - INTERVAL '4 hours'
FROM community_reports WHERE title = 'Bike Rental Tips for Tourists'
LIMIT 1;

INSERT INTO comments (report_id, report_type, user_name, comment, created_at) 
SELECT id, 'community', 'Emma D.', 'This saved me 50 euros! They tried to claim I damaged the basket but I had photos.', NOW() - INTERVAL '2 hours'
FROM community_reports WHERE title = 'Bike Rental Tips for Tourists'
LIMIT 1;

-- Update comment counts for each report to match the number of comments
UPDATE community_reports 
SET comment_count = (
  SELECT COUNT(*) 
  FROM comments 
  WHERE comments.report_id = community_reports.id 
    AND comments.report_type = 'community'
);
