'use client';

import React, { useEffect, useState } from 'react';
import { usePortal } from '@/components/portal-context';

interface Hole {
  top: number;
  left: number;
  right: number;
  bottom: number;
}

const CUTOUT_PADDING = 10;

function computeHole(el: Element | null): Hole | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Keep the cutout clear of the bottom tooltip when possible.
  let bottomLimit = vh;
  const tooltip = document.getElementById('btcl-tour-tooltip');
  if (tooltip) {
    const tipRect = tooltip.getBoundingClientRect();
    if (tipRect.top > 0 && tipRect.top < vh) {
      bottomLimit = Math.min(vh, tipRect.top - 8);
    }
  }

  const top = Math.max(0, rect.top - CUTOUT_PADDING);
  const left = Math.max(0, rect.left - CUTOUT_PADDING);
  const right = Math.min(vw, rect.right + CUTOUT_PADDING);
  const bottom = Math.min(bottomLimit, rect.bottom + CUTOUT_PADDING);

  if (right - left < 1 || bottom - top < 1) return null;
  return { top, left, right, bottom };
}

export function TourSpotlight() {
  const { tourActive, tourSteps, tourIndex } = usePortal();
  const activeStep = tourSteps[tourIndex];
  const selector = activeStep?.selector;
  const [hole, setHole] = useState<Hole | null>(null);

  useEffect(() => {
    if (!tourActive || !selector) {
      const rafId = requestAnimationFrame(() => setHole(null));
      return () => cancelAnimationFrame(rafId);
    }

    let ro: ResizeObserver | null = null;
    let observedEl: Element | null = null;

    const update = () => {
      const el = document.querySelector(selector);
      if (ro && el !== observedEl) {
        if (observedEl) ro.unobserve(observedEl);
        if (el) ro.observe(el);
        observedEl = el;
      }
      setHole(computeHole(el));
    };

    // Measure after the frame so the tooltip exists and the step state is rendered.
    const raf = requestAnimationFrame(update);
    const retry = setTimeout(update, 80);

    const onScroll = () => update();
    const onResize = () => update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => update());
      const el = document.querySelector(selector);
      if (el) {
        ro.observe(el);
        observedEl = el;
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(retry);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [tourActive, selector, tourIndex]);

  if (!tourActive || !activeStep) return null;

  const panelClass = 'btcl-tour-dim absolute transition-all duration-300 ease-out';

  return (
    <div
      id="btcl-tour-spotlight"
      className="fixed inset-0 z-[46] no-print"
      aria-hidden="true"
    >
      {/* Invisible blocker: blocks clicks on the dimmed page and the cutout. */}
      <div className="absolute inset-0" />

      {hole ? (
        <>
          <div
            className={panelClass}
            style={{ top: 0, left: 0, right: 0, height: hole.top }}
          />
          <div
            className={panelClass}
            style={{ top: hole.bottom, left: 0, right: 0, bottom: 0 }}
          />
          <div
            className={panelClass}
            style={{
              top: hole.top,
              left: 0,
              width: hole.left,
              height: hole.bottom - hole.top,
            }}
          />
          <div
            className={panelClass}
            style={{
              top: hole.top,
              left: hole.right,
              right: 0,
              height: hole.bottom - hole.top,
            }}
          />
        </>
      ) : (
        <div className={panelClass} style={{ inset: 0 }} />
      )}
    </div>
  );
}
