import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            About ONVER
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#123B5D] leading-tight">
            A Digital Identity for Every Business.
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
            Founded by Om Prakash, ONVER is designed to solve one of the most critical challenges facing regional enterprises: bridging the gap between physical craftsmanship and digital discovery.
          </p>
        </div>

        {/* Founder's Mission */}
        <div className="bg-white rounded-2xl p-8 border border-[#E5E7EB] shadow-soft space-y-4">
          <h2 className="text-xl font-bold text-[#123B5D]">The ONVER Philosophy</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Local enterprises in North-East India — from the handloom weavers of Majuli to the organic cardamom growers of Sikkim — produce extraordinary goods. Yet, traditional digital agency services are either exorbitantly expensive or disconnected from local realities.
          </p>
          <p className="text-sm text-[#64748B] leading-relaxed">
            At the same time, thousands of young students in regional universities are eager for real project experience to hone their technical and creative abilities. ONVER bridges these two worlds through a structured, managed digital ecosystem.
          </p>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#64748B]">
            <span>Founder & Technical Lead: <strong className="text-[#123B5D]">Om Prakash</strong></span>
            <span>Headquarters: Guwahati, Assam</span>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border border-[#E5E7EB] space-y-2">
            <h3 className="font-bold text-[#123B5D] text-sm">Identity-Driven & Minimal</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              We reject noisy templates. Every business receives an elegant digital card, verified slug, and clear QR identity.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[#E5E7EB] space-y-2">
            <h3 className="font-bold text-[#123B5D] text-sm">Fair 20% Marketplace Economics</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              80% of every rupee spent by businesses on digital upgrades goes directly into student hands, fostering regional self-reliance.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-6">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8]"
          >
            <span>Join the ONVER Ecosystem</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
