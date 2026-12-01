// Supabase Edge Function: send-inquiry-email
// Server-side email dispatch via Resend API using Supabase Secrets (never browser keys).
// Required Supabase secrets:
//   supabase secrets set RESEND_API_KEY=re_...
//   supabase secrets set RESEND_FROM_EMAIL="PsyCodes Studio <noreply@psycodestudio.tech>"
//   supabase secrets set STUDIO_EMAIL="psycodestech@gmail.com"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface ReceiptPayload {
  uid: string;
  name: string;
  email: string;
  company?: string;
  whatsapp?: string;
  project_type: string;
  budget: string;
  timeline?: string;
  nda_requested?: boolean;
  description: string;
  created_at: string;
}

// Lightweight per-instance rate limiter (max 5 requests per IP per 10 minutes)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(receipt: ReceiptPayload, isForClient: boolean): string {
  const title = isForClient
    ? 'We received your project inquiry'
    : `New Studio Inquiry — ${escapeHtml(receipt.project_type)}`;

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #080C18; color: #F8FAFC; padding: 32px; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #1E293B;">
      <div style="font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #00DDEB; margin-bottom: 8px;">
        PsyCodes Studio · Receipt ${escapeHtml(receipt.uid)}
      </div>
      <h1 style="font-size: 22px; margin: 0 0 16px; color: #FFFFFF;">${title}</h1>
      <p style="font-size: 14px; color: #CBD5E1; line-height: 1.6; margin: 0 0 24px;">
        ${
          isForClient
            ? `Hi ${escapeHtml(receipt.name)}, thank you for reaching out to PsyCodes Studio. Your inquiry has been logged under receipt <strong>${escapeHtml(receipt.uid)}</strong> and our team will respond within 24 hours.`
            : `A new inquiry was submitted by <strong>${escapeHtml(receipt.name)}</strong> (${escapeHtml(receipt.email)}).`
        }
      </p>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px;">
        <tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Receipt UID</td><td style="padding: 8px 0; color: #00DDEB; font-weight: 600; border-bottom: 1px solid #1E293B;">${escapeHtml(receipt.uid)}</td></tr>
        <tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Subject / Scope</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(receipt.project_type)}</td></tr>
        <tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Budget</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(receipt.budget || 'Flexible')}</td></tr>
        ${receipt.company ? `<tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">Company</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(receipt.company)}</td></tr>` : ''}
        ${receipt.whatsapp ? `<tr><td style="padding: 8px 0; color: #94A3B8; border-bottom: 1px solid #1E293B;">WhatsApp</td><td style="padding: 8px 0; color: #FFFFFF; border-bottom: 1px solid #1E293B;">${escapeHtml(receipt.whatsapp)}</td></tr>` : ''}
      </table>
      <div style="padding: 16px; background: #101426; border-radius: 10px; border: 1px solid #1E293B; font-size: 13px; color: #E2E8F0; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(receipt.description)}</div>
      <div style="margin-top: 24px; font-size: 11px; color: #64748B;">
        PsyCodes Studio · Karachi, Pakistan · Code. Create. Automate.
      </div>
    </div>
  `;
}

// @ts-expect-error Deno global in Supabase Edge Runtime
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return new Response(
      JSON.stringify({ success: false, error: 'Too many requests. Please try again later.' }),
      { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await req.json();
    const receipt: ReceiptPayload | undefined = body?.receipt;

    // Honeypot spam trap
    if (body?.honeypot && String(body.honeypot).trim().length > 0) {
      return new Response(
        JSON.stringify({ success: true, clientSent: false, studioSent: false }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (
      !receipt ||
      !receipt.uid ||
      !receipt.name ||
      !receipt.email ||
      !receipt.email.includes('@') ||
      !receipt.project_type
    ) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid inquiry receipt payload.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // @ts-expect-error Deno global in Supabase Edge Runtime
    const resendApiKey = Deno.env.get('RESEND_API_KEY') || '';
    // @ts-expect-error Deno global in Supabase Edge Runtime
    const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'PsyCodes Studio <onboarding@resend.dev>';
    // @ts-expect-error Deno global in Supabase Edge Runtime
    const studioEmail = Deno.env.get('STUDIO_EMAIL') || 'psycodestech@gmail.com';

    if (!resendApiKey) {
      return new Response(
        JSON.stringify({
          success: false,
          clientSent: false,
          studioSent: false,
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

      if (res.ok) return { ok: true, requiresDomainVerification: false };
      const errData = await res.json().catch(() => ({}));
      const msg = String(errData?.message || res.statusText);
      return {
        ok: false,
        requiresDomainVerification:
          res.status === 403 || msg.includes('verify a domain'),
        error: msg,
      };
    };

    const studioResult = await dispatch({
      from: fromEmail,
      to: [studioEmail],
      reply_to: receipt.email,
      subject: `[PsyCodes Inquiry ${receipt.uid}] ${receipt.project_type} — ${receipt.name}`,
      html: buildEmailHtml(receipt, false),
    });

    const clientResult = await dispatch({
      from: fromEmail,
      to: [receipt.email],
      reply_to: studioEmail,
      subject: `[PsyCodes Receipt ${receipt.uid}] We received your inquiry`,
      html: buildEmailHtml(receipt, true),
    });

    return new Response(
      JSON.stringify({
        success: studioResult.ok || clientResult.ok,
        studioSent: studioResult.ok,
        clientSent: clientResult.ok,
        requiresDomainVerification: clientResult.requiresDomainVerification,
        error: !studioResult.ok ? studioResult.error : undefined,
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
