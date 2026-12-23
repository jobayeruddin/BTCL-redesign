'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeAlert,
  ChevronRight,
  ClipboardList,
  Compass,
  CreditCard,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Globe,
  Headset,
  HelpCircle,
  Megaphone,
  Network,
  Phone,
  Router,
  Scale,
  Search,
  Server,
  Wifi,
  X,
} from 'lucide-react';
import { usePortal } from '@/components/portal-context';
import {
  GUIDED_ACTIONS,
  NOTICES,
  POPULAR_SERVICES,
  QUICK_SERVICES,
  triggerNoticeDocumentDownload,
  type GuidedActionItem,
  type ServiceItem,
} from '@/lib/portal-data';

function renderServiceIcon(name: ServiceItem['iconName'], className = 'w-6 h-6') {
  switch (name) {
    case 'router':
      return <Router className={className} aria-hidden="true" />;
    case 'call':
      return <Phone className={className} aria-hidden="true" />;
    case 'payments':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'support_agent':
      return <Headset className={className} aria-hidden="true" />;
    case 'language':
      return <Globe className={className} aria-hidden="true" />;
    case 'assignment':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'lan':
      return <Network className={className} aria-hidden="true" />;
    case 'dns':
      return <Server className={className} aria-hidden="true" />;
    case 'fact_check':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'policy':
      return <Scale className={className} aria-hidden="true" />;
  }
}

function renderGuidedIcon(name: GuidedActionItem['iconName'], className = 'w-6 h-6') {
  switch (name) {
    case 'wifi':
      return <Wifi className={className} aria-hidden="true" />;
    case 'payments':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'report_problem':
      return <AlertTriangle className={className} aria-hidden="true" />;
    case 'campaign':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'support_agent':
      return <Headset className={className} aria-hidden="true" />;
  }
}

export function HomeView() {
  const router = useRouter();
  const {
    lang,
    startWalkthrough,
    setWelcomeOpen,
    homeAnnouncementDismissed,
    dismissHomeAnnouncement,
    openModal,
    showToast,
  } = usePortal();

  const [heroQuery, setHeroQuery] = useState('');
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  // Marquee: start scrolling only while the announcement bar is on screen (pause-and-reset)
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [marqueeInView, setMarqueeInView] = useState(false);

  useEffect(() => {
    if (homeAnnouncementDismissed) return;
    const el = marqueeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setMarqueeInView(entry.intersectionRatio >= 0.9),
      { threshold: [0, 0.9, 1], rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [homeAnnouncementDismissed]);

  const homeNotices = NOTICES.filter((n) => n.showOnHome).slice(0, 4);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) {
      document.getElementById('quick-services')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const lower = q.toLowerCase();
    const allServices = [...QUICK_SERVICES, ...POPULAR_SERVICES];
    const matchedService = allServices.find(
      (s) =>
        s.title.toLowerCase().includes(lower) ||
        (s.subtitle && s.subtitle.toLowerCase().includes(lower)) ||
        s.description.toLowerCase().includes(lower)
    );
    if (matchedService && !lower.includes('নোটিশ') && !lower.includes('notice')) {
      openModal({ type: 'service', service: matchedService });
      return;
    }
    router.push(`/notices?q=${encodeURIComponent(q)}`);
  };

  const handleGuidedActionClick = (action: GuidedActionItem) => {
    if (action.target === 'internet') {
      openModal({ type: 'service', service: QUICK_SERVICES[0] });
    } else if (action.target === 'bill') {
      openModal({ type: 'service', service: QUICK_SERVICES[2] });
    } else if (action.target === 'complaint') {
      openModal({ type: 'complaint' });
    } else if (action.target === 'notices') {
      router.push('/notices');
    } else {
      document.getElementById('citizen-assistance')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main id="main-content" className="flex-1 flex flex-col gap-section-mobile lg:gap-0 pb-section-mobile lg:pb-0 overflow-x-clip">
      {/* Guided Citizen Experience */}
      <section
        id="guided-citizen"
        aria-labelledby="guided-citizen-heading"
        className="px-page-margin-mobile lg:px-0 lg:py-section lg:bg-primary-light lg:border-b lg:border-border"
      >
        <div className="bg-primary-light lg:bg-transparent border border-primary lg:border-0 rounded-lg lg:rounded-none p-gutter-md lg:p-0 lg:max-w-7xl lg:mx-auto lg:px-gutter-lg flex flex-col gap-gutter-sm lg:gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md">
            <div>
            <h2
              id="guided-citizen-heading"
              data-design-text-token="headline-lg"
              className="font-headline text-headline-md lg:text-headline-lg text-on-surface lg:mt-1"
            >
              <span className="hidden lg:inline">আপনি কী করতে চান? • What would you like to do?</span>
              <span className="lg:hidden">আপনি কী করতে চান?</span>
            </h2>
            <p className="lg:hidden font-label text-label-sm text-primary-dark font-medium mt-0.5">
              What would you like to do?
            </p>


            </div>
            <div>
              <button
                type="button"
                onClick={() => startWalkthrough('bill')}
                className="inline-flex items-center gap-1 min-h-11 px-3 py-1.5 rounded bg-primary-light text-primary-dark border border-primary/30 hover:bg-primary hover:text-on-primary font-label text-label-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
              >
                <span>আরও জানুন • Learn More</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 lg:gap-gutter-md items-stretch">
            {GUIDED_ACTIONS.map((action) => (
              <motion.button
                key={action.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => handleGuidedActionClick(action)}
                className="h-full text-left bg-surface border lg:border-2 border-border rounded-lg px-3 py-2.5 lg:p-gutter-md flex flex-row lg:flex-col lg:justify-between items-center lg:items-start gap-3 lg:gap-gutter-sm min-h-12 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded bg-primary text-on-primary shrink-0">
                  {renderGuidedIcon(action.iconName, 'w-5 h-5 lg:w-6 lg:h-6')}
                </span>
                <div className="flex flex-col gap-0.5 lg:gap-1">
                  <span className="font-title text-label-lg lg:text-title-md text-on-surface leading-snug">
                    {action.titleBn}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-muted">
                    {action.titleEn}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
      {/* C. Citizen-First Hero Section */}
      <section className="bg-surface border-b border-border py-gutter-lg lg:py-section">
        <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <h1
              data-design-text-token="display-lg"
              className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
            >
              <span className="hidden lg:inline">
                {lang === 'bn'
                  ? 'Fast, Reliable Connectivity & Citizen Services Across Bangladesh'
                  : 'Fast, Reliable Connectivity & Citizen Services Across Bangladesh'}
              </span>
              <span className="lg:hidden">
                Reliable National Connectivity for Every Citizen
              </span>
            </h1>

            <p
              data-standard-content
              data-design-text-token="body-lg"
              className="font-body text-body-md lg:text-body-lg text-on-surface-muted text-pretty max-w-prose"
            >
              {lang === 'bn'
                ? 'সারা দেশে সাশ্রয়ী ব্রডব্যান্ড ইন্টারনেট, টেলিফোন, অনলাইন বিল পরিশোধ এবং সরকারি টেলিযোগাযোগ সেবা এখন এক প্ল্যাটফর্মে।'
                : 'Affordable broadband internet, telephone, online bill payment, and public telecommunications services across Bangladesh in one unified portal.'}
            </p>

            {/* Easy Read Hero Summary */}
            <div
              data-easy-read-content
              className="bg-primary-light border border-primary rounded-lg p-3 lg:p-gutter-md"
            >
              <h2 className="hidden lg:block font-title text-title-md text-primary-dark mb-2">
                সহজ কথায় বিটিসিএল (In Simple Words)
              </h2>
              <ul className="list-disc pl-4 lg:pl-5 flex flex-col gap-1 lg:gap-1.5 font-body text-label-md lg:text-body-md text-on-surface">
                <li>
                  এখানে আপনি বাসা বা অফিসের জন্য <strong>ব্রডব্যান্ড ইন্টারনেট</strong> নিতে পারবেন।
                </li>
                <li>
                  ঘরে বসেই আপনার <strong>মাসিক টেলিফোন ও ইন্টারনেট বিল</strong> পরিশোধ করতে পারবেন।
                </li>
                <li>
                  যেকোনো সমস্যায় <strong>অনলাইনে অভিযোগ</strong> জানাতে এবং{' '}
                  <strong>সরকারি নোটিশ</strong> পড়তে পারবেন।
                </li>
              </ul>
            </div>

            {/* Prominent Citizen Service Search */}
            <form
              id="hero-search-form"
              role="search"
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row items-stretch gap-gutter-sm max-w-2xl"
            >
              <label htmlFor="hero-service-search" className="sr-only">
                Search BTCL services
              </label>
              <div className="relative flex-1 flex items-center">
                <Search
                  aria-hidden="true"
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                />
                <input
                  id="hero-service-search"
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="ব্রডব্যান্ড, বিল পরিশোধ, ডোমেইন বা সেবা খুঁজুন..."
                  className="w-full min-h-11 lg:min-h-12 pl-11 pr-4 py-2.5 lg:py-3 rounded bg-background border border-border-strong text-on-surface font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="hidden sm:inline-flex items-center justify-center gap-gutter-sm min-h-12 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 transition-colors duration-150"
              >
                <span data-design-text-token="label-lg">Search</span>
              </button>
            </form>

            {/* Primary & Secondary CTAs */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-sm lg:gap-gutter-md lg:pt-gutter-xs">
              <a
                href="#quick-services"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-11 px-3 sm:px-6 py-2 lg:py-2.5 rounded bg-primary text-on-primary font-label text-label-md sm:text-label-lg text-center hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">Explore Services</span>
                <ArrowRight className="w-4 h-4 hidden sm:inline shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#citizen-assistance"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-11 px-3 sm:px-6 py-2 lg:py-2.5 rounded bg-surface border border-border-strong text-primary-dark font-label text-label-md sm:text-label-lg text-center hover:bg-primary-light hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap"
              >
                <Headset className="w-4 h-4 hidden sm:inline shrink-0" aria-hidden="true" />
                <span data-design-text-token="label-lg">Customer Support</span>
              </a>
              <button
                type="button"
                onClick={() => startWalkthrough('search')}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded text-primary-dark hover:bg-primary-light font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>সার্চ করার নিয়ম দেখুন • Show me how to use search</span>
              </button>
            </div>

            {/* Mobile walkthrough & tour row */}
            <div className="flex sm:hidden items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => startWalkthrough('search')}
                className="inline-flex items-center gap-1 min-h-11 px-2 py-1 text-primary-dark font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
              >
                <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>সার্চের নিয়ম • Show me how</span>
              </button>
              <button
                type="button"
                onClick={() => setWelcomeOpen(true)}
                className="inline-flex items-center gap-1 min-h-11 px-2.5 py-1 rounded bg-primary-light text-primary-dark font-label text-label-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ট্যুর • Tour</span>
              </button>
            </div>
          </div>

          {/* Relevant Telecommunications Imagery (hidden in Remove Distractions / Easy Read) */}
          <div className="lg:col-span-5" data-decorative="true">
            <div className="relative rounded-lg overflow-hidden border border-border bg-surface-muted h-44 sm:h-72 lg:h-96">
              {!heroImageFailed ? (
                <Image
                  src="/images/hero_broadband_connectivity.jpg"
                  alt="Citizens in Bangladesh using BTCL high-speed broadband internet at home"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-primary-light text-primary-dark p-6 text-center">
                  <Wifi className="w-10 h-10" aria-hidden="true" />
                  <span className="font-title text-title-md">BTCL Fiber Broadband</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* New Feature Announcement (Non-intrusive, dismissible) */}
      {!homeAnnouncementDismissed && (
        <section
          id="btcl-feature-announcement"
          aria-label="New feature announcement"
          className="px-page-margin-mobile lg:px-0 lg:bg-surface lg:border-b lg:border-border"
        >
          <div className="bg-surface border border-primary/40 lg:border-0 rounded-lg lg:rounded-none p-gutter-md lg:p-0 lg:px-gutter-lg lg:py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-gutter-md min-w-0">
            <div className="flex items-start lg:items-center justify-between lg:justify-start gap-2 lg:gap-gutter-sm min-w-0 lg:flex-1">
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-gutter-sm min-w-0 lg:flex-1">
                <span className="self-start inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-primary-light text-primary-dark border border-primary/20 font-label text-label-sm font-semibold whitespace-nowrap shrink-0">
                  <BadgeAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>নতুন • New</span>
                </span>
                <div ref={marqueeRef} className="overflow-hidden min-w-0 w-full">
                  <div className={`flex w-max ${marqueeInView ? 'animate-marquee' : ''} hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none`}>
                    <p className="font-body text-label-md lg:text-body-md text-on-surface whitespace-nowrap pr-8">
                      <strong>বিটিসিএলে নতুন যুক্ত হয়েছে! • Something new at BTCL!</strong>{' '}
                      <span className="text-on-surface-muted">
                        অনলাইন বিল পরিশোধের নির্দেশিকা এখন সহজেই পাওয়া যাচ্ছে। • Online bill payment guidance is now available.
                      </span>
                    </p>
                    <p aria-hidden="true" className="font-body text-label-md lg:text-body-md text-on-surface whitespace-nowrap pr-8">
                      <strong>বিটিসিএলে নতুন যুক্ত হয়েছে! • Something new at BTCL!</strong>{' '}
                      <span className="text-on-surface-muted">
                        অনলাইন বিল পরিশোধের নির্দেশিকা এখন সহজেই পাওয়া যাচ্ছে। • Online bill payment guidance is now available.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              {/* <button
                type="button"
                onClick={dismissHomeAnnouncement}
                aria-label="Dismiss announcement"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-border text-on-surface-muted hover:text-on-surface shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button> */}
            </div>
            {/* <div className="flex items-center gap-gutter-xs shrink-0">
              <button
                type="button"
                onClick={() => startWalkthrough('bill')}
                className="inline-flex items-center gap-1 min-h-11 px-3 py-1.5 rounded bg-primary-light text-primary-dark border border-primary/30 hover:bg-primary hover:text-on-primary font-label text-label-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
              >
                <span>আরও জানুন • Learn More</span>
              </button>
              <button
                type="button"
                onClick={dismissHomeAnnouncement}
                aria-label="Dismiss announcement"
                className="hidden lg:inline-flex items-center justify-center w-11 h-11 rounded border border-border text-on-surface-muted hover:text-on-surface hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div> */}
          </div>
        </section>
      )}

      

      {/* D. Quick Access Services (4 Cards) */}
      <section id="quick-services" className="px-page-margin-mobile lg:px-0 lg:py-section">
        <div className="lg:max-w-7xl lg:mx-auto lg:px-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-end justify-between gap-gutter-md">
            <div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-md lg:text-headline-lg text-on-surface"
              >
                <span className="hidden lg:inline">দ্রুত নাগরিক সেবা • Quick Access Services</span>
                <span className="lg:hidden">দ্রুত নাগরিক সেবা</span>
              </h2>
              <p
                data-design-text-token="body-md"
                className="hidden lg:block font-body text-body-md text-on-surface-muted mt-1"
              >
                Most requested BTCL citizen services for home and business connectivity.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startWalkthrough('internet')}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded border border-border-strong bg-surface text-primary-dark hover:bg-primary-light font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ইন্টারনেট সেবা খোঁজার নিয়ম • Show me how</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm lg:gap-gutter-lg items-stretch">
            {QUICK_SERVICES.map((service) => (
              <article
                key={service.id}
                className="h-full bg-surface border border-border rounded-lg p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-xs lg:gap-gutter-md hover:border-primary transition-colors duration-150"
              >
                <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                  <div className="inline-flex items-center justify-center w-10 h-10 lg:w-11 lg:h-11 rounded bg-primary-light text-primary-dark shrink-0">
                    {renderServiceIcon(service.iconName, 'w-5 h-5 lg:w-6 lg:h-6')}
                  </div>
                  <header>
                    <h3
                      data-design-text-token="title-md"
                      className="font-title text-label-lg lg:text-title-md text-on-surface"
                    >
                      {service.title}
                    </h3>
                    {service.subtitle && (
                      <p
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm text-on-surface-muted"
                      >
                        {service.subtitle}
                      </p>
                    )}
                  </header>
                  <p
                    data-design-text-token="body-md"
                    className="hidden lg:block font-body text-body-md text-on-surface-muted"
                  >
                    {service.description}
                  </p>
                </div>
                <footer>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'service', service })}
                    className="inline-flex items-center gap-gutter-xs min-h-11 font-label text-label-sm lg:text-label-lg text-primary hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm text-left"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Popular Services Grid */}
      <section className="px-page-margin-mobile lg:px-0 lg:py-section lg:bg-surface lg:border-y lg:border-border">
        <div className="lg:max-w-7xl lg:mx-auto lg:px-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-end justify-between gap-gutter-md">
            <div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-md lg:text-headline-lg text-on-surface"
              >
                <span className="hidden lg:inline">
                  জনপ্রিয় ও প্রাতিষ্ঠানিক সেবাসমূহ • Popular Services
                </span>
                <span className="lg:hidden">জনপ্রিয় সেবাসমূহ</span>
              </h2>
              <p
                data-design-text-token="body-md"
                className="hidden lg:block font-body text-body-md text-on-surface-muted mt-1"
              >
                Essential digital infrastructure, domain, and enterprise telecommunications services.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openModal({ type: 'service', service: POPULAR_SERVICES[1] })}
              className="hidden lg:inline-flex items-center gap-gutter-xs min-h-11 px-4 py-2 rounded border border-border-strong text-primary-dark font-label text-label-md hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span data-design-text-token="label-md">সকল সেবাসমূহ দেখুন</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop 3-column grid */}
          <div className="hidden lg:grid grid-cols-3 gap-gutter-md items-stretch">
            {POPULAR_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => openModal({ type: 'service', service })}
                className="h-full text-left bg-background border border-border rounded-lg p-gutter-md flex items-start gap-gutter-md hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-border text-primary-dark shrink-0">
                  {renderServiceIcon(service.iconName, 'w-5 h-5')}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
                    {service.title}
                  </h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                    {service.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Mobile compact single-column list */}
          <div className="lg:hidden bg-surface border border-border rounded-lg divide-y divide-border">
            {POPULAR_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => openModal({ type: 'service', service })}
                className="w-full text-left min-h-11 px-gutter-md py-3 flex items-center justify-between gap-gutter-sm hover:bg-background"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="text-primary-dark shrink-0">
                    {renderServiceIcon(service.iconName, 'w-5 h-5')}
                  </span>
                  <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface truncate">
                    {service.title}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-on-surface-muted shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* F. Latest Notices */}
      <section id="latest-notices" className="px-page-margin-mobile lg:px-0 lg:py-section">
        <div className="lg:max-w-7xl lg:mx-auto lg:px-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-center lg:items-end justify-between gap-gutter-md">
            <div>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-md lg:text-headline-lg text-on-surface"
              >
                <span className="hidden lg:inline">সর্বশেষ নোটিশ • Latest Notices</span>
                <span className="lg:hidden">সর্বশেষ নোটিশ</span>
              </h2>
              <p
                data-design-text-token="body-md"
                className="hidden lg:block font-body text-body-md text-on-surface-muted mt-1"
              >
                Official announcements, office orders, and recruitment schedules from BTCL.
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={() => startWalkthrough('notice')}
                className="hidden lg:inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded border border-border-strong bg-surface text-primary-dark hover:bg-primary-light font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>নোটিশ খোঁজার নিয়ম • Show me how</span>
              </button>
              <Link
                href="/notices"
                className="inline-flex items-center justify-center gap-gutter-xs min-h-11 px-2 lg:px-5 py-2 lg:py-2.5 lg:rounded lg:bg-surface lg:border lg:border-border-strong text-primary-dark font-label text-label-md lg:text-label-lg lg:hover:bg-primary-light lg:hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150 whitespace-nowrap"
              >
                <span className="hidden lg:inline">View All Notices</span>
                <span className="lg:hidden">সব দেখুন</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Desktop divided notice list */}
          <div className="hidden lg:block bg-surface border border-border rounded-lg divide-y divide-border overflow-hidden">
            {homeNotices.map((notice) => (
              <article
                key={notice.id}
                className="p-gutter-lg flex items-center justify-between gap-gutter-lg hover:bg-background transition-colors duration-150"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <div className="flex items-center flex-wrap gap-2 font-label text-label-sm text-on-surface-muted tabular-nums">
                    <span className="text-on-primary-light font-medium">
                      {notice.categoryLabelHome || notice.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.dateBn}</span>
                    {notice.hasPdf && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-on-surface font-medium">
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          PDF
                        </span>
                      </>
                    )}
                  </div>
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
                    {notice.titleBn}
                  </h3>
                </div>
                <div className="flex items-center gap-gutter-sm shrink-0">
                  {notice.hasPdf ? (
                    <button
                      type="button"
                      onClick={() => {
                        triggerNoticeDocumentDownload(notice);
                        showToast(`পিডিএফ ডাউনলোড শুরু হয়েছে • ${notice.pdfFileName}`);
                      }}
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-11 px-4 py-2 rounded bg-primary-light text-on-primary-light border border-border font-label text-label-md hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors duration-150 whitespace-nowrap"
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span data-design-text-token="label-md">Download PDF</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openModal({ type: 'notice', notice })}
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-11 px-4 py-2 rounded border border-border-strong bg-surface text-primary-dark font-label text-label-md hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
                    >
                      <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span data-design-text-token="label-md">দেখুন / View</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Mobile notice cards */}
          <div className="lg:hidden flex flex-col gap-gutter-sm">
            {homeNotices.map((notice) => (
              <button
                key={notice.id}
                type="button"
                onClick={() => openModal({ type: 'notice', notice })}
                className="text-left bg-surface border border-border rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-primary"
              >
                <div className="flex items-center justify-between gap-2 font-label text-label-sm tabular-nums">
                  <span className="text-on-primary-light font-medium">
                    {notice.category}
                    {notice.hasPdf ? ' · PDF' : ''}
                  </span>
                  <span className="text-on-surface-muted">{notice.dateBn}</span>
                </div>
                <h3 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
                  {notice.titleBn}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* G & H. About BTCL + Citizen Assistance */}
      <section
        id="publications"
        className="px-page-margin-mobile lg:px-0 lg:py-section lg:bg-surface lg:border-t lg:border-border"
      >
        <div className="lg:max-w-7xl lg:mx-auto lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-stretch">
          {/* G. About BTCL */}
          <article
            id="about-btcl"
            className="hidden lg:flex lg:col-span-6 bg-background border border-border rounded-lg p-gutter-xl flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              {/* <span data-design-text-token="label-md" className="font-label text-label-md text-primary-dark font-semibold">
                প্রতিষ্ঠান পরিচিতি • About BTCL
              </span> */}
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড
              </h2>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-on-surface-muted text-pretty"
              >
                ডাক ও টেলিযোগাযোগ বিভাগের অধীনস্থ রাষ্ট্রায়ত্ত টেলিযোগাযোগ সংস্থা হিসেবে বিটিসিএল দেশব্যাপী ফাইবার অপটিক নেটওয়ার্ক, ব্রডব্যান্ড ইন্টারনেট, ফিক্সড টেলিফোন এবং .bd ডোমেইন সেবা পরিচালনা করে আসছে।
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => openModal({ type: 'about' })}
                className="inline-flex items-center gap-gutter-xs min-h-11 font-label text-label-lg text-primary hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                <span data-design-text-token="label-lg">Learn More About BTCL</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* H. Citizen Assistance */}
          <article
            id="citizen-assistance"
            className="lg:col-span-6 bg-surface lg:bg-background border border-border rounded-lg p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              {/* <span
                data-design-text-token="label-md"
                className="hidden lg:inline font-label text-label-md text-primary-dark font-semibold"
              >
                নাগরিক সহায়তা • Citizen Assistance
              </span> */}
              <h2
                data-design-text-token="headline-md"
                className="font-headline text-title-md lg:text-headline-md text-on-surface"
              >
                <span className="hidden lg:inline">সহায়তা, অভিযোগ ও জরুরি যোগাযোগ</span>
                <span className="lg:hidden">নাগরিক সহায়তা ও জরুরি হেল্পলাইন</span>
              </h2>
              <p
                data-design-text-token="body-md"
                className="hidden lg:block font-body text-body-md text-on-surface-muted text-pretty"
              >
                যেকোনো সেবা সংক্রান্ত অভিযোগ বা পরামর্শের জন্য অনলাইন অভিযোগ নিষ্পত্তি ব্যবস্থা, আঞ্চলিক অফিস তালিকা অথবা জাতীয় তথ্য সেবা হেল্পলাইনে যোগাযোগ করুন।
              </p>
              <div className="grid grid-cols-3 gap-gutter-xs lg:gap-gutter-sm pt-gutter-xs">
                <a
                  href="tel:333"
                  className="bg-background lg:bg-surface border border-border rounded p-2 lg:p-gutter-sm flex flex-col items-center lg:items-start text-center lg:text-left hover:border-primary"
                >
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-muted">
                    <span className="hidden lg:inline">সরকারি তথ্য ও সেবা</span>
                    <span className="lg:hidden">তথ্য সেবা</span>
                  </span>
                  <span data-design-text-token="title-md" className="font-title text-title-md text-status-urgent tabular-nums">
                    <span className="hidden lg:inline">৩৩৩ (333)</span>
                    <span className="lg:hidden">৩৩৩</span>
                  </span>
                </a>
                <a
                  href="tel:999"
                  className="bg-background lg:bg-surface border border-border rounded p-2 lg:p-gutter-sm flex flex-col items-center lg:items-start text-center lg:text-left hover:border-primary"
                >
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-muted">
                    জরুরি সেবা
                  </span>
                  <span data-design-text-token="title-md" className="font-title text-title-md text-status-urgent tabular-nums">
                    <span className="hidden lg:inline">৯৯৯ (999)</span>
                    <span className="lg:hidden">৯৯৯</span>
                  </span>
                </a>
                <a
                  href="tel:102"
                  className="bg-background lg:bg-surface border border-border rounded p-2 lg:p-gutter-sm flex flex-col items-center lg:items-start text-center lg:text-left hover:border-primary"
                >
                  <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-muted">
                    ফায়ার সার্ভিস
                  </span>
                  <span data-design-text-token="title-md" className="font-title text-title-md text-status-urgent tabular-nums">
                    <span className="hidden lg:inline">১০২ (102)</span>
                    <span className="lg:hidden">১০২</span>
                  </span>
                </a>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md">
              <button
                type="button"
                onClick={() => openModal({ type: 'complaint' })}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-11 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <span className="hidden lg:inline">Submit Online Complaint</span>
                <span className="lg:hidden">অনলাইন অভিযোগ দাখিল করুন</span>
              </button>
              <button
                type="button"
                onClick={() => openModal({ type: 'offices' })}
                className="hidden lg:inline-flex items-center gap-gutter-xs min-h-11 font-label text-label-md text-primary-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <span data-design-text-token="label-md">Regional Office Directory</span>
              </button>
            </div>
          </article>
        </div>
      </section>
      {/* Sticky right-edge emergency helpline rail (desktop only) */}
      <aside
        aria-label="Emergency helplines"
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 no-print"
      >
        <a
          href="tel:333"
          className="rounded-l-lg border border-r-0 border-border bg-surface shadow-md min-h-11 pl-3 pr-2 py-1.5 flex flex-col justify-center hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <span className="font-label text-label-sm text-on-surface-muted">সরকারি তথ্য ও সেবা</span>
          <span className="font-title text-title-md text-status-urgent tabular-nums">৩৩৩ (333)</span>
        </a>
        <a
          href="tel:999"
          className="rounded-l-lg border border-r-0 border-border bg-surface shadow-md min-h-11 pl-3 pr-2 py-1.5 flex flex-col justify-center hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <span className="font-label text-label-sm text-on-surface-muted">জরুরি সেবা</span>
          <span className="font-title text-title-md text-status-urgent tabular-nums">৯৯৯ (999)</span>
        </a>
        <a
          href="tel:102"
          className="rounded-l-lg border border-r-0 border-border bg-surface shadow-md min-h-11 pl-3 pr-2 py-1.5 flex flex-col justify-center hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <span className="font-label text-label-sm text-on-surface-muted">ফায়ার সার্ভিস</span>
          <span className="font-title text-title-md text-status-urgent tabular-nums">১০২ (102)</span>
        </a>
      </aside>
    </main>
  );
}
