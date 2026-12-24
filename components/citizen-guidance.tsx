'use client';

import React, { useEffect, useRef } from 'react';
import {
  Accessibility,
  AlertTriangle,
  ArrowRight,
  Clock,
  Compass,
  CreditCard,
  Hand,
  Headset,
  Megaphone,
  Wifi,
  X,
} from 'lucide-react';
import { usePortal } from '@/components/portal-context';
import { TourSpotlight } from '@/components/tour-spotlight';

export function CitizenGuidance() {
  const {
    helpOpen,
    setHelpOpen,
    welcomeOpen,
    setWelcomeOpen,
    guideLang,
    setGuideLang,
    tourActive,
    tourSteps,
    tourIndex,
    startTour,
    startWalkthrough,
    stepTour,
    closeTour,
    setA11yPanelOpen,
    easyRead,
    a11yPanelOpen,
    modal,
  } = usePortal();

  const activeStep = tourSteps[tourIndex];
  const progressPct = tourSteps.length ? Math.round(((tourIndex + 1) / tourSteps.length) * 100) : 0;

  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Remember the element that had focus before the tour, and restore it on close.
  useEffect(() => {
    if (tourActive) {
      const active = document.activeElement;
      previouslyFocusedRef.current = active instanceof HTMLElement ? active : null;
      return;
    }
    const previous = previouslyFocusedRef.current;
    previouslyFocusedRef.current = null;
    if (!previous) return;
    // Do not steal focus when another panel or dialog opened and closed the tour.
    if (a11yPanelOpen || helpOpen || welcomeOpen || modal) return;
    if (previous.isConnected && previous !== document.body) {
      previous.focus();
    } else {
      document.getElementById('header-tour-btn')?.focus();
    }
  }, [tourActive, a11yPanelOpen, helpOpen, welcomeOpen, modal]);

  // Move focus to Next on every step so keyboard users stay in the tooltip.
  useEffect(() => {
    if (!tourActive) return;
    const raf = requestAnimationFrame(() => nextBtnRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, [tourActive, tourIndex]);

  const trapTooltipFocus = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab') return;
    const root = tooltipRef.current;
    if (!root) return;
    const focusables = Array.from(
      root.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || !root.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else if (active === last || !root.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      {/* Discreet Floating Citizen Help Center Button */}
      <button
        type="button"
        id="btcl-help-fab"
        onClick={() => setHelpOpen(!helpOpen)}
        aria-expanded={helpOpen}
        aria-controls="btcl-help-panel"
        className="fixed bottom-4 right-4 lg:bottom-5 lg:right-5 z-40 inline-flex items-center gap-2 min-h-12 px-4 lg:px-5 py-2.5 rounded-full bg-primary text-on-primary shadow-md hover:bg-primary-dark font-label text-label-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 transition-colors duration-150 no-print"
      >
        <Headset className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">সহায়তা কেন্দ্র • Help Center</span>
        <span className="sm:hidden">সহায়তা • Help</span>
      </button>

      {/* Citizen Help Center Panel */}
      {helpOpen && (
        <>
          <div
            onClick={() => setHelpOpen(false)}
            className="fixed inset-0 btcl-guide-backdrop z-50 no-print"
            aria-hidden="true"
          />
          <aside
            id="btcl-help-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="btcl-help-title"
            className="fixed inset-x-0 bottom-0 max-h-[85vh] lg:inset-x-auto lg:top-0 lg:right-0 lg:h-full lg:max-h-none lg:w-96 bg-surface border-t-2 lg:border-t-0 lg:border-l border-primary lg:border-border-strong rounded-t-lg lg:rounded-none z-50 flex flex-col no-print"
          >
            <div className="px-page-margin-mobile lg:px-gutter-lg py-gutter-md border-b border-border bg-primary-light flex items-start justify-between gap-gutter-sm rounded-t-lg lg:rounded-none">
              <div>
                <h2 id="btcl-help-title" className="font-title text-title-md text-primary-dark">
                  নাগরিক সহায়তা কেন্দ্র • Citizen Help Center
                </h2>
                <p className="font-body text-label-sm text-on-surface-muted mt-0.5">
                  সহজ ধাপে বিটিসিএল সেবা ব্যবহারের নির্দেশিকা।
                </p>
              </div>
              <button
                type="button"
                id="btcl-help-close-btn"
                onClick={() => setHelpOpen(false)}
                aria-label="Close Citizen Help Center"
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface border border-border-strong text-on-surface hover:bg-background shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-page-margin-mobile lg:px-gutter-lg py-2.5 border-b border-border bg-background flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-on-surface-muted">
                নির্দেশনার ভাষা • Guide Language:
              </span>
              <div className="flex items-center gap-1" role="group" aria-label="Guidance language">
                <button
                  type="button"
                  onClick={() => setGuideLang('bn')}
                  className={`px-3 py-1 rounded font-label text-label-sm ${
                    guideLang === 'bn'
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface border border-border-strong text-on-surface'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setGuideLang('en')}
                  className={`px-3 py-1 rounded font-label text-label-sm ${
                    guideLang === 'en'
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface border border-border-strong text-on-surface'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-page-margin-mobile lg:p-gutter-lg flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setHelpOpen(false);
                  setWelcomeOpen(true);
                }}
                className="w-full p-3.5 rounded-lg border-2 border-primary bg-primary-light text-left flex items-start gap-3 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Compass className="w-6 h-6 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-label-lg text-primary-dark">
                    ওয়েবসাইট ট্যুর নিন • Take a Website Tour
                  </span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    ৪টি সহজ ধাপে পুরো পোর্টাল পরিচিতি (~১ মিনিট)
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => startWalkthrough('internet')}
                className="w-full p-3.5 rounded-lg border border-border-strong bg-background text-left flex items-start gap-3 hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Wifi className="w-6 h-6 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-label-lg text-on-surface">
                    ইন্টারনেট সংযোগ নিন • Find an Internet Connection
                  </span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    ব্রডব্যান্ড প্যাকেজ, কভারেজ ও আবেদনের নিয়ম
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => startWalkthrough('bill')}
                className="w-full p-3.5 rounded-lg border border-border-strong bg-background text-left flex items-start gap-3 hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <CreditCard className="w-6 h-6 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-label-lg text-on-surface">
                    বিল পরিশোধ করুন • Pay a Bill
                  </span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    অনলাইন বিলিং ও অনুমোদিত পেমেন্ট মাধ্যম
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => startWalkthrough('notice')}
                className="w-full p-3.5 rounded-lg border border-border-strong bg-background text-left flex items-start gap-3 hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Megaphone className="w-6 h-6 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-label-lg text-on-surface">
                    নোটিশ খুঁজুন • Find a Notice
                  </span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    সরকারি বিজ্ঞপ্তি অনুসন্ধান ও পিডিএফ ডাউনলোড
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => startWalkthrough('complaint')}
                className="w-full p-3.5 rounded-lg border border-border-strong bg-background text-left flex items-start gap-3 hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <AlertTriangle className="w-6 h-6 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-label-lg text-on-surface">
                    অভিযোগ জানান • Submit a Complaint
                  </span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    গ্রাহক সেবায় অভিযোগ দাখিল ও ট্র্যাকিং নির্দেশনা
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setHelpOpen(false);
                  setA11yPanelOpen(true);
                }}
                className="w-full p-3.5 rounded-lg border border-border-strong bg-background text-left flex items-start gap-3 hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Accessibility className="w-6 h-6 text-primary-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-title text-label-lg text-on-surface">
                    অ্যাক্সেসিবিলিটি সহায়তা • Accessibility Help
                  </span>
                  <span className="font-body text-label-sm text-on-surface-muted">
                    লেখার আকার, সহজ পাঠ, ডার্ক মোড ও শুনে পড়ুন
                  </span>
                </div>
              </button>
            </div>
          </aside>
        </>
      )}

      {/* Welcome Tour Dialog */}
      {welcomeOpen && (
        <>
          <div
            onClick={() => setWelcomeOpen(false)}
            className="fixed inset-0 btcl-guide-backdrop z-50 no-print"
            aria-hidden="true"
          />
          <div
            id="btcl-welcome-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="btcl-welcome-title"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] max-w-[92vw] bg-surface border-2 border-primary rounded-xl shadow-xl z-50 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md no-print"
          >
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary-light text-primary-dark font-label text-label-sm font-semibold">
                <Hand className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>নাগরিক নির্দেশিকা • Citizen Welcome Tour</span>
              </div>
              <button
                type="button"
                id="btcl-welcome-close-btn"
                onClick={() => setWelcomeOpen(false)}
                aria-label="Close welcome dialog"
                className="inline-flex items-center justify-center w-11 h-11 rounded border border-border-strong text-on-surface hover:bg-background shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <h2 id="btcl-welcome-title" className="font-headline text-headline-md text-on-surface">
                বিটিসিএল-এ স্বাগতম। আপনার প্রয়োজনীয় সেবা খুঁজে পেতে আমরা আপনাকে সাহায্য করব।
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Welcome to BTCL. Let&apos;s help you find the services you need.
              </p>
              <p className="font-body text-body-md text-on-surface-muted mt-1">
                এই সংক্ষিপ্ত নির্দেশিকায় আমরা আপনাকে মূল মেনু, নাগরিক সেবা, নোটিশ বোর্ড এবং অ্যাক্সেসিবিলিটি সুবিধাগুলো দেখাব।
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-background border border-border">
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface">
                <Clock className="w-4 h-4 text-primary-dark shrink-0" aria-hidden="true" />
                <span>আনুমানিক সময়: ১ মিনিট • Estimated time: ~1 min</span>
              </span>
              <div className="flex items-center gap-1" role="group" aria-label="Tour language">
                <button
                  type="button"
                  onClick={() => setGuideLang('bn')}
                  className={`px-2.5 py-1 rounded font-label text-label-sm ${
                    guideLang === 'bn'
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface border border-border-strong text-on-surface'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setGuideLang('en')}
                  className={`px-2.5 py-1 rounded font-label text-label-sm ${
                    guideLang === 'en'
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface border border-border-strong text-on-surface'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setWelcomeOpen(false)}
                className="min-h-11 px-4 py-2 rounded border border-border-strong bg-surface text-on-surface font-label text-label-md hover:bg-background"
              >
                এড়িয়ে যান • Skip Tour
              </button>
              <button
                type="button"
                onClick={startTour}
                className="min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-primary-dark inline-flex items-center gap-1.5"
              >
                <span>ট্যুর শুরু করুন • Start Tour</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Spotlight overlay that dims the page and keeps the active step visible */}
      <TourSpotlight />

      {/* Interactive Guided Tour & Task Walkthrough Tooltip */}
      {tourActive && activeStep && (
        <div
          id="btcl-tour-tooltip"
          ref={tooltipRef}
          onKeyDown={trapTooltipFocus}
          role="dialog"
          aria-labelledby="btcl-tour-title"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[540px] max-w-[94vw] bg-surface border-2 border-primary rounded-xl shadow-xl z-50 p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm no-print"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-primary-light text-primary-dark font-label text-label-sm font-semibold tabular-nums">
              {guideLang === 'bn'
                ? `ধাপ ${tourIndex + 1}/${tourSteps.length} • Step ${tourIndex + 1} of ${tourSteps.length}`
                : `Step ${tourIndex + 1} of ${tourSteps.length}`}
            </span>
            <button
              type="button"
              onClick={closeTour}
              aria-label="Close guide"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-border text-on-surface hover:bg-background"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="w-full h-1.5 bg-background rounded-full overflow-hidden border border-border">
            <div
              className="h-full bg-primary transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <h3 id="btcl-tour-title" className="font-title text-title-md text-on-surface mt-1">
            {activeStep.title[guideLang]}
          </h3>
          <p className="font-body text-body-md text-on-surface-muted">
            {easyRead ? activeStep.easy[guideLang] : activeStep.body[guideLang]}
          </p>
          <div className="sr-only" aria-live="polite">
            {activeStep.title[guideLang]}.{' '}
            {easyRead ? activeStep.easy[guideLang] : activeStep.body[guideLang]}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border mt-1">
            <button
              type="button"
              onClick={closeTour}
              className="min-h-11 px-3 py-1.5 rounded text-on-surface-muted hover:text-on-surface font-label text-label-sm"
            >
              এড়িয়ে যান • Skip
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={tourIndex === 0}
                onClick={() => stepTour(-1)}
                className={`min-h-11 px-4 py-1.5 rounded border border-border-strong bg-surface text-on-surface font-label text-label-sm font-semibold hover:bg-background ${
                  tourIndex === 0 ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              >
                পূর্ববর্তী • Previous
              </button>
              <button
                ref={nextBtnRef}
                type="button"
                onClick={() => stepTour(1)}
                className="min-h-11 px-4 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm font-semibold hover:bg-primary-dark"
              >
                {tourIndex === tourSteps.length - 1
                  ? guideLang === 'bn'
                    ? 'সম্পন্ন • Finish'
                    : 'Finish'
                  : guideLang === 'bn'
                  ? 'পরবর্তী • Next'
                  : 'Next'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
