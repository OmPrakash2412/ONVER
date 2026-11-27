'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AuthShell } from '@/components/auth/AuthShell';
import { EMAIL_REGEX } from '@/lib/auth/validation';
import { CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to process request.');
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email address and we'll send you a recovery link."
      footer={
        <Link href="/login" className="text-[#D97706] font-medium hover:underline">
          Back to sign in
        </Link>
      }
    >
      {submitted ? (
        <div className="py-4 text-center space-y-2 text-xs">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <p className="text-sm font-medium text-[#111827]">Check your email</p>
          <p className="text-[#64748B] leading-relaxed">
            If an account exists for that email, we have sent a password recovery link.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="resetEmail" className="block font-medium text-[#111827] mb-1">
              Email address
            </label>
            <input
              id="resetEmail"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] text-[#111827] focus:outline-none focus:border-[#D97706]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#D97706] hover:bg-[#B45309] disabled:opacity-60 text-white font-medium transition-colors"
          >
            {isSubmitting ? 'Sending link...' : 'Send recovery link'}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
