# Supabase Email Confirmation Setup Guide

## Problem: Email Confirmation Not Working

If users are not receiving email confirmations or the confirmation links are not redirecting properly, follow this guide.

## Step 1: Configure Supabase URL Settings

1. Go to your Supabase Dashboard
2. Navigate to **Authentication > URL Configuration**
3. Set the following:

### For Development (localhost)
- **Site URL**: `http://localhost:3000`
- **Redirect URLs**: Add these URLs:
  - `http://localhost:3000/**` (wildcard for all local routes)
  - `http://localhost:3000/auth/callback`

### For Production (v0 or deployed site)
- **Site URL**: Your actual production URL (e.g., `https://your-app.vercel.app`)
- **Redirect URLs**: Add these URLs:
  - `https://your-app.vercel.app/**`
  - `https://your-app.vercel.app/auth/callback`

## Step 2: Check Email Settings

1. In Supabase Dashboard, go to **Authentication > Email Templates**
2. Make sure "Confirm signup" template is enabled
3. Verify the template includes the `{{ .ConfirmationURL }}` variable

## Step 3: Environment Variables

Make sure you have the correct environment variables set:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Step 4: Test Email Delivery

### Option A: Use Supabase's Inbucket (Development Only)

1. In Supabase Dashboard, go to **Authentication > URL Configuration**
2. Scroll down to find the "Inbucket" link
3. This shows all emails sent in development
4. Click the email to see the confirmation link

### Option B: Use Real Email (Production)

1. Make sure you're using a real email address
2. Check spam/junk folder
3. Wait a few minutes for email delivery

## Step 5: Disable Email Confirmation (Optional for Development)

If you want to skip email confirmation during development:

1. Go to Supabase Dashboard
2. Navigate to **Authentication > Providers**
3. Click on **Email**
4. Toggle OFF "Confirm email"
5. Users will be logged in immediately after registration

**Warning**: Only disable this in development. Always enable email confirmation in production.

## Common Issues and Solutions

### Issue 1: "Invalid Redirect URL" Error
**Solution**: Make sure the redirect URL in your code matches exactly what's in Supabase Dashboard's Redirect URLs list.

### Issue 2: Email Not Received
**Solution**: 
- Check Inbucket for development
- Verify email provider isn't blocking Supabase emails
- Check spam folder

### Issue 3: Confirmation Link Redirects to Wrong Page
**Solution**: 
- Verify Site URL in Supabase matches your app's URL
- Check that callback route exists at `/auth/callback`
- Ensure proxy.ts middleware is properly configured

### Issue 4: "Email rate limit exceeded"
**Solution**: Supabase limits email sending. Wait a few minutes before retrying.

## Testing the Full Flow

1. Register with a new email
2. Check Inbucket (dev) or your inbox (prod)
3. Click the confirmation link
4. Should redirect to homepage with user logged in
5. Check that profile is created in database

## Need Help?

- Check Supabase logs: Dashboard > Logs
- Enable debug mode to see detailed auth logs
- Review the callback route logs for any errors
</markdown>
