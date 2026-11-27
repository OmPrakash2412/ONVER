import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkAuthRateLimit, getClientIp } from '@/lib/auth/rate-limit';
import { EMAIL_REGEX, getDashboardPathForRole } from '@/lib/auth/validation';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkAuthRateLimit(`login:${ip}`, 12, 60_000)) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please wait a minute before trying again.' },
      { status: 429 }
    );
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          'Authentication service is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see docs/AUTH_SETUP.md).',
        code: 'AUTH_NOT_CONFIGURED',
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!EMAIL_REGEX.test(email) || !password) {
      return NextResponse.json(
        { error: 'Please enter a valid email address and password.' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      const msg = error?.message || 'Invalid email or password.';
      if (msg.toLowerCase().includes('email not confirmed')) {
        return NextResponse.json(
          {
            error: 'Please verify your email address before signing in.',
            code: 'EMAIL_NOT_VERIFIED',
            email,
          },
          { status: 403 }
        );
      }
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    if (!data.user.email_confirmed_at) {
      await supabase.auth.signOut();
      return NextResponse.json(
        {
          error: 'Please verify your email address before signing in.',
          code: 'EMAIL_NOT_VERIFIED',
          email,
        },
        { status: 403 }
      );
    }

    // Retrieve trusted role and status from public.profiles
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role, account_status, onboarding_completed')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { error: 'User profile not found. Please contact support.' },
        { status: 403 }
      );
    }

    if (profile.account_status === 'suspended') {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: 'Your account has been suspended. Contact ONVER support.' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      role: profile.role,
      redirectTo: getDashboardPathForRole(profile.role, profile.onboarding_completed),
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
