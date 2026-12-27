import type { Metadata } from 'next';
import { Inter, Noto_Serif_Bengali, Atkinson_Hyperlegible } from 'next/font/google';
import './globals.css';
import { PortalProvider } from '@/components/portal-context';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { AccessibilityPanel } from '@/components/accessibility-panel';
import { CitizenGuidance } from '@/components/citizen-guidance';
import { PortalModals } from '@/components/portal-modals';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif-bengali',
  display: 'swap',
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'হোম | বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
  description:
    'সাশ্রয়ী ব্রডব্যান্ড ইন্টারনেট, টেলিফোন, অনলাইন বিল, সরকারি নোটিশ এবং নাগরিক সেবা — বিটিসিএল।',
  openGraph: {
    title: 'হোম | বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    description:
      'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)-এর নাগরিক পোর্টাল ও নোটিশ বোর্ড।',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'হোম | বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    description:
      'সাশ্রয়ী ব্রডব্যান্ড ইন্টারনেট, অনলাইন বিল পরিশোধ, সরকারি নোটিশ ও নাগরিক সেবা।',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn"
      className={`${inter.variable} ${notoSerifBengali.variable} ${atkinson.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var l=localStorage.getItem('btcl_language');if(l==='bn'||l==='en'){document.documentElement.lang=l;}}catch(e){}})();",
          }}
        />
      </head>
      <body className="bg-background text-on-background min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <PortalProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] bg-primary text-on-primary px-4 py-2 rounded font-label text-label-md focus:ring-2 focus:ring-focus-ring"
          >
            <span className="block [html[lang='bn']_&]:hidden" suppressHydrationWarning>Skip to main content</span>
            <span className="hidden [html[lang='bn']_&]:block">মূল বিষয়বস্তুতে যান</span>
          </a>
          <SiteHeader />
          <div className="flex-1 flex flex-col">{children}</div>
          <SiteFooter />
          <AccessibilityPanel />
          <CitizenGuidance />
          <PortalModals />
        </PortalProvider>
      </body>
    </html>
  );
}
