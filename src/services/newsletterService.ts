import { z } from 'zod';
import { supabase, isSupabaseConfigured } from '../lib/supabase/client';

const emailSchema = z.string().trim().email('Please enter a valid email address.').max(180);

export interface NewsletterResult {
  success: boolean;
  alreadySubscribed?: boolean;
  message: string;
}

/**
 * Persists newsletter subscriptions in `public.newsletter_subscribers`.
 * Never fakes success when Supabase persistence fails.
 */
export const newsletterService = {
  async subscribe(rawEmail: string, source = 'contact_page'): Promise<NewsletterResult> {
    const parsed = emailSchema.safeParse(rawEmail);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message || 'Invalid email address.');
    }

    if (!isSupabaseConfigured()) {
      throw new Error('Newsletter subscriptions are temporarily unavailable. Please check back soon.');
    }

    const email = parsed.data.toLowerCase();
    const { error } = await supabase.from('newsletter_subscribers').insert({
      email,
      source,
      status: 'subscribed',
    });

    if (error) {
      if (error.code === '23505') {
        return {
          success: true,
          alreadySubscribed: true,
          message: 'You are already subscribed to PsyCodes Studio updates.',
        };
      }
      throw new Error(`Could not complete subscription: ${error.message}`);
    }

    return {
      success: true,
      message: 'Subscribed! You will receive PsyCodes Studio updates.',
    };
  },
};

export default newsletterService;
