'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Store, GraduationCap, QrCode } from 'lucide-react';
import { SafeImage } from './SafeImage';

const SCENES = [
  {
    id: 'digitize',
    badge: '01 · Digitize',
    title: 'Local shops launch a verified storefront in minutes',
    caption: 'Showcase products, store hours, and WhatsApp ordering without technical complexity.',
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=900&auto=format&fit=crop&q=80',
    alt: 'Local artisan textile workshop in North-East India',
    icon: Store,
  },
  {
    id: 'collaborate',
    badge: '02 · Collaborate',
    title: 'Verified student partners deliver design & web upgrades',
    caption: 'Structured milestones, live previews, and transparent 80% student payouts.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80',
    alt: 'Student digital partners collaborating on a web project',
    icon: GraduationCap,
  },
  {
    id: 'discover',
    badge: '03 · Discover',
    title: 'Customers scan your QR standee & enquire on WhatsApp',
    caption: 'Bridge physical retail counters to instant mobile discovery across India.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop&q=80',
    alt: 'Customer scanning a digital QR code at a local shop counter',
    icon: QrCode,
  },
];

/**
 * Lightweight, responsive interactive platform walkthrough player.
 * Avoids heavy external video downloads on slow connections while providing
 * real play/pause controls and motion storytelling.
 */
export function PlatformPreviewVideo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const scene = SCENES[activeIndex];
  const Icon = scene.icon;

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-card">
      <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
        <SafeImage
          src={scene.image}
          alt={scene.alt}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isPlaying ? 'scale-105' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B253A]/85 via-[#0B253A]/30 to-transparent" />

        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-semibold text-[#173B63]">
          <Icon className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>{scene.badge}</span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
          <h4 className="text-sm sm:text-base font-semibold leading-snug">{scene.title}</h4>
          <p className="text-xs text-blue-100/90 line-clamp-2">{scene.caption}</p>
        </div>
      </div>

      {/* Player Controls */}
      <div className="px-4 py-3 bg-[#F8FAFC] border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Preview'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex(0);
            }}
            aria-label="Restart walkthrough"
            className="p-1.5 rounded-lg border border-[#E5E7EB] bg-white text-[#64748B] hover:text-[#111827]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setIsPlaying(false);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                activeIndex === idx
                  ? 'bg-[#173B63] text-white'
                  : 'bg-white border border-[#E5E7EB] text-[#64748B] hover:text-[#111827]'
              }`}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
