'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ShieldCheck, Store, GraduationCap, Globe, ArrowRight } from 'lucide-react';

export const DemoRoleBar: React.FC = () => {
  const { user, role, switchRole } = useAuth();
  const pathname = usePathname();

  return (
    <div className="bg-[#1E293B] text-white text-xs border-b border-[#334155] py-1.5 px-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            ONVER Founder/Evaluator Bar:
          </span>
          <span className="text-slate-300 hidden sm:inline">
            Active as: <strong className="text-white capitalize">{user?.fullName || 'Guest'}</strong> ({role.replace('_', ' ')})
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 text-[11px] mr-1 hidden md:inline">Switch Role:</span>
          
          <button
            onClick={() => switchRole('business_owner')}
            className={`px-2 py-0.5 rounded flex items-center gap-1 transition-all ${
              role === 'business_owner'
                ? 'bg-[#D97706] text-white font-medium shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-slate-200'
            }`}
          >
            <Store className="w-3 h-3" />
            <span>Business Owner</span>
          </button>

          <button
            onClick={() => switchRole('student_partner')}
            className={`px-2 py-0.5 rounded flex items-center gap-1 transition-all ${
              role === 'student_partner'
                ? 'bg-[#D97706] text-white font-medium shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-slate-200'
            }`}
          >
            <GraduationCap className="w-3 h-3" />
            <span>Student Partner</span>
          </button>

          <button
            onClick={() => switchRole('admin')}
            className={`px-2 py-0.5 rounded flex items-center gap-1 transition-all ${
              role === 'admin'
                ? 'bg-[#D97706] text-white font-medium shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Platform Admin</span>
          </button>

          {/* Quick link to current role dashboard */}
          <div className="border-l border-white/20 pl-2 ml-1">
            {role === 'business_owner' && (
              <Link
                href="/dashboard/business"
                className="text-amber-300 hover:text-white flex items-center gap-1 underline underline-offset-2"
              >
                Go to Business Portal <ArrowRight className="w-3 h-3" />
              </Link>
            )}
            {role === 'student_partner' && (
              <Link
                href="/dashboard/student"
                className="text-amber-300 hover:text-white flex items-center gap-1 underline underline-offset-2"
              >
                Go to Student Portal <ArrowRight className="w-3 h-3" />
              </Link>
            )}
            {role === 'admin' && (
              <Link
                href="/admin"
                className="text-amber-300 hover:text-white flex items-center gap-1 underline underline-offset-2"
              >
                Go to Admin Portal <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
