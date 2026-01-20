# 🔐 Supabase Authentication Setup Guide

## Overview
Your admin panel is now secured with Supabase Authentication. This guide will help you complete the setup and configure proper security.

---

## 📋 Step-by-Step Setup

### 1. Configure Supabase Credentials

Open `js/supabase-config.js` and update:

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // e.g., 'https://xxxxx.supabase.co'
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

**Where to find these:**
1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL** → SUPABASE_URL
   - **anon/public** key → SUPABASE_ANON_KEY

---

### 2. Enable Email Authentication

1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email templates (optional):
   - Go to **Authentication** → **Email Templates**
   - Customize the "Confirm Signup" email

---

### 3. Create Your First Admin User

#### Option A: Using the Setup Page (Recommended)
1. Open `setup-admin.html` in your browser
2. Enter your admin email and a strong password
3. Click "Create Admin Account"
4. Check your email and verify your account
5. **⚠️ IMPORTANT: Delete `setup-admin.html` after setup!**

#### Option B: Using Supabase Dashboard
1. Go to **Authentication** → **Users**
2. Click "Add User"
3. Enter email and password
4. After creating, click on the user
5. In **User Metadata**, add:
   ```json
   {
     "role": "admin"
   }
   ```
6. Save changes

---

### 4. Configure Row Level Security (RLS)

For production security, enable RLS on your tables:

```sql
-- Enable RLS on tables
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow authenticated admins to read all data
CREATE POLICY "Admins can view all registrations"
ON event_registrations FOR SELECT
TO authenticated
USING (
  (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
);

CREATE POLICY "Admins can delete registrations"
ON event_registrations FOR DELETE
TO authenticated
USING (
  (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
);

CREATE POLICY "Admins can view all messages"
ON contact_messages FOR SELECT
TO authenticated
USING (
  (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
);

-- Allow public (anonymous) to insert registrations
CREATE POLICY "Anyone can register for events"
ON event_registrations FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Allow public to submit contact messages
CREATE POLICY "Anyone can submit contact messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
```

**To apply these policies:**
1. Go to Supabase Dashboard → **SQL Editor**
2. Paste the above SQL
3. Click "Run"

---

### 5. Security Best Practices

#### Password Requirements
- Minimum 8 characters
- Mix of uppercase, lowercase, numbers, and symbols
- Use a password manager

#### Environment Security
- Never commit Supabase keys to public repositories
- Use environment variables for production
- Rotate keys if they're exposed

#### Admin Role Protection
- Only give admin role to trusted users
- Regularly audit admin users
- Use 2FA (Two-Factor Authentication) when available

#### Session Management
- Sessions expire automatically (default: 1 hour)
- Tokens are refreshed automatically
- Users are logged out on token expiry

---

### 6. Email Configuration (Optional)

For production, configure a custom SMTP server:

1. Go to **Settings** → **Auth**
2. Scroll to **SMTP Settings**
3. Configure your email provider:
   - **Host**: Your SMTP host (e.g., `smtp.gmail.com`)
   - **Port**: Usually 587 or 465
   - **Username**: Your email
   - **Password**: App password
   - **From Email**: The sender email

**Recommended providers:**
- SendGrid
- Mailgun
- Amazon SES
- Gmail (for testing only)

---

### 7. Testing Authentication

1. Open `admin.html` in your browser
2. Try logging in with your admin credentials
3. Verify you can access the dashboard
4. Test logout functionality
5. Try logging in with wrong credentials (should fail)
6. Try accessing admin.html without logging in (should show login screen)

---

## 🔧 Troubleshooting

### "Invalid credentials" error
- Check that you've verified your email
- Ensure the user has `role: "admin"` in user_metadata
- Verify Supabase credentials are correct

### "Access denied. Admin privileges required"
- User is authenticated but doesn't have admin role
- Add `"role": "admin"` to user_metadata in Supabase Dashboard

### Email not receiving
- Check spam folder
- Verify SMTP settings in Supabase
- Check **Authentication** → **Logs** for errors

### Session expires immediately
- Check browser console for errors
- Verify Supabase URL and key are correct
- Clear browser cache and try again

---

## 🚀 Advanced Features

### Enable Two-Factor Authentication (2FA)

```javascript
// In your login handler, add:
const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
    options: {
        data: {
            mfa_enabled: true
        }
    }
});
```

### Add Password Reset

Create a password reset form:

```javascript
async function resetPassword(email) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'https://yourdomain.com/admin.html'
    });
    
    if (error) {
        console.error('Error:', error);
        return false;
    }
    
    return true;
}
```

### Session Persistence

Sessions are automatically persisted in localStorage. To change this:

```javascript
// In supabase-config.js, modify initSupabase:
supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        persistSession: true,
        storageKey: 'eventhub-admin',
        storage: window.localStorage,
        autoRefreshToken: true,
        detectSessionInUrl: true
    }
});
```

---

## 📊 Monitoring & Logs

### View Authentication Logs
1. Go to **Authentication** → **Logs**
2. Filter by:
   - Sign in/Sign out events
   - Failed attempts
   - Token refresh

### Rate Limiting
Supabase automatically rate limits:
- **Email signups**: 4 per hour per IP
- **Password attempts**: 5 per minute per email
- **Token refresh**: Unlimited

---

## 🔒 Production Checklist

Before going live:

- [ ] Update Supabase credentials (not defaults)
- [ ] Enable RLS policies on all tables
- [ ] Configure custom SMTP
- [ ] Delete `setup-admin.html`
- [ ] Test login/logout flows
- [ ] Verify admin role checking works
- [ ] Test on different browsers
- [ ] Enable Supabase email confirmations
- [ ] Set up password requirements
- [ ] Configure session timeout (default is good)
- [ ] Review Supabase pricing tier
- [ ] Set up monitoring/alerts

---

## 🆘 Support Resources

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Email Templates](https://supabase.com/docs/guides/auth/auth-email-templates)
- [Admin Dashboard](https://app.supabase.com)

---

## 🎯 Quick Commands

### Create Admin User (SQL)
```sql
-- In Supabase SQL Editor
INSERT INTO auth.users (email, encrypted_password, email_confirmed_at, raw_user_meta_data)
VALUES (
  'admin@yourdomain.com',
  crypt('YourStrongPassword123!', gen_salt('bf')),
  NOW(),
  '{"role": "admin"}'::jsonb
);
```

### List All Admin Users (SQL)
```sql
SELECT 
  id, 
  email, 
  raw_user_meta_data->>'role' as role,
  created_at,
  last_sign_in_at
FROM auth.users
WHERE raw_user_meta_data->>'role' = 'admin';
```

### Revoke Admin Access (SQL)
```sql
UPDATE auth.users
SET raw_user_meta_data = raw_user_meta_data - 'role'
WHERE email = 'user@example.com';
```

---

## 🎨 Customization

### Change Session Duration
```javascript
// In Supabase Dashboard → Settings → Auth
// JWT expiry: 3600 (1 hour, in seconds)
// Refresh token rotation: Enabled
```

### Custom Error Messages
```javascript
// In admin.js, customize the error messages:
if (result.success) {
    // Success
} else {
    const errorMessages = {
        'Invalid login credentials': 'Email or password is incorrect',
        'Email not confirmed': 'Please verify your email first',
        'User not found': 'No account with this email exists'
    };
    
    showNotification(errorMessages[result.error] || result.error, 'error');
}
```

---

**🎉 Setup Complete!** Your admin panel is now secured with Supabase authentication.
