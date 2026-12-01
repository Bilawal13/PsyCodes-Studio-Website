import { z } from 'zod';
import { supabase, isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';
import type { Database, InquiryStatus } from '../lib/supabase/types';
import { Inquiry } from '../types';
import { generateReceiptUID, ReceiptDetails } from '../utils/receiptGenerator';
import { resendService, ResendDispatchResult, DeliveryStatus } from './resendService';

export const inquiryPayloadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  project_type: z.string().trim().min(2, 'Please enter a subject or project type.').max(200),
  budget: z.string().trim().max(120).optional().default('Flexible'),
  timeline: z.string().trim().max(120).optional().default('Standard'),
  preferred_contact: z.string().trim().max(80).optional().default('Email'),
  description: z.string().trim().max(5000).optional().default(''),
  company: z.string().trim().max(140).optional(),
  whatsapp: z.string().trim().max(60).optional(),
  nda_requested: z.boolean().optional().default(false),
  honeypot: z.string().max(200).optional().default(''),
  turnstileToken: z.string().max(2048).optional().default(''),
});

export type ValidatedInquiryInput = z.infer<typeof inquiryPayloadSchema>;

export interface SubmitResult {
  success: boolean;
  /** Server-generated Database UUID when persisted in Supabase, or receipt UID in explicit demo mode */
  id: string;
  receipt: ReceiptDetails;
  persisted: boolean;
  emailDispatched: boolean;
  clientReceiptSent: boolean;
  studioStatus?: DeliveryStatus;
  clientStatus?: DeliveryStatus;
  alreadyDispatched?: boolean;
  requiresDomainVerification?: boolean;
  emailWarning?: string;
  error?: string;
}

type InquiryRow = Database['public']['Tables']['inquiries']['Row'];

function mapRowToInquiry(row: InquiryRow): Inquiry {
  return {
    id: row.id,
    receipt_uid: row.receipt_uid,
    name: row.full_name,
    email: row.email,
    company: row.company ?? undefined,
    whatsapp: row.whatsapp ?? undefined,
    project_type: row.project_type,
    budget: row.budget_range,
    timeline: row.timeline ?? undefined,
    preferred_contact: row.preferred_contact,
    description: row.description,
    nda_requested: row.nda_requested,
    status: row.status,
    notes: row.notes ?? undefined,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export const inquiryService = {
  /**
   * Canonical single-pipeline public inquiry submission:
   * 1. Validates input via Zod schema on client for immediate UX feedback.
   * 2. Sends payload + Turnstile token to the protected `submit-inquiry` Edge Function.
   *    The server verifies Turnstile & durable fail-closed rate limits BEFORE inserting
   *    into `public.inquiries` with `service_role`, then dispatches idempotent emails.
   * 3. Never inserts directly from the browser via anonymous RLS.
   */
  async submit(
    rawInquiry: Omit<Inquiry, 'id' | 'receipt_uid' | 'created_at' | 'updated_at' | 'status'> & {
      receiptUid?: string;
      honeypot?: string;
      turnstileToken?: string;
    }
  ): Promise<SubmitResult> {
    const parsed = inquiryPayloadSchema.safeParse({
      name: rawInquiry.name,
      email: rawInquiry.email,
      project_type: rawInquiry.project_type,
      budget: rawInquiry.budget || 'Flexible',
      timeline: rawInquiry.timeline || 'Standard',
      preferred_contact: rawInquiry.preferred_contact || 'Email',
      description: rawInquiry.description || `Subject: ${rawInquiry.project_type}`,
      company: rawInquiry.company,
      whatsapp: rawInquiry.whatsapp,
      nda_requested: rawInquiry.nda_requested ?? false,
      honeypot: rawInquiry.honeypot ?? '',
      turnstileToken: rawInquiry.turnstileToken ?? '',
    });

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Please check your form details.';
      throw new Error(firstError);
    }

    const input = parsed.data;
    const fallbackUid = rawInquiry.receiptUid || generateReceiptUID();
    const createdAt = new Date().toISOString();

    const fallbackReceipt: ReceiptDetails = {
      uid: fallbackUid,
      name: input.name,
      email: input.email,
      whatsapp: input.whatsapp,
      company: input.company,
      project_type: input.project_type,
      budget: input.budget,
      timeline: input.timeline,
      nda_requested: input.nda_requested,
      description: input.description || `Subject: ${input.project_type}`,
      created_at: createdAt,
    };

    // Silently short-circuit honeypot bot submissions
    if (input.honeypot.trim().length > 0) {
      return {
        success: true,
        id: fallbackUid,
        receipt: fallbackReceipt,
        persisted: false,
        emailDispatched: false,
        clientReceiptSent: false,
      };
    }

    // Explicit local demo mode fallback ONLY when VITE_ENABLE_DEMO_DATA=true
    if (!isSupabaseConfigured()) {
      if (!isDemoModeEnabled()) {
        throw new Error(
          'Inquiry service is currently unavailable. Please email psycodestech@gmail.com directly.'
        );
      }
      const demoRecord: Inquiry = {
        id: fallbackUid,
        receipt_uid: fallbackUid,
        name: input.name,
        email: input.email,
        company: input.company,
        whatsapp: input.whatsapp,
        project_type: input.project_type,
        budget: input.budget,
        timeline: input.timeline,
        preferred_contact: input.preferred_contact,
        description: fallbackReceipt.description,
        nda_requested: input.nda_requested,
        status: 'new',
        created_at: createdAt,
      };
      try {
        const stored = JSON.parse(localStorage.getItem('psy_inquiries') || '[]');
        stored.unshift(demoRecord);
        localStorage.setItem('psy_inquiries', JSON.stringify(stored.slice(0, 50)));
      } catch {
        // ignore storage quota errors in demo mode
      }
      return {
        success: true,
        id: fallbackUid,
        receipt: fallbackReceipt,
        persisted: true,
        emailDispatched: false,
        clientReceiptSent: false,
        emailWarning: 'Demo mode active — inquiry saved locally without sending email.',
      };
    }

    // Invoke protected server-side `submit-inquiry` Edge Function (Turnstile → Rate Limit → DB Insert → Email Dispatch)
    const { data, error } = await supabase.functions.invoke('submit-inquiry', {
      body: {
        name: input.name,
        email: input.email,
        company: input.company,
        whatsapp: input.whatsapp,
        project_type: input.project_type,
        budget: input.budget,
        timeline: input.timeline,
        preferred_contact: input.preferred_contact,
        description: fallbackReceipt.description,
        nda_requested: input.nda_requested,
        honeypot: input.honeypot,
        turnstileToken: input.turnstileToken,
      },
    });

    if (error) {
      let detailedMessage = error.message || 'Unable to submit your inquiry right now.';
      try {
        const ctx = (error as { context?: Response }).context;
        if (ctx && typeof ctx.json === 'function') {
          const errJson = await ctx.json();
          if (errJson?.error) detailedMessage = String(errJson.error);
        }
      } catch {
        // use default error message
      }
      throw new Error(detailedMessage);
    }

    if (!data?.success) {
      throw new Error(
        data?.error || 'Unable to submit your inquiry right now. Please try again.'
      );
    }

    return {
      success: true,
      id: String(data.id || fallbackUid),
      receipt: (data.receipt as ReceiptDetails) || fallbackReceipt,
      persisted: Boolean(data.persisted),
      emailDispatched: Boolean(data.emailDispatched),
      clientReceiptSent: Boolean(data.clientReceiptSent),
      studioStatus: data.studioStatus,
      clientStatus: data.clientStatus,
      requiresDomainVerification: Boolean(data.requiresDomainVerification),
      emailWarning: data.emailWarning,
    };
  },

  /**
   * Idempotent retry for email dispatch of an already-persisted inquiry UUID.
   */
  async retryEmailDispatch(
    inquiryId: string,
    turnstileToken?: string
  ): Promise<ResendDispatchResult> {
    return resendService.dispatchReceiptEmails(inquiryId, { turnstileToken });
  },

  async getAll(): Promise<Inquiry[]> {
    if (!isSupabaseConfigured()) {
      if (!isDemoModeEnabled()) {
        throw new Error('Supabase is not configured.');
      }
      try {
        return JSON.parse(localStorage.getItem('psy_inquiries') || '[]');
      } catch {
        return [];
      }
    }

    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to load inquiries: ${error.message}`);
    }

    return (data ?? []).map(mapRowToInquiry);
  },

  async updateStatus(id: string, status: InquiryStatus): Promise<void> {
    if (!isSupabaseConfigured()) {
      if (!isDemoModeEnabled()) {
        throw new Error('Supabase is not configured.');
      }
      const stored = JSON.parse(localStorage.getItem('psy_inquiries') || '[]');
      const updated = stored.map((item: Inquiry) =>
        item.id === id ? { ...item, status } : item
      );
      localStorage.setItem('psy_inquiries', JSON.stringify(updated));
      return;
    }

    const { error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', id);

    if (error) {
      throw new Error(`Failed to update inquiry status: ${error.message}`);
    }
  },
};

export default inquiryService;
