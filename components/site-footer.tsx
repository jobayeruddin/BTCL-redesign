'use client';

import React from 'react';
import Link from 'next/link';
import { Share2 } from 'lucide-react';
import { usePortal } from '@/components/portal-context';

export function SiteFooter() {
  const { lang, setA11yPanelOpen, showToast } = usePortal();

  const handleExternalNotice = (label: string) => {
    showToast(lang === 'bn'
      ? `${label} — অফিসিয়াল তথ্য পোর্টাল নির্দেশিকা দেখুন।`
      : `${label} — Open the official information portal.`);
  };

  const externalLinks = {
    ptDivision: lang === 'bn' ? 'ডাক ও টেলিযোগাযোগ বিভাগ' : 'Posts & Telecommunications Division',
    teletalk: lang === 'bn' ? 'টেলিটক বাংলাদেশ লিমিটেড' : 'Teletalk Bangladesh Limited',
    submarine: lang === 'bn' ? 'বাংলাদেশ সাবমেরিন ক্যাবলস পিএলসি' : 'Bangladesh Submarine Cables PLC',
    myGov: lang === 'bn' ? 'myGov কেন্দ্রীয় ই-সেবা' : 'myGov Central e-Services',
    privacy: lang === 'bn' ? 'গোপনীয়তা ও শর্তাবলি' : 'Privacy & Terms',
    facebook: lang === 'bn' ? 'বিটিসিএল অফিসিয়াল ফেসবুক' : 'BTCL Official Facebook',
  };

  return (
    <footer className="bg-surface border-t border-border mt-auto no-print">
      {/* Desktop Institutional Footer */}
      <div className="hidden lg:grid max-w-7xl mx-auto px-gutter-lg py-section grid-cols-12 gap-gutter-xl">
        <div className="col-span-4 flex flex-col gap-gutter-sm">
          <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
            {lang === 'bn'
              ? 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)'
              : 'Bangladesh Telecommunications Company Limited (BTCL)'}
          </span>
          <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
            {lang === 'bn'
              ? 'ডাক ও টেলিযোগাযোগ বিভাগ, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার। এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়।'
              : 'Under the Ministry of Posts and Telecommunications, Government of Bangladesh. Information published here is updated by the concerned departments.'}
          </p>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">
            {lang === 'bn' ? 'গুরুত্বপূর্ণ লিংক' : 'Important Links'}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-muted">
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice(externalLinks.ptDivision)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'ডাক ও টেলিযোগাযোগ বিভাগ' : 'Posts & Telecommunications Division'}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice(externalLinks.teletalk)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'টেলিটক বাংলাদেশ লিমিটেড' : 'Teletalk Bangladesh Limited'}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice(externalLinks.submarine)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'বাংলাদেশ সাবমেরিন ক্যাবলস পিএলসি' : 'Bangladesh Submarine Cables PLC'}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice(externalLinks.myGov)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'myGov কেন্দ্রীয় ই-সেবা' : 'myGov Central e-Services'}
              </button>
            </li>
          </ul>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">
            {lang === 'bn' ? 'নীতিমালা ও সহায়তা' : 'Policies & Support'}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-muted">
            <li>
              <Link
                href="/#quick-services"
                className="hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'সেবা প্রদান প্রতিশ্রুতি' : 'Service Commitment'}
              </Link>
            </li>
            <li>
              <Link
                href="/notices"
                className="hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'তথ্য অধিকার' : 'Right to Information'}
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setA11yPanelOpen(true)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'অ্যাক্সেসিবিলিটি বিবৃতি' : 'Accessibility Statement'}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice(externalLinks.privacy)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                {lang === 'bn' ? 'গোপনীয়তা ও শর্তাবলি' : 'Privacy & Terms'}
              </button>
            </li>
          </ul>
        </div>

        <div className="col-span-2 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">
            {lang === 'bn' ? 'সামাজিক যোগাযোগ' : 'Social Media'}
          </h3>
          <button
            type="button"
            onClick={() => handleExternalNotice(externalLinks.facebook)}
            className="inline-flex items-center gap-gutter-xs min-h-11 text-primary-dark font-label text-label-md hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'bn' ? 'অফিসিয়াল ফেসবুক' : 'Official Facebook'}</span>
          </button>
        </div>
      </div>

      <div className="hidden lg:block border-t border-border bg-background py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex items-center justify-between text-on-surface-muted font-label text-label-sm">
          <span>{lang === 'bn' ? '© ২০২৬ বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)' : '© 2026 Bangladesh Telecommunications Company Limited (BTCL)'}</span>
          <span>{lang === 'bn' ? 'পরিকল্পনা ও বাস্তবায়ন: বিটিসিএল ডিজিটাল পোর্টাল' : 'Designed and implemented: BTCL Digital Portal'}</span>
        </div>
      </div>

      {/* Mobile Compact Footer */}
      <div className="lg:hidden px-page-margin-mobile pt-gutter-lg pb-24 flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-1">
          <span className="font-title text-label-lg text-on-surface">
            {lang === 'bn'
              ? 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)'
              : 'Bangladesh Telecommunications Company Limited (BTCL)'}
          </span>
          <span className="font-body text-label-sm text-on-surface-muted">
            {lang === 'bn'
              ? 'ডাক ও টেলিযোগাযোগ বিভাগ, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার'
              : 'Posts and Telecommunications Division, Government of Bangladesh'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-gutter-sm font-body text-label-md text-on-surface-muted">
          <Link href="/#quick-services" className="py-1 hover:text-primary-dark">
            {lang === 'bn' ? 'সেবা প্রদান প্রতিশ্রুতি' : 'Service Commitment'}
          </Link>
          <Link href="/notices" className="py-1 hover:text-primary-dark">
            {lang === 'bn' ? 'তথ্য অধিকার' : 'Right to Information'}
          </Link>
          <button
            type="button"
            onClick={() => setA11yPanelOpen(true)}
            className="py-1 text-left hover:text-primary-dark"
          >
            {lang === 'bn' ? 'অ্যাক্সেসিবিলিটি' : 'Accessibility'}
          </button>
          <button
            type="button"
            onClick={() => handleExternalNotice(externalLinks.privacy)}
            className="py-1 text-left hover:text-primary-dark"
          >
            {lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}
          </button>
        </div>
        <div className="border-t border-border pt-gutter-sm font-label text-label-sm text-on-surface-muted">
          {lang === 'bn' ? '© ২০২৬ বিটিসিএল সর্বস্বত্ব সংরক্ষিত' : '© 2026 BTCL All rights reserved'}
        </div>
      </div>
    </footer>
  );
}
