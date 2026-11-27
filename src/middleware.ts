import type { NextRequest } from 'next/server';
import { updateSessionAndEnforceRBAC } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  return await updateSessionAndEnforceRBAC(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.svg).*)',
  ],
};
