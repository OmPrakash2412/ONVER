'use client';

import React, { useState } from 'react';
import { AmbientVideoBackdrop } from '@/components/media/AmbientVideoBackdrop';
import { SafeImage } from '@/components/media/SafeImage';
import { ArrowRight, Check } from 'lucide-react';

interface VisualSlide {
  badge: string;
  headline: string;
  highlight: string;
  subtext: string;
  image: string;
  ctaLabel: string;
  onCta: () => void;
}

interface DashboardVisualBannerProps {
  roleLabel: string;
  slides: VisualSlide[];
  showcaseCards: { title: string; tag: string; image: string }[];
}

export function DashboardVisualBanner({
  roleLabel,
  slides,
  showcaseCards,
}: DashboardVisualBannerProps) {
  const [idx, setIdx] = useState(0);
  const slide = slides[idx] || slides[0];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#1E293B]/20 text-white">
      <AmbientVideoBackdrop
        posterImage={slide.image}
        videoSrc="https://videos.pexels.com/video-files/4440954/4440954-hd_1920_1080_25fps.mp4"
      />

      <div className="relative z-10 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
              {roleLabel}
            </span>
            <span className="text-[11px] font-medium text-amber-200">
              {idx + 1} / {slides.length}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
            {slide.headline}{' '}
            <span className="italic font-serif font-normal text-amber-400">{slide.highlight}</span>
          </h2>

          <p className="text-xs sm:text-sm text-amber-100/90 max-w-xl leading-relaxed">
            {slide.subtext}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={slide.onCta}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-medium transition-colors"
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s.badge}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors ${
                    i === idx
                      ? 'bg-white text-[#1E293B] border-white'
                      : 'bg-white/10 text-amber-100 border-white/15 hover:bg-white/20'
                  }`}
                >
                  {s.badge}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Visual Cards + Compact Comparison */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {showcaseCards.slice(0, 3).map((card) => (
              <div
                key={card.title}
                className="relative rounded-lg overflow-hidden border border-white/15 bg-slate-900 aspect-[4/3]"
              >
                <SafeImage src={card.image} alt={card.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#D97706] text-[9px] font-semibold text-white">
                  {card.tag}
                </span>
                <p className="absolute bottom-1.5 left-1.5 right-1.5 text-[10px] font-medium text-white truncate">
                  {card.title}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-2 flex items-center justify-between text-[11px]">
            <span className="text-amber-100 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Verified storefront, QR & student delivery in days
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
