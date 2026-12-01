import { supabase, isSupabaseConfigured } from './client';
import type { Database } from './types';

export type AdminProfile = Database['public']['Tables']['profiles']['Row'];

export interface AdminAuthCheckResult {
  isAuthenticated: boolean;
  isAdmin: boolean;
  profile: AdminProfile | null;
  error?: string;
}

/**
 * Verifies the active Supabase Auth session AND checks that the user's
 * profile in `public.profiles` holds the `admin` role.
 * Never trusts client-side sessionStorage flags as proof of authorization.
 */
export async function verifyAdminSession(): Promise<AdminAuthCheckResult> {
  if (!isSupabaseConfigured()) {
    return {
      isAuthenticated: false,
      isAdmin: false,
      profile: null,
      error: 'Supabase is not configured. Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
    };
  }

  try {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return {
        isAuthenticated: false,
        isAdmin: false,
        profile: null,
      };
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      return {
        isAuthenticated: true,
        isAdmin: false,
        profile: null,
        error: 'Unable to verify administrator profile permissions.',
      };
    }

    const isAdmin = profile.role === 'admin';
    return {
      isAuthenticated: true,
      isAdmin,
      profile,
      error: isAdmin ? undefined : 'Access denied: administrator role required.',
    };
  } catch (err) {
    return {
      isAuthenticated: false,
      isAdmin: false,
      profile: null,
      error: err instanceof Error ? err.message : 'Session verification failed.',
    };
  }
}
