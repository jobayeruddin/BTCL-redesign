'use client';

import React from 'react';
import Link from 'next/link';
import { Share2 } from 'lucide-react';
import { usePortal } from '@/components/portal-context';

export function SiteFooter() {
  const { setA11yPanelOpen, showToast } = usePortal();

  const handleExternalNotice = (label: string) => {
    showToast(`${label} — অফিসিয়াল তথ্য পোর্টাল নির্দেশিকা দেখুন।`);
  };

  return (
    <footer className="bg-surface border-t border-border mt-auto no-print">
      {/* Desktop Institutional Footer */}
      <div className="hidden lg:grid max-w-7xl mx-auto px-gutter-lg py-section grid-cols-12 gap-gutter-xl">
        <div className="col-span-4 flex flex-col gap-gutter-sm">
          <span data-design-text-token="title-md" className="font-title text-title-md text-on-surface">
            বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)
          </span>
          <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
            ডাক ও টেলিযোগাযোগ বিভাগ, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার। এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়।
          </p>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">
            গুরুত্বপূর্ণ লিংক
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-muted">
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice('ডাক ও টেলিযোগাযোগ বিভাগ')}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                ডাক ও টেলিযোগাযোগ বিভাগ
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice('টেলিটক বাংলাদেশ লিমিটেড')}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                টেলিটক বাংলাদেশ লিমিটেড
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice('বাংলাদেশ সাবমেরিন ক্যাবলস পিএলসি')}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                বাংলাদেশ সাবমেরিন ক্যাবলস পিএলসি
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice('myGov কেন্দ্রীয় ই-সেবা')}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                myGov কেন্দ্রীয় ই-সেবা
              </button>
            </li>
          </ul>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">
            নীতিমালা ও সহায়তা
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-muted">
            <li>
              <Link
                href="/#quick-services"
                className="hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                সেবা প্রদান প্রতিশ্রুতি
              </Link>
            </li>
            <li>
              <Link
                href="/notices"
                className="hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                তথ্য অধিকার
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setA11yPanelOpen(true)}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                Accessibility Statement
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleExternalNotice('Privacy & Terms')}
                className="text-left hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                Privacy &amp; Terms
              </button>
            </li>
          </ul>
        </div>

        <div className="col-span-2 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">
            সামাজিক যোগাযোগ
          </h3>
          <button
            type="button"
            onClick={() => handleExternalNotice('BTCL Official Facebook')}
            className="inline-flex items-center gap-gutter-xs min-h-11 text-primary-dark font-label text-label-md hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Official Facebook</span>
          </button>
        </div>
      </div>

      <div className="hidden lg:block border-t border-border bg-background py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex items-center justify-between text-on-surface-muted font-label text-label-sm">
          <span>© ২০২৬ বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)</span>
          <span>পরিকল্পনা ও বাস্তবায়ন: বিটিসিএল ডিজিটাল পোর্টাল</span>
        </div>
      </div>

      {/* Mobile Compact Footer */}
      <div className="lg:hidden px-page-margin-mobile pt-gutter-lg pb-24 flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-1">
          <span className="font-title text-label-lg text-on-surface">
            বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)
          </span>
          <span className="font-body text-label-sm text-on-surface-muted">
            ডাক ও টেলিযোগাযোগ বিভাগ, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
          </span>
        </div>
        <div className="grid grid-cols-2 gap-gutter-sm font-body text-label-md text-on-surface-muted">
          <Link href="/#quick-services" className="py-1 hover:text-primary-dark">
            সেবা প্রদান প্রতিশ্রুতি
          </Link>
          <Link href="/notices" className="py-1 hover:text-primary-dark">
            তথ্য অধিকার
          </Link>
          <button
            type="button"
            onClick={() => setA11yPanelOpen(true)}
            className="py-1 text-left hover:text-primary-dark"
          >
            Accessibility
          </button>
          <button
            type="button"
            onClick={() => handleExternalNotice('Privacy Policy')}
            className="py-1 text-left hover:text-primary-dark"
          >
            Privacy Policy
          </button>
        </div>
        <div className="border-t border-border pt-gutter-sm font-label text-label-sm text-on-surface-muted">
          © ২০২৬ বিটিসিএল • সর্বস্বত্ব সংরক্ষিত
        </div>
      </div>
    </footer>
  );
}
