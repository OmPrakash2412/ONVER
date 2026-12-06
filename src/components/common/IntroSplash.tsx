'use client';

import React, { useEffect, useId, useState } from 'react';

type Phase = 'ov-in' | 'wordmark-in' | 'exit' | 'done';

/**
 * Full-screen brand intro played once on initial site load:
 * 1. The OV monogram animates in at the center.
 * 2. The OV monogram glides aside as the divider + "ONVER" + "Digital Identity" appear beside it.
 * 3. The overlay fades out and the website starts.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>('ov-in');
  const uid = useId().replace(/:/g, '');
  const oGradId = `intro-o-${uid}`;
  const vGradId = `intro-v-${uid}`;
  const shadowId = `intro-shadow-${uid}`;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      (window as unknown as { __onverIntroDone?: boolean }).__onverIntroDone = true;
      window.dispatchEvent(new CustomEvent('onver:intro-exit'));
      setPhase('done');
      return;
    }

    const t1 = window.setTimeout(() => setPhase('wordmark-in'), 700);
    const t2 = window.setTimeout(() => {
      (window as unknown as { __onverIntroDone?: boolean }).__onverIntroDone = true;
      window.dispatchEvent(new CustomEvent('onver:intro-exit'));
      setPhase('exit');
    }, 1850);
    const t3 = window.setTimeout(() => setPhase('done'), 2350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (phase === 'done') return null;

  const showWordmark = phase === 'wordmark-in' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#FAF7F2] px-6 transition-opacity duration-500 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* OV monogram enters, then glides aside as divider + ONVER + Digital Identity appear */}
      <div className="flex items-center justify-center select-none">
          <svg
            width={60}
            height={55}
            viewBox="0 0 46 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="flex-shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              animation: 'onver-ov-in 550ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          >
            <defs>
              <linearGradient id={oGradId} x1="4" y1="7" x2="29" y2="33" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <linearGradient id={vGradId} x1="19" y1="8" x2="38" y2="35" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>

              <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="0"
                  dy="1.5"
                  stdDeviation="1.4"
                  floodColor="#1E293B"
                  floodOpacity="0.22"
                />
              </filter>
            </defs>

            <circle
              cx="16.5"
              cy="20"
              r="11.2"
              stroke={`url(#${oGradId})`}
              strokeWidth="5.4"
            />
            <path
              d="M19.5 11.2L27.2 32.8L38.2 9.8"
              stroke={`url(#${vGradId})`}
              strokeWidth="5.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#${shadowId})`}
            />
          </svg>

          {/* Vertical divider + Wordmark + Digital Identity expands beside the OV monogram */}
          <div
            className={`flex items-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showWordmark
                ? 'max-w-[260px] opacity-100 translate-x-0 ml-4'
                : 'max-w-0 opacity-0 -translate-x-3 ml-0'
            }`}
          >
            <span className="inline-block h-11 w-[2.5px] rounded-full bg-[#1E293B]/30 mr-4 flex-shrink-0" />
            <div className="flex flex-col leading-none whitespace-nowrap">
              <span className="font-bold tracking-[-0.025em] font-sans text-3xl sm:text-4xl text-[#1E293B]">
                ONVER
              </span>
              <span
                className={`tracking-[0.2em] uppercase font-medium mt-1 text-[11px] sm:text-xs text-[#64748B] transition-all duration-500 delay-150 ${
                  showWordmark ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'
                }`}
              >
                Digital Identity
              </span>
            </div>
          </div>
        </div>

      <style jsx>{`
        @keyframes onver-ov-in {
          0% {
            opacity: 0;
            transform: scale(0.72);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
