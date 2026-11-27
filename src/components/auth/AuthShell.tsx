import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto space-y-6">
        <div className="text-center space-y-3">
          <Link href="/" className="inline-block">
            <Logo size="md" showTagline={false} />
          </Link>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-[#173B5D] tracking-tight">{title}</h1>
            {subtitle && <p className="text-xs text-[#64748B] leading-relaxed">{subtitle}</p>}
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 sm:p-7">
          {children}
        </div>

        {footer && <div className="text-center text-xs text-[#64748B]">{footer}</div>}
      </div>
    </div>
  );
}
