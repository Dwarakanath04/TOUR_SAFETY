# TourSafe Authentication Configuration

## Overview

TourSafe uses Supabase authentication with email confirmation **disabled** for immediate user access.

## Configuration Steps

### 1. Disable Email Confirmation in Supabase

To allow users to login immediately after registration:

1. Go to your Supabase Dashboard
2. Navigate to **Authentication** → **Providers** → **Email**
3. Find the **"Confirm email"** toggle
4. **Turn it OFF** (disable it)
5. Click **Save**

### 2. Protected Routes

All feature pages require authentication. Users must login/register to access:

- `/scam-map` - Scam area map
- `/emergency` - Emergency SOS
- `/fare-calculator` - Cab fare calculator
- `/community` - Community reports
- `/chatroom` - Tourist chatroom
- `/alerts` - Real-time scam alerts
- `/price-checker` - Price verification
- `/location-services` - Location-based services
- `/secure-payments` - Payment guides
- `/tour-guides` - Tour guide finder
- `/profile` - User profile

### 3. Public Routes

These pages are accessible without authentication:

- `/` - About page (homepage)
- `/auth/login` - Login page
- `/auth/register` - Registration page

### 4. Authentication Flow

**Registration:**
1. User fills out registration form
2. Account is created instantly (no email verification)
3. User is automatically logged in
4. Redirected to about page (/)

**Login:**
1. User enters credentials
2. Session is created
3. Redirected to about page (/)

**Accessing Features:**
1. User clicks on any feature
2. If not logged in → redirected to login page
3. After login → redirected back to requested feature

### 5. Session Management

- Sessions are managed via HTTP-only cookies
- Middleware checks authentication on every request
- Automatic session refresh on page navigation
- Logout clears session and redirects to home

## Security Notes

- Email confirmation is disabled for ease of use
- All user data is protected with Row Level Security (RLS)
- Passwords are hashed by Supabase
- Sessions expire after period of inactivity
- All feature routes require valid authentication

## Development vs Production

**Development:**
- Email confirmation disabled for faster testing
- Test users can be created instantly

**Production:**
- Consider enabling email confirmation for security
- Add password reset functionality
- Implement additional security measures (2FA, rate limiting)
- Monitor for suspicious account creation patterns
