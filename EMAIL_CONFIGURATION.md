# Email Configuration Guide for TourSafe

This guide explains how to configure email verification for TourSafe using Supabase Auth.

## Understanding the Email Verification Flow

When a user registers:
1. User submits registration form with email and password
2. Supabase sends a verification email to the user's email address
3. User clicks the verification link in the email
4. Supabase redirects to `/auth/callback` with a verification code
5. The callback route exchanges the code for a session
6. User is redirected to the homepage, now logged in

## Common Issues and Solutions

### Issue 1: Emails Not Being Sent

**Symptoms:**
- Users register but never receive verification emails
- No errors shown during registration

**Solutions:**

#### Option A: Disable Email Confirmation (For Development)

This is the fastest solution for testing but NOT recommended for production.

1. Go to your Supabase Dashboard
2. Navigate to **Authentication** → **Providers** → **Email**
3. Find "Confirm email" setting
4. Toggle it **OFF**
5. Save changes

Now users can log in immediately without email verification.

#### Option B: Configure Email Provider (For Production)

Supabase's built-in email service has rate limits. For production, use a custom SMTP provider.

**Using Custom SMTP (Recommended):**

1. Go to Supabase Dashboard → **Project Settings** → **Auth** → **SMTP Settings**
2. Choose a provider (SendGrid, Mailgun, AWS SES, etc.)
3. Configure SMTP settings:
   - **Host**: Your SMTP server (e.g., smtp.sendgrid.net)
   - **Port**: Usually 587 or 465
   - **Username**: Your SMTP username
   - **Password**: Your SMTP password/API key
   - **Sender email**: The "from" address (e.g., noreply@toursafe.com)
   - **Sender name**: "TourSafe"

**Popular SMTP Providers:**

- **SendGrid**: Free tier includes 100 emails/day
- **Mailgun**: Free tier includes 5,000 emails/month
- **AWS SES**: $0.10 per 1,000 emails
- **Postmark**: Free tier includes 100 emails/month

### Issue 2: Wrong Redirect URL

**Symptoms:**
- Email is received but clicking the link shows an error
- Redirect goes to wrong domain

**Solution:**

1. Check your environment variables:
   ```
   NEXT_PUBLIC_SITE_URL=http://localhost:3000  # For development
   # OR
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com  # For production
   ```

2. In Supabase Dashboard → **Authentication** → **URL Configuration**:
   - Add your Site URL: `https://yourdomain.com`
   - Add Redirect URLs:
     - `http://localhost:3000/auth/callback` (development)
     - `https://yourdomain.com/auth/callback` (production)

### Issue 3: Verification Link Expired

**Symptoms:**
- User clicks link but gets an error
- "Link expired" or "Invalid token" message

**Solution:**

1. In Supabase Dashboard → **Authentication** → **Email Templates**
2. Adjust the token expiry time (default is 24 hours)
3. User will need to register again with a new email or use password reset

## Email Template Customization

You can customize the verification email in Supabase Dashboard:

1. Go to **Authentication** → **Email Templates**
2. Select "Confirm signup"
3. Customize the template with your branding
4. Use these variables:
   - `{{ .ConfirmationURL }}` - The verification link
   - `{{ .SiteURL }}` - Your site URL
   - `{{ .Email }}` - User's email address

Example template:
```html
<h2>Welcome to TourSafe!</h2>
<p>Click the link below to verify your email address:</p>
<p><a href="{{ .ConfirmationURL }}">Verify Email</a></p>
<p>This link expires in 24 hours.</p>
```

## Testing Email Flow

### Local Development Testing

1. Use a real email address (Gmail, Outlook, etc.)
2. Check spam folder if email doesn't arrive
3. Consider using [Mailtrap](https://mailtrap.io/) for testing without sending real emails

### Production Testing

1. Test with multiple email providers (Gmail, Outlook, Yahoo)
2. Verify emails don't land in spam
3. Test the full flow: register → verify → login
4. Monitor email delivery rates in your SMTP dashboard

## Debugging Email Issues

Add console logs to track the flow:

```typescript
console.log("[v0] Signup response:", { data, error })
console.log("[v0] Redirect URL:", redirectUrl)
```

Check Supabase logs:
1. Go to Supabase Dashboard → **Logs** → **Auth Logs**
2. Look for signup events and email send attempts
3. Check for any error messages

## Security Best Practices

1. Always use HTTPS in production redirect URLs
2. Keep SMTP credentials secure (never commit to Git)
3. Enable email confirmation in production
4. Use strong passwords for SMTP accounts
5. Monitor authentication logs for suspicious activity
6. Set appropriate token expiry times (24 hours recommended)

## Quick Start Checklist

For development:
- [ ] Disable email confirmation in Supabase Dashboard
- [ ] Or use real email for testing
- [ ] Set `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000`

For production:
- [ ] Enable email confirmation
- [ ] Configure custom SMTP provider
- [ ] Set production site URL and redirect URLs
- [ ] Customize email templates
- [ ] Test complete registration flow
- [ ] Monitor email delivery rates

## Support

If you continue to have email issues:

1. Check Supabase status page: https://status.supabase.com/
2. Review Supabase Auth documentation: https://supabase.com/docs/guides/auth
3. Check your SMTP provider's logs and quota
4. Verify all environment variables are set correctly
5. Test with different email providers
