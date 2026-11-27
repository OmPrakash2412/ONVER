import React from 'react';
import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">End-to-End Walkthrough</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">How ONVER Works</h1>
          <p className="text-sm text-[#64748B]">A simple, transparent journey for both business owners and student partners.</p>
        </div>

        {/* For Business Owners */}
        <div className="bg-white rounded-2xl p-8 border border-[#E7E2D8] shadow-soft space-y-6">
          <h2 className="text-xl font-bold text-[#1E293B]">For Business Owners</h2>
          <div className="space-y-4">
            {[
              { num: '1', title: 'Register your Business', desc: 'Provide name, category, location, and photos via our guided 7-step onboarding flow.' },
              { num: '2', title: 'Admin Verification & Storefront Launch', desc: 'Once approved, your stable slug (onver.in/b/your-shop) and QR Identity standee become live.' },
              { num: '3', title: 'Request Digital Services', desc: 'Need photography, branding or website improvements? Request services directly from your dashboard.' },
              { num: '4', title: 'Review Quotation & Approve Scope', desc: 'Receive a clear quotation with timelines, deliverables and milestone amounts before work begins.' },
              { num: '5', title: 'Review Deliverables & Go Live', desc: 'Review student submissions, request revisions if needed, and approve completion with 1 tap.' },
            ].map((step, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-amber-100 text-[#D97706] flex items-center justify-center font-bold text-xs flex-shrink-0">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#1E293B]">{step.title}</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* For Students */}
        <div className="bg-white rounded-2xl p-8 border border-[#E7E2D8] shadow-soft space-y-6">
          <h2 className="text-xl font-bold text-[#1E293B]">For Student Digital Partners</h2>
          <div className="space-y-4">
            {[
              { num: '1', title: 'Create Profile & Upload Verification', desc: 'Add your college, course, skills, portfolio links, and student ID verification document.' },
              { num: '2', title: 'Browse & Apply for Projects', desc: 'Apply to service requests posted by local businesses or accept admin assignments.' },
              { num: '3', title: 'Deliver Milestones', desc: 'Work on assigned deliverables and upload previews, code links, or assets for business review.' },
              { num: '4', title: 'Get Paid & Build CV', desc: 'Earn 80% payout per milestone and receive verified client reviews on your profile.' },
            ].map((step, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#1E293B]">{step.title}</h4>
                  <p className="text-xs text-[#64748B] mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
