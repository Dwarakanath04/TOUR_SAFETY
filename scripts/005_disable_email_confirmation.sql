-- Disable email confirmation for Supabase Auth
-- This allows users to login immediately after registration without email verification

-- Note: This SQL is for reference only. 
-- In practice, you need to disable email confirmation in the Supabase Dashboard:
-- 1. Go to Authentication > Providers > Email
-- 2. Toggle OFF "Confirm email"
-- 3. Save changes

-- For development, you can also set this in your Supabase project settings:
-- Settings > Auth > Email Auth > Disable "Confirm email"

-- This file serves as documentation for the configuration change
