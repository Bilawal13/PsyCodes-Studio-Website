// Supabase Edge Function: send-inquiry-email
// Production-hardened, server-authoritative, concurrency-safe inquiry email dispatcher.
//
// Security & Reliability Guarantees:
// 1. Server-Authoritative: Accepts ONLY `{ inquiryId, turnstileToken?, honeypot? }` and fetches
//    the persisted record from `public.inquiries` using SUPABASE_SERVICE_ROLE_KEY.
// 2. Fail-Closed Durable Rate Limiting: Calls Postgres `check_and_increment_rate_limit` with a
//    strict timeout; if the RPC fails, times out, or returns an unexpected response, the request
//    is rejected with HTTP 503 — emails are NEVER dispatched without confirmed rate-limit clearance.
// 3. Enforced Production Anti-Spam: When `ANTI_SPAM_MODE !== 'development'` (the default),
//    `TURNSTILE_SECRET_KEY` MUST be configured and a valid Turnstile token MUST pass Cloudflare
//    server-side verification (fail closed on missing secret, missing token, or invalid/expired token).
// 4. Truly Idempotent Atomic Dispatch Claims: Uses Postgres `claim_inquiry_email_dispatch`
//    (row-level lock + unique constraint per `(inquiry_id, recipient_kind)`) AND passes the
//    deterministic `Idempotency-Key` header to Resend so concurrent requests and crash-retries
//    NEVER produce duplicate studio notifications or duplicate client receipts.
//
// Required Supabase secrets (Production):
//   supabase secrets set RESEND_API_KEY="re_..."
//   supabase secrets set RESEND_FROM_EMAIL="PsyCodes Studio <noreply@psycodestudio.tech>"
//   supabase secrets set STUDIO_EMAIL="psycodestech@gmail.com"
//   supabase secrets set TURNSTILE_SECRET_KEY="0x..."
//   supabase secrets set ALLOWED_ORIGINS="https://www.psycodestudio.tech,https://psycodestudio.tech"
// Optional for deliberate local dev ONLY:
//   supabase secrets set ANTI_SPAM_MODE="development"

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600; // 10 minutes
const STALE_LOCK_SECONDS = 120; // 2 minutes crash-recovery window
const FETCH_TIMEOUT_MS = 8000;

interface InquiryRecord {
  id: string;
  receipt_uid: string;
  full_name: string;
  email: string;
  company: string | null;
  whatsapp: string | null;
  project_type: string;
  budget_range: string;
  timeline: string | null;
  preferred_contact: string;
  description: string;
  nda_requested: boolean;
  created_at: string;
}

type ClaimState = 'claimed' | 'already_sent' | 'in_progress';
type DeliveryStatus = 'sent' | 'in_progress' | 'failed';

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = FETCH_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function getCorsHeaders(req: Request): Record<string, string> {
  // @ts-expect-error Deno global in Supabase Edge Runtime
  const configured = (Deno.env.get('ALLOWED_ORIGINS') || '')
    .split(',')
    .map((o: string) => o.trim())
    .filter(Boolean);

  const reqOrigin = req.headers.get('origin') || '';
  const allowOrigin =
    configured.length === 0
      ? '*'
      : configured.includes(reqOrigin)
        ? reqOrigin
        : configured[0];

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function jsonResponse(
  corsHeaders: Record<string, string>,
  status: number,
  body: Record<string, unknown>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function extractTrustedClientIp(req: Request): string {
  // Prefer platform-set edge proxy headers (Cloudflare / Supabase Edge) over client-spoofable headers
  const cfIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const xff = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (xff) return xff;

  return 'unidentified';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(inquiry: InquiryRecord, isForClient: boolean): string {
  const uid = escapeHtml(inquiry.receipt_uid || inquiry.id);
  const name = escapeHtml(inquiry.full_name);
  const email = escapeHtml(inquiry.email);
  const projectType = escapeHtml(inquiry.project_type || 'General Inquiry');
  const budget = escapeHtml(inquiry.budget_range || 'Flexible');
  const description = escapeHtml(inquiry.description || '');

  const title = isForClient
    ? 'We received your project inquiry'
    : `New Studio Inquiry — ${projectType}`;

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #080C18; color: #F8FAFC; padding: 32px; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #1E293B;">
      <div style="font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #00DDEB; margin-bottom: 8px;">
        PsyCodes Studio &middot; Receipt ${uid}
      </div>
      <h1 style="font-size: 22px; margin: 0 0 16px; color: #FFFFFF;">${title}</h1>
      <p style="font-size: 14px; color: #CBD5E1; line-height: 1.6; margin: 0 0 24px;">
        ${
          isForClient
            ? `Hi ${name}, thank you for reaching out to PsyCodes Studio. Your inquiry has been logged under receipt <strong>${uid}</strong> and our team will respond within 24 hours.`
            : `A new inquiry was submitted by <strong>${name}</strong> (${email}).`
        }
      </p>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px;">
        <tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Receipt UID</td><td style="padding: 8px 0; color: #00DDEB; font-weight: 600; border-bottom: 1px solid #1E293B;">${uid}</td></tr>
        <tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Subject / Scope</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${projectType}</td></tr>
        <tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Budget</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${budget}</td></tr>
        ${inquiry.company ? `<tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Company</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(inquiry.company)}</td></tr>` : ''}
        ${inquiry.whatsapp ? `<tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">WhatsApp</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(inquiry.whatsapp)}</td></tr>` : ''}
        ${inquiry.nda_requested ? `<tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">NDA Requested</td><td style="padding: 8px 0; color: #F59E0B; border-bottom: 1px solid #1E293B;">Yes</td></tr>` : ''}
      </table>
      <div style="padding: 16px; background: #101426; border-radius: 10px; border: 1px solid #1E293B; font-size: 13px; color: #E2E8F0; line-height: 1.6; white-space: pre-wrap;">${description}</div>
      <div style="margin-top: 24px; font-size: 11px; color: #64748B;">
        PsyCodes Studio &middot; Karachi, Pakistan &middot; Code. Create. Automate.
      </div>
    </div>
  `;
}

async function verifyTurnstile(
  secretKey: string,
  token: string,
  remoteIp: string
): Promise<{ ok: boolean; error?: string }> {
  if (!token || token.length > 2048) {
    return { ok: false, error: 'Anti-spam verification token is required.' };
  }
  const form = new URLSearchParams();
  form.append('secret', secretKey);
  form.append('response', token);
  if (remoteIp && remoteIp !== 'unidentified') {
    form.append('remoteip', remoteIp);
  }
  try {
    const res = await fetchWithTimeout(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body: form },
      FETCH_TIMEOUT_MS
    );
    if (!res.ok) {
      return { ok: false, error: 'Anti-spam verification service unavailable.' };
    }
    const data = await res.json().catch(() => ({}));
    if (!data?.success) {
      return {
        ok: false,
        error: 'Anti-spam verification failed or expired. Please complete the challenge again.',
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Anti-spam verification timed out. Please try again.' };
  }
}

// @ts-expect-error Deno global in Supabase Edge Runtime
Deno.serve(async (req: Request) => {
  const corsHeaders = getCorsHeaders(req);

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse(corsHeaders, 405, {
      success: false,
      clientSent: false,
      studioSent: false,
      error: 'Method not allowed',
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
    // 1. FAIL-CLOSED DURABLE RATE LIMITING (never sends emails if RPC fails or times out)
    let rateAllowed = false;
    try {
      const rlRes = await fetchWithTimeout(
        `${supabaseUrl}/rest/v1/rpc/check_and_increment_rate_limit`,
        {
          method: 'POST',
          headers: supabaseHeaders,
          body: JSON.stringify({
            p_bucket_key: `send-inquiry-email:${clientIp}`,
            p_max_requests: RATE_LIMIT_MAX,
            p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
          }),
        },
        FETCH_TIMEOUT_MS
      );

      if (!rlRes.ok) {
        return jsonResponse(corsHeaders, 503, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Rate-limit service temporarily unavailable. Please retry shortly.',
        });
      }

      const rlRows = await rlRes.json().catch(() => null);
      const rl = Array.isArray(rlRows) ? rlRows[0] : rlRows;
      if (!rl || typeof rl.allowed !== 'boolean') {
        return jsonResponse(corsHeaders, 503, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Rate-limit verification returned an invalid response. Please retry shortly.',
        });
      }

      rateAllowed = rl.allowed;
    } catch {
      return jsonResponse(corsHeaders, 503, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Rate-limit verification timed out. Please retry shortly.',
      });
    }

    if (!rateAllowed) {
      return jsonResponse(corsHeaders, 429, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Too many requests. Please try again later.',
      });
    }

    // 2. Parse & validate JSON request body
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return jsonResponse(corsHeaders, 400, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Invalid JSON request body.',
      });
    }

    // Honeypot trap
    if (body.honeypot && String(body.honeypot).trim().length > 0) {
      return jsonResponse(corsHeaders, 200, {
        success: true,
        clientSent: false,
        studioSent: false,
      });
    }

    // 3. ENFORCED PRODUCTION ANTI-SPAM (Turnstile fail-closed in production)
    const isDevAntiSpamBypass = antiSpamMode === 'development';
    if (!isDevAntiSpamBypass) {
      if (!turnstileSecret) {
        return jsonResponse(corsHeaders, 503, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Production anti-spam protection (TURNSTILE_SECRET_KEY) is not configured.',
        });
      }

      const token = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
      if (!token) {
        return jsonResponse(corsHeaders, 400, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Anti-spam verification token is required.',
        });
      }

      const verification = await verifyTurnstile(turnstileSecret, token, clientIp);
      if (!verification.ok) {
        return jsonResponse(corsHeaders, 403, {
          success: false,
          clientSent: false,
          studioSent: false,
          error: verification.error || 'Anti-spam verification failed.',
        });
      }
    }

    // 4. Validate inquiryId (ONLY identifier accepted from browser)
    const inquiryId = typeof body.inquiryId === 'string' ? body.inquiryId.trim() : '';
    if (!UUID_REGEX.test(inquiryId)) {
      return jsonResponse(corsHeaders, 400, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Valid persisted inquiryId (UUID) is required.',
      });
    }

    // 5. Fetch authoritative inquiry record from Supabase via service_role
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

    if (
      !inquiry.full_name ||
      inquiry.full_name.length > 150 ||
      !inquiry.email ||
      !inquiry.email.includes('@') ||
      inquiry.email.length > 200 ||
      !inquiry.project_type ||
      inquiry.project_type.length > 250
    ) {
      return jsonResponse(corsHeaders, 422, {
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Persisted inquiry failed server validation.',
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

    // 6. ATOMIC CLAIM + RESEND IDEMPOTENCY-KEY DISPATCH PER RECIPIENT
    const claimDispatch = async (
      recipientKind: 'studio' | 'client'
    ): Promise<{ state: ClaimState; idempotencyKey: string } | { error: string }> => {
      try {
        const res = await fetchWithTimeout(
          `${supabaseUrl}/rest/v1/rpc/claim_inquiry_email_dispatch`,
          {
            method: 'POST',
            headers: supabaseHeaders,
            body: JSON.stringify({
              p_inquiry_id: inquiry.id,
              p_recipient_kind: recipientKind,
              p_stale_lock_seconds: STALE_LOCK_SECONDS,
            }),
          },
          FETCH_TIMEOUT_MS
        );

        if (!res.ok) {
          return { error: `Failed to acquire ${recipientKind} dispatch lock.` };
        }
        const data = await res.json().catch(() => []);
        const row = Array.isArray(data) ? data[0] : data;
        if (!row?.claim_state || !row?.idempotency_key) {
          return { error: `Invalid ${recipientKind} dispatch claim response.` };
        }
        return {
          state: row.claim_state as ClaimState,
          idempotencyKey: String(row.idempotency_key),
        };
      } catch {
        return { error: `Timed out acquiring ${recipientKind} dispatch lock.` };
      }
    };

    const finalizeDispatch = async (
      recipientKind: 'studio' | 'client',
      status: 'sent' | 'failed',
      providerMessageId?: string,
      errorMsg?: string
    ): Promise<boolean> => {
      try {
        const res = await fetchWithTimeout(
          `${supabaseUrl}/rest/v1/rpc/finalize_inquiry_email_dispatch`,
          {
            method: 'POST',
            headers: supabaseHeaders,
            body: JSON.stringify({
              p_inquiry_id: inquiry.id,
              p_recipient_kind: recipientKind,
              p_status: status,
              p_provider_message_id: providerMessageId || null,
              p_error: errorMsg || null,
            }),
          },
          FETCH_TIMEOUT_MS
        );
        return res.ok;
      } catch {
        return false;
      }
    };

    const sendViaResend = async (
      idempotencyKey: string,
      payload: {
        from: string;
        to: string[];
        reply_to?: string;
        subject: string;
        html: string;
      }
    ) => {
      try {
        const res = await fetchWithTimeout(
          'https://api.resend.com/emails',
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
              'Idempotency-Key': idempotencyKey,
            },
            body: JSON.stringify(payload),
          },
          FETCH_TIMEOUT_MS
        );

        if (res.ok) {
          const okData = await res.json().catch(() => ({}));
          return {
            ok: true,
            messageId: okData?.id ? String(okData.id) : undefined,
            requiresDomainVerification: false,
            error: undefined,
          };
        }

        const errData = await res.json().catch(() => ({}));
        const msg = String(errData?.message || res.statusText);
        return {
          ok: false,
          messageId: undefined,
          requiresDomainVerification: res.status === 403 || msg.includes('verify a domain'),
          error: msg,
        };
      } catch {
        return {
          ok: false,
          messageId: undefined,
          requiresDomainVerification: false,
          error: 'Email provider request timed out.',
        };
      }
    };

    const uid = inquiry.receipt_uid || inquiry.id;

    const processRecipient = async (
      kind: 'studio' | 'client'
    ): Promise<{
      status: DeliveryStatus;
      alreadySent: boolean;
      requiresDomainVerification: boolean;
      error?: string;
    }> => {
      const claim = await claimDispatch(kind);
      if ('error' in claim) {
        return {
          status: 'failed',
          alreadySent: false,
          requiresDomainVerification: false,
          error: claim.error,
        };
      }

      if (claim.state === 'already_sent') {
        return { status: 'sent', alreadySent: true, requiresDomainVerification: false };
      }

      if (claim.state === 'in_progress') {
        // Another concurrent worker holds an active lock — never send a duplicate!
        return {
          status: 'in_progress',
          alreadySent: false,
          requiresDomainVerification: false,
          error: `${kind} email dispatch is currently in progress.`,
        };
      }

      const sendRes =
        kind === 'studio'
          ? await sendViaResend(claim.idempotencyKey, {
              from: fromEmail,
              to: [studioEmail],
              reply_to: inquiry.email,
              subject: `[PsyCodes Inquiry ${uid}] ${inquiry.project_type} — ${inquiry.full_name}`,
              html: buildEmailHtml(inquiry, false),
            })
          : await sendViaResend(claim.idempotencyKey, {
              from: fromEmail,
              to: [inquiry.email],
              reply_to: studioEmail,
              subject: `[PsyCodes Receipt ${uid}] We received your inquiry`,
              html: buildEmailHtml(inquiry, true),
            });

      if (sendRes.ok) {
        await finalizeDispatch(kind, 'sent', sendRes.messageId);
        return { status: 'sent', alreadySent: false, requiresDomainVerification: false };
      }

      await finalizeDispatch(kind, 'failed', undefined, sendRes.error);
      return {
        status: 'failed',
        alreadySent: false,
        requiresDomainVerification: sendRes.requiresDomainVerification,
        error: sendRes.error,
      };
    };

    const studioOutcome = await processRecipient('studio');
    const clientOutcome = await processRecipient('client');

    const studioSent = studioOutcome.status === 'sent';
    const clientSent = clientOutcome.status === 'sent';
    const alreadyDispatched = studioOutcome.alreadySent && clientOutcome.alreadySent;

    return jsonResponse(corsHeaders, 200, {
      success: studioSent || clientSent,
      studioSent,
      clientSent,
      studioStatus: studioOutcome.status,
      clientStatus: clientOutcome.status,
      alreadyDispatched,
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
      error: err instanceof Error ? err.message : 'Unexpected server error',
    });
  }
});
