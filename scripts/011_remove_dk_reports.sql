-- Remove community reports created by user DK
-- This script will delete all community reports where the user_name is 'DK'

DELETE FROM community_reports 
WHERE user_name = 'DK' OR user_name ILIKE 'dk';

-- Also remove any associated likes and comments for those reports
DELETE FROM report_likes 
WHERE report_id NOT IN (SELECT id FROM community_reports) 
AND report_type = 'community';

DELETE FROM comments 
WHERE report_id NOT IN (SELECT id FROM community_reports) 
AND report_type = 'community';
