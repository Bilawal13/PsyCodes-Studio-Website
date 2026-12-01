// Supabase Edge Function: submit-inquiry
// Single protected server-side entry point for public inquiry submissions.
//
// Execution order (strictly enforced):
// 1. Parse & validate request body and field length bounds.
// 2. Check honeypot trap.
// 3. Verify Cloudflare Turnstile token server-side (fails closed in production;
//    validates expected hostnames & action when configured).
// 4. Enforce durable Postgres fail-closed rate limit (`check_and_increment_rate_limit`).
// 5. Insert inquiry into `public.inquiries` using server-side `service_role` credentials
//    (server generates UUID `id` and `receipt_uid` — never trusts client IDs).
// 6. Dispatch studio & client emails using atomic claim + Resend `Idempotency-Key`.
// 7. Return a safe response distinguishing DB persistence from email delivery status.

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

function generateReceiptUid(): string {
  const year = new Date().getUTCFullYear();
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const code = Array.from(bytes, (b) => b.toString(36).toUpperCase())
    .join('')
    .slice(0, 6)
    .padEnd(6, 'X');
  return `PSC-${year}-${code}`;
}

function validateString(
  val: unknown,
  field: string,
  opts: { min?: number; max: number; required?: boolean }
): { ok: true; value: string } | { ok: false; error: string } {
  const str = typeof val === 'string' ? val.trim() : '';
  if (opts.required && str.length === 0) {
    return { ok: false, error: `${field} is required.` };
  }
  if (opts.min && str.length < opts.min) {
    return { ok: false, error: `${field} must be at least ${opts.min} characters.` };
  }
  if (str.length > opts.max) {
    return { ok: false, error: `${field} exceeds maximum length of ${opts.max} characters.` };
  }
  return { ok: true, value: str };
}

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
      persisted: false,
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
      persisted: false,
      error: 'Server database credentials are not configured.',
    });
  }

  try {
    // 1. Parse & validate request body and field lengths BEFORE any external call or DB write
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return jsonResponse(corsHeaders, 400, {
        success: false,
        persisted: false,
        error: 'Invalid JSON request body.',
      });
    }

    // 2. Honeypot trap (short-circuit without persisting or sending email)
    if (body.honeypot && String(body.honeypot).trim().length > 0) {
      return jsonResponse(corsHeaders, 200, {
        success: true,
        persisted: false,
        emailDispatched: false,
        clientReceiptSent: false,
      });
    }

    const nameRes = validateString(body.name, 'Full name', { min: 2, max: 120, required: true });
    if (!nameRes.ok) return jsonResponse(corsHeaders, 400, { success: false, persisted: false, error: nameRes.error });

    const emailRes = validateString(body.email, 'Email address', { min: 5, max: 180, required: true });
    if (!emailRes.ok || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRes.value)) {
      return jsonResponse(corsHeaders, 400, {
        success: false,
        persisted: false,
        error: 'Please enter a valid email address.',
      });
    }

    const projectTypeRes = validateString(body.project_type, 'Subject / project type', {
      min: 2,
      max: 200,
      required: true,
    });
    if (!projectTypeRes.ok) {
      return jsonResponse(corsHeaders, 400, { success: false, persisted: false, error: projectTypeRes.error });
    }

    const budgetRes = validateString(body.budget ?? 'Flexible', 'Budget', { max: 120 });
    const timelineRes = validateString(body.timeline ?? 'Standard', 'Timeline', { max: 120 });
    const preferredRes = validateString(body.preferred_contact ?? 'Email', 'Preferred contact', { max: 80 });
    const descriptionRes = validateString(
      body.description || `Subject: ${projectTypeRes.value}`,
      'Message',
      { max: 5000 }
    );
    const companyRes = validateString(body.company ?? '', 'Company', { max: 140 });
    const whatsappRes = validateString(body.whatsapp ?? '', 'WhatsApp', { max: 60 });

    for (const check of [budgetRes, timelineRes, preferredRes, descriptionRes, companyRes, whatsappRes]) {
      if (!check.ok) {
        return jsonResponse(corsHeaders, 400, { success: false, persisted: false, error: check.error });
      }
    }

    const clientIp = extractTrustedClientIp(req);

    // 3. Verify Cloudflare Turnstile BEFORE DB insert
    const isDevAntiSpamBypass = antiSpamMode === 'development';
    if (!isDevAntiSpamBypass) {
      if (!turnstileSecret) {
        return jsonResponse(corsHeaders, 503, {
          success: false,
          persisted: false,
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
          persisted: false,
          error: verification.error || 'Anti-spam verification failed.',
        });
      }
    }

    const supabaseHeaders = {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      'Content-Type': 'application/json',
    };

    // 4. Durable fail-closed Postgres rate limiting BEFORE DB insert
    const rateCheck = await checkFailClosedRateLimit({
      supabaseUrl,
      supabaseHeaders,
      bucketKey: `submit-inquiry:${clientIp}`,
    });

    if (!rateCheck.allowed) {
      return jsonResponse(corsHeaders, rateCheck.status, {
        success: false,
        persisted: false,
        error: rateCheck.error,
      });
    }

    // 5. Server-side DB insert using service_role (server generates UUID & receipt_uid)
    const dbId = crypto.randomUUID();
    const receiptUid = generateReceiptUid();
    const createdAt = new Date().toISOString();

    const insertPayload = {
      id: dbId,
      receipt_uid: receiptUid,
      full_name: nameRes.value,
      email: emailRes.value,
      company: companyRes.value || null,
      whatsapp: whatsappRes.value || null,
      project_type: projectTypeRes.value,
      budget_range: budgetRes.value || 'Flexible',
      timeline: timelineRes.value || 'Standard',
      preferred_contact: preferredRes.value || 'Email',
      description: descriptionRes.value || `Subject: ${projectTypeRes.value}`,
      nda_requested: Boolean(body.nda_requested),
      status: 'new',
    };

    const insertRes = await fetchWithTimeout(
      `${supabaseUrl}/rest/v1/inquiries`,
      {
        method: 'POST',
        headers: {
          ...supabaseHeaders,
          Prefer: 'return=representation',
        },
        body: JSON.stringify(insertPayload),
      },
      FETCH_TIMEOUT_MS
    );

    if (!insertRes.ok) {
      const errBody = await insertRes.text().catch(() => '');
      return jsonResponse(corsHeaders, 502, {
        success: false,
        persisted: false,
        error: errBody
          ? `Unable to save your inquiry right now.`
          : 'Unable to save your inquiry right now. Please try again shortly.',
      });
    }

    const insertedRows = await insertRes.json().catch(() => []);
    const persistedInquiry: InquiryRecord = (Array.isArray(insertedRows) ? insertedRows[0] : null) || {
      ...insertPayload,
      created_at: createdAt,
    };

    // 6. Dispatch studio & client emails using atomic claim + Resend Idempotency-Key
    let emailDispatched = false;
    let clientReceiptSent = false;
    let studioStatus: string = 'failed';
    let clientStatus: string = 'failed';
    let requiresDomainVerification = false;
    let emailWarning: string | undefined;

    if (!resendApiKey) {
      emailWarning = 'Your inquiry was saved, but email notification service is not configured on the server.';
    } else {
      const { studioOutcome, clientOutcome } = await dispatchInquiryEmails({
        inquiry: persistedInquiry,
        supabaseUrl,
        supabaseHeaders,
        resendApiKey,
        fromEmail,
        studioEmail,
      });

      emailDispatched = studioOutcome.status === 'sent';
      clientReceiptSent = clientOutcome.status === 'sent';
      studioStatus = studioOutcome.status;
      clientStatus = clientOutcome.status;
      requiresDomainVerification = clientOutcome.requiresDomainVerification;

      if (!emailDispatched || !clientReceiptSent) {
        emailWarning =
          studioOutcome.error ||
          clientOutcome.error ||
          'Your inquiry was saved, but email confirmation is currently pending.';
      }
    }

    // 7. Return safe response distinguishing DB persistence from email delivery
    return jsonResponse(corsHeaders, 200, {
      success: true,
      id: persistedInquiry.id,
      persisted: true,
      emailDispatched,
      clientReceiptSent,
      studioStatus,
      clientStatus,
      requiresDomainVerification,
      emailWarning,
      receipt: {
        uid: persistedInquiry.receipt_uid,
        name: persistedInquiry.full_name,
        email: persistedInquiry.email,
        company: persistedInquiry.company ?? undefined,
        whatsapp: persistedInquiry.whatsapp ?? undefined,
        project_type: persistedInquiry.project_type,
        budget: persistedInquiry.budget_range,
        timeline: persistedInquiry.timeline ?? undefined,
        nda_requested: persistedInquiry.nda_requested,
        description: persistedInquiry.description,
        created_at: persistedInquiry.created_at,
      },
    });
  } catch (err) {
    return jsonResponse(corsHeaders, 500, {
      success: false,
      persisted: false,
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    });
  }
});
