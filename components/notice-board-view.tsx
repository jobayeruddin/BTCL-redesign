'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  BadgeAlert,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Eye,
  FileText,
  HelpCircle,
  Megaphone,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { usePortal } from '@/components/portal-context';
import {
  NOTICES,
  TO_BANGLA_DIGITS,
  TOTAL_ARCHIVE_ENTRIES,
  TOTAL_ARCHIVE_PAGES,
  URGENT_NOTICE,
  triggerNoticeDocumentDownload,
  noticeCategoryLabel,
  type NoticeItem,
} from '@/lib/portal-data';

const PAGE_SIZE = 7;

export function NoticeBoardView() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  return <NoticeBoardContent key={initialQ} initialQ={initialQ} />;
}

function NoticeBoardContent({ initialQ }: { initialQ: string }) {
  const {
    lang,
    startWalkthrough,
    setWelcomeOpen,
    noticeAnnouncementDismissed,
    dismissNoticeAnnouncement,
    toggleEasyRead,
    openModal,
    showToast,
  } = usePortal();

  const [keyword, setKeyword] = useState(initialQ);
  const [category, setCategory] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const easyReadSampleNotice: NoticeItem =
    NOTICES.find((n) => n.id === 'n3') ?? URGENT_NOTICE;

  const isFiltered = keyword.trim() !== '' || category !== 'all' || dateFilter !== '';

  const filteredNotices = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return NOTICES.filter((n) => {
      const matchKw =
        !kw ||
        n.titleBn.toLowerCase().includes(kw) ||
        n.titleEn.toLowerCase().includes(kw) ||
        noticeCategoryLabel(n.category, lang).toLowerCase().includes(kw) ||
        n.referenceNo.toLowerCase().includes(kw);
      const matchCat = category === 'all' || n.category === category;
      const matchDate = !dateFilter || n.isoDate === dateFilter;
      return matchKw && matchCat && matchDate;
    });
  }, [keyword, category, dateFilter, lang]);

  const totalPages = isFiltered
    ? Math.max(1, Math.ceil(filteredNotices.length / PAGE_SIZE))
    : Math.max(2, Math.ceil(NOTICES.length / PAGE_SIZE));

  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredNotices.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  const resetFilters = () => {
    setKeyword('');
    setCategory('all');
    setDateFilter('');
    setCurrentPage(1);
  };

  const handleDownload = (notice: NoticeItem) => {
    triggerNoticeDocumentDownload(notice, lang);
    showToast(lang === 'bn'
      ? `নথি ডাউনলোড শুরু হয়েছে • ${notice.pdfFileName || notice.id}`
      : `Document download started • ${notice.pdfFileName || notice.id}`);
  };

  const totalBadgeLabel = isFiltered
    ? (lang === 'bn'
        ? `পাওয়া গেছে ${TO_BANGLA_DIGITS(filteredNotices.length)} টি নোটিশ`
        : `Found ${filteredNotices.length} notices`)
    : (lang === 'bn'
        ? `মোট ${TO_BANGLA_DIGITS(TOTAL_ARCHIVE_ENTRIES)} টি নোটিশ`
        : `Total ${TOTAL_ARCHIVE_ENTRIES} notices`);

  const startIdx = filteredNotices.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endIdx = Math.min(safePage * PAGE_SIZE, filteredNotices.length);

  return (
    <main
      id="main-content"
      className="flex-1 px-page-margin-mobile lg:px-0 py-gutter-lg lg:py-gutter-xl"
    >
      <div className="max-w-7xl mx-auto lg:px-gutter-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        {/* B & C. Breadcrumb & Page Heading */}
        <section className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
          <nav
            aria-label={lang === 'bn' ? 'পথনির্দেশ' : 'Breadcrumb'}
            className="flex items-center gap-1 lg:gap-gutter-xs font-label text-label-sm lg:text-label-md text-on-surface-muted"
          >
            <Link
              href="/"
              className="hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
            >
              {lang === 'bn' ? 'হোম' : 'Home'}
            </Link>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="text-on-surface font-semibold">
              {lang === 'bn' ? 'নোটিশ' : 'Notices'}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2 lg:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-md lg:text-headline-lg text-on-surface"
              >
                {lang === 'bn' ? 'নোটিশ বোর্ড' : 'Notice Board'}
              </h1>
              <p
                data-design-text-token="body-lg"
                className="font-body text-body-md lg:text-body-lg text-on-surface-muted max-w-prose"
              >
                {lang === 'bn'
                  ? 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)-এর সকল সরকারি বিজ্ঞপ্তি, অফিস আদেশ, নিয়োগ সংক্রান্ত তথ্য ও পরিপত্র এখানে প্রকাশ করা হয়।'
                  : 'All official notices, office orders, recruitment information, and circulars of Bangladesh Telecommunications Company Limited (BTCL) are published here.'}
              </p>
            </div>
            <span
              role="status"
              className="self-start lg:self-auto inline-flex items-center px-3 py-1.5 rounded bg-surface border border-border text-on-surface font-label text-label-md tabular-nums shrink-0 whitespace-nowrap"
            >
              {totalBadgeLabel}
            </span>
          </div>
        </section>

        {/* New Feature Announcement (Dismissible) */}
        {!noticeAnnouncementDismissed && (
          <section
            id="btcl-feature-announcement"
            aria-label={lang === 'bn' ? 'নতুন বৈশিষ্ট্যের ঘোষণা' : 'New feature announcement'}
            className="hidden lg:flex bg-surface border border-primary/30 rounded-lg px-gutter-lg py-3 flex-wrap items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-primary-light text-primary-dark border border-primary/20 font-label text-label-sm font-semibold whitespace-nowrap">
                <BadgeAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'bn' ? 'নতুন' : 'New'}</span>
              </span>
              <p className="font-body text-body-md text-on-surface">
                {lang === 'bn' ? (
                  <>
                    <strong>সহজ পাঠ নোটিশ সহায়িকা:</strong>{' '}
                    <span className="text-on-surface-muted">
                      প্রতিটি গুরুত্বপূর্ণ নোটিশের সহজ ব্যাখ্যা ও পিডিএফ ডাউনলোড গাইড এখন যুক্ত হয়েছে।
                    </span>
                  </>
                ) : (
                  <>
                    <strong>Easy Read Notice Guide:</strong>{' '}
                    <span className="text-on-surface-muted">
                      Plain-language explanations and PDF download guides are now available for important notices.
                    </span>
                  </>
                )}
              </p>
            </div>
            <div className="flex items-center gap-gutter-xs shrink-0">
              <button
                type="button"
                onClick={() => startWalkthrough('notice')}
                className="min-h-11 px-3 py-1.5 rounded bg-primary-light text-primary-dark border border-primary/30 hover:bg-primary hover:text-on-primary font-label text-label-sm font-semibold whitespace-nowrap"
              >
                {lang === 'bn' ? 'আরও জানুন' : 'Learn More'}
              </button>
              <button
                type="button"
                onClick={dismissNoticeAnnouncement}
                aria-label={lang === 'bn' ? 'ঘোষণা বন্ধ করুন' : 'Dismiss announcement'}
                className="inline-flex items-center justify-center w-11 h-11 rounded border border-border text-on-surface-muted hover:text-on-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* D. Search & Filter Section */}
        <section
          id="notice-filter-section"
          aria-label={lang === 'bn' ? 'নোটিশ ফিল্টার' : 'Filter notices'}
          className="lg:bg-surface lg:border lg:border-border lg:rounded-lg lg:p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <div className="hidden lg:flex items-center justify-between gap-2">
            <span className="font-title text-label-lg text-on-surface">
              {lang === 'bn' ? 'নোটিশ অনুসন্ধান ও ফিল্টার' : 'Search & Filter Notices'}
            </span>
            <button
              type="button"
              onClick={() => startWalkthrough('notice')}
              className="inline-flex items-center gap-1.5 min-h-11 px-3 py-1.5 rounded border border-border-strong bg-background text-primary-dark hover:bg-primary-light font-label text-label-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'bn' ? 'নোটিশ খোঁজা ও ডাউনলোডের নিয়ম' : 'Show me how'}</span>
            </button>
          </div>

          <form
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-md items-end"
            onSubmit={handleFilterSubmit}
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-xs">
              <label
                htmlFor="notice-keyword"
                className="hidden lg:block font-label text-label-md text-on-surface"
              >
                {lang === 'bn' ? 'শিরোনাম বা কীওয়ার্ড' : 'Search by title or keyword'}
              </label>
              <div className="relative flex items-center">
                <Search
                  aria-hidden="true"
                  className="w-5 h-5 text-on-surface-muted absolute left-3 pointer-events-none"
                />
                <input
                  id="notice-keyword"
                  type="search"
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder={lang === 'bn'
                    ? 'যেমন: সহকারী ব্যবস্থাপক, ছুটি, নিয়োগ...'
                    : 'e.g. Assistant Manager, leave, recruitment...'}
                  className="w-full min-h-11 pl-10 pr-3 py-2 rounded bg-surface lg:bg-background border border-border-strong font-body text-body-md text-on-surface focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
                />
              </div>
            </div>

            {/* Mobile Filter Toggle + Search Row */}
            <div className="flex lg:hidden items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                aria-controls="mobile-filter-panel"
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-3 py-2 rounded bg-surface border border-border-strong text-on-surface font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ফিল্টার' : 'Filters'}</span>
              </button>
              <button
                type="submit"
                className="min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md"
              >
                {lang === 'bn' ? 'খুঁজুন' : 'Search'}
              </button>
            </div>

            <div className="flex lg:hidden items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => startWalkthrough('notice')}
                className="inline-flex items-center gap-1 min-h-11 px-2 py-1 text-primary-dark font-label text-label-sm font-medium"
              >
                <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'bn' ? 'নোটিশ খোঁজার নিয়ম' : 'Show me how'}</span>
              </button>
              <button
                type="button"
                onClick={() => setWelcomeOpen(true)}
                className="inline-flex items-center gap-1 min-h-11 px-2.5 py-1 rounded bg-primary-light text-primary-dark font-label text-label-sm font-semibold"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ট্যুর' : 'Tour'}</span>
              </button>
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-gutter-xs">
              <label htmlFor="notice-category" className="font-label text-label-md text-on-surface">
                {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
              </label>
              <select
                id="notice-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              >
                <option value="all">{lang === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>
                <option value="সাধারণ">{lang === 'bn' ? 'সাধারণ' : 'General'}</option>
                <option value="বিভিন্ন আদেশ">{lang === 'bn' ? 'বিভিন্ন আদেশ' : 'Office Order'}</option>
                <option value="অফিস আদেশ">{lang === 'bn' ? 'পদায়ন ও বদলী' : 'Posting'}</option>
              </select>
            </div>

            <div className="hidden lg:flex lg:col-span-2 flex-col gap-gutter-xs">
              <label htmlFor="notice-date" className="font-label text-label-md text-on-surface">
                {lang === 'bn' ? 'প্রকাশের তারিখ' : 'Published Date'}
              </label>
              <input
                id="notice-date"
                type="date"
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-label text-label-md text-on-surface focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              />
            </div>

            <div className="hidden lg:flex lg:col-span-2 items-center gap-gutter-sm">
              <button
                type="submit"
                className="flex-1 min-h-11 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                {lang === 'bn' ? 'খুঁজুন' : 'Search'}
              </button>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-11 px-3 py-2 rounded border border-border-strong bg-surface text-on-surface hover:bg-background font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                {lang === 'bn' ? 'মুছুন' : 'Clear'}
              </button>
            </div>

            {/* Mobile Expandable Filter Drawer */}
            {mobileFiltersOpen && (
              <div
                id="mobile-filter-panel"
                className="lg:hidden bg-surface border border-border rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="flex flex-col gap-1">
                  <label htmlFor="mobile-notice-cat" className="font-label text-label-sm text-on-surface">
                    {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                  </label>
                  <select
                    id="mobile-notice-cat"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface"
                  >
                    <option value="all">{lang === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>
                    <option value="সাধারণ">{lang === 'bn' ? 'সাধারণ' : 'General'}</option>
                    <option value="বিভিন্ন আদেশ">{lang === 'bn' ? 'বিভিন্ন আদেশ' : 'Office Order'}</option>
                    <option value="অফিস আদেশ">{lang === 'bn' ? 'পদায়ন ও বদলী' : 'Posting'}</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="mobile-notice-date" className="font-label text-label-sm text-on-surface">
                    {lang === 'bn' ? 'প্রকাশের তারিখ' : 'Published Date'}
                  </label>
                  <input
                    id="mobile-notice-date"
                    type="date"
                    value={dateFilter}
                    onChange={(e) => {
                      setDateFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-label text-label-md text-on-surface"
                  />
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-11 w-full rounded border border-border-strong bg-background text-on-surface font-label text-label-md"
                >
                  {lang === 'bn' ? 'ফিল্টার মুছুন' : 'Clear Filters'}
                </button>
              </div>
            )}
          </form>
        </section>

        {/* E. Restrained Featured Urgent Notice */}
        <section
          aria-label={lang === 'bn' ? 'গুরুত্বপূর্ণ ঘোষণা' : 'Important announcement'}
          className="bg-primary-light border border-primary rounded-lg p-gutter-md lg:p-gutter-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-sm lg:gap-gutter-lg"
        >
          <div className="flex items-start gap-gutter-md">
            <span className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-border text-status-urgent shrink-0">
              <Megaphone className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-gutter-xs w-full">
              <div className="flex items-center justify-between lg:justify-start gap-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-status-urgent-bg text-on-status-urgent-bg font-label text-label-sm font-medium whitespace-nowrap"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'জরুরি বিজ্ঞপ্তি' : 'Important'}</span>
                </span>
                <span className="font-label text-label-sm text-primary-dark tabular-nums whitespace-nowrap">
                  {lang === 'bn' ? URGENT_NOTICE.dateBn : URGENT_NOTICE.isoDate}
                </span>
              </div>
              <h2
                data-design-text-token="title-md"
                className="font-title text-label-lg lg:text-title-md text-on-surface"
              >
                {lang === 'bn' ? URGENT_NOTICE.titleBn : URGENT_NOTICE.titleEn}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openModal({ type: 'seatplan' })}
            className="inline-flex items-center justify-center gap-gutter-xs min-h-11 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring shrink-0 whitespace-nowrap"
          >
            <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'bn' ? 'সীটপ্ল্যান দেখুন' : 'View Seat Plan'}</span>
          </button>
        </section>

        {/* E2. Easy Read Mode Visual Example */}
        <section
          id="easy-read-example-section"
          aria-labelledby="easy-read-example-heading"
          className="bg-surface border-2 border-primary rounded-lg p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm lg:gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm lg:border-b lg:border-border lg:pb-gutter-sm">
            <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-gutter-sm w-full lg:w-auto">
              <div className="flex items-center justify-between lg:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-0.5 lg:py-1 rounded bg-primary-light text-primary-dark border border-primary/20 font-label text-label-sm font-semibold whitespace-nowrap">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'সহজ পাঠ উদাহরণ' : 'Easy Read Example'}</span>
                </span>
                <span className="lg:hidden font-label text-label-sm text-primary-dark tabular-nums">
                  {lang === 'bn' ? easyReadSampleNotice.dateBn : easyReadSampleNotice.isoDate}
                </span>
              </div>
              <h2
                id="easy-read-example-heading"
                data-design-text-token="title-md"
                className="font-title text-label-lg lg:text-title-md text-on-surface"
              >
                {lang === 'bn'
                  ? 'সহকারী ব্যবস্থাপক (কারিগরি) প্রাক-নির্বাচনী পরীক্ষার সময়সূচি'
                  : 'Assistant Manager (Technical) Preliminary Exam Schedule'}
              </h2>
            </div>
            <button
              type="button"
              onClick={toggleEasyRead}
              className="hidden lg:inline-flex items-center min-h-11 px-3 py-1.5 rounded border border-primary text-primary-dark font-label text-label-sm font-semibold hover:bg-primary-light whitespace-nowrap"
            >
              {lang === 'bn' ? 'পুরো পাতায় সহজ পাঠ চালু করুন' : 'Toggle Page Easy Read'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-lg">
            {/* Plain-Language Explanation */}
            <div className="lg:col-span-7 bg-primary-light border border-primary rounded-lg p-3 lg:p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm font-semibold text-primary-dark">
                {lang === 'bn'
                  ? '১. সহজ ভাষায় ব্যাখ্যা'
                  : '1. Plain-Language Explanation'}
              </span>
              <p className="font-body text-label-md lg:text-body-md text-on-surface">
                {lang === 'bn'
                  ? 'বিটিসিএল-এর সহকারী ব্যবস্থাপক (কারিগরি) পদের প্রাথমিক পরীক্ষার তারিখ পরিবর্তন করা হয়েছে।'
                  : 'The preliminary exam date for the BTCL Assistant Manager (Technical) position has been changed.'}
              </p>
              {lang === 'bn' ? (
                <ol className="list-decimal pl-5 flex flex-col gap-1 font-body text-label-md lg:text-body-md text-on-surface">
                  <li>
                    নতুন সময়সূচি জানতে নিচের <strong>পিডিএফ ফাইলটি ডাউনলোড</strong> করুন।
                  </li>
                  <li>আপনার রোল নম্বর ও পরীক্ষার কেন্দ্র মিলিয়ে নিন।</li>
                  <li>পরীক্ষার দিন প্রবেশপত্র সাথে নিয়ে নির্ধারিত সময়ে উপস্থিত থাকুন।</li>
                </ol>
              ) : (
                <ol className="list-decimal pl-5 flex flex-col gap-1 font-body text-label-md lg:text-body-md text-on-surface">
                  <li>
                    <strong>Download the PDF file</strong> below to see the new schedule.
                  </li>
                  <li>Check your roll number and exam center.</li>
                  <li>Bring your admit card and arrive at the scheduled time on exam day.</li>
                </ol>
              )}
            </div>

            {/* Original Official Notice Source */}
            <div className="lg:col-span-5 bg-background border border-border-strong rounded-lg p-3 lg:p-gutter-md flex flex-col justify-between gap-gutter-sm">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm font-semibold text-on-surface-muted">
                    {lang === 'bn' ? '২. মূল সরকারি বিজ্ঞপ্তি' : '2. Official Source'}
                  </span>
                  <span className="hidden lg:inline font-label text-label-sm text-primary-dark tabular-nums">
                    {lang === 'bn'
                      ? `প্রকাশ: ${easyReadSampleNotice.dateBn}`
                      : `Published: ${easyReadSampleNotice.isoDate}`}
                  </span>
                </div>
                <p className="font-title text-label-md lg:text-title-md text-on-surface">
                  {lang === 'bn'
                    ? `“${easyReadSampleNotice.titleBn}”`
                    : `“${easyReadSampleNotice.titleEn}”`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDownload(easyReadSampleNotice)}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'bn' ? 'সরকারি বিজ্ঞপ্তি ডাউনলোড করুন (পিডিএফ)' : 'Download Official Notice (PDF)'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* F. Structured Notice Listing */}
        <section
          id="notice-list-section"
          aria-label={lang === 'bn' ? 'সরকারি নোটিশ তালিকা' : 'Official notice list'}
          className="flex flex-col gap-gutter-sm lg:gap-0 lg:bg-surface lg:border lg:border-border lg:rounded-lg lg:overflow-hidden"
        >
          {/* Desktop table header */}
          <div className="hidden lg:grid px-gutter-lg py-3 bg-background border-b border-border grid-cols-12 gap-gutter-md font-label text-label-sm text-on-surface-muted">
            <div className="col-span-6">{lang === 'bn' ? 'শিরোনাম ও বিবরণ' : 'Notice Title'}</div>
            <div className="col-span-2">{lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}</div>
            <div className="col-span-2">{lang === 'bn' ? 'প্রকাশের তারিখ' : 'Date'}</div>
            <div className="col-span-2 text-right">{lang === 'bn' ? 'কার্যক্রম' : 'Actions'}</div>
          </div>

          {pageItems.length === 0 ? (
            <div className="bg-surface border border-border lg:border-0 rounded-lg lg:rounded-none p-gutter-xl text-center flex flex-col items-center gap-3">
              <Search className="w-8 h-8 text-on-surface-muted" aria-hidden="true" />
              <p className="font-title text-title-md text-on-surface">
                {lang === 'bn' ? 'কোনো নোটিশ পাওয়া যায়নি' : 'No matching notices found'}
              </p>
              <p className="font-body text-body-md text-on-surface-muted">
                {lang === 'bn'
                  ? 'অন্য কোনো কীওয়ার্ড বা ক্যাটাগরি দিয়ে পুনরায় চেষ্টা করুন।'
                  : 'Try again with a different keyword or category.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-11 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark"
              >
                {lang === 'bn' ? 'সকল ফিল্টার মুছুন' : 'Clear Filters'}
              </button>
            </div>
          ) : (
            <>
              {/* Desktop rows */}
              <div className="hidden lg:block divide-y divide-border">
                {pageItems.map((notice) => (
                  <article
                    key={notice.id}
                    className="notice-row px-gutter-lg py-gutter-md grid grid-cols-12 gap-gutter-md items-center hover:bg-background transition-colors duration-150"
                  >
                    <div className="col-span-6 flex flex-col gap-1 min-w-0">
                      <h3
                        data-design-text-token="title-md"
                        className="font-title text-title-md text-on-surface"
                      >
                        {lang === 'bn' ? notice.titleBn : notice.titleEn}
                      </h3>
                      {notice.hasPdf && (
                        <div className="flex items-center flex-wrap gap-2 font-label text-label-sm text-on-surface-muted">
                          <span className="inline-flex items-center gap-1 text-on-surface font-medium">
                            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {lang === 'bn' ? 'পিডিএফ' : 'PDF'}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="col-span-2 font-label text-label-sm text-on-primary-light font-medium">
                      {noticeCategoryLabel(notice.category, lang)}
                    </div>
                    <div className="col-span-2 font-label text-label-md text-on-surface-muted tabular-nums">
                      {lang === 'bn' ? notice.dateBn : notice.isoDate}
                    </div>
                    <div className="col-span-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openModal({ type: 'notice', notice })}
                        className="inline-flex items-center justify-center gap-1 min-h-11 px-3 py-2 rounded border border-border-strong text-primary-dark font-label text-label-sm hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
                      >
                        <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{lang === 'bn' ? 'দেখুন' : 'View'}</span>
                      </button>
                      {notice.hasPdf && (
                        <button
                          type="button"
                          onClick={() => handleDownload(notice)}
                          className="inline-flex items-center justify-center gap-1 min-h-11 px-3 py-2 rounded bg-primary-light text-on-primary-light border border-border font-label text-label-sm hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring whitespace-nowrap"
                        >
                          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{lang === 'bn' ? 'পিডিএফ' : 'PDF'}</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* Mobile vertically stacked cards */}
              <div className="lg:hidden flex flex-col gap-gutter-sm">
                {pageItems.map((notice) => (
                  <article
                    key={notice.id}
                    className="bg-surface border border-border rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center justify-between gap-2 font-label text-label-sm tabular-nums">
                      <span className="text-on-primary-light font-medium">
                        {noticeCategoryLabel(notice.category, lang)}
                        {notice.hasPdf ? (lang === 'bn' ? ' · পিডিএফ' : ' · PDF') : ''}
                      </span>
                      <span className="text-on-surface-muted">
                        {lang === 'bn' ? notice.dateBn : notice.isoDate}
                      </span>
                    </div>
                    <h3
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-on-surface"
                    >
                      {lang === 'bn' ? notice.titleBn : notice.titleEn}
                    </h3>
                    <div className={notice.hasPdf ? 'grid grid-cols-2 gap-2 pt-1' : 'flex pt-1'}>
                      <button
                        type="button"
                        onClick={() => openModal({ type: 'notice', notice })}
                        className="flex-1 inline-flex items-center justify-center gap-1 min-h-11 rounded border border-border-strong text-primary-dark font-label text-label-md"
                      >
                        <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{lang === 'bn' ? 'দেখুন' : 'View'}</span>
                      </button>
                      {notice.hasPdf && (
                        <button
                          type="button"
                          onClick={() => handleDownload(notice)}
                          className="inline-flex items-center justify-center gap-1 min-h-11 rounded bg-primary text-on-primary font-label text-label-md"
                        >
                          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{lang === 'bn' ? 'ডাউনলোড' : 'Download'}</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* G. Pagination */}
          <nav
            aria-label={lang === 'bn' ? 'নোটিশ বোর্ড পৃষ্ঠা' : 'Notice board pagination'}
            className="pt-1 lg:px-gutter-lg lg:py-gutter-md lg:bg-background lg:border-t lg:border-border flex items-center justify-between gap-2"
          >
            <span className="hidden lg:inline font-label text-label-md text-on-surface-muted tabular-nums">
              {lang === 'bn'
                ? (isFiltered
                    ? `দেখছেন ${TO_BANGLA_DIGITS(startIdx)} থেকে ${TO_BANGLA_DIGITS(endIdx)} পর্যন্ত, মোট ${TO_BANGLA_DIGITS(filteredNotices.length)} এন্ট্রি (পৃষ্ঠা ${TO_BANGLA_DIGITS(safePage)} / ${TO_BANGLA_DIGITS(totalPages)})`
                    : `দেখছেন ${TO_BANGLA_DIGITS(startIdx)} থেকে ${TO_BANGLA_DIGITS(endIdx)} পর্যন্ত, মোট ${TO_BANGLA_DIGITS(TOTAL_ARCHIVE_ENTRIES)} এন্ট্রি (পৃষ্ঠা ${TO_BANGLA_DIGITS(safePage)} / ${TO_BANGLA_DIGITS(TOTAL_ARCHIVE_PAGES)})`)
                : (isFiltered
                    ? `Showing ${startIdx} to ${endIdx} of ${filteredNotices.length} entries (Page ${safePage} / ${totalPages})`
                    : `Showing ${startIdx} to ${endIdx} of ${TOTAL_ARCHIVE_ENTRIES} entries (Page ${safePage} / ${TOTAL_ARCHIVE_PAGES})`)}
            </span>

            {/* Mobile compact pagination */}
            <div className="flex lg:hidden items-center justify-between w-full gap-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`min-h-11 px-4 rounded border font-label text-label-md ${
                  safePage === 1
                    ? 'border-border bg-surface-muted text-on-surface-muted cursor-not-allowed'
                    : 'border-border-strong bg-surface text-primary-dark'
                }`}
              >
                {lang === 'bn' ? 'পূর্ববর্তী' : 'Previous'}
              </button>
              <span className="font-label text-label-md text-on-surface tabular-nums">
                {lang === 'bn'
                  ? `পৃষ্ঠা ${TO_BANGLA_DIGITS(safePage)} / ${TO_BANGLA_DIGITS(isFiltered ? totalPages : TOTAL_ARCHIVE_PAGES)}`
                  : `Page ${safePage} / ${isFiltered ? totalPages : TOTAL_ARCHIVE_PAGES}`}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className={`min-h-11 px-4 rounded border font-label text-label-md ${
                  safePage >= totalPages
                    ? 'border-border bg-surface-muted text-on-surface-muted cursor-not-allowed'
                    : 'border-border-strong bg-surface text-primary-dark'
                }`}
              >
                {lang === 'bn' ? 'পরবর্তী' : 'Next'}
              </button>
            </div>

            {/* Desktop numbered pagination */}
            <div className="hidden lg:flex items-center gap-1">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded border font-label text-label-md ${
                  safePage === 1
                    ? 'border-border bg-surface-muted text-on-surface-muted cursor-not-allowed'
                    : 'border-border-strong bg-surface text-primary-dark hover:bg-primary-light'
                }`}
              >
                <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'bn' ? 'পূর্ববর্তী' : 'Previous'}</span>
              </button>

              {Array.from({ length: Math.min(totalPages, 3) }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  aria-current={safePage === page ? 'page' : undefined}
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-11 min-h-11 px-3 py-2 rounded font-label text-label-md tabular-nums ${
                    safePage === page
                      ? 'bg-primary text-on-primary'
                      : 'border border-border bg-surface text-on-surface hover:bg-primary-light'
                  }`}
                >
                  {lang === 'bn' ? TO_BANGLA_DIGITS(page) : page}
                </button>
              ))}

              {!isFiltered && (
                <>
                  <span className="px-2 text-on-surface-muted">...</span>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage(totalPages);
                      showToast(lang === 'bn'
                        ? 'আর্কাইভের শেষের দিকের নোটিশসমূহ প্রদর্শিত হচ্ছে।'
                        : 'Showing notices from the end of the archive.');
                    }}
                    className="min-w-11 min-h-11 px-3 py-2 rounded border border-border bg-surface text-on-surface hover:bg-primary-light font-label text-label-md tabular-nums"
                  >
                    {lang === 'bn' ? TO_BANGLA_DIGITS(TOTAL_ARCHIVE_PAGES) : TOTAL_ARCHIVE_PAGES}
                  </button>
                </>
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className={`inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded border font-label text-label-md ${
                  safePage >= totalPages
                    ? 'border-border bg-surface-muted text-on-surface-muted cursor-not-allowed'
                    : 'border-border-strong bg-surface text-primary-dark hover:bg-primary-light'
                }`}
              >
                <span>{lang === 'bn' ? 'পরবর্তী' : 'Next'}</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </section>

        {/* H. Document & Notice Help Section */}
        <section className="hidden lg:flex bg-surface border border-border rounded-lg p-gutter-lg items-start gap-gutter-md">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary-light text-primary-dark shrink-0">
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
              {lang === 'bn'
                ? 'নোটিশ ও ডকুমেন্ট ডাউনলোড সংক্রান্ত নির্দেশিকা'
                : 'How to Access Notices & Documents'}
            </h2>
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-on-surface-muted max-w-prose"
            >
              {lang === 'bn'
                ? 'সংযুক্ত পিডিএফ ফাইলসমূহ দেখতে আধুনিক ওয়েব ব্রাউজার অথবা অ্যাডোবি অ্যাক্রোব্যাট রিডার ব্যবহার করুন। পুরাতন আর্কাইভকৃত নোটিশ খুঁজতে উপরের সার্চ ও তারিখ ফিল্টার ব্যবহার করুন।'
                : 'Use a modern web browser or Adobe Acrobat Reader to view attached PDF files. Use the search and date filters above to find archived notices.'}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
