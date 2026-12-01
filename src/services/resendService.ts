import { ReceiptDetails } from '../utils/receiptGenerator';
import { supabase, isSupabaseConfigured } from '../lib/supabase/client';

export interface ResendDispatchResult {
  clientSent: boolean;
  studioSent: boolean;
  requiresDomainVerification?: boolean;
  error?: string;
}

/**
 * Server-only email dispatch via the `send-inquiry-email` Supabase Edge Function.
 * Never embeds or transmits Resend API keys in browser code.
 */
export const resendService = {
  async dispatchReceiptEmails(
    receipt: ReceiptDetails,
    honeypot = ''
  ): Promise<ResendDispatchResult> {
    if (!isSupabaseConfigured()) {
      return {
        clientSent: false,
        studioSent: false,
        error: 'Email Edge Function unavailable: Supabase is not configured.',
      };
    }

    try {
      const { data, error } = await supabase.functions.invoke('send-inquiry-email', {
        body: { receipt, honeypot },
      });

      if (error) {
        return {
          clientSent: false,
          studioSent: false,
          error: error.message || 'Email Edge Function invocation failed.',
        };
      }

      return {
        clientSent: Boolean(data?.clientSent),
        studioSent: Boolean(data?.studioSent),
        requiresDomainVerification: Boolean(data?.requiresDomainVerification),
        error: data?.error,
      };
    } catch (err) {
      return {
        clientSent: false,
        studioSent: false,
        error: err instanceof Error ? err.message : 'Email dispatch failed.',
      };
    }
  },
};
