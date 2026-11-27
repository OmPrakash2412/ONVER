import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { MapPin, Mail, Phone, ExternalLink, QrCode, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E293B] text-white pt-16 pb-12 border-t border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="white" size="lg" showTagline={true} />
            <p className="text-amber-100 text-sm max-w-sm leading-relaxed mt-3">
              ONE STEP TOWARDS DIGITAL WORLD. A global digital identity and managed transformation platform connecting local enterprises with digital professionals and student creators.
            </p>
            <div className="pt-2 text-xs text-amber-200 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>Serving local businesses &amp; creators worldwide</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <a href="mailto:ovonver@gmail.com" className="hover:text-white transition-colors">
                  ovonver@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <Link href="/explore" className="hover:text-white transition-colors">
                  Explore Businesses
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Digital Services
                </Link>
              </li>
              <li>
                <Link href="/students" className="hover:text-white transition-colors">
                  Student Marketplace
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About ONVER
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Ecosystem */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">Global Directory</h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <Link href="/explore" className="hover:text-white transition-colors">
                  Browse All Countries
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Register Your Business
                </Link>
              </li>
              <li>
                <Link href="/freelancer/onboarding" className="hover:text-white transition-colors">
                  Join as a Freelancer / Student
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Digital Transformation Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Partner With ONVER
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">Trust & Security</h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 text-amber-200 text-xs border border-amber-400/30">
                  <Shield className="w-3 h-3 text-emerald-400" />
                  <span>20% Fair Marketplace Model</span>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-amber-200 gap-4">
          <p>
            © {new Date().getFullYear()} ONVER Digital Business Platform. Founder:{' '}
            <a
              href="https://www.linkedin.com/in/om-prakash2412?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-amber-400/60 hover:text-white transition-colors"
            >
              Om Prakash
            </a>
            . All rights reserved.
          </p>
          <p className="text-slate-300">
            Developers:{' '}
            <span className="text-amber-200 font-medium">
              Om Prakash, Raju Ranjan, Ankit, Himanshu Yadav
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
