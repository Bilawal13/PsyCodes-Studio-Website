-- ==============================================================================
-- PSYCODES STUDIO — FINAL PRODUCTION HARDENING MIGRATION (FORWARD-ONLY)
-- ==============================================================================
-- Safe to run on live databases with existing inquiries and delivery history.
-- NEVER drops tables or columns containing existing data.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. ATOMIC EMAIL DISPATCH CLAIM TABLE (INDEPENDENT STUDIO & CLIENT LOCKING)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.inquiry_email_dispatches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inquiry_id UUID NOT NULL REFERENCES public.inquiries(id) ON DELETE CASCADE,
  recipient_kind TEXT NOT NULL CHECK (recipient_kind IN ('studio', 'client')),
  status TEXT NOT NULL DEFAULT 'claimed' CHECK (status IN ('claimed', 'sent', 'failed')),
  idempotency_key TEXT NOT NULL,
  provider_message_id TEXT,
  claimed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sent_at TIMESTAMPTZ,
  last_error TEXT,
  attempts INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_inquiry_email_dispatch UNIQUE (inquiry_id, recipient_kind)
);

CREATE INDEX IF NOT EXISTS idx_inquiry_email_dispatches_inquiry
  ON public.inquiry_email_dispatches (inquiry_id, recipient_kind);

ALTER TABLE public.inquiry_email_dispatches ENABLE ROW LEVEL SECURITY;

-- Service-role only: drop any accidental public/authenticated policies
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'inquiry_email_dispatches'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.inquiry_email_dispatches', pol.policyname);
  END LOOP;
END $$;

-- Preserve existing delivery history from public.inquiries into inquiry_email_dispatches
INSERT INTO public.inquiry_email_dispatches (
  inquiry_id, recipient_kind, status, idempotency_key, claimed_at, sent_at, attempts
)
SELECT
  id,
  'studio',
  'sent',
  'inquiry-' || id::text || '-studio',
  studio_email_sent_at,
  studio_email_sent_at,
  GREATEST(COALESCE(email_dispatch_attempts, 1), 1)
FROM public.inquiries
WHERE studio_email_sent_at IS NOT NULL
ON CONFLICT (inquiry_id, recipient_kind) DO NOTHING;

INSERT INTO public.inquiry_email_dispatches (
  inquiry_id, recipient_kind, status, idempotency_key, claimed_at, sent_at, attempts
)
SELECT
  id,
  'client',
  'sent',
  'inquiry-' || id::text || '-client',
  client_email_sent_at,
  client_email_sent_at,
  GREATEST(COALESCE(email_dispatch_attempts, 1), 1)
FROM public.inquiries
WHERE client_email_sent_at IS NOT NULL
ON CONFLICT (inquiry_id, recipient_kind) DO NOTHING;

-- ------------------------------------------------------------------------------
-- 2. ATOMIC CLAIM RPC (CONCURRENCY-SAFE + CRASH-RECOVERY VIA STALE LOCK WINDOW)
-- ------------------------------------------------------------------------------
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

  -- Try atomic first-time claim
  INSERT INTO public.inquiry_email_dispatches (
    inquiry_id, recipient_kind, status, idempotency_key, claimed_at, attempts, updated_at
  )
  VALUES (
    p_inquiry_id, p_recipient_kind, 'claimed', v_key, v_now, 1, v_now
  )
  ON CONFLICT (inquiry_id, recipient_kind) DO NOTHING
  RETURNING * INTO v_row;

  IF FOUND THEN
    RETURN QUERY SELECT 'claimed'::TEXT, v_row.idempotency_key, v_row.attempts;
    RETURN;
  END IF;

  -- Row already exists: lock row for update so simultaneous requests serialize cleanly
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

  -- Either previous attempt failed OR claim lock went stale (instance crash recovery).
  -- Re-claim with the SAME deterministic idempotency_key so Resend deduplicates if prior send succeeded.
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

-- ------------------------------------------------------------------------------
-- 3. ATOMIC FINALIZE RPC (RECORDS KNOWN DELIVERY OR FAILURE OUTCOME)
-- ------------------------------------------------------------------------------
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
BEGIN
  IF p_recipient_kind NOT IN ('studio', 'client') THEN
    RAISE EXCEPTION 'Invalid recipient_kind: %', p_recipient_kind;
  END IF;
  IF p_status NOT IN ('sent', 'failed') THEN
    RAISE EXCEPTION 'Invalid finalize status: %', p_status;
  END IF;

  UPDATE public.inquiry_email_dispatches
  SET
    status = p_status,
    provider_message_id = COALESCE(p_provider_message_id, provider_message_id),
    sent_at = CASE WHEN p_status = 'sent' THEN COALESCE(sent_at, v_now) ELSE sent_at END,
    last_error = CASE WHEN p_status = 'sent' THEN NULL ELSE left(COALESCE(p_error, 'Unknown dispatch failure'), 500) END,
    updated_at = v_now
  WHERE inquiry_id = p_inquiry_id AND recipient_kind = p_recipient_kind;

  -- Mirror delivery status onto public.inquiries for admin telemetry compatibility
  IF p_recipient_kind = 'studio' THEN
    UPDATE public.inquiries
    SET
      studio_email_sent_at = CASE WHEN p_status = 'sent' THEN COALESCE(studio_email_sent_at, v_now) ELSE studio_email_sent_at END,
      email_dispatch_attempts = COALESCE(email_dispatch_attempts, 0) + 1,
      email_last_error = CASE WHEN p_status = 'sent' THEN NULL ELSE left(COALESCE(p_error, 'Studio email failed'), 500) END
    WHERE id = p_inquiry_id;
  ELSE
    UPDATE public.inquiries
    SET
      client_email_sent_at = CASE WHEN p_status = 'sent' THEN COALESCE(client_email_sent_at, v_now) ELSE client_email_sent_at END,
      email_dispatch_attempts = COALESCE(email_dispatch_attempts, 0) + 1,
      email_last_error = CASE WHEN p_status = 'sent' THEN NULL ELSE left(COALESCE(p_error, 'Client receipt failed'), 500) END
    WHERE id = p_inquiry_id;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.finalize_inquiry_email_dispatch(UUID, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.finalize_inquiry_email_dispatch(UUID, TEXT, TEXT, TEXT, TEXT) TO service_role;
