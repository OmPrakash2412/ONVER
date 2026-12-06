'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Staggers sections, headings, and grid cards one-by-one into place
 * whenever the user navigates to a new page from the header.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setShouldAnimate(true);
  }, [pathname]);

  useLayoutEffect(() => {
    if (!shouldAnimate || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const root = containerRef.current;
    const targets = new Set<HTMLElement>();

    // Collect top-level page blocks (inside <main>) and individual grid cards so they arrange one by one
    const mainEl = root.firstElementChild;
    const pageRoot = mainEl?.firstElementChild;
    if (pageRoot) {
      Array.from(pageRoot.children).forEach((el) => {
        if (el instanceof HTMLElement) targets.add(el);
      });
    } else if (mainEl) {
      Array.from(mainEl.children).forEach((el) => {
        if (el instanceof HTMLElement) targets.add(el);
      });
    }

    root.querySelectorAll('.grid > *').forEach((el) => {
      if (el instanceof HTMLElement) targets.add(el);
    });

    const items = Array.from(targets).slice(0, 18);
    items.forEach((el, index) => {
      el.style.animation = 'page-arrange-item 520ms cubic-bezier(0.22, 1, 0.36, 1) both';
      el.style.animationDelay = `${index * 75}ms`;
    });

    return () => {
      items.forEach((el) => {
        el.style.animation = '';
        el.style.animationDelay = '';
      });
    };
  }, [pathname, shouldAnimate]);

  return (
    <>
      {shouldAnimate && (
        <div
          key={`bar-${pathname}`}
          aria-hidden="true"
          className="animate-page-bar pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#111827] via-[#F59E0B] to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.75)]"
        />
      )}

      <div ref={containerRef} key={shouldAnimate ? pathname : 'initial'}>
        {children}
      </div>
    </>
  );
}
