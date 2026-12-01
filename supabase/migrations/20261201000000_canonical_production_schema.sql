-- ==============================================================================
-- PSYCODES STUDIO // CANONICAL FORWARD MIGRATION & HARDENED RLS SECURITY
-- Migration: 20261201000000_canonical_production_schema.sql
-- Safe, non-destructive forward migration aligning PostgreSQL with the
-- canonical frontend domain models, hardening RLS, and adding triggers/indexes.
-- ==============================================================================

-- 1. EXTENSIONS & ENUMS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('admin', 'editor', 'member');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.inquiry_status AS ENUM ('new', 'reviewed', 'in_discovery', 'contracted', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 1B. ENSURE ALL BASE TABLES EXIST (SAFE & IDEMPOTENT FOR PARTIAL DATABASES)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL UNIQUE,
  role public.user_role NOT NULL DEFAULT 'member',
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'web',
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.project_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  is_cover BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.games (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'in_development',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  deliverables TEXT[] DEFAULT '{}',
  tech_stack TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT,
  timeline TEXT,
  nda_requested BOOLEAN DEFAULT false,
  status public.inquiry_status DEFAULT 'new',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS across all tables immediately
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- 2. SHARED UPDATED_AT TRIGGER FUNCTION (pinned search_path)
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 3. HARDENED ADMIN CHECK FUNCTION (SECURITY DEFINER with pinned search_path)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN FALSE;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
END;
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, anon, service_role;

-- 4. PROFILES: PREVENT ROLE SELF-ESCALATION TRIGGER
CREATE OR REPLACE FUNCTION public.prevent_profile_role_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Only service_role or an existing admin may modify a profile's role
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF current_setting('request.jwt.claim.role', true) IS DISTINCT FROM 'service_role'
       AND NOT public.is_admin() THEN
      RAISE EXCEPTION 'Unauthorized role modification';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_profile_role_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_profile_role_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_profile_role_escalation();

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ==============================================================================
-- 5. PROJECTS — ALIGN TO CANONICAL MODEL (NON-DESTRUCTIVE)
-- ==============================================================================
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS short_description TEXT,
  ADD COLUMN IF NOT EXISTS category_label TEXT,
  ADD COLUMN IF NOT EXISTS cover_image TEXT,
  ADD COLUMN IF NOT EXISTS logo TEXT,
  ADD COLUMN IF NOT EXISTS screenshots TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS technologies TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS features TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS project_url TEXT,
  ADD COLUMN IF NOT EXISTS play_store_url TEXT,
  ADD COLUMN IF NOT EXISTS github_url TEXT,
  ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'In Production',
  ADD COLUMN IF NOT EXISTS published BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS engineering_challenge TEXT,
  ADD COLUMN IF NOT EXISTS core_architecture TEXT,
  ADD COLUMN IF NOT EXISTS runtime_target TEXT,
  ADD COLUMN IF NOT EXISTS state_paradigm TEXT,
  ADD COLUMN IF NOT EXISTS storage_engine TEXT;

-- Relax legacy NOT NULL constraints so canonical inserts work cleanly
DO $$ BEGIN
  ALTER TABLE public.projects ALTER COLUMN tagline DROP NOT NULL;
EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE public.projects ALTER COLUMN client DROP NOT NULL;
EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE public.projects ALTER COLUMN year DROP NOT NULL;
EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE public.projects ALTER COLUMN duration DROP NOT NULL;
EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE public.projects ALTER COLUMN role DROP NOT NULL;
EXCEPTION WHEN undefined_column THEN NULL; END $$;

-- Safely backfill canonical columns from legacy columns where empty
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'projects' AND column_name = 'tagline') THEN
    UPDATE public.projects SET short_description = COALESCE(short_description, tagline) WHERE short_description IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'projects' AND column_name = 'tech_stack') THEN
    UPDATE public.projects SET technologies = CASE WHEN array_length(technologies, 1) IS NULL THEN COALESCE(tech_stack, '{}') ELSE technologies END;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'projects' AND column_name = 'live_url') THEN
    UPDATE public.projects SET project_url = COALESCE(project_url, live_url) WHERE project_url IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'projects' AND column_name = 'repo_url') THEN
    UPDATE public.projects SET github_url = COALESCE(github_url, repo_url) WHERE github_url IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'projects' AND column_name = 'order_index') THEN
    UPDATE public.projects SET display_order = CASE WHEN display_order = 0 THEN COALESCE(order_index, 0) ELSE display_order END;
  END IF;
END $$;

UPDATE public.projects SET category_label = COALESCE(category_label, category) WHERE category_label IS NULL;
UPDATE public.projects SET short_description = COALESCE(short_description, left(description, 160)) WHERE short_description IS NULL;

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_projects_published_order ON public.projects (published, display_order);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects (featured) WHERE published = true;

-- ==============================================================================
-- 6. GAMES — ALIGN TO CANONICAL MODEL (NON-DESTRUCTIVE)
-- ==============================================================================
ALTER TABLE public.games
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'arcade',
  ADD COLUMN IF NOT EXISTS category_label TEXT,
  ADD COLUMN IF NOT EXISTS thumbnail TEXT,
  ADD COLUMN IF NOT EXISTS cover_image TEXT,
  ADD COLUMN IF NOT EXISTS game_url TEXT,
  ADD COLUMN IF NOT EXISTS instructions TEXT,
  ADD COLUMN IF NOT EXISTS status_label TEXT DEFAULT 'In Development',
  ADD COLUMN IF NOT EXISTS published BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS engine_spec TEXT,
  ADD COLUMN IF NOT EXISTS runtime_target TEXT,
  ADD COLUMN IF NOT EXISTS controller_support TEXT,
  ADD COLUMN IF NOT EXISTS estimated_release TEXT,
  ADD COLUMN IF NOT EXISTS tech_details TEXT,
  ADD COLUMN IF NOT EXISTS hud_specs JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS game_features JSONB DEFAULT '[]'::jsonb;

-- Relax legacy NOT NULL constraints
DO $$ BEGIN ALTER TABLE public.games ALTER COLUMN genre DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.games ALTER COLUMN release_date DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.games ALTER COLUMN short_description DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.games ALTER COLUMN full_description DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;

DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'full_description') THEN
    UPDATE public.games SET description = COALESCE(description, full_description, short_description, '') WHERE description IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'genre') THEN
    UPDATE public.games SET category_label = COALESCE(category_label, genre) WHERE category_label IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'thumbnail_url') THEN
    UPDATE public.games SET thumbnail = COALESCE(thumbnail, thumbnail_url) WHERE thumbnail IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'banner_url') THEN
    UPDATE public.games SET cover_image = COALESCE(cover_image, banner_url, thumbnail) WHERE cover_image IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'playable_url') THEN
    UPDATE public.games SET game_url = COALESCE(game_url, playable_url) WHERE game_url IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'engine') THEN
    UPDATE public.games SET engine_spec = COALESCE(engine_spec, engine) WHERE engine_spec IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'games' AND column_name = 'order_index') THEN
    UPDATE public.games SET display_order = CASE WHEN display_order = 0 THEN COALESCE(order_index, 0) ELSE display_order END;
  END IF;
END $$;

DROP TRIGGER IF EXISTS trg_games_updated_at ON public.games;
CREATE TRIGGER trg_games_updated_at
  BEFORE UPDATE ON public.games
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_games_published_order ON public.games (published, display_order);

-- ==============================================================================
-- 7. SERVICES — ALIGN TO CANONICAL MODEL (NON-DESTRUCTIVE)
-- ==============================================================================
ALTER TABLE public.services
  ADD COLUMN IF NOT EXISTS discipline_tag TEXT DEFAULT 'ENGINEERING',
  ADD COLUMN IF NOT EXISTS badge TEXT DEFAULT 'STUDIO SERVICE',
  ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'engineering',
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS icon TEXT DEFAULT 'Cpu',
  ADD COLUMN IF NOT EXISTS features JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS case_anchor JSONB,
  ADD COLUMN IF NOT EXISTS reliability_metric JSONB,
  ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS published BOOLEAN DEFAULT true;

DO $$ BEGIN ALTER TABLE public.services ALTER COLUMN short_description DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.services ALTER COLUMN full_description DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.services ALTER COLUMN timeline_estimate DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.services ALTER COLUMN pricing_tier DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;

DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'services' AND column_name = 'short_description') THEN
    UPDATE public.services SET description = COALESCE(description, short_description, full_description, '') WHERE description IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'services' AND column_name = 'icon_name') THEN
    UPDATE public.services SET icon = COALESCE(icon, icon_name, 'Cpu') WHERE icon IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'services' AND column_name = 'order_index') THEN
    UPDATE public.services SET display_order = CASE WHEN display_order = 0 THEN COALESCE(order_index, 0) ELSE display_order END;
  END IF;
END $$;

DROP TRIGGER IF EXISTS trg_services_updated_at ON public.services;
CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_services_published_order ON public.services (published, display_order);

-- ==============================================================================
-- 8. INQUIRIES — CANONICAL CONTRACT WITH SEPARATE UUID & RECEIPT_UID
-- ==============================================================================
ALTER TABLE public.inquiries
  ADD COLUMN IF NOT EXISTS receipt_uid TEXT,
  ADD COLUMN IF NOT EXISTS company TEXT,
  ADD COLUMN IF NOT EXISTS project_type TEXT,
  ADD COLUMN IF NOT EXISTS budget_range TEXT,
  ADD COLUMN IF NOT EXISTS preferred_contact TEXT DEFAULT 'Email',
  ADD COLUMN IF NOT EXISTS description TEXT;

DO $$ BEGIN ALTER TABLE public.inquiries ALTER COLUMN discipline DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.inquiries ALTER COLUMN timeline DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.inquiries ALTER COLUMN budget_tier DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.inquiries ALTER COLUMN comm_channel DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public.inquiries ALTER COLUMN scope DROP NOT NULL; EXCEPTION WHEN undefined_column THEN NULL; END $$;

-- Backfill canonical fields & generate unique receipt_uid for any legacy rows
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'inquiries' AND column_name = 'discipline') THEN
    UPDATE public.inquiries SET project_type = COALESCE(project_type, discipline, 'General Inquiry') WHERE project_type IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'inquiries' AND column_name = 'budget_tier') THEN
    UPDATE public.inquiries SET budget_range = COALESCE(budget_range, budget_tier, 'Flexible') WHERE budget_range IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'inquiries' AND column_name = 'comm_channel') THEN
    UPDATE public.inquiries SET preferred_contact = COALESCE(preferred_contact, comm_channel, 'Email') WHERE preferred_contact IS NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'inquiries' AND column_name = 'scope') THEN
    UPDATE public.inquiries SET description = COALESCE(description, scope, '') WHERE description IS NULL;
  END IF;
END $$;

UPDATE public.inquiries
SET receipt_uid = COALESCE(
  substring(COALESCE(notes, '') FROM 'PSC-\d{4}-[A-Z0-9]+'),
  substring(COALESCE(description, '') FROM 'PSC-\d{4}-[A-Z0-9]+'),
  'PSC-' || to_char(COALESCE(created_at, NOW()), 'YYYY') || '-' || upper(substr(replace(id::text, '-', ''), 1, 6))
)
WHERE receipt_uid IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_inquiries_receipt_uid ON public.inquiries (receipt_uid);
CREATE INDEX IF NOT EXISTS idx_inquiries_status_created ON public.inquiries (status, created_at DESC);

DROP TRIGGER IF EXISTS trg_inquiries_updated_at ON public.inquiries;
CREATE TRIGGER trg_inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ==============================================================================
-- 9. NEWSLETTER SUBSCRIBERS (Real persistence for active newsletter form)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  source TEXT DEFAULT 'contact_page',
  status TEXT DEFAULT 'subscribed' CHECK (status IN ('subscribed', 'unsubscribed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- 10. SITE SETTINGS TRIGGER
-- ==============================================================================
DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ==============================================================================
-- 11. HARDENED ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- PROFILES: No public email leakage; no self-promotion to admin
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile or admins view all" ON public.profiles;
DROP POLICY IF EXISTS "Admins can manage all profiles" ON public.profiles;

CREATE POLICY "Users can view own profile or admins view all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can manage all profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- PROJECTS: Public reads published ONLY; admins manage all
DROP POLICY IF EXISTS "Projects are viewable by everyone" ON public.projects;
DROP POLICY IF EXISTS "Only admins can modify projects" ON public.projects;
DROP POLICY IF EXISTS "Published projects are viewable by everyone" ON public.projects;

CREATE POLICY "Published projects are viewable by everyone"
  ON public.projects FOR SELECT
  USING (published = true OR public.is_admin());

CREATE POLICY "Only admins can modify projects"
  ON public.projects FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- PROJECT IMAGES: Public reads only for published projects
DROP POLICY IF EXISTS "Project images are viewable by everyone" ON public.project_images;
DROP POLICY IF EXISTS "Only admins can modify project images" ON public.project_images;

CREATE POLICY "Project images are viewable by everyone"
  ON public.project_images FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_images.project_id AND p.published = true
    )
  );

CREATE POLICY "Only admins can modify project images"
  ON public.project_images FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- GAMES: Public reads published ONLY; admins manage all
DROP POLICY IF EXISTS "Games are viewable by everyone" ON public.games;
DROP POLICY IF EXISTS "Only admins can modify games" ON public.games;
DROP POLICY IF EXISTS "Published games are viewable by everyone" ON public.games;

CREATE POLICY "Published games are viewable by everyone"
  ON public.games FOR SELECT
  USING (published = true OR public.is_admin());

CREATE POLICY "Only admins can modify games"
  ON public.games FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- SERVICES: Public reads published ONLY; admins manage all
DROP POLICY IF EXISTS "Services are viewable by everyone" ON public.services;
DROP POLICY IF EXISTS "Only admins can modify services" ON public.services;
DROP POLICY IF EXISTS "Published services are viewable by everyone" ON public.services;

CREATE POLICY "Published services are viewable by everyone"
  ON public.services FOR SELECT
  USING (published = true OR public.is_admin());

CREATE POLICY "Only admins can modify services"
  ON public.services FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- INQUIRIES: Public can INSERT valid inquiries; ONLY admins can SELECT/UPDATE/DELETE
-- First drop any legacy/custom-named policies on inquiries to eliminate residual public SELECT exposure
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'inquiries'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.inquiries', pol.policyname);
  END LOOP;
END $$;

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an inquiry"
  ON public.inquiries FOR INSERT
  WITH CHECK (
    length(trim(COALESCE(full_name, ''))) >= 2
    AND length(trim(COALESCE(email, ''))) >= 5
    AND position('@' IN email) > 1
  );

CREATE POLICY "Only admins can view inquiries"
  ON public.inquiries FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Only admins can update inquiries"
  ON public.inquiries FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Only admins can delete inquiries"
  ON public.inquiries FOR DELETE
  USING (public.is_admin());

-- NEWSLETTER SUBSCRIBERS: Public INSERT; Admin SELECT/UPDATE/DELETE
DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "Only admins can manage newsletter" ON public.newsletter_subscribers;

CREATE POLICY "Anyone can subscribe to newsletter"
  ON public.newsletter_subscribers FOR INSERT
  WITH CHECK (
    length(trim(COALESCE(email, ''))) >= 5
    AND position('@' IN email) > 1
  );

CREATE POLICY "Only admins can manage newsletter"
  ON public.newsletter_subscribers FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- SITE SETTINGS: Public read (non-secret public metadata only); Admin write
DROP POLICY IF EXISTS "Site settings viewable by everyone" ON public.site_settings;
DROP POLICY IF EXISTS "Only admins can modify site settings" ON public.site_settings;

CREATE POLICY "Site settings viewable by everyone"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Only admins can modify site settings"
  ON public.site_settings FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- 12. STORAGE BUCKETS & HARDENED POLICIES
-- ==============================================================================
UPDATE storage.buckets
SET
  file_size_limit = 5242880, -- 5 MB
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']
WHERE id IN ('project-media', 'game-media');

UPDATE storage.buckets
SET
  public = false,
  file_size_limit = 10485760, -- 10 MB
  allowed_mime_types = ARRAY['application/pdf', 'text/plain', 'application/json']
WHERE id = 'documents';

DROP POLICY IF EXISTS "Admins can manage private documents" ON storage.objects;
CREATE POLICY "Admins can manage private documents"
  ON storage.objects FOR ALL
  USING (bucket_id = 'documents' AND (auth.role() = 'service_role' OR public.is_admin()))
  WITH CHECK (bucket_id = 'documents' AND (auth.role() = 'service_role' OR public.is_admin()));
