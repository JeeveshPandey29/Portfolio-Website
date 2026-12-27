# Admin Panel Setup Guide (5 Minutes, Free Tier)

Your portfolio now includes a real, server-authenticated **Admin Panel** at `/admin.html` backed by **Supabase** (free Postgres database + 1 GB file storage + real password auth + optional Google Authenticator TOTP MFA).

> **Zero passwords in code.** Your password is never stored in HTML, JS, or GitHub. Database writes and image uploads are enforced server-side by Postgres Row Level Security (`public.is_admin()`).

## Step 1 — Create Free Supabase Project
1. Sign up at [supabase.com](https://supabase.com) (no credit card required).
2. Click **New Project**, choose a strong database password, and wait ~1 minute for provisioning.

## Step 2 — Lock Down Auth & Create Your Admin User
1. Go to **Authentication → Sign In / Providers**:
   - Keep **Email** enabled.
   - Turn **OFF** **"Allow new users to sign up"** (so nobody else can register).
   - *(Optional)* Under **MFA**, enable **Authenticator App (TOTP)** if you want Google Authenticator later.
2. Go to **Authentication → Users → Add user → Create new user**:
   - Enter your email and a strong unique password.
   - Check **Auto Confirm User**.
   - Copy the generated **User UID** (looks like `a1b2c3d4-...`).

## Step 3 — Run the Schema & RLS Policies
1. Open [supabase/schema.sql](supabase/schema.sql).
2. Replace `00000000-0000-0000-0000-000000000000` inside `public.is_admin()` with your **User UID**.
3. Open **Supabase Dashboard → SQL Editor → New query**, paste the full file, and click **Run**.
   - This creates all tables (`site_settings`, `projects`, `certificates`, `experience`, `articles`, `labs`), strict RLS policies, the `portfolio-media` storage bucket, and seeds your current portfolio data.

## Step 4 — Connect Frontend Config
1. Go to **Supabase Dashboard → Project Settings → API Keys** (for Project URL, check **Integrations → Data API** or use `https://<PROJECT_REF>.supabase.co`).
2. Copy the **Publishable key** (`sb_publishable_...`) — *(NEVER copy the `Secret key` / `sb_secret_...` or legacy `service_role` key!)*.
3. Paste them into [js/supabase-config.js](js/supabase-config.js).
4. Push/deploy to Netlify.

## Step 5 — Open Your Admin Panel
Visit `https://your-site.netlify.app/admin.html` and sign in with your Email + Password.

### Optional: Require Google Authenticator (TOTP) for Every Write
1. Inside `/admin.html`, open the **Security** tab and click **Enable Google Authenticator**.
2. Scan the QR code with Google Authenticator and verify the 6-digit code.
3. In **Supabase SQL Editor**, update `public.is_admin()` to enforce `aal2`:
   ```sql
   CREATE OR REPLACE FUNCTION public.is_admin()
   RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
     SELECT auth.uid() = 'YOUR-USER-UID-HERE'::uuid
        AND (auth.jwt() ->> 'aal') = 'aal2';
   $$;
   ```
Now even a leaked password cannot modify your database or upload files without your phone!

## Fallback Behavior
If `js/supabase-config.js` is left blank (or Supabase is paused/unreachable), your public portfolio automatically displays the static HTML as before — nothing ever breaks.

## Upgrading an Existing Database (Homepage Featured Projects)

The `featured_home` column does not exist in databases created before December 2026. The admin panel detects this automatically and shows a migration banner in the **Projects** tab with the exact SQL to run.

To unlock **Feature in Homepage Selected Work** checkboxes for Projects, Experience, and Labs, run this once in **Supabase SQL Editor**:

```sql
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;

ALTER TABLE public.experience
  ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;

ALTER TABLE public.labs
  ADD COLUMN IF NOT EXISTS featured_home boolean NOT NULL DEFAULT false;
```

After running it, reload `/admin.html` and the checkboxes will appear automatically.
