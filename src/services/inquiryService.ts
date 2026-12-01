import { z } from 'zod';
import { supabase, isSupabaseConfigured, isDemoModeEnabled } from '../lib/supabase/client';
import type { Database, InquiryStatus } from '../lib/supabase/types';
import { Inquiry } from '../types';
import { generateReceiptUID, ReceiptDetails } from '../utils/receiptGenerator';
import { resendService, ResendDispatchResult } from './resendService';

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
  /** Database UUID when persisted in Supabase, or receipt UID in explicit demo mode */
  id: string;
  receipt: ReceiptDetails;
  persisted: boolean;
  emailDispatched: boolean;
  clientReceiptSent: boolean;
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

function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const inquiryService = {
  /**
   * Canonical single-pipeline inquiry submission:
   * 1. Validates input via Zod schema.
   * 2. Persists to Supabase `public.inquiries` with a separate DB UUID & unique `receipt_uid`.
   * 3. Invokes server-side `send-inquiry-email` Edge Function with ONLY the persisted UUID
   *    (the Edge Function fetches the authoritative record from Supabase via service_role).
   * 4. Returns an honest result distinguishing DB persistence from email delivery status.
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
    const uid = rawInquiry.receiptUid || generateReceiptUID();
    const createdAt = new Date().toISOString();

    const receipt: ReceiptDetails = {
      uid,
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
        id: uid,
        receipt,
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
        id: uid,
        receipt_uid: uid,
        name: input.name,
        email: input.email,
        company: input.company,
        whatsapp: input.whatsapp,
        project_type: input.project_type,
        budget: input.budget,
        timeline: input.timeline,
        preferred_contact: input.preferred_contact,
        description: receipt.description,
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
        id: uid,
        receipt,
        persisted: true,
        emailDispatched: false,
        clientReceiptSent: false,
        emailWarning: 'Demo mode active — inquiry saved locally without sending email.',
      };
    }

    // 1. Persist to Supabase FIRST (anon INSERT policy; does not require SELECT permission)
    const dbId = generateUuidV4();

    const { error: dbError } = await supabase.from('inquiries').insert({
      id: dbId,
      receipt_uid: uid,
      full_name: input.name,
      email: input.email,
      company: input.company || null,
      whatsapp: input.whatsapp || null,
      project_type: input.project_type,
      budget_range: input.budget,
      timeline: input.timeline,
      preferred_contact: input.preferred_contact,
      description: receipt.description,
      nda_requested: input.nda_requested,
      status: 'new',
    });

    if (dbError) {
      throw new Error(
        `We could not save your inquiry right now (${dbError.message}). Please try again or email psycodestech@gmail.com.`
      );
    }

    // 2. Trigger server-authoritative Edge Function with ONLY the persisted UUID
    const emailRes = await resendService.dispatchReceiptEmails(dbId, {
      turnstileToken: input.turnstileToken,
      honeypot: input.honeypot,
    });

    return {
      success: true,
      id: dbId,
      receipt,
      persisted: true,
      emailDispatched: emailRes.studioSent,
      clientReceiptSent: emailRes.clientSent,
      alreadyDispatched: emailRes.alreadyDispatched,
      requiresDomainVerification: emailRes.requiresDomainVerification,
      emailWarning:
        !emailRes.studioSent || !emailRes.clientSent
          ? emailRes.error ||
            (!emailRes.studioSent && !emailRes.clientSent
              ? 'Your inquiry was saved, but email notification is currently pending.'
              : !emailRes.clientSent
                ? 'Your inquiry was saved and received by our studio, but the email copy to your inbox could not be delivered.'
                : 'Your inquiry was saved, but studio email notification is pending.')
          : undefined,
    };
  },

  /**
   * Idempotent retry for email dispatch of an already-persisted inquiry UUID.
   * The Edge Function skips whichever email (studio or client) was already delivered.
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
