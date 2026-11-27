import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-white p-8 rounded-2xl border border-[#E7E2D8]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">ONVER Privacy Policy</h1>
        <div className="space-y-4 text-xs text-[#64748B] leading-relaxed">
          <p>At ONVER, we respect the privacy of local business owners, students, and visitors.</p>
          <h3 className="text-sm font-bold text-[#1E293B]">1. QR Code Privacy</h3>
          <p>ONVER QR identities point only to the public business storefront. Scans record only aggregate timestamps and device categories without personal user tracking.</p>
          <h3 className="text-sm font-bold text-[#1E293B]">2. Customer Enquiries</h3>
          <p>Enquiries submitted via business pages are shared directly and exclusively with the respective business owner.</p>
        </div>
      </div>
    </div>
  );
}
