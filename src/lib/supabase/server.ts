import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isSupabaseConfigured } from '@/lib/supabase';

export type AuthRole = 'customer' | 'freelancer' | 'admin';

export interface TrustedProfile {
  id: string;
  full_name: string;
  email: string;
  role: AuthRole;
  account_status: 'active' | 'pending' | 'suspended';
  onboarding_completed: boolean;
}

export function createServerSupabaseClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignored when called from a Server Component
          }
        },
      },
    }
  );
}

/**
 * Verifies the authenticated user via Supabase Auth (getUser) and loads
 * their trusted role and status from public.profiles.
 */
export async function getAuthenticatedProfile(): Promise<{
  user: { id: string; email?: string; email_confirmed_at?: string | null } | null;
  profile: TrustedProfile | null;
}> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return { user: null, profile: null };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, account_status, onboarding_completed')
    .eq('id', user.id)
    .single();

  return {
    user: {
      id: user.id,
      email: user.email,
      email_confirmed_at: user.email_confirmed_at,
    },
    profile: (profile as TrustedProfile) || null,
  };
}
