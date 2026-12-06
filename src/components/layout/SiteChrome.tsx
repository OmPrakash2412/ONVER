'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { IntroSplash } from '@/components/common/IntroSplash';
import { PageTransition } from '@/components/common/PageTransition';

const AUTH_PATHS = ['/login', '/signup', '/register', '/verify-email', '/forgot-password', '/reset-password'];

/**
 * Conditionally renders the public marketing chrome (Navbar, Footer).
 * Dashboard routes (/dashboard/*, /customer/*, /freelancer/*, /admin/*) and
 * dedicated auth pages render without marketing header/footer clutter.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isWorkspace =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/customer') ||
    pathname.startsWith('/freelancer') ||
    pathname.startsWith('/admin');

  const isAuthPage = AUTH_PATHS.some((p) => pathname.startsWith(p));

  const showMarketingChrome = !isWorkspace && !isAuthPage;

  return (
    <>
      <IntroSplash />
      {showMarketingChrome && (
        <div className="no-print">
          <Navbar />
        </div>
      )}
      <PageTransition>
        <main
          className={
            showMarketingChrome
              ? 'flex-grow'
              : 'min-h-screen bg-[#FFFFFF] text-[#111827]'
          }
        >
          {children}
        </main>
      </PageTransition>
      {showMarketingChrome && (
        <div className="no-print">
          <Footer />
        </div>
      )}
    </>
  );
}
