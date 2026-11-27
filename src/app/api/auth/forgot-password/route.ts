import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkAuthRateLimit, getClientIp } from '@/lib/auth/rate-limit';
import { EMAIL_REGEX } from '@/lib/auth/validation';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkAuthRateLimit(`forgot:${ip}`, 5, 120_000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a couple of minutes.' },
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

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const origin =
      process.env.NEXT_PUBLIC_APP_URL ||
      req.headers.get('origin') ||
      'http://localhost:3000';

    // Always return generic success message to prevent email enumeration
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/auth/callback?next=/reset-password`,
    });

    return NextResponse.json({
      success: true,
      message:
        'If an account exists for that email, we have sent a password recovery link.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
