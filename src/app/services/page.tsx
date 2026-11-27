'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Globe,
  Palette,
  Camera,
  Share2,
  BookOpen,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { dataStore } from '@/lib/data-store';
import { ServiceCategory } from '@/types';
import { formatINR } from '@/lib/utils';

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceCategory[]>([]);

  useEffect(() => {
    setServices(dataStore.getServices());
  }, []);

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-[#D97706]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Managed Digital Transformation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1E293B]">
            Affordable Digital Services for Local Businesses
          </h1>
          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
            Eliminate technical complexity. ONVER provides managed digital service delivery executed by vetted student digital professionals at transparent, accessible rates.
          </p>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E7E2D8] shadow-soft hover:shadow-card hover:border-amber-300 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center font-bold">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1E293B]">{service.title}</h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Detailed Scope
                  </span>
                  <p className="text-xs text-[#1E293B] mt-1 leading-relaxed">
                    {service.detailedScope}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400">Estimated Rate</span>
                    <p className="text-base font-bold text-[#1E293B]">
                      {formatINR(service.estimatedStartingPrice)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400">Timeline</span>
                    <p className="font-semibold text-slate-700">{service.typicalTimeline}</p>
                  </div>
                </div>

                <Link
                  href="/dashboard/business?tab=services"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1E293B] hover:bg-[#334155] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-soft"
                >
                  <span>Request This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 20% Fair Commission Banner */}
        <div className="bg-[#1E293B] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">
              The ONVER 20% Fair Marketplace Model
            </h3>
            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
              When a business pays ₹5,000 for a service, ₹4,000 goes directly to the student professional upon your final approval, and ₹1,000 supports ONVER quality assurance and platform maintenance.
            </p>
          </div>
          <Link
            href="/register"
            className="px-6 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold shadow-soft whitespace-nowrap"
          >
            Start Your Transformation
          </Link>
        </div>

      </div>
    </div>
  );
}
