import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkAuthRateLimit, getClientIp } from '@/lib/auth/rate-limit';
import { EMAIL_REGEX, validatePasswordStrength } from '@/lib/auth/validation';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkAuthRateLimit(`signup:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { error: 'Too many signup attempts. Please wait a minute and try again.' },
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
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    const accountType = body?.accountType;
    const acceptedTerms = Boolean(body?.acceptedTerms);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ error: 'Full name is required.' }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    const passwordError = validatePasswordStrength(password);
    if (passwordError) {
      return NextResponse.json({ error: passwordError }, { status: 400 });
    }
    if (!acceptedTerms) {
      return NextResponse.json(
        { error: 'You must accept the Terms of Service and Privacy Policy.' },
        { status: 400 }
      );
    }

    // SECURITY: Only 'customer' and 'freelancer' are allowed at signup. Never 'admin'.
    if (accountType !== 'customer' && accountType !== 'freelancer') {
      return NextResponse.json(
        { error: 'Invalid account type selected.' },
        { status: 400 }
      );
    }

    const origin =
      process.env.NEXT_PUBLIC_APP_URL ||
      req.headers.get('origin') ||
      'http://localhost:3000';

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
        data: {
          full_name: fullName,
          requested_role: accountType,
        },
      },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Supabase returns empty identities if email already exists when confirmation is enabled
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please sign in instead.' },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      email,
      requiresVerification: true,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
