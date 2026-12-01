-- ==============================================================================
-- PSYCODES STUDIO — FINAL REMAINING PRODUCTION FIXES (FORWARD-ONLY, IDEMPOTENT)
-- ==============================================================================
-- 1. Explicit Services Catalogue Initialization (distinguishes fresh DB vs
--    intentionally empty/unpublished catalogue without exposing draft rows).
-- 2. Removes direct anonymous INSERT on public.inquiries (public submissions
--    must pass Turnstile + fail-closed rate limiting in `submit-inquiry`).
-- 3. Hardens `inquiry_email_dispatches` with `'uncertain'` state, 24h Resend
--    idempotency window tracking, and safe crash/finalization recovery.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. EXPLICIT SERVICES CATALOGUE INITIALIZATION & SINGLE-TRIP PUBLIC RPC
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.mark_services_catalog_initialized()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.site_settings (key, value, description, is_public, updated_at)
  VALUES (
    'services_catalog_initialized',
    '{"initialized": true}'::jsonb,
    'Indicates whether the services catalogue has been initialized in Supabase.',
    true,
    NOW()
  )
  ON CONFLICT (key) DO UPDATE
  SET value = '{"initialized": true}'::jsonb,
      is_public = true,
      updated_at = NOW();

  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS trg_services_mark_initialized ON public.services;
CREATE TRIGGER trg_services_mark_initialized
  AFTER INSERT OR UPDATE OR DELETE ON public.services
  FOR EACH STATEMENT
  EXECUTE FUNCTION public.mark_services_catalog_initialized();

-- If public.services already contains any row (published or draft), mark initialized now
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.services) THEN
    INSERT INTO public.site_settings (key, value, description, is_public, updated_at)
    VALUES (
      'services_catalog_initialized',
      '{"initialized": true}'::jsonb,
      'Indicates whether the services catalogue has been initialized in Supabase.',
      true,
      NOW()
    )
    ON CONFLICT (key) DO UPDATE
    SET value = '{"initialized": true}'::jsonb,
        is_public = true,
        updated_at = NOW();
  END IF;
END $$;

-- Single round-trip public RPC: returns initialization status + published rows only.
-- Never leaks unpublished service rows to anon/authenticated callers.
CREATE OR REPLACE FUNCTION public.get_public_services_catalog()
RETURNS TABLE(initialized BOOLEAN, services JSONB)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_initialized BOOLEAN := FALSE;
  v_services JSONB := '[]'::jsonb;
BEGIN
  SELECT (
    EXISTS (SELECT 1 FROM public.services)
    OR EXISTS (
      SELECT 1 FROM public.site_settings
      WHERE key = 'services_catalog_initialized'
        AND COALESCE((value->>'initialized')::boolean, false) = true
    )
  ) INTO v_initialized;

  SELECT COALESCE(
    jsonb_agg(to_jsonb(s) ORDER BY s.display_order ASC, s.created_at ASC),
    '[]'::jsonb
  )
  INTO v_services
  FROM public.services s
  WHERE s.published = true;

  RETURN QUERY SELECT v_initialized, v_services;
END;
$$;

REVOKE ALL ON FUNCTION public.get_public_services_catalog() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_services_catalog() TO anon, authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 2. LOCK DOWN PUBLIC.INQUIRIES: REMOVE DIRECT ANONYMOUS INSERT
-- ------------------------------------------------------------------------------
-- Public inquiry submissions MUST go through the `submit-inquiry` Edge Function
-- (Turnstile + fail-closed rate limit + service_role insert).
-- Drop ALL existing INSERT policies (including any legacy/custom-named ones)
-- while preserving admin SELECT/UPDATE/DELETE access.
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'inquiries'
      AND cmd IN ('INSERT', 'ALL')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.inquiries', pol.policyname);
  END LOOP;
END $$;

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Only admins (or service_role, which bypasses RLS via protected Edge Function) can INSERT
CREATE POLICY "Only admins can insert inquiries directly"
  ON public.inquiries FOR INSERT
  WITH CHECK (public.is_admin());

-- Ensure admin SELECT / UPDATE / DELETE policies remain intact
DROP POLICY IF EXISTS "Only admins can view inquiries" ON public.inquiries;
CREATE POLICY "Only admins can view inquiries"
  ON public.inquiries FOR SELECT
  USING (public.is_admin());

DROP POLICY IF EXISTS "Only admins can update inquiries" ON public.inquiries;
CREATE POLICY "Only admins can update inquiries"
  ON public.inquiries FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Only admins can delete inquiries" ON public.inquiries;
CREATE POLICY "Only admins can delete inquiries"
  ON public.inquiries FOR DELETE
  USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 3. HARDEN EMAIL DISPATCH FINALIZATION & UNCERTAIN DELIVERY RECOVERY
-- ------------------------------------------------------------------------------
ALTER TABLE public.inquiry_email_dispatches
  ADD COLUMN IF NOT EXISTS finalization_error TEXT,
  ADD COLUMN IF NOT EXISTS idempotency_expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '24 hours');

-- Expand status CHECK constraint to include 'uncertain' (non-destructive)
DO $$
DECLARE
  c RECORD;
BEGIN
  FOR c IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.inquiry_email_dispatches'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%status%'
  LOOP
    EXECUTE format('ALTER TABLE public.inquiry_email_dispatches DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE public.inquiry_email_dispatches
  ADD CONSTRAINT inquiry_email_dispatches_status_chk
  CHECK (status IN ('claimed', 'sent', 'failed', 'uncertain'));

-- Replace claim RPC with 24h Resend idempotency retention awareness
CREATE OR REPLACE FUNCTION public.claim_inquiry_email_dispatch(
  p_inquiry_id UUID,
  p_recipient_kind TEXT,
  p_stale_lock_seconds INTEGER DEFAULT 120
)
RETURNS TABLE(
  claim_state TEXT,
  idempotency_key TEXT,
  attempts INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := NOW();
  v_stale_cutoff TIMESTAMPTZ := v_now - make_interval(secs => GREATEST(p_stale_lock_seconds, 30));
  v_key TEXT := 'inquiry-' || p_inquiry_id::text || '-' || p_recipient_kind;
  v_row public.inquiry_email_dispatches%ROWTYPE;
BEGIN
  IF p_recipient_kind NOT IN ('studio', 'client') THEN
    RAISE EXCEPTION 'Invalid recipient_kind: %', p_recipient_kind;
  END IF;

  INSERT INTO public.inquiry_email_dispatches (
    inquiry_id, recipient_kind, status, idempotency_key,
    claimed_at, idempotency_expires_at, attempts, updated_at
  )
  VALUES (
    p_inquiry_id, p_recipient_kind, 'claimed', v_key,
    v_now, v_now + INTERVAL '24 hours', 1, v_now
  )
  ON CONFLICT (inquiry_id, recipient_kind) DO NOTHING
  RETURNING * INTO v_row;

  IF FOUND THEN
    RETURN QUERY SELECT 'claimed'::TEXT, v_row.idempotency_key, v_row.attempts;
    RETURN;
  END IF;

  SELECT * INTO v_row
  FROM public.inquiry_email_dispatches
  WHERE inquiry_id = p_inquiry_id AND recipient_kind = p_recipient_kind
  FOR UPDATE;

  IF v_row.status = 'sent' THEN
    RETURN QUERY SELECT 'already_sent'::TEXT, v_row.idempotency_key, v_row.attempts;
    RETURN;
  END IF;

  IF v_row.status = 'claimed' AND v_row.claimed_at > v_stale_cutoff THEN
    RETURN QUERY SELECT 'in_progress'::TEXT, v_row.idempotency_key, v_row.attempts;
    RETURN;
  END IF;

  -- For 'uncertain' outcomes OR stale 'claimed' locks (crash between send & finalize):
  -- ONLY safe to retry automatically while inside Resend's 24h Idempotency-Key retention window.
  IF (v_row.status = 'uncertain' OR v_row.status = 'claimed') AND v_now >= v_row.idempotency_expires_at THEN
    RETURN QUERY SELECT 'manual_review_required'::TEXT, v_row.idempotency_key, v_row.attempts;
    RETURN;
  END IF;

  -- Safe re-claim using the EXACT SAME deterministic idempotency_key
  UPDATE public.inquiry_email_dispatches
  SET
    status = 'claimed',
    claimed_at = v_now,
    attempts = v_row.attempts + 1,
    updated_at = v_now
  WHERE id = v_row.id
  RETURNING * INTO v_row;

  RETURN QUERY SELECT 'claimed'::TEXT, v_row.idempotency_key, v_row.attempts;
END;
$$;

REVOKE ALL ON FUNCTION public.claim_inquiry_email_dispatch(UUID, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_inquiry_email_dispatch(UUID, TEXT, INTEGER) TO service_role;

-- Replace finalize RPC to support 'sent' | 'failed' | 'uncertain' and preserve provider_message_id
CREATE OR REPLACE FUNCTION public.finalize_inquiry_email_dispatch(
  p_inquiry_id UUID,
  p_recipient_kind TEXT,
  p_status TEXT,
  p_provider_message_id TEXT DEFAULT NULL,
  p_error TEXT DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_now TIMESTAMPTZ := NOW();
  v_sanitized_err TEXT := left(COALESCE(p_error, ''), 500);
BEGIN
  IF p_recipient_kind NOT IN ('studio', 'client') THEN
    RAISE EXCEPTION 'Invalid recipient_kind: %', p_recipient_kind;
  END IF;
  IF p_status NOT IN ('sent', 'failed', 'uncertain') THEN
    RAISE EXCEPTION 'Invalid finalize status: %', p_status;
  END IF;

  UPDATE public.inquiry_email_dispatches
  SET
    status = p_status,
    provider_message_id = COALESCE(p_provider_message_id, provider_message_id),
    sent_at = CASE WHEN p_status = 'sent' THEN COALESCE(sent_at, v_now) ELSE sent_at END,
    last_error = CASE WHEN p_status = 'sent' THEN NULL ELSE NULLIF(v_sanitized_err, '') END,
    finalization_error = CASE WHEN p_status = 'sent' THEN NULL ELSE finalization_error END,
    updated_at = v_now
  WHERE inquiry_id = p_inquiry_id AND recipient_kind = p_recipient_kind;

  IF p_recipient_kind = 'studio' THEN
    UPDATE public.inquiries
    SET
      studio_email_sent_at = CASE WHEN p_status = 'sent' THEN COALESCE(studio_email_sent_at, v_now) ELSE studio_email_sent_at END,
      email_dispatch_attempts = COALESCE(email_dispatch_attempts, 0) + 1,
      email_last_error = CASE WHEN p_status = 'sent' THEN NULL ELSE NULLIF(v_sanitized_err, '') END
    WHERE id = p_inquiry_id;
  ELSE
    UPDATE public.inquiries
    SET
      client_email_sent_at = CASE WHEN p_status = 'sent' THEN COALESCE(client_email_sent_at, v_now) ELSE client_email_sent_at END,
      email_dispatch_attempts = COALESCE(email_dispatch_attempts, 0) + 1,
      email_last_error = CASE WHEN p_status = 'sent' THEN NULL ELSE NULLIF(v_sanitized_err, '') END
    WHERE id = p_inquiry_id;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.finalize_inquiry_email_dispatch(UUID, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.finalize_inquiry_email_dispatch(UUID, TEXT, TEXT, TEXT, TEXT) TO service_role;
