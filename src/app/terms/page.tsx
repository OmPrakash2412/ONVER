import React from 'react';

export default function TermsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-white p-8 rounded-2xl border border-[#E5E7EB]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#123B5D]">ONVER Terms of Service</h1>
        <div className="space-y-4 text-xs text-[#64748B] leading-relaxed">
          <p>Welcome to ONVER. By accessing or registering with our platform, you agree to these Terms.</p>
          <h3 className="text-sm font-bold text-[#123B5D]">1. Marketplace Model & Commission</h3>
          <p>ONVER operates a managed marketplace. Service transactions carry a 20% platform fee, with 80% disbursed to student partners upon milestone completion and client signoff.</p>
          <h3 className="text-sm font-bold text-[#123B5D]">2. Business Verification</h3>
          <p>Public business storefronts and QR identities are published upon administrator review to maintain platform integrity.</p>
          <h3 className="text-sm font-bold text-[#123B5D]">3. Intellectual Property</h3>
          <p>All approved deliverables created by student partners become the exclusive property of the commissioning business upon full settlement.</p>
        </div>
      </div>
    </div>
  );
}
