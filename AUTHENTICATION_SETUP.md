# TourSafe Authentication Setup

This document explains the authentication system implemented in TourSafe using Supabase Auth.

## Overview

TourSafe uses Supabase Authentication with email/password login. The system includes:

- User registration with email verification
- Secure login/logout
- Protected routes using middleware
- User profile management
- Row Level Security (RLS) on all user data

## Architecture

### Client Components

- **`lib/supabase/client.ts`** - Browser-side Supabase client for client components
- **`lib/supabase/server.ts`** - Server-side Supabase client for server components and API routes
- **`lib/supabase/proxy.ts`** - Session management and token refresh logic

### Middleware

- **`proxy.ts`** - Next.js middleware that:
  - Refreshes auth tokens on each request
  - Protects `/profile` routes from unauthenticated access
  - Redirects to login when needed

### Authentication Pages

- **`/auth/login`** - Sign in page
- **`/auth/register`** - New user registration
- **`/auth/verify-email`** - Email verification reminder
- **`/profile`** - User profile page (protected route)

### Components

- **`components/user-nav.tsx`** - User navigation dropdown showing login/register or user menu
- **`components/navigation.tsx`** - Main navigation with integrated authentication

## Database Schema

### Profiles Table

```sql
profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

### Row Level Security

All user-related tables have RLS enabled:

- **profiles** - Users can read all profiles, but only modify their own
- **community_reports** - Users can read all, but only create/update/delete their own
- **user_emergency_contacts** - Users can only access their own contacts
- **sos_alerts** - Users manage their own alerts, all alerts are readable

## User Registration Flow

1. User fills out registration form with name, email, password
2. System calls `supabase.auth.signUp()` with user metadata
3. Supabase sends verification email
4. User is redirected to verification reminder page
5. User clicks email link to verify account
6. Database trigger auto-creates profile record
7. User is redirected to their profile page

## Authentication Features

### Email Verification

By default, Supabase requires email verification. Users must click the verification link before they can fully access protected features.

### Session Management

- Sessions are managed via HTTP-only cookies
- Middleware automatically refreshes tokens
- `onAuthStateChange` listener keeps client state in sync

### Protected Routes

Routes starting with `/profile` require authentication. The middleware checks for a valid session and redirects to login if needed.

## Security Best Practices

1. **Always use RLS** - All tables accessible by users have Row Level Security enabled
2. **Server-side verification** - Profile page uses server components to verify auth
3. **Secure session storage** - Sessions stored in HTTP-only cookies
4. **User ID validation** - All user data operations validate `auth.uid()`
5. **No password in metadata** - Only non-sensitive data stored in user metadata

## Environment Variables

Required environment variables (automatically configured with Supabase integration):

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anon key
- `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` - Redirect URL for development

## Usage Examples

### Get Current User (Client Component)

```tsx
import { createClient } from "@/lib/supabase/client"

const supabase = createClient()
const { data: { user } } = await supabase.auth.getUser()
```

### Get Current User (Server Component)

```tsx
import { createClient } from "@/lib/supabase/server"

const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()
```

### Create User Data with RLS

```tsx
const { data, error } = await supabase
  .from("community_reports")
  .insert({
    title: "Scam Alert",
    description: "Watch out for...",
    user_id: user.id, // Required for RLS policy
  })
```

## Testing Authentication

1. Register a new account at `/auth/register`
2. Check your email for verification link
3. Click the verification link
4. You'll be redirected to your profile
5. Try accessing `/profile` while logged out (should redirect to login)
6. Sign out and sign back in to test the flow

## Troubleshooting

### "Email not confirmed" errors

- Check spam folder for verification email
- Ensure email confirmation is enabled in Supabase dashboard
- Wait a few minutes for email delivery

### Session not persisting

- Check that middleware is properly configured
- Ensure cookies are enabled in browser
- Verify `getUser()` is called in middleware

### RLS policy errors

- Ensure user is authenticated before database operations
- Check that `user_id` matches `auth.uid()`
- Verify RLS policies are created correctly
