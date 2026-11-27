import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getDashboardPathForRole } from '@/lib/auth/validation';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next');

  // Prevent open redirect: only allow relative internal paths
  const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : null;

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.redirect(`${origin}/login?error=auth_not_configured`);
  }

  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && data.user) {
      if (safeNext) {
        return NextResponse.redirect(`${origin}${safeNext}`);
      }
      const { data: profile } = await supabase
        .from('profiles')
        .select('role, onboarding_completed')
        .eq('id', data.user.id)
        .single();

      const dest = getDashboardPathForRole(
        profile?.role || 'customer',
        profile?.onboarding_completed ?? true
      );
      return NextResponse.redirect(`${origin}${dest}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=invalid_or_expired_link`);
}
