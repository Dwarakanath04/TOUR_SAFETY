# TourSafe Database Setup Guide

This guide explains how to set up the database for the TourSafe application.

## Database Schema

The application uses the following tables:

### Core Tables

1. **scam_reports** - Stores reported scam locations and details
2. **community_reports** - User-submitted safety reports and experiences
3. **emergency_contacts** - Emergency service numbers by country
4. **user_emergency_contacts** - Personal emergency contacts for users
5. **sos_alerts** - Active and historical SOS emergency alerts
6. **city_fare_rates** - Taxi fare rates by city
7. **comments** - Comments on reports

## Setup Instructions

### Option 1: Using a Database Integration (Recommended)

1. **Add a database integration** (Supabase or Neon):
   - Click "Connect" in the v0 sidebar
   - Select your preferred database provider
   - Follow the setup instructions

2. **Run the migration scripts**:
   - The SQL scripts in the `/scripts` folder will set up your database
   - Scripts are numbered and should be run in order:
     - `001_create_tables.sql` - Creates all tables and indexes
     - `002_seed_data.sql` - Inserts initial sample data

3. **Update database functions**:
   - Replace mock functions in `lib/db.ts` with actual database queries
   - Use your database client library (e.g., `@supabase/supabase-js` or `@neondatabase/serverless`)

### Option 2: Manual Database Setup

If you have an existing database:

1. Copy the SQL from `scripts/001_create_tables.sql` and run it in your database
2. Copy the SQL from `scripts/002_seed_data.sql` and run it to populate initial data
3. Update `lib/db.ts` to connect to your database

## Environment Variables

Add these environment variables to your project:

```env
DATABASE_URL=your_database_connection_string
```

For Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

For Neon:
```env
DATABASE_URL=your_neon_connection_string
```

## Database Functions

The `lib/db.ts` file provides TypeScript functions for interacting with the database:

- `getScamReports()` - Fetch scam reports with optional filters
- `getCommunityReports()` - Fetch community reports
- `getEmergencyContacts()` - Fetch emergency contacts by country
- `getCityFareRates()` - Fetch taxi fare rates
- `createSOSAlert()` - Create a new SOS alert
- `updateSOSAlertStatus()` - Update SOS alert status
- `createCommunityReport()` - Submit a new community report
- `createScamReport()` - Submit a new scam report

## Next Steps

1. Choose and configure your database integration
2. Run the migration scripts
3. Update `lib/db.ts` with actual database queries
4. Replace mock data in pages with database calls
5. Implement authentication (recommended for user-specific features)

## Security Notes

- Always use parameterized queries to prevent SQL injection
- Enable Row Level Security (RLS) if using Supabase
- Validate and sanitize user input before database operations
- Never expose database credentials in client-side code
