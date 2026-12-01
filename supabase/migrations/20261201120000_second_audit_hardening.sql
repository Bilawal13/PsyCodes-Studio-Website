-- ==============================================================================
-- PSYCODES STUDIO — SECOND AUDIT HARDENING MIGRATION (FORWARD-ONLY, IDEMPOTENT)
-- ==============================================================================
-- Safe to run on live databases with existing inquiries, projects, games, and services.
-- NEVER drops tables or columns containing existing data.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. INQUIRIES: INDEPENDENT EMAIL DELIVERY TRACKING & DUPLICATE PREVENTION
-- ------------------------------------------------------------------------------
ALTER TABLE public.inquiries
  ADD COLUMN IF NOT EXISTS studio_email_sent_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS client_email_sent_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS email_dispatch_attempts INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS email_last_error TEXT;

-- Enforce sensible length bounds on public inquiry submissions without breaking existing rows
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'inquiries_length_bounds_chk'
  ) THEN
    ALTER TABLE public.inquiries
      ADD CONSTRAINT inquiries_length_bounds_chk
      CHECK (
        length(full_name) <= 150
        AND length(email) <= 200
        AND length(COALESCE(project_type, '')) <= 250
        AND length(COALESCE(description, '')) <= 6000
      ) NOT VALID;
  END IF;
END $$;

-- ------------------------------------------------------------------------------
-- 2. DURABLE PERSISTENT RATE LIMITING FOR EDGE FUNCTIONS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.edge_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  request_count INTEGER NOT NULL DEFAULT 1,
  window_reset_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.edge_rate_limits ENABLE ROW LEVEL SECURITY;

-- Explicitly ensure NO anon/authenticated policies exist on edge_rate_limits (service_role only)
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'edge_rate_limits'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.edge_rate_limits', pol.policyname);
  END LOOP;
END $$;

-- Atomic rate-limit check-and-increment RPC (service_role only)
CREATE OR REPLACE FUNCTION public.check_and_increment_rate_limit(
  p_bucket_key TEXT,
  p_max_requests INTEGER DEFAULT 5,
  p_window_seconds INTEGER DEFAULT 600
)
RETURNS TABLE(allowed BOOLEAN, current_count INTEGER, reset_at TIMESTAMPTZ)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := NOW();
  v_reset TIMESTAMPTZ := v_now + make_interval(secs => p_window_seconds);
  v_count INTEGER;
  v_window_reset TIMESTAMPTZ;
BEGIN
  INSERT INTO public.edge_rate_limits (bucket_key, request_count, window_reset_at, updated_at)
  VALUES (p_bucket_key, 1, v_reset, v_now)
  ON CONFLICT (bucket_key) DO UPDATE
  SET
    request_count = CASE
      WHEN public.edge_rate_limits.window_reset_at <= v_now THEN 1
      ELSE public.edge_rate_limits.request_count + 1
    END,
    window_reset_at = CASE
      WHEN public.edge_rate_limits.window_reset_at <= v_now THEN v_reset
      ELSE public.edge_rate_limits.window_reset_at
    END,
    updated_at = v_now
  RETURNING edge_rate_limits.request_count, edge_rate_limits.window_reset_at
  INTO v_count, v_window_reset;

  -- Periodic lightweight cleanup of expired buckets (> 1 day old)
  DELETE FROM public.edge_rate_limits
  WHERE window_reset_at < v_now - INTERVAL '1 day';

  RETURN QUERY SELECT (v_count <= p_max_requests), v_count, v_window_reset;
END;
$$;

REVOKE ALL ON FUNCTION public.check_and_increment_rate_limit(TEXT, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_and_increment_rate_limit(TEXT, INTEGER, INTEGER) TO service_role;

-- ------------------------------------------------------------------------------
-- 3. SECURE ADMIN PROFILE PROVISIONING & AUTO-MEMBER SIGNUP TRIGGER
-- ------------------------------------------------------------------------------
-- Automatically provision a 'member' profile whenever a new auth.users row is created.
-- Never assigns 'admin' automatically.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(COALESCE(NEW.email, 'user'), '@', 1)),
    'member'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Trusted service_role / SQL Editor bootstrap helper for first admin provisioning.
-- Creates the profile row if missing, or promotes an existing profile to 'admin'.
CREATE OR REPLACE FUNCTION public.bootstrap_admin_by_email(p_email TEXT)
RETURNS TABLE(profile_id UUID, profile_email TEXT, assigned_role TEXT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_user RECORD;
BEGIN
  SELECT id, email, raw_user_meta_data
  INTO v_user
  FROM auth.users
  WHERE lower(email) = lower(trim(p_email))
  LIMIT 1;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'No auth.users account found for email: %', p_email;
  END IF;

  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    v_user.id,
    v_user.email,
    COALESCE(v_user.raw_user_meta_data->>'full_name', split_part(v_user.email, '@', 1)),
    'admin'
  )
  ON CONFLICT (id) DO UPDATE
  SET role = 'admin',
      email = EXCLUDED.email,
      updated_at = NOW();

  RETURN QUERY
    SELECT p.id, p.email, p.role::TEXT
    FROM public.profiles p
    WHERE p.id = v_user.id;
END;
$$;

REVOKE ALL ON FUNCTION public.bootstrap_admin_by_email(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bootstrap_admin_by_email(TEXT) TO service_role;

-- Ensure profiles INSERT is blocked for anon/authenticated (trigger & service_role only)
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

-- ------------------------------------------------------------------------------
-- 4. DATABASE / TYPESCRIPT NULLABILITY CONTRACT ALIGNMENT
-- ------------------------------------------------------------------------------
-- Backfill any NULL values with safe defaults before applying NOT NULL constraints
UPDATE public.projects SET short_description = COALESCE(short_description, description, '') WHERE short_description IS NULL;
UPDATE public.projects SET category_label = COALESCE(category_label, 'Digital Product') WHERE category_label IS NULL;
UPDATE public.projects SET cover_image = COALESCE(cover_image, '/assets/banner/psycodes_banner_dark.png') WHERE cover_image IS NULL;
UPDATE public.projects SET description = COALESCE(description, short_description, '') WHERE description IS NULL;

ALTER TABLE public.projects
  ALTER COLUMN short_description SET DEFAULT '',
  ALTER COLUMN short_description SET NOT NULL,
  ALTER COLUMN category_label SET DEFAULT 'Digital Product',
  ALTER COLUMN category_label SET NOT NULL,
  ALTER COLUMN cover_image SET DEFAULT '/assets/banner/psycodes_banner_dark.png',
  ALTER COLUMN cover_image SET NOT NULL,
  ALTER COLUMN description SET DEFAULT '',
  ALTER COLUMN description SET NOT NULL;

UPDATE public.games SET thumbnail = COALESCE(thumbnail, cover_image, '/assets/banner/psycodes_banner_dark.png') WHERE thumbnail IS NULL;
UPDATE public.games SET cover_image = COALESCE(cover_image, thumbnail, '/assets/banner/psycodes_banner_dark.png') WHERE cover_image IS NULL;
UPDATE public.games SET description = COALESCE(description, '') WHERE description IS NULL;

ALTER TABLE public.games
  ALTER COLUMN thumbnail SET DEFAULT '/assets/banner/psycodes_banner_dark.png',
  ALTER COLUMN thumbnail SET NOT NULL,
  ALTER COLUMN cover_image SET DEFAULT '/assets/banner/psycodes_banner_dark.png',
  ALTER COLUMN cover_image SET NOT NULL,
  ALTER COLUMN description SET DEFAULT '',
  ALTER COLUMN description SET NOT NULL;

UPDATE public.services SET description = COALESCE(description, '') WHERE description IS NULL;

ALTER TABLE public.services
  ALTER COLUMN description SET DEFAULT '',
  ALTER COLUMN description SET NOT NULL;

-- ------------------------------------------------------------------------------
-- 5. SITE SETTINGS: ALLOWLIST PUBLIC READS ONLY (is_public = true)
-- ------------------------------------------------------------------------------
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT false;

DROP POLICY IF EXISTS "Site settings viewable by everyone" ON public.site_settings;
CREATE POLICY "Public allowlisted site settings viewable by everyone"
  ON public.site_settings FOR SELECT
  USING (is_public = true OR public.is_admin());
