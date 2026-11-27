import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase';

const PUBLIC_PATHS = [
  '/',
  '/login',
  '/signup',
  '/register',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
  '/auth/callback',
  '/explore',
  '/services',
  '/students',
  '/about',
  '/how-it-works',
  '/faq',
  '/contact',
  '/terms',
  '/privacy',
];

function isPublicPath(pathname: string): boolean {
  if (PUBLIC_PATHS.includes(pathname)) return true;
  if (pathname.startsWith('/b/')) return true;
  if (pathname.startsWith('/_next/')) return true;
  if (pathname.startsWith('/api/auth/')) return true;
  if (pathname.startsWith('/api/ai/')) return true;
  if (pathname.includes('.')) return true;
  return false;
}

export async function updateSessionAndEnforceRBAC(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) {
    return NextResponse.next({ request });
  }

  // When Supabase Auth is not configured yet, allow previewing /dashboard/business and /dashboard/student
  // while keeping /customer/*, /freelancer/*, and /admin/* strictly fail-closed.
  if (!isSupabaseConfigured()) {
    if (pathname.startsWith('/dashboard/business') || pathname.startsWith('/dashboard/student')) {
      return NextResponse.next({ request });
    }
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    loginUrl.searchParams.set('error', 'auth_not_configured');
    return NextResponse.redirect(loginUrl);
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Always verify user with Supabase Auth server via getUser()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Block unverified email accounts from protected routes
  if (!user.email_confirmed_at) {
    const verifyUrl = new URL('/verify-email', request.url);
    if (user.email) verifyUrl.searchParams.set('email', user.email);
    return NextResponse.redirect(verifyUrl);
  }

  // Fetch trusted role & status from public.profiles (never trust user_metadata)
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, account_status, onboarding_completed')
    .eq('id', user.id)
    .single();

  if (!profile || profile.account_status === 'suspended') {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('error', 'account_suspended');
    return NextResponse.redirect(loginUrl);
  }

  const role = profile.role as 'customer' | 'freelancer' | 'admin';

  // Admin routes: strictly admin only
  if (pathname.startsWith('/admin')) {
    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/login?error=unauthorized', request.url));
    }
  }

  // Freelancer routes (+ legacy student dashboard)
  if (pathname.startsWith('/freelancer') || pathname.startsWith('/dashboard/student')) {
    if (role !== 'freelancer' && role !== 'admin') {
      return NextResponse.redirect(new URL('/login?error=unauthorized', request.url));
    }
    if (
      role === 'freelancer' &&
      !profile.onboarding_completed &&
      !pathname.startsWith('/freelancer/onboarding')
    ) {
      return NextResponse.redirect(new URL('/freelancer/onboarding', request.url));
    }
  }

  // Customer routes (+ legacy business dashboard)
  if (pathname.startsWith('/customer') || pathname.startsWith('/dashboard/business')) {
    if (role !== 'customer' && role !== 'admin') {
      return NextResponse.redirect(new URL('/login?error=unauthorized', request.url));
    }
  }

  return supabaseResponse;
}
