'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Store,
  GraduationCap,
  ArrowRight,
  QrCode,
  CheckCircle2,
  Sparkles,
  MapPin,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Zap,
  Globe,
  Palette,
  Camera,
  Share2,
  BookOpen,
  Users,
} from 'lucide-react';
import { dataStore } from '@/lib/data-store';
import { Business, ServiceCategory } from '@/types';
import { formatINR } from '@/lib/utils';
import { SafeImage } from '@/components/media/SafeImage';
import { PlatformPreviewVideo } from '@/components/media/PlatformPreviewVideo';
import { DashboardVisualBanner } from '@/components/dashboard/DashboardVisualBanner';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { AmbientVideoBackdrop } from '@/components/media/AmbientVideoBackdrop';

export default function HomePage() {
  const router = useRouter();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [approvedCount, setApprovedCount] = useState<number | null>(null);
  const [services, setServices] = useState<ServiceCategory[]>([]);
  const [heroEntered, setHeroEntered] = useState(false);

  useEffect(() => {
    const approved = dataStore.getApprovedBusinesses();
    setBusinesses(approved.slice(0, 4));
    setApprovedCount(approved.length);
    setServices(dataStore.getServices());
  }, []);

  useEffect(() => {
    const win = window as unknown as { __onverIntroDone?: boolean };
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setHeroEntered(true);
      return;
    }

    if (win.__onverIntroDone) {
      const raf = window.requestAnimationFrame(() => setHeroEntered(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const onIntroExit = () => setHeroEntered(true);
    window.addEventListener('onver:intro-exit', onIntroExit, { once: true });
    const fallback = window.setTimeout(() => setHeroEntered(true), 2100);

    return () => {
      window.removeEventListener('onver:intro-exit', onIntroExit);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION WITH AMBIENT LOOPING VIDEO */}
      <section className="relative overflow-hidden bg-[#111827] text-white pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-[#1E293B]">
        <AmbientVideoBackdrop
          posterImage="https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80"
          overlayClassName="bg-gradient-to-r from-[#111827]/88 via-[#1E293B]/78 to-[#111827]/68"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Mission & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div
                className={`inline-flex items-center gap-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  heroEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#F59E0B] to-amber-200" />
                <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-amber-300">
                  ONE STEP TOWARDS DIGITAL WORLD
                </span>
                <span className="h-[2px] w-8 rounded-full bg-gradient-to-l from-transparent to-[#F59E0B]/60 lg:hidden" />
              </div>

              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  heroEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Every Business Deserves a{' '}
                <span className="text-[#F59E0B] italic font-serif font-normal">Digital Identity.</span>
              </h1>

              <p
                className={`text-lg sm:text-xl text-amber-100/90 max-w-2xl leading-relaxed transition-all duration-700 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  heroEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Build your digital presence, discover digital services and connect with the next generation of student digital professionals—all through one managed platform.
              </p>

              <div
                className={`flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2 transition-all duration-700 delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  heroEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <Link
                  href="/register"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] text-white border border-amber-300/40 shadow-[0_8px_24px_-4px_rgba(217,119,6,0.45)] hover:shadow-[0_12px_28px_-4px_rgba(245,158,11,0.55)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 text-base"
                >
                  <Store className="w-4 h-4 text-amber-100 transition-transform duration-300 group-hover:scale-110" />
                  <span>Register Your Business</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/explore"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-white/10 hover:bg-white/18 border border-amber-200/25 hover:border-amber-300/55 text-amber-50 backdrop-blur-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 text-base"
                >
                  <span>Explore Businesses</span>
                  <ChevronRight className="w-4 h-4 text-amber-300 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div
                className={`pt-6 border-t border-white/15 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-amber-100/80 transition-all duration-700 delay-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  heroEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Built for businesses worldwide
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Printable QR Standee Identity
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Fair 20% platform commission
                </span>
              </div>
            </div>

            {/* Right Column: Generic Digital Storefront Preview */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none space-y-3">
                
                {/* Main Card: Business Storefront Preview */}
                <div
                  className={`bg-white rounded-2xl overflow-hidden shadow-card border border-[#E7E2D8] relative z-10 transition-all duration-700 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    heroEntered ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-8 scale-95'
                  }`}
                >
                  <div className="h-36 bg-slate-100 relative overflow-hidden">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&auto=format&fit=crop&q=80"
                      alt="Business storefront cover preview"
                      priority={true}
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/95 text-emerald-700 border border-emerald-200 shadow-sm">
                      Live Storefront
                    </span>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] overflow-hidden flex items-center justify-center text-sm font-bold text-[#1E293B]">
                          ON
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-bold text-[#1E293B] text-base">Your Business Name</h3>
                            <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold">✓</span>
                          </div>
                          <p className="text-xs text-[#64748B] flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            City, Country • Digital Storefront
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Micro Product Preview */}
                    <div className="bg-[#FAF7F2] rounded-xl p-3 border border-[#E7E2D8] flex items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Catalogue Highlight</span>
                        <p className="text-xs font-semibold text-[#1E293B]">Featured Product or Service</p>
                        <p className="text-xs text-[#D97706] font-bold">Local Currency Pricing</p>
                      </div>
                      <span className="text-[11px] px-2.5 py-1 rounded-md bg-[#D97706] text-white font-medium whitespace-nowrap">
                        Direct Enquiry
                      </span>
                    </div>

                    {/* QR Identity Row */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-[#1E293B] text-white flex items-center justify-center">
                          <QrCode className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#1E293B]">ONVER QR Identity</p>
                          <p className="text-[11px] text-slate-500">onver.in/b/your-business</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        QR Ready
                      </span>
                    </div>
                  </div>
                </div>

                {/* Partner Strip (Cleanly positioned below card with no overlap) */}
                <div
                  className={`bg-white rounded-xl p-3.5 shadow-float border border-[#E7E2D8] flex items-center justify-between gap-3 transition-all duration-700 delay-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    heroEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      VP
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1E293B]">Verified Digital Partner</p>
                      <p className="text-[11px] text-[#64748B]">Web, Design &amp; Branding Support</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#D97706] whitespace-nowrap">80% Payout</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. EDITORIAL AMBIENT VIDEO SHOWCASE (NO LOGIN REQUIRED) */}
      <section className="py-12 bg-white border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DashboardVisualBanner
            roleLabel="ONVER Platform"
            slides={[
              {
                badge: 'For Businesses',
                headline: 'Your business, online and',
                highlight: 'ready to discover.',
                subtext: 'Launch a verified digital storefront, printable QR counter standee, and WhatsApp enquiry flow in minutes.',
                image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Open Business Dashboard',
                onCta: () => router.push('/dashboard/business'),
              },
              {
                badge: 'For Freelancers',
                headline: 'Real local clients.',
                highlight: '80% direct payout.',
                subtext: 'Work on structured digital projects, submit live previews, and build a verified portfolio while in college.',
                image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
                ctaLabel: 'Open Partner Dashboard',
                onCta: () => router.push('/dashboard/student'),
              },
            ]}
            showcaseCards={[
              {
                title: 'Global Storefronts',
                tag: 'Storefront',
                image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
              },
              {
                title: 'Student Studio',
                tag: '80% Payout',
                image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
              },
              {
                title: 'Counter QR',
                tag: '312 Scans',
                image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop&q=80',
              },
            ]}
          />
        </ScrollReveal>
      </section>

      {/* 3. PROBLEM & REALITY SECTION */}
      <section className="py-20 bg-white border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">The Transformation Gap</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
              Why Local Businesses Struggle in the Digital Era
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              Traditional local enterprises possess authentic products and deep heritage, but face steep barriers when stepping into the digital ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-14">
            {[
              {
                title: 'Low Local Discovery',
                desc: 'Artisans and shops remain invisible beyond their immediate neighborhood footfall.',
                icon: 'MapPin',
              },
              {
                title: 'Fragmented Services',
                desc: 'Dealing separately with freelance web designers, photographers and printers is exhausting.',
                icon: 'Layers',
              },
              {
                title: 'Prohibitive Costs',
                desc: 'Traditional agencies charge thousands for basic setups, pricing out small local enterprises.',
                icon: 'TrendingDown',
              },
              {
                title: 'Technical Anxiety',
                desc: 'Complex dashboards and jargon discourage non-technical shop owners.',
                icon: 'HelpCircle',
              },
              {
                title: 'Untapped Digital Talent',
                desc: 'Talented students and emerging freelancers worldwide lack verified client experience.',
                icon: 'GraduationCap',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FAF7F2] rounded-xl p-5 border border-[#E7E2D8] hover:border-amber-200 transition-all space-y-2.5"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#D97706] flex items-center justify-center font-bold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="font-bold text-[#1E293B] text-sm">{item.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 3. SOLUTION & WORKFLOW: REGISTER -> BUILD -> CONNECT -> GROW */}
      <section className="py-20 bg-[#FAF7F2] border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">The ONVER Method</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
              Managed Digital Transformation in Four Clear Steps
            </h2>
            <p className="text-base text-[#64748B]">
              ONVER provides end-to-end guidance from initial onboarding to live customer discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-14">
            {[
              {
                step: '01',
                title: 'REGISTER',
                summary: 'Guided business onboarding',
                detail: 'Add your business details, address, opening hours and catalogue items in simple steps.',
              },
              {
                step: '02',
                title: 'BUILD',
                summary: 'Instant digital storefront & QR',
                detail: 'Receive a dedicated web link (onver.in/b/your-shop) and printable QR identity standee.',
              },
              {
                step: '03',
                title: 'CONNECT',
                summary: 'Student talent match',
                detail: 'Request photography, branding, or website upgrades delivered by verified local student partners.',
              },
              {
                step: '04',
                title: 'GROW',
                summary: 'Receive enquiries & scale',
                detail: 'Track QR scans, collect customer WhatsApp leads, and expand sales across the country.',
              },
            ].map((phase, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-[#E7E2D8] shadow-soft relative group hover:shadow-card transition-all"
              >
                <span className="text-3xl font-extrabold text-amber-100 group-hover:text-amber-200 transition-colors">
                  {phase.step}
                </span>
                <h3 className="font-bold text-[#1E293B] text-lg mt-1 tracking-tight">{phase.title}</h3>
                <p className="text-xs font-semibold text-[#D97706] mt-0.5">{phase.summary}</p>
                <p className="text-xs text-[#64748B] mt-2.5 leading-relaxed">{phase.detail}</p>
              </div>
            ))}
          </div>

          {/* Interactive Platform Walkthrough & Visual Storytelling */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <PlatformPreviewVideo />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">
                Platform Walkthrough
              </span>
              <h3 className="text-2xl font-bold text-[#1E293B]">
                See how businesses, student partners, and customers connect
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                From counter QR standees in local shops to collaborative web and branding projects with global digital talent, ONVER brings the entire digital ecosystem into one place.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl overflow-hidden border border-[#E7E2D8] bg-white">
                  <div className="h-24 bg-slate-100">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80"
                      alt="Local artisan workshop getting online visibility"
                    />
                  </div>
                  <p className="p-2.5 text-[11px] font-medium text-[#1E293B]">
                    Artisan Storefronts
                  </p>
                </div>
                <div className="rounded-xl overflow-hidden border border-[#E7E2D8] bg-white">
                  <div className="h-24 bg-slate-100">
                    <SafeImage
                      src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80"
                      alt="Student digital partners working on client deliverables"
                    />
                  </div>
                  <p className="p-2.5 text-[11px] font-medium text-[#1E293B]">
                    Student Collaboration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. DIGITAL SERVICE MARKETPLACE PREVIEW */}
      <section className="py-20 bg-white border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">Service Catalog</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
                Affordable Transformation Services
              </h2>
              <p className="text-sm text-[#64748B]">
                Delivered by vetted student digital professionals under ONVER quality supervision.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#D97706] hover:text-[#B45309]"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="bg-[#FAF7F2] rounded-xl p-6 border border-[#E7E2D8] hover:border-amber-300 hover:bg-white hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 text-[#D97706] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-[#1E293B] text-base">{service.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{service.shortDescription}</p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400">Starting from</span>
                    <p className="font-bold text-[#1E293B] text-sm">{formatINR(service.estimatedStartingPrice)}</p>
                  </div>
                  <span className="text-slate-500 font-medium bg-white px-2 py-1 rounded border border-slate-200">
                    {service.typicalTimeline}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. GLOBAL LOCAL BUSINESS DISCOVERY */}
      <section className="py-20 bg-[#FAF7F2] border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">Global Discovery Network</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
                Discover Authentic Local Businesses Worldwide
              </h2>
              <p className="text-sm text-[#64748B]">
                Independent shops, artisan studios, cafes, clinics, and service providers on ONVER.
              </p>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#D97706] hover:text-[#B45309]"
            >
              <span>
                Browse full directory{approvedCount !== null ? ` (${approvedCount} businesses)` : ''}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {businesses.length === 0 ? (
            <div className="mt-12 bg-white rounded-2xl border border-[#E7E2D8] p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#1E293B]">
                No verified businesses listed yet
              </p>
              <p className="text-xs text-[#64748B] max-w-md mx-auto">
                ONVER is open to businesses worldwide. Be among the first in your city to create a verified digital storefront and QR identity.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-semibold hover:bg-[#B45309] transition-colors"
              >
                Register Your Business
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {businesses.map((biz) => (
                <Link
                  key={biz.id}
                  href={`/b/${biz.slug}`}
                  className="group bg-white rounded-xl overflow-hidden border border-[#E7E2D8] hover:shadow-card hover:border-amber-200 transition-all flex flex-col"
                >
                  {/* Image Cover */}
                  <div className="h-40 bg-slate-100 relative overflow-hidden">
                    <SafeImage
                      src={biz.coverUrl || biz.images[0]}
                      alt={biz.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fallbackLabel={biz.name}
                    />
                    <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-[#1E293B] px-2 py-0.5 rounded shadow-sm">
                      {biz.countryName || biz.state}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#D97706]">
                        {biz.category}
                      </span>
                      <h3 className="font-bold text-[#1E293B] text-sm mt-0.5 group-hover:text-[#D97706] transition-colors line-clamp-1">
                        {biz.name}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-1 line-clamp-2 leading-relaxed">
                        {biz.tagline}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#64748B]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {[biz.city, biz.state].filter(Boolean).join(', ')}
                      </span>
                      <span className="font-semibold text-[#D97706] group-hover:translate-x-0.5 transition-transform">
                        View Profile →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </ScrollReveal>
      </section>

      {/* 6. SIGNATURE QR IDENTITY SHOWCASE */}
      <section className="py-20 bg-white border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1E293B] rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden">
            <AmbientVideoBackdrop
              posterImage="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&fit=crop&q=80"
              videoSrc="https://videos.pexels.com/video-files/4440954/4440954-hd_1920_1080_25fps.mp4"
              overlayClassName="bg-[#111827]/85"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold tracking-wider uppercase text-amber-300">
                  Signature Feature
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  Connect Physical Footfall with Digital Identity via ONVER QR
                </h2>
                <p className="text-sm sm:text-base text-amber-100 leading-relaxed max-w-xl">
                  Every business receives an official ONVER QR code and printable standee artwork. Display it at your cash counter, workshop, or exhibition booth to let visitors scan, browse your full catalogue, and enquire directly on WhatsApp.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-amber-200">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Printable A5 counter standee
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-time scan counter
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Privacy-conscious analytics
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="bg-white rounded-xl p-6 text-[#1E293B] shadow-float text-center space-y-3 max-w-xs w-full">
                  <div className="p-3 bg-[#FAF7F2] rounded-lg border border-[#E7E2D8] inline-block">
                    <QrCode className="w-36 h-36 mx-auto text-[#1E293B]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Your Business Name</p>
                    <p className="text-xs text-[#64748B]">Scan to view digital catalogue</p>
                  </div>
                  <span className="inline-block text-[10px] font-semibold tracking-wider uppercase text-[#D97706] bg-amber-50 px-2.5 py-0.5 rounded">
                    ONVER Verified Identity
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 7. STUDENT TALENT NETWORK CALLOUT */}
      <section className="py-20 bg-[#FAF7F2] border-b border-[#E7E2D8]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">For Freelancers & Students</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
                Get Paid for Real-World Digital Projects Anywhere
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Are you a student creator, designer, developer, or independent freelancer anywhere in the world? Join ONVER as a digital partner to deliver websites, logos, and branding for local businesses.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  'Work on clear, structured milestones with verified local businesses.',
                  'Retain 80% gross payout with our transparent 20% platform commission.',
                  'Build an authentic client portfolio and receive verified reviews for your CV.',
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#1E293B]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/students"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#1E293B] text-white hover:bg-[#334155] transition-all shadow-soft"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Join Student Network</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  name: 'Web & UI/UX Partner',
                  institution: 'Student & Freelance Track • Global',
                  skills: ['Website development', 'UI/UX', 'SEO'],
                  earnings: '80% project payout',
                  rating: 'Verified milestones',
                },
                {
                  name: 'Branding & Media Partner',
                  institution: 'Creative & Design Track • Global',
                  skills: ['Branding', 'Logo design', 'Photography'],
                  earnings: '80% project payout',
                  rating: 'Portfolio verified',
                },
              ].map((stud, idx) => (
                <div key={idx} className="bg-white rounded-xl p-5 border border-[#E7E2D8] shadow-soft space-y-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-[#D97706] flex items-center justify-center font-bold text-sm">
                    {stud.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E293B] text-sm">{stud.name}</h3>
                    <p className="text-xs text-[#64748B]">{stud.institution}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {stud.skills.map((s, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className="text-emerald-600">{stud.earnings}</span>
                    <span className="text-[#D97706]">{stud.rating}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </ScrollReveal>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="py-20 bg-white">
        <ScrollReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold tracking-wider uppercase text-[#D97706]">Begin Today</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#1E293B] tracking-tight">
            Take your business one step towards the digital world.
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] max-w-xl mx-auto">
            Establish your digital profile, generate your unique QR identity, and connect with skilled local professionals.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-all shadow-md shadow-amber-500/10"
            >
              <span>Register Your Business</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/explore"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold bg-[#FAF7F2] border border-[#E7E2D8] text-[#1E293B] hover:bg-slate-100 transition-all"
            >
              <span>Explore Businesses</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
