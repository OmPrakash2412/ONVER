'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { EMAIL_REGEX } from '@/lib/auth/validation';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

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
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAF7F2]">
      {/* Left Brand Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-[#0B0F17] text-white flex-col justify-between p-12 xl:p-16">
        {/* Ambient background glows & subtle grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.22) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-28 w-96 h-96 rounded-full bg-[#F59E0B]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D97706]/20 blur-3xl"
        />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-block">
            <Logo variant="white" size="lg" showTagline={true} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#FBBF24] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </Link>
        </div>

        {/* Center Hero Copy & Feature Highlights */}
        <div className="relative z-10 max-w-lg space-y-8 my-auto py-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#F59E0B] to-amber-200" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-amber-300">
                ONE STEP TOWARDS DIGITAL WORLD
              </span>
            </div>

            <h2 className="text-4xl xl:text-5xl font-bold tracking-tight leading-[1.12] text-white">
              Welcome back to your{' '}
              <span className="text-[#FBBF24] font-serif italic font-normal">
                Digital Identity.
              </span>
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Manage your verified storefront, printable QR identity, and student partner projects from one unified workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 pt-2">
            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#FBBF24]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Verified Business Profiles</p>
                <p className="text-xs text-slate-400">Role-protected access for businesses, partners &amp; admins</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center flex-shrink-0">
                <QrCode className="w-5 h-5 text-[#FBBF24]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Instant QR Storefront</p>
                <p className="text-xs text-slate-400">Share your digital presence anywhere with a single scan</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-[#FBBF24]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Managed Digital Services</p>
                <p className="text-xs text-slate-400">Connect directly with vetted student digital professionals</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sign-In Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-center items-center px-4 py-10 sm:px-8 relative overflow-hidden">
        {/* Subtle top-right corner glow on light side */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F59E0B]/10 blur-3xl"
        />

        <div className="w-full max-w-md space-y-6 relative z-10">
          {/* Mobile Header */}
          <div className="flex lg:hidden items-center justify-between">
            <Link href="/" className="inline-block">
              <Logo variant="dark" size="md" showTagline={false} />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#111827]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
          </div>

          {/* Elevated Form Card */}
          <div className="bg-white rounded-2xl shadow-[0_20px_50px_-15px_rgba(17,24,39,0.12)] border border-[#E7E2D8] p-7 sm:p-9 space-y-6">
            <div className="space-y-2">
              <span className="block h-1 w-14 rounded-full bg-gradient-to-r from-[#111827] via-[#F59E0B] to-[#D97706]" />
              <h1 className="text-2xl font-bold text-[#111827] tracking-tight pt-1">
                Sign in to ONVER
              </h1>
              <p className="text-sm text-[#64748B]">
                Enter your email and password to access your account.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-sm" noValidate>
              {resetSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs">
                  Your password has been updated. Please sign in with your new password.
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs space-y-1.5">
                  <p>{error}</p>
                  {needsVerificationEmail && (
                    <Link
                      href={`/verify-email?email=${encodeURIComponent(needsVerificationEmail)}`}
                      className="inline-block font-semibold text-[#D97706] hover:underline"
                    >
                      Verify your email now →
                    </Link>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="loginEmail" className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="loginEmail"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E7E2D8] bg-[#FAF7F2]/50 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#D97706] focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="loginPassword" className="text-xs font-semibold text-[#1E293B]">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-xs font-medium text-[#D97706] hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="loginPassword"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E7E2D8] bg-[#FAF7F2]/50 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#D97706] focus:ring-2 focus:ring-[#F59E0B]/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#111827] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#64748B] cursor-pointer pt-0.5">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#E7E2D8] text-[#D97706] focus:ring-[#F59E0B]"
                />
                <span>Keep me signed in</span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#111827] via-[#1E293B] to-[#111827] hover:from-[#D97706] hover:via-[#F59E0B] hover:to-[#D97706] disabled:opacity-60 text-white font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-amber-500/20 flex items-center justify-center gap-2"
              >
                <span>{isSubmitting ? 'Signing in...' : 'Sign in'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-[#64748B]">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-[#D97706] font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center text-xs text-slate-400">
          Loading...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
