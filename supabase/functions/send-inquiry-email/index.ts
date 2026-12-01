// Supabase Edge Function: send-inquiry-email
// Idempotent server-authoritative email retry/dispatch endpoint for already-persisted inquiries.
// Uses the exact same Turnstile verification, fail-closed Postgres rate limiter,
// atomic claim/finalize RPCs, and Resend Idempotency-Key engine as `submit-inquiry`.

import {
  checkFailClosedRateLimit,
  dispatchInquiryEmails,
  extractTrustedClientIp,
  fetchWithTimeout,
  FETCH_TIMEOUT_MS,
  getCorsHeaders,
  InquiryRecord,
  jsonResponse,
  verifyTurnstileServerSide,
} from '../_shared/inquiryEmailDispatcher.ts';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// @ts-expect-error Deno global in Supabase Edge Runtime
Deno.serve(async (req: Request) => {
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const corsHeaders = getCorsHeaders(req, Deno.env.get('ALLOWED_ORIGINS') || '');

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse(corsHeaders, 405, {
      success: false,
      clientSent: false,
      studioSent: false,
      error: 'Method not allowed.',
    });
  }

  // @ts-expect-error Deno global in Supabase Edge Runtime
  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const resendApiKey = Deno.env.get('RESEND_API_KEY') || '';
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'PsyCodes Studio <onboarding@resend.dev>';
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const studioEmail = Deno.env.get('STUDIO_EMAIL') || 'psycodestech@gmail.com';
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY') || '';
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const antiSpamMode = (Deno.env.get('ANTI_SPAM_MODE') || 'production').trim().toLowerCase();
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const expectedHostnames = (Deno.env.get('TURNSTILE_EXPECTED_HOSTNAMES') || '')
    .split(',')
    .map((h: string) => h.trim())
    .filter(Boolean);
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const expectedAction = (Deno.env.get('TURNSTILE_EXPECTED_ACTION') || '').trim();

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(corsHeaders, 503, {
      success: false,
      clientSent: false,
      studioSent: false,
      error: 'Server database credentials are not configured.',
    });
  }

  const clientIp = extractTrustedClientIp(req);
  const supabaseHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
  };

  try {
    // 1. Fail-closed durable Postgres rate limit
    const rateCheck = await checkFailClosedRateLimit({
      supabaseUrl,
      supabaseHeaders,
      bucketKey: `send-inquiry-email:${clientIp}`,
    });

    if (!rateCheck.allowed) {
      return jsonResponse(corsHeaders, rateCheck.status, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: rateCheck.error,
      });
    }

    // 2. Parse body & honeypot
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return jsonResponse(corsHeaders, 400, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Invalid JSON request body.',
      });
    }

    if (body.honeypot && String(body.honeypot).trim().length > 0) {
      return jsonResponse(corsHeaders, 200, {
        success: true,
        clientSent: false,
        studioSent: false,
      });
    }

    // 3. Production Turnstile verification
    if (antiSpamMode !== 'development') {
      if (!turnstileSecret) {
        return jsonResponse(corsHeaders, 503, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Production anti-spam protection (TURNSTILE_SECRET_KEY) is not configured.',
        });
      }

      const token = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
      const verification = await verifyTurnstileServerSide({
        secretKey: turnstileSecret,
        token,
        remoteIp: clientIp,
        expectedHostnames,
        expectedAction,
      });

      if (!verification.ok) {
        return jsonResponse(corsHeaders, verification.status, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: verification.error || 'Anti-spam verification failed.',
        });
      }
    }

    // 4. Validate inquiryId (never accept raw recipient/content from browser)
    const inquiryId = typeof body.inquiryId === 'string' ? body.inquiryId.trim() : '';
    if (!UUID_REGEX.test(inquiryId)) {
      return jsonResponse(corsHeaders, 400, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Valid persisted inquiryId (UUID) is required.',
      });
    }

    // 5. Retrieve authoritative inquiry from DB via service_role
    const inquiryRes = await fetchWithTimeout(
      `${supabaseUrl}/rest/v1/inquiries?id=eq.${encodeURIComponent(inquiryId)}&select=id,receipt_uid,full_name,email,company,whatsapp,project_type,budget_range,timeline,preferred_contact,description,nda_requested,created_at&limit=1`,
      { headers: supabaseHeaders },
      FETCH_TIMEOUT_MS
    );

    if (!inquiryRes.ok) {
      return jsonResponse(corsHeaders, 502, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Failed to retrieve persisted inquiry record.',
      });
    }

    const rows = await inquiryRes.json().catch(() => []);
    const inquiry: InquiryRecord | undefined = Array.isArray(rows) ? rows[0] : undefined;

    if (!inquiry) {
      return jsonResponse(corsHeaders, 404, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Inquiry record not found.',
      });
    }

    if (!resendApiKey) {
      return jsonResponse(corsHeaders, 503, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Email service secret RESEND_API_KEY is not configured on the server.',
      });
    }

    const { studioOutcome, clientOutcome } = await dispatchInquiryEmails({
      inquiry,
      supabaseUrl,
      supabaseHeaders,
      resendApiKey,
      fromEmail,
      studioEmail,
    });

    const studioSent = studioOutcome.status === 'sent';
    const clientSent = clientOutcome.status === 'sent';

    return jsonResponse(corsHeaders, 200, {
      success: studioSent || clientSent,
      studioSent,
      clientSent,
      studioStatus: studioOutcome.status,
      clientStatus: clientOutcome.status,
      alreadyDispatched: studioOutcome.alreadySent && clientOutcome.alreadySent,
      finalizationFailed: Boolean(studioOutcome.finalizationFailed || clientOutcome.finalizationFailed),
      requiresDomainVerification: clientOutcome.requiresDomainVerification,
      error: !studioSent
        ? studioOutcome.error
        : !clientSent
          ? clientOutcome.error
          : undefined,
    });
  } catch (err) {
    return jsonResponse(corsHeaders, 500, {
      success: false,
      clientSent: false,
      studioSent: false,
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    });
  }
});
