# ONVER Authentication & Email OTP Setup Guide

## 1. Environment Variables (`.env.local`)
Copy `.env.example` to `.env.local` and set your Supabase project credentials:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-publishable-or-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
```

> Never commit `.env.local` or expose `SUPABASE_SERVICE_ROLE_KEY` to client components.

## 2. Database Migration
Run `supabase/migrations/20261127_auth_profiles.sql` in the **Supabase SQL Editor** (or via `supabase db push`).
This creates:
- `public.profiles` linked to `auth.users(id)`
- Signup trigger coercing any self-selected role to `customer` or `freelancer` only
- Email-verification trigger setting `account_status = 'active'`
- Anti-escalation trigger and RLS policies

## 3. Configure Email OTP in Supabase Auth
1. Open **Supabase Dashboard → Authentication → Providers → Email**.
2. Ensure **Confirm email** is enabled.
3. Open **Authentication → Email Templates → Confirm signup** and include `{{ .Token }}` so users receive a 6-digit OTP code in their verification email:
   ```html
   <h2>Verify your ONVER email</h2>
   <p>Enter this 6-digit verification code to continue:</p>
   <p style="font-size: 24px; font-weight: bold; letter-spacing: 4px;">{{ .Token }}</p>
   ```
4. For production delivery beyond Supabase's built-in rate-limited mailer, configure **Custom SMTP** (e.g., Resend, Postmark, or SES) under **Project Settings → Auth → SMTP Settings**.
5. Under **Authentication → URL Configuration**, add:
   - Site URL: `http://localhost:3000` (or your production domain)
   - Redirect URLs: `http://localhost:3000/auth/callback`

## 4. Secure Admin Provisioning
Admin accounts cannot be created through `/signup`. To promote an existing verified user to Admin, run the following in the **Supabase SQL Editor**:

```sql
UPDATE auth.users
SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
WHERE email = 'founder@onver.in';

UPDATE public.profiles
SET role = 'admin',
    account_status = 'active',
    onboarding_completed = TRUE
WHERE email = 'founder@onver.in';
```
