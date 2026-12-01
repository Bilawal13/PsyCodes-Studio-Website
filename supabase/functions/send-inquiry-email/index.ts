// Supabase Edge Function: send-inquiry-email
// Server-authoritative inquiry email dispatch via Resend API.
//
// Security model:
// 1. Accepts ONLY `{ inquiryId, turnstileToken?, honeypot? }` — NEVER trusts browser-supplied
//    recipient addresses or inquiry content as authoritative.
// 2. Retrieves the persisted inquiry record from `public.inquiries` using server-side
//    SUPABASE_SERVICE_ROLE_KEY credentials.
// 3. Uses durable Postgres-backed rate limiting (`public.check_and_increment_rate_limit`)
//    rather than ephemeral in-memory state.
// 4. Verifies Cloudflare Turnstile token when `TURNSTILE_SECRET_KEY` is configured.
// 5. Tracks studio notification (`studio_email_sent_at`) and client receipt (`client_email_sent_at`)
//    independently to prevent duplicate dispatches on retries.
// 6. CORS is enforced as browser policy only — NOT treated as authentication or abuse prevention.
//
// Required Supabase secrets:
//   supabase secrets set RESEND_API_KEY=re_...
//   supabase secrets set RESEND_FROM_EMAIL="PsyCodes Studio <noreply@psycodestudio.tech>"
//   supabase secrets set STUDIO_EMAIL="psycodestech@gmail.com"
// Optional Supabase secrets:
//   supabase secrets set TURNSTILE_SECRET_KEY="0x..."
//   supabase secrets set ALLOWED_ORIGINS="https://psycodestudio.tech,https://www.psycodestudio.tech,http://localhost:5173"

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600; // 10 minutes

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
  studio_email_sent_at: string | null;
  client_email_sent_at: string | null;
  email_dispatch_attempts: number;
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

async function verifyTurnstile(secretKey: string, token: string, remoteIp: string): Promise<boolean> {
  if (!token || token.length > 2048) return false;
  const form = new URLSearchParams();
  form.append('secret', secretKey);
  form.append('response', token);
  if (remoteIp && remoteIp !== 'unknown') {
    form.append('remoteip', remoteIp);
  }
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  if (!res.ok) return false;
  const data = await res.json().catch(() => ({}));
  return Boolean(data?.success);
}

// @ts-expect-error Deno global in Supabase Edge Runtime
Deno.serve(async (req: Request) => {
  const corsHeaders = getCorsHeaders(req);

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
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

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(
      JSON.stringify({
        success: false,
        clientSent: false,
        studioSent: false,
        error: 'Server database credentials are not configured.',
      }),
      { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  const clientIp =
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const supabaseHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    'Content-Type': 'application/json',
  };

  try {
    // 1. Durable Postgres-backed rate limiting (survives cold starts & multi-instance scaling)
    const rlRes = await fetch(`${supabaseUrl}/rest/v1/rpc/check_and_increment_rate_limit`, {
      method: 'POST',
      headers: supabaseHeaders,
      body: JSON.stringify({
        p_bucket_key: `send-inquiry-email:${clientIp}`,
        p_max_requests: RATE_LIMIT_MAX,
        p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
      }),
    });

    if (rlRes.ok) {
      const rlRows = await rlRes.json().catch(() => []);
      const rl = Array.isArray(rlRows) ? rlRows[0] : rlRows;
      if (rl && rl.allowed === false) {
        return new Response(
          JSON.stringify({
            success: false,
            clientSent: false,
            studioSent: false,
            error: 'Too many requests. Please try again later.',
          }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid JSON request body.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Honeypot trap
    if (body.honeypot && String(body.honeypot).trim().length > 0) {
      return new Response(
        JSON.stringify({ success: true, clientSent: false, studioSent: false }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Optional Turnstile verification (enforced whenever TURNSTILE_SECRET_KEY is configured)
    if (turnstileSecret) {
      const token = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
      const validHuman = await verifyTurnstile(turnstileSecret, token, clientIp);
      if (!validHuman) {
        return new Response(
          JSON.stringify({
            success: false,
            clientSent: false,
            studioSent: false,
            error: 'Anti-spam verification failed. Please retry.',
          }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    // 2. Validate inquiryId (ONLY identifier accepted from browser; never trust browser content)
    const inquiryId = typeof body.inquiryId === 'string' ? body.inquiryId.trim() : '';
    if (!UUID_REGEX.test(inquiryId)) {
      return new Response(
        JSON.stringify({
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Valid persisted inquiryId (UUID) is required.',
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 3. Retrieve authoritative inquiry record from Supabase via service_role
    const inquiryRes = await fetch(
      `${supabaseUrl}/rest/v1/inquiries?id=eq.${encodeURIComponent(inquiryId)}&select=id,receipt_uid,full_name,email,company,whatsapp,project_type,budget_range,timeline,preferred_contact,description,nda_requested,created_at,studio_email_sent_at,client_email_sent_at,email_dispatch_attempts&limit=1`,
      { headers: supabaseHeaders }
    );

    if (!inquiryRes.ok) {
      return new Response(
        JSON.stringify({
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Failed to retrieve persisted inquiry record.',
        }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const rows = await inquiryRes.json().catch(() => []);
    const inquiry: InquiryRecord | undefined = Array.isArray(rows) ? rows[0] : undefined;

    if (!inquiry) {
      return new Response(
        JSON.stringify({
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Inquiry record not found.',
        }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate retrieved DB record fields & length bounds
    if (
      !inquiry.full_name ||
      inquiry.full_name.length > 150 ||
      !inquiry.email ||
      !inquiry.email.includes('@') ||
      inquiry.email.length > 200 ||
      !inquiry.project_type ||
      inquiry.project_type.length > 250
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          clientSent: false,
          studioSent: false,
          error: 'Persisted inquiry failed server validation.',
        }),
        { status: 422, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 4. Duplicate dispatch prevention — if both already sent, return idempotently
    const alreadyStudioSent = Boolean(inquiry.studio_email_sent_at);
    const alreadyClientSent = Boolean(inquiry.client_email_sent_at);

    if (alreadyStudioSent && alreadyClientSent) {
      return new Response(
        JSON.stringify({
          success: true,
          studioSent: true,
          clientSent: true,
          alreadyDispatched: true,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!resendApiKey) {
      return new Response(
        JSON.stringify({
          success: false,
          clientSent: alreadyClientSent,
          studioSent: alreadyStudioSent,
          error: 'Email service secret RESEND_API_KEY is not configured on the server.',
        }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const dispatch = async (payload: {
      from: string;
      to: string[];
      reply_to?: string;
      subject: string;
      html: string;
    }) => {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) return { ok: true, requiresDomainVerification: false, error: undefined };
      const errData = await res.json().catch(() => ({}));
      const msg = String(errData?.message || res.statusText);
      return {
        ok: false,
        requiresDomainVerification: res.status === 403 || msg.includes('verify a domain'),
        error: msg,
      };
    };

    const uid = inquiry.receipt_uid || inquiry.id;
    const nowIso = new Date().toISOString();

    // 5. Independent dispatch of Studio notification (skipped if already sent)
    const studioResult = alreadyStudioSent
      ? { ok: true, requiresDomainVerification: false, error: undefined }
      : await dispatch({
          from: fromEmail,
          to: [studioEmail],
          reply_to: inquiry.email,
          subject: `[PsyCodes Inquiry ${uid}] ${inquiry.project_type} — ${inquiry.full_name}`,
          html: buildEmailHtml(inquiry, false),
        });

    // 6. Independent dispatch of Client receipt (skipped if already sent)
    const clientResult = alreadyClientSent
      ? { ok: true, requiresDomainVerification: false, error: undefined }
      : await dispatch({
          from: fromEmail,
          to: [inquiry.email],
          reply_to: studioEmail,
          subject: `[PsyCodes Receipt ${uid}] We received your inquiry`,
          html: buildEmailHtml(inquiry, true),
        });

    // 7. Persist independent delivery timestamps & error diagnostics back to DB
    const patchPayload: Record<string, unknown> = {
      email_dispatch_attempts: (inquiry.email_dispatch_attempts || 0) + 1,
      email_last_error:
        !studioResult.ok || !clientResult.ok
          ? [studioResult.error, clientResult.error].filter(Boolean).join(' | ').slice(0, 500)
          : null,
    };
    if (!alreadyStudioSent && studioResult.ok) {
      patchPayload.studio_email_sent_at = nowIso;
    }
    if (!alreadyClientSent && clientResult.ok) {
      patchPayload.client_email_sent_at = nowIso;
    }

    await fetch(`${supabaseUrl}/rest/v1/inquiries?id=eq.${encodeURIComponent(inquiryId)}`, {
      method: 'PATCH',
      headers: supabaseHeaders,
      body: JSON.stringify(patchPayload),
    }).catch(() => {
      // Non-fatal: email outcome is still returned accurately to caller
    });

    return new Response(
      JSON.stringify({
        success: studioResult.ok || clientResult.ok,
        studioSent: studioResult.ok,
        clientSent: clientResult.ok,
        alreadyDispatched: false,
        requiresDomainVerification: clientResult.requiresDomainVerification,
        error: !studioResult.ok
          ? studioResult.error
          : !clientResult.ok
            ? clientResult.error
            : undefined,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        success: false,
        clientSent: false,
        studioSent: false,
        error: err instanceof Error ? err.message : 'Unexpected server error',
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
