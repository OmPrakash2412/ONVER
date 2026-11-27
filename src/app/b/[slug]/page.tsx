'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Store,
  MapPin,
  Phone,
  MessageSquare,
  Globe,
  Share2,
  Clock,
  QrCode,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Send,
  X,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { dataStore } from '@/lib/data-store';
import { Business, CatalogueItem } from '@/types';
import { formatINR } from '@/lib/utils';
import QRCode from 'qrcode';

function BusinessStorefrontContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params?.slug as string;
  const isQrSource = searchParams.get('src') === 'qr';

  const [business, setBusiness] = useState<Business | null>(null);
  const [catalogue, setCatalogue] = useState<CatalogueItem[]>([]);
  const [selectedType, setSelectedType] = useState<'all' | 'product' | 'service'>('all');
  const [qrSvg, setQrSvg] = useState<string>('');
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [selectedItemForEnquiry, setSelectedItemForEnquiry] = useState<CatalogueItem | null>(null);
  const [showQrStandeeModal, setShowQrStandeeModal] = useState(false);

  // Enquiry Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [message, setMessage] = useState('');
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  useEffect(() => {
    if (!slug) return;
    try {
      const biz = dataStore.getBusinessBySlug(slug);
      if (biz) {
        setBusiness(biz);
        setCatalogue(dataStore.getCatalogueByBusiness(biz.id));

        // Record view
        dataStore.recordBusinessView(slug);

        // Record QR scan if arrived via QR
        if (isQrSource) {
          dataStore.recordQrScan(biz.id);
        }

        // Generate QR Code SVG for this business storefront
        const pageUrl = typeof window !== 'undefined' ? `${window.location.origin}/b/${slug}?src=qr` : `https://onver.in/b/${slug}?src=qr`;
        QRCode.toString(pageUrl, { type: 'svg', margin: 1, color: { dark: '#1E293B', light: '#FFFFFF' } }, (err, svg) => {
          if (!err && svg) setQrSvg(svg);
          else if (err) console.warn('QR generation failed:', err.message);
        });
      }
    } catch (err) {
      console.error('Failed to load storefront:', err);
    }
  }, [slug, isQrSource]);

  if (!business) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center border border-[#E7E2D8] space-y-4">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-[#D97706] mx-auto flex items-center justify-center">
            <Store className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#1E293B]">Business Not Found</h2>
          <p className="text-xs text-[#64748B]">
            The business page you requested does not exist or is currently undergoing onboarding verification.
          </p>
          <Link
            href="/explore"
            className="inline-block px-4 py-2 rounded-lg bg-[#D97706] text-white text-xs font-semibold"
          >
            Browse Business Directory
          </Link>
        </div>
      </div>
    );
  }

  const filteredCatalogue = catalogue.filter((item) => {
    if (selectedType === 'all') return true;
    return item.itemType === selectedType;
  });

  const handleOpenEnquiry = (item?: CatalogueItem) => {
    setSelectedItemForEnquiry(item || null);
    setMessage(
      item
        ? `Hello! I am interested in inquiring about "${item.name}". Please share availability and delivery options.`
        : `Hello! I would like to inquire about your products and services.`
    );
    setEnquirySuccess(false);
    setShowEnquiryModal(true);
  };

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!customerName.trim()) return;
    if (!customerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) return;
    if (!message.trim()) return;

    dataStore.createEnquiry({
      businessId: business.id,
      businessName: business.name,
      customerName,
      customerEmail,
      customerPhone,
      message,
      itemId: selectedItemForEnquiry?.id,
      itemName: selectedItemForEnquiry?.name,
      source: isQrSource ? 'qr_scan' : 'website',
    });

    setEnquirySuccess(true);
    setTimeout(() => {
      setShowEnquiryModal(false);
      setCustomerName('');
      setCustomerEmail('');
      setCustomerPhone('');
      setMessage('');
      setEnquirySuccess(false);
    }, 2000);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Business page link copied to clipboard!');
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-16">
      {/* 1. COVER & HEADER */}
      <div className="relative bg-slate-900 h-56 sm:h-72 w-full overflow-hidden">
        <img
          src={business.coverUrl || business.images[0]}
          alt={business.name}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

        {/* Floating Verified Badge */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[#1E293B] flex items-center gap-1.5 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>ONVER Verified Business</span>
        </div>
      </div>

      {/* 2. BUSINESS IDENTITY PROFILE CARD */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-20 relative z-10 space-y-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-card border border-[#E7E2D8] space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border-2 border-white shadow-md overflow-hidden flex-shrink-0">
                <img
                  src={business.logoUrl || business.coverUrl}
                  alt={business.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97706] bg-amber-50 px-2.5 py-0.5 rounded">
                  {business.category}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] leading-tight">
                  {business.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#64748B] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {business.city}, {business.district ? `${business.district}, ` : ''}{business.state} • {business.pincode}
                </p>
              </div>
            </div>

            {/* QR Identity & Share triggers */}
            <div className="flex items-center gap-2 self-stretch sm:self-auto">
              <button
                onClick={() => setShowQrStandeeModal(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#E7E2D8] bg-[#FAF7F2] hover:bg-slate-100 text-xs font-semibold text-[#1E293B] shadow-sm transition-all"
                title="View QR Identity Standee"
              >
                <QrCode className="w-4 h-4 text-[#D97706]" />
                <span>QR Standee</span>
              </button>

              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl border border-[#E7E2D8] bg-[#FAF7F2] hover:bg-slate-100 text-[#1E293B] transition-all"
                title="Share Storefront"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Tagline & Description */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <p className="text-sm sm:text-base font-semibold text-[#1E293B]">
              {business.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {business.description}
            </p>
          </div>

          {/* QUICK DIRECT CONTACT ACTIONS */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {business.phone && (
              <a
                href={`tel:${business.phone}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[#1E293B] hover:bg-slate-100 text-xs font-semibold transition-all"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Call Business</span>
              </a>
            )}

            {business.whatsapp && (
              <a
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(business.name)}!%20I%20found%20your%20business%20on%20ONVER.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            )}

            <button
              onClick={() => handleOpenEnquiry()}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#D97706] text-white hover:bg-[#B45309] text-xs font-semibold shadow-soft transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Send Enquiry</span>
            </button>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(`${business.name} ${business.addressLine} ${business.city} ${business.state}`)}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[#1E293B] hover:bg-slate-100 text-xs font-semibold transition-all"
            >
              <MapPin className="w-4 h-4 text-rose-500" />
              <span>Directions</span>
            </a>
          </div>

          {/* Opening Hours & Location Info */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>
                Standard Hours: <strong>09:00 AM – 06:00 PM</strong> (Open Daily)
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <span>Address: {business.addressLine}, {business.city}</span>
            </div>
          </div>
        </div>

        {/* 3. CATALOGUE: PRODUCTS & SERVICES */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B]">
                Catalogue & Offerings
              </h2>
              <p className="text-xs text-[#64748B]">
                Browse authentic items and services crafted by {business.name}.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-[#E7E2D8] text-xs">
              <button
                onClick={() => setSelectedType('all')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                  selectedType === 'all'
                    ? 'bg-[#1E293B] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                All ({catalogue.length})
              </button>
              <button
                onClick={() => setSelectedType('product')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                  selectedType === 'product'
                    ? 'bg-[#1E293B] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setSelectedType('service')}
                className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                  selectedType === 'service'
                    ? 'bg-[#1E293B] text-white shadow-sm'
                    : 'text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                Services
              </button>
            </div>
          </div>

          {/* Items Grid */}
          {filteredCatalogue.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCatalogue.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden border border-[#E7E2D8] shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    {item.imageUrl && (
                      <div className="h-48 bg-slate-100 overflow-hidden relative">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#1E293B] px-2 py-0.5 rounded">
                          {item.itemType}
                        </span>
                      </div>
                    )}

                    <div className="p-5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-[#1E293B] text-sm leading-snug">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        {item.isPriceOnRequest || !item.price ? (
                          <span className="text-xs font-semibold text-[#D97706]">
                            Price on Request
                          </span>
                        ) : (
                          <span className="text-sm font-bold text-[#1E293B]">
                            {formatINR(item.price)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleOpenEnquiry(item)}
                        className="px-3 py-1.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold transition-all shadow-soft"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-10 text-center border border-[#E7E2D8] space-y-2">
              <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-[#1E293B]">No catalogue items found</p>
              <p className="text-xs text-[#64748B]">Items in this category will be updated shortly.</p>
            </div>
          )}
        </div>

        {/* 4. FOOTER STOREFRONT BADGE */}
        <div className="bg-white rounded-xl p-6 border border-[#E7E2D8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1E293B] text-white flex items-center justify-center font-bold text-xs">
              ONVER
            </div>
            <div>
              <p className="font-bold text-[#1E293B]">Verified ONVER Digital Storefront</p>
              <p className="text-[11px] text-slate-500">
                A Digital Identity for Every Business • North-East India Network
              </p>
            </div>
          </div>
          <Link
            href="/register"
            className="text-[#D97706] font-semibold hover:underline flex items-center gap-1"
          >
            Register your own business on ONVER <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ENQUIRY MODAL */}
      {showEnquiryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setShowEnquiryModal(false)}
              className="absolute top-5 right-5 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
                Customer Enquiry
              </span>
              <h3 className="text-xl font-bold text-[#1E293B] mt-0.5">
                Contact {business.name}
              </h3>
              {selectedItemForEnquiry && (
                <p className="text-xs text-slate-500 mt-1">
                  Inquiring about: <strong className="text-[#1E293B]">{selectedItemForEnquiry.name}</strong>
                </p>
              )}
            </div>

            {enquirySuccess ? (
              <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-900">Enquiry Sent Successfully!</h4>
                <p className="text-xs text-emerald-700">
                  {business.name} has received your message and will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitEnquiry} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                    Message / Requirement *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#E7E2D8] text-sm focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-sm shadow-soft transition-all"
                  >
                    Send Direct Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* QR IDENTITY STANDEE MODAL */}
      {showQrStandeeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-5 shadow-2xl relative">
            <button
              onClick={() => setShowQrStandeeModal(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706]">
                ONVER Digital QR Standee
              </span>
              <h3 className="text-lg font-bold text-[#1E293B] mt-0.5">
                {business.name}
              </h3>
              <p className="text-xs text-[#64748B]">Scan with any camera or scanner</p>
            </div>

            {/* Rendered QR Code */}
            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E7E2D8] inline-block shadow-inner">
              {qrSvg ? (
                <div
                  className="w-48 h-48 mx-auto"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              ) : (
                <QrCode className="w-48 h-48 mx-auto text-[#1E293B]" />
              )}
            </div>

            <div className="space-y-1 text-xs text-[#64748B]">
              <p className="font-semibold text-[#1E293B]">Target URL:</p>
              <p className="text-[11px] text-amber-600 break-all font-mono">
                onver.in/b/{business.slug}
              </p>
              <p className="text-[11px] text-emerald-600 font-semibold pt-1">
                ✓ Recorded Scans: {business.totalQrScans || 0}
              </p>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2 px-3 rounded-lg bg-[#1E293B] text-white text-xs font-semibold hover:bg-[#334155]"
              >
                Print Standee Artwork
              </button>
              <button
                onClick={() => setShowQrStandeeModal(false)}
                className="py-2 px-4 rounded-lg border border-[#E7E2D8] text-xs font-semibold text-[#1E293B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BusinessStorefrontPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500 text-sm">Loading digital storefront...</div>}>
      <BusinessStorefrontContent />
    </Suspense>
  );
}
