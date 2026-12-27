import { Suspense } from 'react';
import type { Metadata } from 'next';
import { NoticeBoardView } from '@/components/notice-board-view';

export const metadata: Metadata = {
  title: 'নোটিশ বোর্ড | বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
  description:
    'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)-এর সকল সরকারি বিজ্ঞপ্তি, অফিস আদেশ, নিয়োগ সংক্রান্ত তথ্য ও পরিপত্র।',
};

export default function NoticesPage() {
  return (
    <Suspense
      fallback={
        <main className="max-w-7xl mx-auto px-page-margin-mobile lg:px-gutter-lg py-gutter-xl">
          <div className="h-8 w-64 rounded bg-surface-muted animate-pulse mb-4" />
          <div className="h-48 w-full rounded-lg bg-surface border border-border animate-pulse" />
        </main>
      }
    >
      <NoticeBoardView />
    </Suspense>
  );
}
