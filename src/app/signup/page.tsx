'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthShell } from '@/components/auth/AuthShell';
import { EMAIL_REGEX, validatePasswordStrength } from '@/lib/auth/validation';
import { Eye, EyeOff, ArrowRight, ArrowLeft, Check } from 'lucide-react';

type SignupAccountType = 'customer' | 'freelancer';

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [accountType, setAccountType] = useState<SignupAccountType>('customer');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const pwdErr = validatePasswordStrength(password);
    if (pwdErr) {
      nextErrors.password = pwdErr;
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      nextErrors.acceptedTerms = 'You must accept the Terms of Service and Privacy Policy.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          password,
          accountType,
          acceptedTerms,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || 'Could not create account.');
        return;
      }

      router.push(
        `/verify-email?email=${encodeURIComponent(email.trim().toLowerCase())}&role=${accountType}`
      );
    } catch {
      setServerError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title={step === 1 ? 'Create your ONVER account' : 'Account details'}
      subtitle={
        step === 1
          ? 'Select how you want to use ONVER.'
          : `Signing up as ${accountType === 'customer' ? 'Customer' : 'Freelancer'}`
      }
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="text-[#2563EB] font-medium hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      {step === 1 ? (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setAccountType('customer')}
              className={`w-full p-4 rounded-lg border text-left transition-colors flex items-start justify-between gap-3 ${
                accountType === 'customer'
                  ? 'border-[#2563EB] bg-[#EFF6FF]/60'
                  : 'border-[#E5E7EB] bg-white hover:border-slate-300'
              }`}
            >
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#173B5D]">CUSTOMER</p>
                <p className="text-xs text-[#64748B] mt-1">
                  Discover local businesses, products and services.
                </p>
              </div>
              {accountType === 'customer' && (
                <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setAccountType('freelancer')}
              className={`w-full p-4 rounded-lg border text-left transition-colors flex items-start justify-between gap-3 ${
                accountType === 'freelancer'
                  ? 'border-[#2563EB] bg-[#EFF6FF]/60'
                  : 'border-[#E5E7EB] bg-white hover:border-slate-300'
              }`}
            >
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#173B5D]">FREELANCER</p>
                <p className="text-xs text-[#64748B] mt-1">
                  Join ONVER and work on digital projects.
                </p>
              </div>
              {accountType === 'freelancer' && (
                <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Continue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
          {serverError && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {serverError}
            </div>
          )}

          <div>
            <label htmlFor="fullName" className="block font-medium text-[#111827] mb-1">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setErrors((p) => ({ ...p, fullName: '' }));
              }}
              className={`w-full px-3 py-2 rounded-lg border text-[#111827] focus:outline-none focus:border-[#2563EB] ${
                errors.fullName ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
            />
            {errors.fullName && <p className="text-rose-600 text-[11px] mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block font-medium text-[#111827] mb-1">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: '' }));
              }}
              className={`w-full px-3 py-2 rounded-lg border text-[#111827] focus:outline-none focus:border-[#2563EB] ${
                errors.email ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
            />
            {errors.email && <p className="text-rose-600 text-[11px] mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block font-medium text-[#111827] mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Min. 8 chars, uppercase, lowercase & number"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((p) => ({ ...p, password: '' }));
                }}
                className={`w-full px-3 py-2 pr-9 rounded-lg border text-[#111827] focus:outline-none focus:border-[#2563EB] ${
                  errors.password ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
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
            {errors.password && <p className="text-rose-600 text-[11px] mt-1">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block font-medium text-[#111827] mb-1">
              Confirm password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors((p) => ({ ...p, confirmPassword: '' }));
                }}
                className={`w-full px-3 py-2 pr-9 rounded-lg border text-[#111827] focus:outline-none focus:border-[#2563EB] ${
                  errors.confirmPassword ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#111827]"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-rose-600 text-[11px] mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          <div>
            <label className="flex items-start gap-2 cursor-pointer text-[#64748B]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  setErrors((p) => ({ ...p, acceptedTerms: '' }));
                }}
                className="mt-0.5 rounded border-[#E5E7EB] text-[#2563EB]"
              />
              <span>
                I agree to the{' '}
                <Link href="/terms" className="text-[#2563EB] hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-[#2563EB] hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.acceptedTerms && (
              <p className="text-rose-600 text-[11px] mt-1">{errors.acceptedTerms}</p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-[#111827] font-medium hover:bg-slate-50 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-medium transition-colors"
            >
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </div>
        </form>
      )}
    </AuthShell>
  );
}
