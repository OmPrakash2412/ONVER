import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkAuthRateLimit, getClientIp } from '@/lib/auth/rate-limit';
import { EMAIL_REGEX } from '@/lib/auth/validation';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkAuthRateLimit(`resend-otp:${ip}`, 3, 120_000)) {
    return NextResponse.json(
      { error: 'Please wait 2 minutes before requesting another verification code.' },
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
      return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 });
    }

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: 'Verification code resent to your email.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
