'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">Get in Touch</span>
          <h1 className="text-3xl font-bold text-[#1E293B]">Contact the ONVER Team</h1>
          <p className="text-xs text-[#64748B]">Have questions about business registration or student partnerships? We are here to help.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-white rounded-2xl p-6 border border-[#E7E2D8] shadow-soft space-y-6">
            <h3 className="font-bold text-[#1E293B] text-base">Office & Support</h3>
            <div className="space-y-4 text-xs text-[#64748B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>ONVER Global Digital Operations • Remote-First Support</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-600" />
                <a href="mailto:ovonver@gmail.com" className="hover:text-[#D97706] transition-colors">
                  ovonver@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-600" />
                <span>+91 98640 12345</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#E7E2D8] shadow-soft">
            {sent ? (
              <div className="text-center py-10 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-[#1E293B]">Message Received</h4>
                <p className="text-xs text-[#64748B]">Our support team will respond to your email within 24 hours.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4 text-xs"
              >
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Your Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Enter full name"
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="name@domain.com"
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1E293B] mb-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we assist you?"
                    className="w-full px-3 py-2 rounded-lg border border-[#E7E2D8] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#D97706] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#B45309]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
