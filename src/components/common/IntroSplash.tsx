'use client';

import React, { useEffect, useId, useState } from 'react';

type Phase = 'headline-in' | 'headline-out' | 'ov-in' | 'wordmark-in' | 'exit' | 'done';

/**
 * Full-screen brand intro played once on initial site load:
 * 1. "Build your digital presence" animates in (black) and disappears.
 * 2. The OV monogram animates in at the center.
 * 3. The OV monogram glides aside as "ONVER" + "Digital Identity" appear beside it.
 * 4. The overlay fades out and the website starts.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>('headline-in');
  const uid = useId().replace(/:/g, '');
  const oGradId = `intro-o-${uid}`;
  const vGradId = `intro-v-${uid}`;
  const shadowId = `intro-shadow-${uid}`;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhase('done');
      return;
    }

    const t1 = window.setTimeout(() => setPhase('headline-out'), 1050);
    const t2 = window.setTimeout(() => setPhase('ov-in'), 1550);
    const t3 = window.setTimeout(() => setPhase('wordmark-in'), 2250);
    const t4 = window.setTimeout(() => setPhase('exit'), 3400);
    const t5 = window.setTimeout(() => setPhase('done'), 3900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, []);

  if (phase === 'done') return null;

  const isHeadlineVisible = phase === 'headline-in';
  const showHeadlineBlock = phase === 'headline-in' || phase === 'headline-out';
  const showOv = phase === 'ov-in' || phase === 'wordmark-in' || phase === 'exit';
  const showWordmark = phase === 'wordmark-in' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#FAF7F2] px-6 transition-opacity duration-500 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Stage 1: "Want to build your digital presence" enters then disappears */}
      {showHeadlineBlock && (
        <div
          className="transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={
            isHeadlineVisible
              ? undefined
              : {
                  animation: 'onver-headline-out 450ms cubic-bezier(0.4, 0, 1, 1) forwards',
                }
          }
        >
          <h1
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black text-center"
            style={{
              animation: 'onver-headline-in 650ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          >
            Want to build your digital presence
          </h1>
        </div>
      )}

      {/* Stage 2 & 3: OV monogram enters, then glides aside as ONVER + Digital Identity appear */}
      {showOv && (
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

          {/* Wordmark + Digital Identity expands beside the OV monogram */}
          <div
            className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showWordmark
                ? 'max-w-[240px] opacity-100 translate-x-0 ml-3.5'
                : 'max-w-0 opacity-0 -translate-x-3 ml-0'
            }`}
          >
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
      )}

      <style jsx>{`
        @keyframes onver-headline-in {
          0% {
            opacity: 0;
            transform: translateY(22px) scale(0.96);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0px);
          }
        }
        @keyframes onver-headline-out {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0px);
          }
          100% {
            opacity: 0;
            transform: translateY(-18px) scale(0.96);
            filter: blur(6px);
          }
        }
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
