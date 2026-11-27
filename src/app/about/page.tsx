import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
            About ONVER
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1E293B] leading-tight">
            A Digital Identity for Every Business.
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            Founded by Om Prakash, ONVER is designed to solve one of the most critical challenges facing regional enterprises: bridging the gap between physical craftsmanship and digital discovery.
          </p>
        </div>

        {/* Founder's Mission */}
        <div className="bg-white rounded-2xl p-8 border border-[#E7E2D8] shadow-soft space-y-4">
          <h2 className="text-xl font-bold text-[#1E293B]">The ONVER Philosophy</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Independent businesses worldwide — from neighborhood artisan workshops and family-run cafes to boutique studios and specialty producers — create extraordinary products and services. Yet, traditional digital agency services are often prohibitively expensive or disconnected from local realities.
          </p>
          <p className="text-sm text-[#64748B] leading-relaxed">
            At the same time, talented students and emerging digital professionals across the globe are eager for real project experience to build their portfolios. ONVER bridges these two worlds through a structured, managed digital ecosystem.
          </p>
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
            <span className="flex items-center gap-2">
              Founder &amp; Technical Lead: <strong className="text-[#1E293B]">Om Prakash</strong>
              <a
                href="https://www.linkedin.com/in/om-prakash2412?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D97706] font-semibold hover:underline"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </span>
            <span>Global Digital Platform</span>
          </div>
          <p className="text-xs text-[#64748B]">
            Developers:{' '}
            <strong className="text-[#1E293B]">
              Om Prakash, Raju Ranjan, Ankit, Himanshu Yadav
            </strong>
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border border-[#E7E2D8] space-y-2">
            <h3 className="font-bold text-[#1E293B] text-sm">Identity-Driven & Minimal</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              We reject noisy templates. Every business receives an elegant digital card, verified slug, and clear QR identity.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E7E2D8] space-y-2">
            <h3 className="font-bold text-[#1E293B] text-sm">Fair 20% Marketplace Economics</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              80% of every rupee spent by businesses on digital upgrades goes directly into student hands, fostering regional self-reliance.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-6">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D97706] text-white text-xs font-semibold hover:bg-[#B45309]"
          >
            <span>Join the ONVER Ecosystem</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
