'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthShell } from '@/components/auth/AuthShell';
import { CheckCircle2 } from 'lucide-react';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get('email') || '';

  const [email, setEmail] = useState(initialEmail);
  const [editingEmail, setEditingEmail] = useState(!initialEmail);
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(60);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const cleanOtp = otp.replace(/\s+/g, '');
    if (!/^\d{6}$/.test(cleanOtp)) {
      setError('Please enter the 6-digit verification code.');
      return;
    }

    setIsVerifying(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), token: cleanOtp }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid or expired verification code.');
        return;
      }

      setVerified(true);
      setTimeout(() => {
        router.push(data.redirectTo || '/customer/dashboard');
        router.refresh();
      }, 900);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || !email.trim()) return;
    setError('');
    setInfo('');
    setIsResending(true);
    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not resend verification code.');
        return;
      }
      setInfo('A new verification code has been sent.');
      setCountdown(60);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthShell
      title="Verify your email"
      subtitle="We've sent a verification code to your email address. Enter the code below to continue."
      footer={
        <Link href="/login" className="text-[#D97706] font-medium hover:underline">
          Back to sign in
        </Link>
      }
    >
      {verified ? (
        <div className="py-6 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <p className="text-sm font-medium text-[#111827]">Email verified</p>
          <p className="text-xs text-[#64748B]">Redirecting to your workspace...</p>
        </div>
      ) : (
        <form onSubmit={handleVerify} className="space-y-4 text-xs" noValidate>
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700">
              {error}
            </div>
          )}
          {info && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-[#1E293B]">
              {info}
            </div>
          )}

          {editingEmail ? (
            <div>
              <label htmlFor="verifyEmail" className="block font-medium text-[#111827] mb-1">
                Email address
              </label>
              <div className="flex gap-2">
                <input
                  id="verifyEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="flex-1 px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                />
                {initialEmail && (
                  <button
                    type="button"
                    onClick={() => setEditingEmail(false)}
                    className="px-3 py-2 rounded-lg border border-[#E7E2D8] text-[#111827] font-medium"
                  >
                    Done
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8]">
              <span className="text-[#111827] font-medium truncate">{email}</span>
              <button
                type="button"
                onClick={() => setEditingEmail(true)}
                className="text-[#D97706] font-medium hover:underline ml-2 flex-shrink-0"
              >
                Change email
              </button>
            </div>
          )}

          <div>
            <label htmlFor="otp" className="block font-medium text-[#111827] mb-1">
              Verification code
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
              className="w-full px-3 py-2.5 rounded-lg border border-[#E7E2D8] text-center tracking-[0.4em] font-mono text-base text-[#111827] focus:outline-none focus:border-[#D97706]"
            />
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-2.5 px-4 rounded-lg bg-[#D97706] hover:bg-[#B45309] disabled:opacity-60 text-white font-medium transition-colors"
          >
            {isVerifying ? 'Verifying...' : 'Verify'}
          </button>

          <div className="text-center pt-1">
            {countdown > 0 ? (
              <span className="text-[#64748B]">Resend code in {countdown}s</span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="text-[#D97706] font-medium hover:underline disabled:opacity-60"
              >
                {isResending ? 'Sending...' : 'Resend code'}
              </button>
            )}
          </div>
        </form>
      )}
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-xs text-[#64748B]">Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
