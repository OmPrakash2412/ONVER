'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  CheckCircle2,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  Star,
  DollarSign,
  Award,
} from 'lucide-react';

export default function StudentsPage() {
  const skills = [
    'Website development',
    'Frontend development',
    'Backend development',
    'UI/UX design',
    'Graphic design',
    'Branding & Logo design',
    'Product photography',
    'Content writing',
    'Social media management',
    'Digital marketing',
    'SEO & Local search',
    'Video editing',
    'E-commerce setup',
    'Data analysis',
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            <span>Student Digital Partner Network</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1E293B]">
            Turn Your Digital Skills into Real-World Income
          </h1>
          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
            Gain verified client experience, work with authentic local businesses in North-East India, and retain 80% of your earnings on every milestone.
          </p>

          <div className="pt-4 flex items-center justify-center gap-3">
            <Link
              href="/register?role=student_partner"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-all shadow-md text-sm"
            >
              <span>Apply as Student Partner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E7E2D8] shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#1E293B] text-base">Keep 80% of Your Project Fee</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              We operate a fair, fixed 20% platform fee. No hidden deductions, no bidding tokens, and prompt payouts upon milestone approval.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E7E2D8] shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#1E293B] text-base">Verified Academic Credential</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Get an official ONVER Student Partner badge verified by your college ID. Showcase high-value client work in your placement interviews.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E7E2D8] shadow-soft space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#1E293B] text-base">Real Regional Impact</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Help indigenous weavers, organic farmers and local homestays build their digital identities and reach customers across the country.
            </p>
          </div>
        </div>

        {/* Skills Covered */}
        <div className="bg-white rounded-2xl p-8 border border-[#E7E2D8] shadow-soft space-y-6">
          <div>
            <h3 className="text-xl font-bold text-[#1E293B]">In-Demand Skills on ONVER</h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Select your proficiencies during onboarding to receive project matching.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E7E2D8] text-xs font-medium text-[#1E293B]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
