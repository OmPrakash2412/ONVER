'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthShell } from '@/components/auth/AuthShell';
import { EMAIL_REGEX } from '@/lib/auth/validation';
import { Eye, EyeOff } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get('error');
  const resetSuccess = searchParams.get('reset') === 'success';
  const redirectParam = searchParams.get('redirect');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState(
    errorParam === 'auth_not_configured'
      ? 'Supabase Auth is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see docs/AUTH_SETUP.md).'
      : errorParam === 'unauthorized'
        ? 'You do not have permission to access that area.'
        : errorParam === 'account_suspended'
          ? 'Your account has been suspended. Please contact support.'
          : errorParam === 'invalid_or_expired_link'
            ? 'Your verification or recovery link is invalid or expired.'
            : ''
  );
  const [needsVerificationEmail, setNeedsVerificationEmail] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNeedsVerificationEmail(null);

    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
          rememberMe,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_NOT_VERIFIED') {
          setNeedsVerificationEmail(data.email || email.trim().toLowerCase());
        }
        setError(data.error || 'Invalid email or password.');
        return;
      }

      const safeRedirect =
        redirectParam && redirectParam.startsWith('/') && !redirectParam.startsWith('//')
          ? redirectParam
          : null;

      router.push(data.redirectTo || safeRedirect || '/customer/dashboard');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Sign in to ONVER"
      subtitle="Enter your email and password to access your account."
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-[#2563EB] font-medium hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleLogin} className="space-y-4 text-xs" noValidate>
        {resetSuccess && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
            Your password has been updated. Please sign in with your new password.
          </div>
        )}

        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 space-y-1.5">
            <p>{error}</p>
            {needsVerificationEmail && (
              <Link
                href={`/verify-email?email=${encodeURIComponent(needsVerificationEmail)}`}
                className="inline-block font-medium text-[#2563EB] hover:underline"
              >
                Verify your email now →
              </Link>
            )}
          </div>
        )}

        <div>
          <label htmlFor="loginEmail" className="block font-medium text-[#111827] mb-1">
            Email address
          </label>
          <input
            id="loginEmail"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="loginPassword" className="font-medium text-[#111827]">
              Password
            </label>
            <Link href="/forgot-password" className="text-[#2563EB] hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="loginPassword"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 pr-9 rounded-lg border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#2563EB]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#111827]"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 text-[#64748B] cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="rounded border-[#E5E7EB] text-[#2563EB]"
          />
          <span>Keep me signed in</span>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-medium transition-colors"
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-xs text-[#64748B]">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
