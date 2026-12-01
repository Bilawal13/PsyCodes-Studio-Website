import { supabase, isSupabaseConfigured } from '../lib/supabase/client';

export type DeliveryStatus =
  | 'sent'
  | 'in_progress'
  | 'failed'
  | 'uncertain'
  | 'manual_review_required';

export interface ResendDispatchResult {
  clientSent: boolean;
  studioSent: boolean;
  studioStatus?: DeliveryStatus;
  clientStatus?: DeliveryStatus;
  alreadyDispatched?: boolean;
  finalizationFailed?: boolean;
  requiresDomainVerification?: boolean;
  error?: string;
}

export interface DispatchOptions {
  turnstileToken?: string;
  honeypot?: string;
}

/**
 * Server-authoritative email dispatch via the `send-inquiry-email` Supabase Edge Function.
 * Sends ONLY the persisted inquiry UUID (and anti-spam token) — never browser-forged
 * recipient addresses or inquiry text. Never embeds or transmits Resend API keys in browser code.
 */
export const resendService = {
  async dispatchReceiptEmails(
    inquiryId: string,
    options: DispatchOptions = {}
  ): Promise<ResendDispatchResult> {
    if (!isSupabaseConfigured()) {
      return {
        clientSent: false,
        studioSent: false,
        studioStatus: 'failed',
        clientStatus: 'failed',
        error: 'Email Edge Function unavailable: Supabase is not configured.',
      };
    }

    if (!inquiryId || !inquiryId.trim()) {
      return {
        clientSent: false,
        studioSent: false,
        studioStatus: 'failed',
        clientStatus: 'failed',
        error: 'Cannot dispatch email without a persisted inquiry UUID.',
      };
    }

    try {
      const { data, error } = await supabase.functions.invoke('send-inquiry-email', {
        body: {
          inquiryId: inquiryId.trim(),
          turnstileToken: options.turnstileToken || '',
          honeypot: options.honeypot || '',
        },
      });

      if (error) {
        return {
          clientSent: false,
          studioSent: false,
          studioStatus: 'failed',
          clientStatus: 'failed',
          error: error.message || 'Email Edge Function invocation failed.',
        };
      }

      return {
        clientSent: Boolean(data?.clientSent),
        studioSent: Boolean(data?.studioSent),
        studioStatus: data?.studioStatus,
        clientStatus: data?.clientStatus,
        alreadyDispatched: Boolean(data?.alreadyDispatched),
        finalizationFailed: Boolean(data?.finalizationFailed),
        requiresDomainVerification: Boolean(data?.requiresDomainVerification),
        error: data?.error,
      };
    } catch (err) {
      return {
        clientSent: false,
        studioSent: false,
        studioStatus: 'failed',
        clientStatus: 'failed',
        error: err instanceof Error ? err.message : 'Email dispatch failed.',
      };
    }
  },
};
