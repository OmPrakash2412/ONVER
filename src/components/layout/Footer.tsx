import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { MapPin, Mail, Phone, ExternalLink, QrCode, Shield, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E293B] text-white pt-16 pb-12 border-t border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="white" size="lg" showTagline={true} />
            <p className="text-amber-100 text-sm max-w-sm leading-relaxed mt-3">
              ONE STEP TOWARDS DIGITAL WORLD. A digital identity and managed transformation platform connecting local enterprises with student digital professionals.
            </p>
            <div className="pt-2 text-xs text-amber-200 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>Headquarters: Guwahati, Assam • Serving North-East India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <span>contact@onver.in</span>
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

          {/* Regional Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">North-East Hubs</h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <Link href="/explore?state=Assam" className="hover:text-white transition-colors">
                  Assam (Guwahati, Majuli, Jorhat)
                </Link>
              </li>
              <li>
                <Link href="/explore?state=Meghalaya" className="hover:text-white transition-colors">
                  Meghalaya (Shillong, Sohra)
                </Link>
              </li>
              <li>
                <Link href="/explore?state=Sikkim" className="hover:text-white transition-colors">
                  Sikkim (Gangtok, Dzongu)
                </Link>
              </li>
              <li>
                <Link href="/explore?state=Nagaland" className="hover:text-white transition-colors">
                  Nagaland (Kohima, Dimapur)
                </Link>
              </li>
              <li>
                <Link href="/explore?state=Arunachal+Pradesh" className="hover:text-white transition-colors">
                  Arunachal (Itanagar, Ziro)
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
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-900/60 text-amber-200 text-xs border border-blue-400/20">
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
            © {new Date().getFullYear()} ONVER Digital Business Platform. Founder: Om Prakash. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-slate-300">
            Handcrafted with <Heart className="w-3 h-3 text-rose-400 fill-rose-400" /> for local enterprises across India.
          </p>
        </div>
      </div>
    </footer>
  );
};
