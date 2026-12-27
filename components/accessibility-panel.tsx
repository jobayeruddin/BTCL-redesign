'use client';

import React, { useEffect, useState } from 'react';
import { Accessibility, BookOpen, Volume2, X } from 'lucide-react';
import { SCALE_LABELS, usePortal, type A11yClassKey } from '@/components/portal-context';

const TEXT_CONTROLS: { key: A11yClassKey; labelBn: string; labelEn: string }[] = [
  { key: 'a11y-line-spacing', labelBn: 'লাইন ফাঁকা', labelEn: 'Line Spacing' },
  { key: 'a11y-letter-spacing', labelBn: 'অক্ষর ফাঁকা', labelEn: 'Letter Spacing' },
  { key: 'a11y-word-spacing', labelBn: 'শব্দ ফাঁকা', labelEn: 'Word Spacing' },
  { key: 'a11y-left-align', labelBn: 'বাম-সারি', labelEn: 'Left-Aligned' },
  { key: 'a11y-dyslexia-font', labelBn: 'ডিসলেক্সিয়া ফন্ট', labelEn: 'Dyslexia Font' },
  { key: 'a11y-para-spacing', labelBn: 'অনুচ্ছেদ ফাঁকা', labelEn: 'Paragraph Gap' },
];

const VISUAL_CONTROLS: { key: A11yClassKey; labelBn: string; labelEn: string; spanTwo?: boolean }[] = [
  { key: 'a11y-high-contrast', labelBn: 'উচ্চ বৈপরীত্য', labelEn: 'High Contrast' },
  { key: 'a11y-monochrome', labelBn: 'একবর্ণ', labelEn: 'Monochrome' },
  { key: 'a11y-dark', labelBn: 'ডার্ক মোড', labelEn: 'Dark Mode' },
  { key: 'a11y-highlight-links', labelBn: 'লিংক হাইলাইট', labelEn: 'Highlight Links' },
  { key: 'a11y-highlight-headings', labelBn: 'শিরোনাম হাইলাইট', labelEn: 'Highlight Headings' },
  { key: 'a11y-large-cursor', labelBn: 'বড় কার্সার', labelEn: 'Large Cursor' },
  { key: 'a11y-reduce-motion', labelBn: 'গতি কমান', labelEn: 'Reduce Motion' },
  { key: 'a11y-remove-distractions', labelBn: 'অপ্রয়োজনীয় ছবি লুকান', labelEn: 'Remove Distractions', spanTwo: true },
];

export function AccessibilityPanel() {
  const {
    lang,
    a11yPanelOpen,
    setA11yPanelOpen,
    activeA11yClasses,
    toggleA11yClass,
    scaleStep,
    adjustTextScale,
    easyRead,
    toggleEasyRead,
    readingGuide,
    toggleReadingGuide,
    setReadAloudOpen,
    resetAllA11y,
  } = usePortal();

  const [guideY, setGuideY] = useState(320);

  useEffect(() => {
    if (!readingGuide) return;
    const onMove = (e: MouseEvent) => setGuideY(e.clientY);
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, [readingGuide]);

  return (
    <>
      {readingGuide && (
        <div
          id="a11y-reading-guide-bar"
          aria-hidden="true"
          style={{ top: `${guideY}px` }}
        />
      )}

      {/* Sticky Accessibility FAB — bottom-right, above the Help Center FAB */}
      <button
        type="button"
        id="a11y-open-btn"
        onClick={() => setA11yPanelOpen(!a11yPanelOpen)}
        aria-label={lang === 'bn' ? 'অ্যাক্সেসিবিলিটি সেটিংস' : 'Accessibility Settings'}
        aria-expanded={a11yPanelOpen}
        aria-controls="a11y-panel"
        className="fixed bottom-20 right-4 lg:bottom-24 lg:right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-on-primary shadow-md hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 transition-colors duration-150 no-print"
      >
        <Accessibility className="w-6 h-6" aria-hidden="true" />
      </button>

      {a11yPanelOpen && (
        <>
          <div
            id="a11y-backdrop"
            onClick={() => setA11yPanelOpen(false)}
            className="fixed inset-0 bg-on-surface/40 z-50 no-print"
            aria-hidden="true"
          />
          <aside
            id="a11y-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-panel-title"
            className="fixed inset-x-0 bottom-0 max-h-[88vh] lg:inset-x-auto lg:top-0 lg:right-0 lg:h-full lg:max-h-none lg:w-96 lg:max-w-full bg-surface border-t-2 lg:border-t-0 lg:border-l border-primary lg:border-border-strong rounded-t-lg lg:rounded-none z-50 flex flex-col no-print"
          >
            <div className="px-page-margin-mobile lg:px-gutter-lg py-3 lg:py-gutter-md border-b border-border flex items-start justify-between gap-gutter-sm bg-primary-light rounded-t-lg lg:rounded-none">
              <div>
                <h2 id="a11y-panel-title" className="font-title text-label-lg lg:text-title-md text-primary-dark">
                  {lang === 'bn' ? 'অ্যাক্সেসিবিলিটি সেটিংস' : 'Accessibility Settings'}
                </h2>
                <p className="font-body text-label-sm text-on-surface-muted mt-0.5">
                  {lang === 'bn'
                    ? 'আপনার সুবিধামতো রঙ, লেখা, সহজ পাঠ ও অডিও সহায়তা নির্ধারণ করুন।'
                    : 'Customize colors, text, Easy Read, and audio support.'}
                </p>
              </div>
              <button
                type="button"
                id="a11y-close-btn"
                onClick={() => setA11yPanelOpen(false)}
                aria-label={lang === 'bn' ? 'অ্যাক্সেসিবিলিটি সেটিংস বন্ধ করুন' : 'Close Accessibility Settings'}
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface border border-border-strong text-on-surface hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-page-margin-mobile lg:p-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg">
              {/* Group 1: Inclusive Reading Modes */}
              <section aria-labelledby="a11y-group-modes">
                <h3 id="a11y-group-modes" className="font-label text-label-md font-semibold text-on-surface mb-2">
                  {lang === 'bn' ? 'বিশেষ পাঠ মোড' : 'Inclusive Modes'}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={toggleEasyRead}
                    aria-pressed={easyRead}
                    className={`min-h-11 p-2.5 rounded border text-left flex items-center gap-2 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                      easyRead
                        ? 'bg-primary-light border-primary font-semibold'
                        : 'bg-background border-border-strong'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-primary-dark shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-sm text-on-surface">{lang === 'bn' ? 'সহজ পাঠ' : 'Easy Read'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReadAloudOpen(true);
                      setA11yPanelOpen(false);
                    }}
                    className="min-h-11 p-2.5 rounded border border-border-strong bg-background text-left flex items-center gap-2 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                  >
                    <Volume2 className="w-4 h-4 text-primary-dark shrink-0" aria-hidden="true" />
                    <span className="font-label text-label-sm text-on-surface">{lang === 'bn' ? 'শুনে পড়ুন' : 'Read Aloud'}</span>
                  </button>
                </div>
              </section>

              {/* Group 2: Reading & Text Preferences */}
              <section aria-labelledby="a11y-group-text">
                <h3 id="a11y-group-text" className="font-label text-label-md font-semibold text-on-surface mb-2">
                  {lang === 'bn' ? 'লেখা ও পঠন পছন্দ' : 'Reading Preferences'}
                </h3>
                <div className="flex items-center justify-between gap-2 mb-2.5 p-2.5 rounded border border-border bg-background">
                  <span className="font-label text-label-sm text-on-surface">
                    {lang === 'bn' ? 'লেখার আকার' : 'Font Size'} ({SCALE_LABELS[scaleStep] || '100%'})
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => adjustTextScale(-1)}
                      aria-label={lang === 'bn' ? 'লেখার আকার কমান' : 'Decrease font size'}
                      className="min-h-11 min-w-11 px-2.5 rounded bg-surface border border-border-strong font-label text-label-sm font-semibold hover:border-primary"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustTextScale(0)}
                      aria-label={lang === 'bn' ? 'লেখার আকার রিসেট করুন' : 'Reset font size'}
                      className="min-h-11 px-2.5 rounded bg-surface border border-border-strong font-label text-label-sm hover:border-primary"
                    >
                      {lang === 'bn' ? 'রিসেট' : 'Reset'}
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustTextScale(1)}
                      aria-label={lang === 'bn' ? 'লেখার আকার বাড়ান' : 'Increase font size'}
                      className="min-h-11 min-w-11 px-2.5 rounded bg-surface border border-border-strong font-label text-label-sm font-semibold hover:border-primary"
                    >
                      A+
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {TEXT_CONTROLS.map((ctrl) => {
                    const active = !!activeA11yClasses[ctrl.key];
                    return (
                      <button
                        key={ctrl.key}
                        type="button"
                        onClick={() => toggleA11yClass(ctrl.key)}
                        aria-pressed={active}
                        className={`min-h-11 p-2.5 rounded border text-left font-label text-label-sm text-on-surface hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                          active
                            ? 'bg-primary-light border-primary font-semibold'
                            : 'bg-background border-border-strong'
                        }`}
                      >
                        <span>{lang === 'bn' ? ctrl.labelBn : ctrl.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Group 3: Visual & Display Controls */}
              <section aria-labelledby="a11y-group-visual">
                <h3 id="a11y-group-visual" className="font-label text-label-md font-semibold text-on-surface mb-2">
                  {lang === 'bn' ? 'দৃশ্যমানতা ও বৈপরীত্য' : 'Visual Controls'}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {VISUAL_CONTROLS.map((ctrl) => {
                    const active = !!activeA11yClasses[ctrl.key];
                    return (
                      <button
                        key={ctrl.key}
                        type="button"
                        onClick={() => toggleA11yClass(ctrl.key)}
                        aria-pressed={active}
                        className={`${
                          ctrl.spanTwo ? 'col-span-2' : ''
                        } min-h-11 p-2.5 rounded border text-left font-label text-label-sm text-on-surface hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                          active
                            ? 'bg-primary-light border-primary font-semibold'
                            : 'bg-background border-border-strong'
                        }`}
                      >
                        <span>{lang === 'bn' ? ctrl.labelBn : ctrl.labelEn}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={toggleReadingGuide}
                    aria-pressed={readingGuide}
                    className={`col-span-2 min-h-11 p-2.5 rounded border text-left font-label text-label-sm text-on-surface hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                      readingGuide
                        ? 'bg-primary-light border-primary font-semibold'
                        : 'bg-background border-border-strong'
                    }`}
                  >
                    {lang === 'bn' ? 'রিডিং গাইড' : 'Reading Guide'}
                  </button>
                </div>
              </section>
            </div>

            <div className="px-page-margin-mobile lg:px-gutter-lg py-gutter-md border-t border-border bg-background flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={resetAllA11y}
                className="min-h-11 px-4 py-2 rounded border border-border-strong bg-surface text-on-surface font-label text-label-sm font-semibold hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                {lang === 'bn' ? 'সব রিসেট করুন' : 'Reset All'}
              </button>
              <button
                type="button"
                onClick={() => setA11yPanelOpen(false)}
                className="min-h-11 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-sm font-semibold hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                {lang === 'bn' ? 'সম্পন্ন' : 'Done'}
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
