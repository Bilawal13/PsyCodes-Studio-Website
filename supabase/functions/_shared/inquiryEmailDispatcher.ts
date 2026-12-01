// Shared server-side security & email dispatch utilities for PsyCodes Studio Edge Functions.
// Runs exclusively in Supabase Edge Runtime (Deno) with SUPABASE_SERVICE_ROLE_KEY.

export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_SECONDS = 600; // 10 minutes
export const STALE_LOCK_SECONDS = 120; // 2 minutes crash-recovery window
export const FETCH_TIMEOUT_MS = 8000;
export const FINALIZE_MAX_ATTEMPTS = 3;

export interface InquiryRecord {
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

export type ClaimState = 'claimed' | 'already_sent' | 'in_progress' | 'manual_review_required';
export type DeliveryStatus =
  | 'sent'
  | 'in_progress'
  | 'failed'
  | 'uncertain'
  | 'manual_review_required';

export interface RecipientDispatchOutcome {
  status: DeliveryStatus;
  alreadySent: boolean;
  requiresDomainVerification: boolean;
  providerMessageId?: string;
  finalizationFailed?: boolean;
  error?: string;
}

export async function fetchWithTimeout(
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

export function getCorsHeaders(req: Request, allowedOriginsEnv = ''): Record<string, string> {
  const configured = allowedOriginsEnv
    .split(',')
    .map((o) => o.trim())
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

export function jsonResponse(
  corsHeaders: Record<string, string>,
  status: number,
  body: Record<string, unknown>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

/**
 * Extracts client IP preferring trusted edge-injected headers over spoofable client headers.
 */
export function extractTrustedClientIp(req: Request): string {
  const cfIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const flyIp = req.headers.get('fly-client-ip')?.trim();
  if (flyIp) return flyIp;

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  // Last fallback: take first valid hop if present
  const xff = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (xff) return xff;

  return 'unidentified';
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildEmailHtml(inquiry: InquiryRecord, isForClient: boolean): string {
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

export async function verifyTurnstileServerSide(params: {
  secretKey: string;
  token: string;
  remoteIp: string;
  expectedHostnames?: string[];
  expectedAction?: string;
}): Promise<{ ok: boolean; status: number; error?: string }> {
  const { secretKey, token, remoteIp, expectedHostnames = [], expectedAction = '' } = params;

  if (!token || token.length > 2048) {
    return { ok: false, status: 400, error: 'Anti-spam verification token is required.' };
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
      return { ok: false, status: 503, error: 'Anti-spam verification service unavailable.' };
    }

    const data = await res.json().catch(() => ({}));
    if (!data?.success) {
      return {
        ok: false,
        status: 403,
        error: 'Anti-spam verification failed or expired. Please complete the challenge again.',
      };
    }

    if (expectedHostnames.length > 0) {
      const normalizedHost =
        typeof data.hostname === 'string' ? data.hostname.trim().toLowerCase() : '';
      if (!normalizedHost || !expectedHostnames.map((h) => h.toLowerCase()).includes(normalizedHost)) {
        return {
          ok: false,
          status: 403,
          error: 'Anti-spam verification hostname mismatch.',
        };
      }
    }

    if (expectedAction) {
      const actualAction = typeof data.action === 'string' ? data.action.trim() : '';
      if (!actualAction || actualAction !== expectedAction) {
        return {
          ok: false,
          status: 403,
          error: 'Anti-spam verification action mismatch.',
        };
      }
    }

    return { ok: true, status: 200 };
  } catch {
    return {
      ok: false,
      status: 503,
      error: 'Anti-spam verification timed out. Please try again.',
    };
  }
}

export async function checkFailClosedRateLimit(params: {
  supabaseUrl: string;
  supabaseHeaders: Record<string, string>;
  bucketKey: string;
  maxRequests?: number;
  windowSeconds?: number;
}): Promise<{ allowed: boolean; status: number; error?: string }> {
  const {
    supabaseUrl,
    supabaseHeaders,
    bucketKey,
    maxRequests = RATE_LIMIT_MAX,
    windowSeconds = RATE_LIMIT_WINDOW_SECONDS,
  } = params;

  try {
    const rlRes = await fetchWithTimeout(
      `${supabaseUrl}/rest/v1/rpc/check_and_increment_rate_limit`,
      {
        method: 'POST',
        headers: supabaseHeaders,
        body: JSON.stringify({
          p_bucket_key: bucketKey,
          p_max_requests: maxRequests,
          p_window_seconds: windowSeconds,
        }),
      },
      FETCH_TIMEOUT_MS
    );

    if (!rlRes.ok) {
      return {
        allowed: false,
        status: 503,
        error: 'Rate-limit service temporarily unavailable. Please retry shortly.',
      };
    }

    const rlRows = await rlRes.json().catch(() => null);
    const rl = Array.isArray(rlRows) ? rlRows[0] : rlRows;
    if (!rl || typeof rl.allowed !== 'boolean') {
      return {
        allowed: false,
        status: 503,
        error: 'Rate-limit verification returned an invalid response. Please retry shortly.',
      };
    }

    if (!rl.allowed) {
      return {
        allowed: false,
        status: 429,
        error: 'Too many requests. Please try again later.',
      };
    }

    return { allowed: true, status: 200 };
  } catch {
    return {
      allowed: false,
      status: 503,
      error: 'Rate-limit verification timed out. Please retry shortly.',
    };
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Atomic, concurrency-safe, finalization-hardened dispatcher for both Studio & Client emails.
 */
export async function dispatchInquiryEmails(params: {
  inquiry: InquiryRecord;
  supabaseUrl: string;
  supabaseHeaders: Record<string, string>;
  resendApiKey: string;
  fromEmail: string;
  studioEmail: string;
}): Promise<{
  studioOutcome: RecipientDispatchOutcome;
  clientOutcome: RecipientDispatchOutcome;
}> {
  const { inquiry, supabaseUrl, supabaseHeaders, resendApiKey, fromEmail, studioEmail } = params;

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

  // Retry DB finalization up to FINALIZE_MAX_ATTEMPTS to prevent leaving rows stuck in 'claimed'
  const finalizeWithRetry = async (
    recipientKind: 'studio' | 'client',
    status: 'sent' | 'failed' | 'uncertain',
    providerMessageId?: string,
    errorMsg?: string
  ): Promise<boolean> => {
    for (let attempt = 1; attempt <= FINALIZE_MAX_ATTEMPTS; attempt++) {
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
        if (res.ok) return true;
      } catch {
        // retry with backoff
      }
      if (attempt < FINALIZE_MAX_ATTEMPTS) {
        await sleep(attempt * 250);
      }
    }
    return false;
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
  ): Promise<{
    outcome: 'sent' | 'failed' | 'uncertain';
    messageId?: string;
    requiresDomainVerification: boolean;
    error?: string;
  }> => {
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
          outcome: 'sent',
          messageId: okData?.id ? String(okData.id) : undefined,
          requiresDomainVerification: false,
        };
      }

      const errData = await res.json().catch(() => ({}));
      const msg = String(errData?.message || res.statusText);
      // 5xx responses may have been accepted upstream; treat as uncertain rather than hard failed
      if (res.status >= 500) {
        return {
          outcome: 'uncertain',
          requiresDomainVerification: false,
          error: `Email provider returned ${res.status}; delivery outcome uncertain.`,
        };
      }

      return {
        outcome: 'failed',
        requiresDomainVerification: res.status === 403 || msg.includes('verify a domain'),
        error: msg,
      };
    } catch {
      // Network interruption or timeout: NEVER assume provider did not send
      return {
        outcome: 'uncertain',
        requiresDomainVerification: false,
        error: 'Email provider request timed out or was interrupted; delivery outcome uncertain.',
      };
    }
  };

  const uid = inquiry.receipt_uid || inquiry.id;

  const processRecipient = async (
    kind: 'studio' | 'client'
  ): Promise<RecipientDispatchOutcome> => {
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
      return {
        status: 'in_progress',
        alreadySent: false,
        requiresDomainVerification: false,
        error: `${kind} email dispatch is currently in progress.`,
      };
    }

    if (claim.state === 'manual_review_required') {
      return {
        status: 'manual_review_required',
        alreadySent: false,
        requiresDomainVerification: false,
        error: `${kind} email idempotency window expired after uncertain delivery; manual review required to avoid duplicates.`,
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

    const finalized = await finalizeWithRetry(
      kind,
      sendRes.outcome,
      sendRes.messageId,
      sendRes.error
    );

    if (!finalized) {
      // Explicit finalization failure handling: never silently report clean DB state
      return {
        status: 'uncertain',
        alreadySent: false,
        requiresDomainVerification: sendRes.requiresDomainVerification,
        providerMessageId: sendRes.messageId,
        finalizationFailed: true,
        error:
          sendRes.outcome === 'sent'
            ? 'Email was accepted by provider, but recording finalization in database failed; idempotent lock will recover safely.'
            : sendRes.error || 'Email dispatch failed and database finalization could not be recorded.',
      };
    }

    return {
      status: sendRes.outcome,
      alreadySent: false,
      requiresDomainVerification: sendRes.requiresDomainVerification,
      providerMessageId: sendRes.messageId,
      error: sendRes.error,
    };
  };

  const studioOutcome = await processRecipient('studio');
  const clientOutcome = await processRecipient('client');

  return { studioOutcome, clientOutcome };
}
