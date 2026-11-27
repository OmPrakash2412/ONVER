import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkAuthRateLimit, getClientIp } from '@/lib/auth/rate-limit';
import { EMAIL_REGEX, getDashboardPathForRole } from '@/lib/auth/validation';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkAuthRateLimit(`verify-otp:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: 'Too many verification attempts. Please wait before trying again.' },
      { status: 429 }
    );
  }

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          'Authentication service is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.',
        code: 'AUTH_NOT_CONFIGURED',
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const token = typeof body?.token === 'string' ? body.token.trim() : '';

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 });
    }
    if (!/^\d{6}$/.test(token)) {
      return NextResponse.json({ error: 'Enter the 6-digit verification code.' }, { status: 400 });
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'signup',
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: error?.message || 'Invalid or expired verification code.' },
        { status: 400 }
      );
    }

    // Read trusted role from public.profiles
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, onboarding_completed')
      .eq('id', data.user.id)
      .single();

    const role = profile?.role || 'customer';
    const onboardingCompleted = profile?.onboarding_completed ?? role === 'customer';

    return NextResponse.json({
      success: true,
      role,
      redirectTo: getDashboardPathForRole(role, onboardingCompleted),
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
