import React from 'react';

export default function FAQPage() {
  const faqs = [
    {
      q: 'What is ONVER?',
      a: 'ONVER is a managed digital identity and transformation platform for local businesses. It combines business discovery, digital storefronts, QR identities, and student-powered digital services.',
    },
    {
      q: 'How does the ONVER QR Identity work?',
      a: 'Every approved business receives a unique QR code linked directly to its digital storefront (e.g., onver.in/b/majuli-heritage-weaves). The QR code never changes even when you edit your profile or products.',
    },
    {
      q: 'How does the 20% platform fee work?',
      a: 'For all service marketplace transactions, ONVER charges a 20% platform fee to cover quality supervision and maintenance. 80% goes directly to the student digital partner upon final approval.',
    },
    {
      q: 'Who can register as a student partner?',
      a: 'Students currently enrolled in accredited colleges or universities in India (with initial priority given to North-East institutions like Tezpur University, IIT Guwahati, NIT Silchar, etc.) can apply.',
    },
    {
      q: 'Can non-technical business owners manage their profiles?',
      a: 'Yes! The business owner dashboard is designed to be simple, accessible, and clutter-free, with WhatsApp lead notifications and 1-tap catalogue updates.',
    },
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Help Center</span>
          <h1 className="text-3xl font-bold text-[#123B5D]">Frequently Asked Questions</h1>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 border border-[#E5E7EB] shadow-soft space-y-2">
              <h3 className="text-sm font-bold text-[#123B5D]">{faq.q}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
