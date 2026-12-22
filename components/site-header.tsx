'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Accessibility,
  AudioLines,
  BookOpen,
  Compass,
  Menu,
  Pause,
  Play,
  PlayCircle,
  Search,
  ShieldCheck,
  Square,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { usePortal } from '@/components/portal-context';

function BtclLogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="#087C3C" strokeWidth="2.5" />
      <path
        d="M9 16C9 12.134 12.134 9 16 9C19.866 9 23 12.134 23 16"
        stroke="#075C32"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="17" r="3.5" fill="#087C3C" />
      <path d="M16 20.5V26" stroke="#075C32" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isNoticesPage = pathname.startsWith('/notices');
  const {
    lang,
    setLang,
    a11yPanelOpen,
    setA11yPanelOpen,
    easyRead,
    toggleEasyRead,
    readAloudOpen,
    setReadAloudOpen,
    readAloudLang,
    setReadAloudLang,
    readAloudSpeed,
    setReadAloudSpeed,
    readAloudProgress,
    readAloudStatus,
    readAloudPlay,
    readAloudPause,
    readAloudResume,
    readAloudStop,
    setWelcomeOpen,
    openModal,
    showToast,
  } = usePortal();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = headerQuery.trim();
    if (!q) {
      showToast('অনুগ্রহ করে একটি সেবা বা নোটিশের নাম লিখুন • Please enter a search term');
      return;
    }
    setMobileSearchOpen(false);
    router.push(`/notices?q=${encodeURIComponent(q)}`);
  };

  const navItems = [
    { href: '/', label: 'Home', labelBn: 'হোম', active: !isNoticesPage },
    { href: '/#about-btcl', label: 'About BTCL', labelBn: 'প্রতিষ্ঠান পরিচিতি', active: false },
    { href: '/#quick-services', label: 'Services', labelBn: 'সেবাসমূহ', active: false },
    { href: '/notices', label: 'Notices', labelBn: 'নোটিশ বোর্ড', active: isNoticesPage },
    { href: '/#publications', label: 'Publications', labelBn: 'প্রকাশনা', active: false },
    { href: '/#citizen-assistance', label: 'Contact', labelBn: 'যোগাযোগ', active: false },
  ];

  return (
    <>
      {/* A. Government Identity Strip */}
      <div className="bg-primary-dark text-on-primary-dark border-b border-primary no-print">
        {/* Desktop Strip */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-gutter-lg py-2 flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span data-design-text-token="label-md" className="font-label text-label-md">
              {lang === 'bn'
                ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার • Official Website of Bangladesh Telecommunications Company Limited'
                : 'Government of the People’s Republic of Bangladesh • Official Website of BTCL'}
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              id="header-easy-read-btn"
              onClick={toggleEasyRead}
              aria-pressed={easyRead}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 ${
                easyRead
                  ? 'bg-surface text-primary-dark font-semibold'
                  : 'bg-primary text-on-primary hover:bg-surface hover:text-primary-dark'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>সহজ পাঠ / Easy Read</span>
            </button>
            <button
              type="button"
              id="header-read-aloud-btn"
              onClick={() => setReadAloudOpen(!readAloudOpen)}
              aria-expanded={readAloudOpen}
              aria-controls="a11y-read-aloud-bar"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 ${
                readAloudOpen
                  ? 'bg-surface text-primary-dark font-semibold'
                  : 'bg-primary text-on-primary hover:bg-surface hover:text-primary-dark'
              }`}
            >
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>শুনে পড়ুন / Read Aloud</span>
            </button>
            <button
              type="button"
              id="a11y-open-btn"
              onClick={() => setA11yPanelOpen(!a11yPanelOpen)}
              aria-expanded={a11yPanelOpen}
              aria-controls="a11y-panel"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface text-primary-dark hover:bg-primary-light font-label text-label-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Accessibility className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>অ্যাক্সেসিবিলিটি / Accessibility</span>
            </button>
            <button
              type="button"
              id="header-tour-btn"
              onClick={() => setWelcomeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-surface hover:text-primary-dark font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ট্যুর / Tour</span>
            </button>
            <div
              className="flex items-center bg-primary rounded p-0.5 border border-border"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                aria-pressed={lang === 'bn'}
                onClick={() => setLang('bn')}
                className={`px-3 py-1 rounded-sm font-label text-label-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary whitespace-nowrap shrink-0 ${
                  lang === 'bn'
                    ? 'bg-surface text-primary-dark font-semibold'
                    : 'text-on-primary hover:bg-primary-dark'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-sm font-label text-label-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-surface text-primary-dark font-semibold'
                    : 'text-on-primary hover:bg-primary-dark'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Compact Strip */}
        <div className="flex lg:hidden px-page-margin-mobile py-1.5 items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span data-design-text-token="label-sm" className="font-label text-label-sm truncate">
              {lang === 'bn' ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার' : 'Government of Bangladesh'}
            </span>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0" role="group" aria-label="Language switcher">
            <button
              type="button"
              aria-pressed={lang === 'bn'}
              onClick={() => setLang('bn')}
              className={`px-2 py-0.5 rounded-sm font-label text-label-sm ${
                lang === 'bn' ? 'bg-surface text-primary-dark font-semibold' : 'text-on-primary'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded-sm font-label text-label-sm ${
                lang === 'en' ? 'bg-surface text-primary-dark font-semibold' : 'text-on-primary'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* B. Main Header & Navigation */}
      <header className="bg-surface border-b border-border sticky top-0 z-40 no-print">
        {/* Desktop Header */}
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
            <Link
              href="/"
              className="flex items-center gap-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded shrink-0"
            >
              <div className="w-12 h-12 rounded-lg bg-primary-light border border-border flex items-center justify-center shrink-0">
                {/* <BtclLogoMark size={32} /> */}
                <img
                  src="/images/logo.png"
                  alt="BTCL Logo Mark"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
              </div>
              <div className="flex flex-col">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-on-surface leading-tight"
                >
                  বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)
                </span>
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                  Bangladesh Telecommunications Company Limited
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-gutter-md shrink-0">
              <form role="search" className="relative w-72" onSubmit={handleSearchSubmit}>
                <label htmlFor="header-search" className="sr-only">
                  Search website
                </label>
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="header-search"
                  type="search"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder="সেবা বা তথ্য খুঁজুন / Search..."
                  className="w-full min-h-11 pl-10 pr-4 py-2 rounded bg-background border border-border-strong text-on-surface font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
                />
              </form>
              <button
                type="button"
                onClick={() => openModal({ type: 'mybtcl' })}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-11 px-4 py-2 rounded bg-surface border border-border-strong text-primary-dark font-label text-label-lg hover:bg-primary-light hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <User className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span data-design-text-token="label-lg">MyBTCL</span>
              </button>
            </div>
          </div>

          <nav aria-label="Main navigation" className="border-t border-border bg-surface">
            <div className="max-w-7xl mx-auto px-gutter-lg flex items-center justify-between gap-gutter-md">
              <ul className="flex items-center gap-gutter-xs">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.active ? 'page' : undefined}
                      className={`inline-flex items-center min-h-11 px-4 py-2.5 border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150 ${
                        item.active
                          ? 'border-primary text-primary-dark'
                          : 'border-transparent text-on-surface hover:text-primary-dark hover:border-border-strong'
                      }`}
                    >
                      <span data-design-text-token="label-lg">
                        {lang === 'en' ? item.label : item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-on-surface-muted tabular-nums whitespace-nowrap shrink-0"
              >
                {lang === 'bn' ? 'সর্বশেষ হালনাগাদ: ১৭ ডিসেম্বর, ২০২৬' : 'Last Updated: 17 December, 2026'}
              </span>
            </div>
          </nav>
        </div>

        {/* Mobile Header */}
        <div className="lg:hidden">
          <div className="px-page-margin-mobile py-2.5 flex items-center justify-between gap-gutter-sm">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded min-w-0"
            >
              <div className="w-10 h-10 rounded bg-primary-light border border-border flex items-center justify-center shrink-0">
                {/* <BtclLogoMark size={24} /> */}
                <img
                  src="/images/logo.png"
                  alt="BTCL Logo Mark"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span
                  data-design-text-token="label-lg"
                  className="font-title text-label-lg text-on-surface leading-tight truncate"
                >
                  বিটিসিএল • BTCL
                </span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-muted truncate">
                  Digital Citizen Portal
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-gutter-xs shrink-0">
              <button
                type="button"
                onClick={() => setA11yPanelOpen(!a11yPanelOpen)}
                aria-label="Accessibility Settings / অ্যাক্সেসিবিলিটি সেটিংস"
                aria-expanded={a11yPanelOpen}
                aria-controls="a11y-panel"
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-primary-light border border-border text-primary-dark hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Accessibility className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                aria-label="Toggle search"
                aria-expanded={mobileSearchOpen}
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-primary-light border border-border text-primary-dark hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setMobileSearchOpen(false);
                }}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-primary-light border border-border text-primary-dark hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Inclusive Quick Bar */}
          <div className="px-page-margin-mobile py-1.5 border-t border-border bg-background flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={toggleEasyRead}
              aria-pressed={easyRead}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-9 px-2.5 py-1 rounded border font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap ${
                easyRead
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface border-border text-primary-dark'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>সহজ পাঠ / Easy Read</span>
            </button>
            <button
              type="button"
              onClick={() => setReadAloudOpen(!readAloudOpen)}
              aria-expanded={readAloudOpen}
              aria-controls="a11y-read-aloud-bar"
              className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-9 px-2.5 py-1 rounded border font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap ${
                readAloudOpen
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface border-border text-primary-dark'
              }`}
            >
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>শুনে পড়ুন / Read Aloud</span>
            </button>
          </div>

          {/* Expandable Mobile Search */}
          {mobileSearchOpen && (
            <div className="px-page-margin-mobile pb-3 border-t border-border bg-surface">
              <form role="search" className="pt-2.5 flex gap-2" onSubmit={handleSearchSubmit}>
                <label htmlFor="mobile-header-search" className="sr-only">
                  Search BTCL
                </label>
                <input
                  id="mobile-header-search"
                  type="search"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder="সেবা বা নোটিশ খুঁজুন..."
                  className="flex-1 min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-11 px-4 rounded bg-primary text-on-primary font-label text-label-md whitespace-nowrap"
                >
                  খুঁজুন
                </button>
              </form>
            </div>
          )}

          {/* Collapsible Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              className="border-t border-border bg-surface px-page-margin-mobile py-3"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={item.active ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center min-h-11 px-3 rounded font-label text-label-lg ${
                        item.active
                          ? 'bg-primary-light text-primary-dark'
                          : 'text-on-surface hover:bg-background'
                      }`}
                    >
                      {item.label} ({item.labelBn})
                    </Link>
                  </li>
                ))}
                <li className="pt-2 mt-1 border-t border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openModal({ type: 'mybtcl' });
                    }}
                    className="w-full flex items-center justify-center gap-2 min-h-11 px-3 rounded border border-border-strong text-primary-dark font-label text-label-lg hover:bg-primary-light"
                  >
                    <User className="w-4 h-4" aria-hidden="true" />
                    <span>MyBTCL</span>
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </header>

      {/* Compact Accessible Read Aloud Player Bar */}
      {readAloudOpen && (
        <section
          id="a11y-read-aloud-bar"
          aria-label="Read Aloud Audio Player"
          className="bg-primary-light border-b border-primary no-print"
        >
          <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-gutter-lg py-2.5 flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <AudioLines className="w-5 h-5 text-primary-dark shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-label text-label-md font-semibold text-primary-dark">
                  শুনে পড়ুন • Read Aloud
                </span>
                <span
                  id="read-aloud-status"
                  className="font-label text-label-sm text-on-surface-muted"
                  aria-live="polite"
                >
                  {readAloudStatus}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={readAloudPlay}
                className="inline-flex items-center gap-1 min-h-11 px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm font-semibold hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Play</span>
              </button>
              <button
                type="button"
                onClick={readAloudPause}
                className="inline-flex items-center gap-1 min-h-11 px-3 py-1.5 rounded bg-surface border border-border-strong text-primary-dark font-label text-label-sm hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Pause</span>
              </button>
              <button
                type="button"
                onClick={readAloudResume}
                className="inline-flex items-center gap-1 min-h-11 px-3 py-1.5 rounded bg-surface border border-border-strong text-primary-dark font-label text-label-sm hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={readAloudStop}
                className="inline-flex items-center gap-1 min-h-11 px-3 py-1.5 rounded bg-surface border border-border-strong text-status-urgent font-label text-label-sm hover:bg-status-urgent-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Square className="w-4 h-4" aria-hidden="true" />
                <span>Stop</span>
              </button>
              <div
                className="w-28 h-2 bg-surface rounded-full border border-border overflow-hidden mx-1"
                role="progressbar"
                aria-label="Reading progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={readAloudProgress}
              >
                <div
                  className="h-full bg-primary transition-all duration-150"
                  style={{ width: `${readAloudProgress}%` }}
                />
              </div>
              <label htmlFor="read-aloud-lang" className="sr-only">
                Voice Language
              </label>
              <select
                id="read-aloud-lang"
                value={readAloudLang}
                onChange={(e) => setReadAloudLang(e.target.value as 'bn-BD' | 'en-US')}
                className="min-h-11 px-2.5 py-1.5 rounded bg-surface border border-border-strong font-label text-label-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-focus-ring"
              >
                <option value="bn-BD">বাংলা (bn-BD)</option>
                <option value="en-US">English (en-US)</option>
              </select>
              <label htmlFor="read-aloud-speed" className="sr-only">
                Playback Speed
              </label>
              <select
                id="read-aloud-speed"
                value={readAloudSpeed}
                onChange={(e) => setReadAloudSpeed(parseFloat(e.target.value))}
                className="min-h-11 px-2.5 py-1.5 rounded bg-surface border border-border-strong font-label text-label-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-focus-ring"
              >
                <option value={0.75}>0.75x</option>
                <option value={1}>1.0x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  readAloudStop();
                  setReadAloudOpen(false);
                }}
                aria-label="Close Read Aloud player"
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface border border-border-strong text-on-surface hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Easy Read Mode Active Banner */}
      <div data-easy-read-content className="bg-primary-light border-b border-primary no-print">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-gutter-lg py-3 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <BookOpen className="w-5 h-5 text-primary-dark shrink-0" aria-hidden="true" />
            <p className="font-body text-body-md text-primary-dark font-medium">
              <strong>সহজ পাঠ চালু আছে (Easy Read Active):</strong> জটিল তথ্য সহজ ভাষায় ও ধাপে ধাপে দেখানো হচ্ছে। সকল মূল সরকারি তথ্য ও লিংক অপরিবর্তিত রয়েছে।
            </p>
          </div>
          <button
            type="button"
            onClick={toggleEasyRead}
            className="min-h-11 px-4 py-2 rounded bg-surface border border-primary text-primary-dark font-label text-label-sm font-semibold hover:bg-primary hover:text-on-primary"
          >
            সাধারণ মোডে ফিরুন / Exit Easy Read
          </button>
        </div>
      </div>
    </>
  );
}
