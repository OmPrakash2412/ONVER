'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { useAuth } from '@/context/AuthContext';
import {
  Menu,
  X,
  Store,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  LogIn,
  UserPlus,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, role, isAuthenticated } = useAuth();

  const getDashboardLink = () => {
    if (role === 'admin') return '/admin/dashboard';
    if (role === 'student_partner' || role === 'freelancer') return '/freelancer/dashboard';
    return '/customer/dashboard';
  };

  const navLinks = [
    { label: 'Explore Businesses', href: '/explore' },
    { label: 'Digital Services', href: '/services' },
    { label: 'For Students', href: '/students' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'About', href: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E2D8] transition-all">
      {/* Live orange-black corner pulse ripples & left-side floating micro-orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-left corner: live black & orange pulse ripples + 4 floating dots */}
        <div className="absolute top-0 left-0 w-40 h-14 bg-gradient-to-br from-[#F59E0B]/15 via-[#111827]/10 to-transparent" />
        <span className="animate-header-ripple-1 absolute -top-6 -left-6 w-16 h-16 rounded-full border-2 border-[#F59E0B]/70" />
        <span className="animate-header-ripple-2 absolute -top-8 -left-8 w-20 h-20 rounded-full border-2 border-[#111827]/45" />

        {/* Left-side floating black & orange orbs */}
        <span className="animate-header-orb-1 absolute top-3 left-3 w-2.5 h-2.5 rounded-full bg-[#111827] shadow-sm" />
        <span className="animate-header-orb-2 absolute top-7 left-8 w-2.5 h-2.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.65)]" />
        <span className="animate-header-orb-3 absolute bottom-3.5 left-5 w-2 h-2 rounded-full bg-[#F59E0B]/90 shadow-[0_0_6px_rgba(245,158,11,0.5)]" />
        <span className="animate-header-orb-1 absolute top-3.5 left-14 w-1.5 h-1.5 rounded-full bg-[#111827]/80" />

        {/* Bottom-right corner: live black & orange pulse ripples (no dots) */}
        <div className="absolute bottom-0 right-0 w-36 h-12 bg-gradient-to-tl from-[#F59E0B]/15 via-[#111827]/10 to-transparent" />
        <span className="animate-header-ripple-1 absolute -bottom-6 -right-6 w-16 h-16 rounded-full border-2 border-[#F59E0B]/70" />
        <span className="animate-header-ripple-2 absolute -bottom-8 -right-8 w-20 h-20 rounded-full border-2 border-[#111827]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo size="md" showTagline={true} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#D97706] font-semibold'
                      : 'text-[#64748B] hover:text-[#1E293B]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 -bottom-0.5 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#111827] via-[#F59E0B] to-[#D97706] transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  href={getDashboardLink()}
                  className="group relative overflow-hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#1E293B] text-white hover:bg-[#334155] transition-all shadow-soft"
                >
                  {role === 'business_owner' && <Store className="w-4 h-4 text-amber-300" />}
                  {role === 'student_partner' && <GraduationCap className="w-4 h-4 text-emerald-300" />}
                  {role === 'admin' && <ShieldCheck className="w-4 h-4 text-amber-300" />}
                  <span>Dashboard</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 bottom-0 h-[2.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#F59E0B] via-amber-300 to-[#F59E0B] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </Link>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="group relative inline-flex -skew-x-12 rounded-none p-[2px] overflow-hidden shadow-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111827] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-200 ease-out"
                >
                  {/* Rotating live black & orange gradient border */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[-100%] animate-[spin_3.5s_linear_infinite] bg-[conic-gradient(from_0deg,#111827_0deg,#F59E0B_80deg,#FBBF24_130deg,#111827_200deg,#111827_360deg)]"
                  />
                  {/* Crisp inner blade */}
                  <span className="relative z-10 inline-flex items-center rounded-none bg-white group-hover:bg-[#FFFBEB] px-4 py-1.5 text-sm font-semibold text-[#111827] transition-colors duration-200">
                    <span className="inline-flex items-center gap-2 skew-x-12">
                      <LogIn className="w-3.5 h-3.5 text-[#D97706] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:scale-110" />
                      <span>Log In</span>
                    </span>
                  </span>
                </Link>
                {/* Long diagonal divider matching the slanted blade angle */}
                <span
                  aria-hidden="true"
                  className="-skew-x-12 w-[2px] h-12 rounded-full bg-[#1E293B]/30 mx-0.5 flex-shrink-0"
                />
                <Link
                  href="/register"
                  className="group relative overflow-hidden inline-flex items-center -skew-x-12 px-5 py-2 rounded-none text-sm font-semibold bg-[#0B0F17] text-white border border-[#F59E0B]/75 shadow-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#FBBF24] hover:shadow-[4px_4px_0px_#F59E0B] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-200 ease-out"
                >
                  {/* Arranged black & orange live color layers inside the blade */}
                  <span
                    aria-hidden="true"
                    className="animate-live-aurora-a pointer-events-none absolute -top-3 -left-3 w-20 h-14 rounded-full bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-transparent opacity-90 blur-[10px]"
                  />
                  <span
                    aria-hidden="true"
                    className="animate-live-aurora-b pointer-events-none absolute -bottom-3 right-0 w-24 h-14 rounded-full bg-gradient-to-tl from-[#FBBF24] via-[#D97706] to-[#0B0F17] opacity-85 blur-[10px]"
                  />
                  {/* Balanced dark center band so text stays crisp */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0F17]/40 via-[#0B0F17]/65 to-[#0B0F17]/35"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2 skew-x-12">
                    <UserPlus className="w-3.5 h-3.5 text-[#FBBF24] transition-transform duration-200 group-hover:scale-110" />
                    <span>Register</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex sm:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#64748B] hover:text-[#1E293B] hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-[#E7E2D8] bg-white px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-md text-base font-medium ${
                  pathname === link.href
                    ? 'bg-amber-50 text-[#D97706] font-semibold'
                    : 'text-[#64748B] hover:text-[#1E293B] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E7E2D8] flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                href={getDashboardLink()}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 px-4 rounded-lg bg-[#1E293B] text-white font-medium flex items-center justify-center gap-2"
              >
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 px-4 rounded-lg border border-[#E7E2D8] text-[#1E293B] font-medium"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#EA580C] text-white font-semibold shadow-soft"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
