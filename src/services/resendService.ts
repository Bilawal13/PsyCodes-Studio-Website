import { supabase, isSupabaseConfigured } from '../lib/supabase/client';

export interface ResendDispatchResult {
  clientSent: boolean;
  studioSent: boolean;
  alreadyDispatched?: boolean;
  requiresDomainVerification?: boolean;
  error?: string;
}

export interface DispatchOptions {
  turnstileToken?: string;
  honeypot?: string;
}

/**
 * Server-authoritative email dispatch via the `send-inquiry-email` Supabase Edge Function.
 * Sends ONLY the persisted inquiry UUID (and optional anti-spam token) — never browser-forged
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
        error: 'Email Edge Function unavailable: Supabase is not configured.',
      };
    }

    if (!inquiryId || !inquiryId.trim()) {
      return {
        clientSent: false,
        studioSent: false,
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
          error: error.message || 'Email Edge Function invocation failed.',
        };
      }

      return {
        clientSent: Boolean(data?.clientSent),
        studioSent: Boolean(data?.studioSent),
        alreadyDispatched: Boolean(data?.alreadyDispatched),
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
