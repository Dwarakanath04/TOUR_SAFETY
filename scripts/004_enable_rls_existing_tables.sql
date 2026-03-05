-- Enable Row Level Security on existing tables for user data protection

-- Enable RLS on scam_reports
ALTER TABLE public.scam_reports ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read scam reports
CREATE POLICY "scam_reports_select_all"
  ON public.scam_reports FOR SELECT
  USING (true);

-- Enable RLS on community_reports
ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;

-- Add user_id column to community_reports if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'community_reports' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE public.community_reports ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Allow anyone to read community reports
CREATE POLICY "community_reports_select_all"
  ON public.community_reports FOR SELECT
  USING (true);

-- Allow authenticated users to insert their own reports
CREATE POLICY "community_reports_insert_own"
  ON public.community_reports FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own reports
CREATE POLICY "community_reports_update_own"
  ON public.community_reports FOR UPDATE
  USING (auth.uid() = user_id);

-- Allow users to delete their own reports
CREATE POLICY "community_reports_delete_own"
  ON public.community_reports FOR DELETE
  USING (auth.uid() = user_id);

-- Enable RLS on user_emergency_contacts
ALTER TABLE public.user_emergency_contacts ENABLE ROW LEVEL SECURITY;

-- Allow users to manage their own emergency contacts
CREATE POLICY "user_emergency_contacts_all_own"
  ON public.user_emergency_contacts FOR ALL
  USING (auth.uid()::text = user_id);

-- Enable RLS on sos_alerts
ALTER TABLE public.sos_alerts ENABLE ROW LEVEL SECURITY;

-- Allow users to manage their own SOS alerts
CREATE POLICY "sos_alerts_all_own"
  ON public.sos_alerts FOR ALL
  USING (auth.uid()::text = user_id);

-- Allow emergency responders to view all SOS alerts (optional - adjust as needed)
CREATE POLICY "sos_alerts_select_all"
  ON public.sos_alerts FOR SELECT
  USING (true);
