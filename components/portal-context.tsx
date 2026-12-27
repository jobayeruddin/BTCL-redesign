'use client';

import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  HOME_TOUR_STEPS,
  HOME_WALKTHROUGHS,
  NOTICE_TOUR_STEPS,
  NOTICE_WALKTHROUGHS,
  type GuideStep,
  type NoticeItem,
  type ServiceItem,
} from '@/lib/portal-data';

export type PortalLanguage = 'bn' | 'en';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const DOCUMENT_META: Record<
  PortalLanguage,
  {
    homeTitle: string;
    noticesTitle: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  }
> = {
  bn: {
    homeTitle: 'হোম | বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    noticesTitle: 'নোটিশ বোর্ড | বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    description:
      'সাশ্রয়ী ব্রডব্যান্ড ইন্টারনেট, টেলিফোন, অনলাইন বিল, সরকারি নোটিশ এবং নাগরিক সেবা — বিটিসিএল।',
    ogTitle: 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    ogDescription:
      'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)-এর নাগরিক পোর্টাল ও নোটিশ বোর্ড।',
    twitterTitle: 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    twitterDescription:
      'সাশ্রয়ী ব্রডব্যান্ড ইন্টারনেট, অনলাইন বিল পরিশোধ, সরকারি নোটিশ ও নাগরিক সেবা।',
  },
  en: {
    homeTitle: 'Home | Bangladesh Telecommunications Company Limited (BTCL)',
    noticesTitle: 'Notice Board | Bangladesh Telecommunications Company Limited (BTCL)',
    description:
      'Affordable broadband internet, telephone, online bill payment, official notices, and citizen services from BTCL.',
    ogTitle: 'Bangladesh Telecommunications Company Limited (BTCL)',
    ogDescription:
      'Citizen portal and notice board of Bangladesh Telecommunications Company Limited (BTCL).',
    twitterTitle: 'Bangladesh Telecommunications Company Limited (BTCL)',
    twitterDescription:
      'Affordable broadband internet, online bill payment, official notices, and citizen services.',
  },
};

function applyDocumentLanguage(lang: PortalLanguage, pathname: string) {
  if (typeof document === 'undefined') return;
  const isNotices = pathname.startsWith('/notices');
  const meta = DOCUMENT_META[lang];
  document.documentElement.lang = lang;
  document.title = isNotices ? meta.noticesTitle : meta.homeTitle;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.ogTitle);
  setMeta('meta[property="og:description"]', meta.ogDescription);
  setMeta('meta[name="twitter:title"]', meta.twitterTitle);
  setMeta('meta[name="twitter:description"]', meta.twitterDescription);
}

export type A11yClassKey =
  | 'a11y-high-contrast'
  | 'a11y-monochrome'
  | 'a11y-dark'
  | 'a11y-highlight-links'
  | 'a11y-highlight-headings'
  | 'a11y-large-cursor'
  | 'a11y-reduce-motion'
  | 'a11y-remove-distractions'
  | 'a11y-line-spacing'
  | 'a11y-letter-spacing'
  | 'a11y-word-spacing'
  | 'a11y-left-align'
  | 'a11y-dyslexia-font'
  | 'a11y-para-spacing';

const SCALE_CLASSES = ['a11y-scale-sm', 'a11y-scale-lg', 'a11y-scale-xl', 'a11y-scale-2xl'] as const;

export const SCALE_LABELS: Record<number, string> = {
  [-1]: '90%',
  0: '100%',
  1: '110%',
  2: '120%',
  3: '135%',
};

export type ActiveModalState =
  | { type: 'notice'; notice: NoticeItem }
  | { type: 'seatplan' }
  | { type: 'service'; service: ServiceItem }
  | { type: 'complaint' }
  | { type: 'offices' }
  | { type: 'mybtcl' }
  | { type: 'about' }
  | null;

interface PortalContextValue {
  // Language
  lang: PortalLanguage;
  setLang: (lang: PortalLanguage) => void;
  // Accessibility
  a11yPanelOpen: boolean;
  setA11yPanelOpen: (open: boolean) => void;
  activeA11yClasses: Record<string, boolean>;
  toggleA11yClass: (cls: A11yClassKey) => void;
  scaleStep: number;
  adjustTextScale: (delta: number) => void;
  easyRead: boolean;
  toggleEasyRead: () => void;
  readingGuide: boolean;
  toggleReadingGuide: () => void;
  resetAllA11y: () => void;
  // Read Aloud
  readAloudOpen: boolean;
  setReadAloudOpen: (open: boolean) => void;
  readAloudLang: 'bn-BD' | 'en-US';
  readAloudSpeed: number;
  setReadAloudSpeed: (speed: number) => void;
  readAloudProgress: number;
  readAloudStatus: string;
  readAloudPlay: () => void;
  readAloudPause: () => void;
  readAloudResume: () => void;
  readAloudStop: () => void;
  // Guidance & Tour
  helpOpen: boolean;
  setHelpOpen: (open: boolean) => void;
  welcomeOpen: boolean;
  setWelcomeOpen: (open: boolean) => void;
  tourActive: boolean;
  tourSteps: GuideStep[];
  tourIndex: number;
  startTour: () => void;
  startWalkthrough: (key: string) => void;
  stepTour: (delta: number) => void;
  closeTour: () => void;
  // Feature Announcements
  homeAnnouncementDismissed: boolean;
  dismissHomeAnnouncement: () => void;
  noticeAnnouncementDismissed: boolean;
  dismissNoticeAnnouncement: () => void;
  // Modals & Toast
  modal: ActiveModalState;
  openModal: (modal: ActiveModalState) => void;
  closeModal: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<PortalLanguage>('bn');
  const readAloudLang = lang === 'bn' ? 'bn-BD' : 'en-US';

  // Accessibility states
  const [a11yPanelOpen, setA11yPanelOpen] = useState(false);
  const [activeA11yClasses, setActiveA11yClasses] = useState<Record<string, boolean>>({});
  const [scaleStep, setScaleStep] = useState(0);
  const [easyRead, setEasyRead] = useState(false);
  const [readingGuide, setReadingGuide] = useState(false);

  // Read Aloud states
  const [readAloudOpen, setReadAloudOpen] = useState(false);
  const [readAloudSpeed, setReadAloudSpeed] = useState(1);
  const [readAloudProgress, setReadAloudProgress] = useState(0);
  const [readAloudStatus, setReadAloudStatus] = useState(
    'পড়ার জন্য প্রস্তুত'
  );
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Guidance & Tour states
  const [helpOpen, setHelpOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [tourActiveState, setTourActiveState] = useState(false);
  const [tourPathname, setTourPathname] = useState<string>('');
  const [tourSteps, setTourSteps] = useState<GuideStep[]>([]);
  const [tourIndex, setTourIndex] = useState(0);
  const highlightedElRef = useRef<Element | null>(null);
  const tourActive = tourActiveState && tourPathname === pathname;

  // Dismissible announcements
  const [homeAnnouncementDismissed, setHomeAnnouncementDismissed] = useState(false);
  const [noticeAnnouncementDismissed, setNoticeAnnouncementDismissed] = useState(false);

  // Modals & toast
  const [modal, setModal] = useState<ActiveModalState>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load persisted language and dismissal flags before first paint
  useIsomorphicLayoutEffect(() => {
    try {
      if (localStorage.getItem('btcl_home_feature_dismissed') === '1') {
        setHomeAnnouncementDismissed(true);
      }
      if (localStorage.getItem('btcl_notice_feature_dismissed') === '1') {
        setNoticeAnnouncementDismissed(true);
      }
      const savedLang = localStorage.getItem('btcl_language');
      if (savedLang === 'bn' || savedLang === 'en') {
        setLangState(savedLang);
        setReadAloudStatus(
          savedLang === 'bn'
            ? 'পড়ার জন্য প্রস্তুত'
            : 'Ready to read main content or selected text'
        );
        applyDocumentLanguage(savedLang, pathname);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Keep document language and metadata in sync with the active language and route
  useIsomorphicLayoutEffect(() => {
    applyDocumentLanguage(lang, pathname);
  }, [lang, pathname]);

  const setLang = useCallback((next: PortalLanguage) => {
    setLangState(next);
    setReadAloudStatus(next === 'bn'
      ? 'পড়ার জন্য প্রস্তুত'
      : 'Ready to read main content or selected text');
    applyDocumentLanguage(next, pathname);
    try {
      localStorage.setItem('btcl_language', next);
    } catch {
      // ignore storage errors
    }
  }, [pathname]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  // Sync a11y classes to <html>
  const toggleA11yClass = useCallback((cls: A11yClassKey) => {
    setActiveA11yClasses((prev) => {
      const next = !prev[cls];
      document.documentElement.classList.toggle(cls, next);
      return { ...prev, [cls]: next };
    });
  }, []);

  const adjustTextScale = useCallback((delta: number) => {
    setScaleStep((prev) => {
      const next = delta === 0 ? 0 : Math.max(-1, Math.min(3, prev + delta));
      const root = document.documentElement;
      SCALE_CLASSES.forEach((c) => root.classList.remove(c));
      if (next === -1) root.classList.add('a11y-scale-sm');
      if (next === 1) root.classList.add('a11y-scale-lg');
      if (next === 2) root.classList.add('a11y-scale-xl');
      if (next === 3) root.classList.add('a11y-scale-2xl');
      return next;
    });
  }, []);

  const toggleEasyRead = useCallback(() => {
    setEasyRead((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('a11y-easy-read', next);
      return next;
    });
  }, []);

  const toggleReadingGuide = useCallback(() => {
    setReadingGuide((prev) => !prev);
  }, []);

  const clearReadAloudTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const readAloudStop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearReadAloudTimer();
    setReadAloudProgress(0);
    setReadAloudStatus(lang === 'bn'
      ? 'পড়ার জন্য প্রস্তুত'
      : 'Ready to read main content or selected text');
  }, [clearReadAloudTimer, lang]);

  const readAloudPlay = useCallback(() => {
    const selected =
      typeof window !== 'undefined' && window.getSelection
        ? window.getSelection()?.toString().trim() ?? ''
        : '';
    const mainEl = document.getElementById('main-content');
    const text = selected || (mainEl ? mainEl.innerText.slice(0, 1200) : '');

    if (typeof window !== 'undefined' && 'speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = readAloudLang;
      utter.rate = readAloudSpeed;
      utter.onend = () => {
        clearReadAloudTimer();
        setReadAloudProgress(100);
        setReadAloudStatus(lang === 'bn' ? 'পড়া সম্পন্ন হয়েছে' : 'Completed');
      };
      utter.onerror = () => {
        clearReadAloudTimer();
        setReadAloudStatus(lang === 'bn' ? 'পড়া বন্ধ হয়েছে' : 'Playback unavailable');
      };
      window.speechSynthesis.speak(utter);
    }

    clearReadAloudTimer();
    setReadAloudProgress(10);
    setReadAloudStatus(
      lang === 'bn'
        ? (selected ? 'নির্বাচিত অংশ পড়া হচ্ছে' : 'মূল বিষয়বস্তু পড়া হচ্ছে')
        : (selected ? 'Reading selection...' : 'Reading main content...')
    );
    let p = 10;
    timerRef.current = setInterval(() => {
      p = Math.min(95, p + 5);
      setReadAloudProgress(p);
    }, 600);
  }, [clearReadAloudTimer, lang, readAloudLang, readAloudSpeed]);

  const readAloudPause = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
    clearReadAloudTimer();
    setReadAloudStatus(lang === 'bn' ? 'বিরতি' : 'Paused');
  }, [clearReadAloudTimer, lang]);

  const readAloudResume = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
    setReadAloudStatus(lang === 'bn' ? 'পুনরায় পড়া হচ্ছে' : 'Resumed');
  }, [lang]);

  const resetAllA11y = useCallback(() => {
    const root = document.documentElement;
    const keys: string[] = [
      'a11y-high-contrast',
      'a11y-monochrome',
      'a11y-dark',
      'a11y-highlight-links',
      'a11y-highlight-headings',
      'a11y-large-cursor',
      'a11y-reduce-motion',
      'a11y-remove-distractions',
      'a11y-line-spacing',
      'a11y-letter-spacing',
      'a11y-word-spacing',
      'a11y-left-align',
      'a11y-dyslexia-font',
      'a11y-para-spacing',
      'a11y-easy-read',
      ...SCALE_CLASSES,
    ];
    keys.forEach((c) => root.classList.remove(c));
    setActiveA11yClasses({});
    setScaleStep(0);
    setEasyRead(false);
    setReadingGuide(false);
    readAloudStop();
    showToast(lang === 'bn' ? 'সকল অ্যাক্সেসিবিলিটি সেটিংস রিসেট করা হয়েছে' : 'All accessibility settings reset');
  }, [lang, readAloudStop, showToast]);

  // Guided Tour Highlight management
  const clearHighlight = useCallback(() => {
    if (highlightedElRef.current) {
      highlightedElRef.current.classList.remove('btcl-guide-highlight');
      highlightedElRef.current = null;
    }
  }, []);

  const applyHighlightForStep = useCallback(
    (step: GuideStep | undefined) => {
      clearHighlight();
      if (!step) return;
      const el = document.querySelector(step.selector);
      if (el) {
        highlightedElRef.current = el;
        el.classList.add('btcl-guide-highlight');
        const reduce = document.documentElement.classList.contains('a11y-reduce-motion');
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    },
    [clearHighlight]
  );

  const startTour = useCallback(() => {
    const steps = pathname.startsWith('/notices') ? NOTICE_TOUR_STEPS : HOME_TOUR_STEPS;
    setTourSteps(steps);
    setTourIndex(0);
    setTourPathname(pathname);
    setTourActiveState(true);
    setWelcomeOpen(false);
    setHelpOpen(false);
    setTimeout(() => applyHighlightForStep(steps[0]), 60);
  }, [pathname, applyHighlightForStep]);

  const startWalkthrough = useCallback(
    (key: string) => {
      const map = pathname.startsWith('/notices') ? NOTICE_WALKTHROUGHS : HOME_WALKTHROUGHS;
      const steps =
        map[key] || (pathname.startsWith('/notices') ? NOTICE_TOUR_STEPS : HOME_TOUR_STEPS);
      setTourSteps(steps);
      setTourIndex(0);
      setTourPathname(pathname);
      setTourActiveState(true);
      setWelcomeOpen(false);
      setHelpOpen(false);
      setTimeout(() => applyHighlightForStep(steps[0]), 60);
    },
    [pathname, applyHighlightForStep]
  );

  const closeTour = useCallback(() => {
    clearHighlight();
    setTourActiveState(false);
  }, [clearHighlight]);

  const stepTour = useCallback(
    (delta: number) => {
      setTourIndex((prev) => {
        const next = prev + delta;
        if (next >= tourSteps.length) {
          clearHighlight();
          setTourActiveState(false);
          return 0;
        }
        const clamped = Math.max(0, next);
        setTimeout(() => applyHighlightForStep(tourSteps[clamped]), 30);
        return clamped;
      });
    },
    [tourSteps, clearHighlight, applyHighlightForStep]
  );

  // Clear DOM highlight automatically when switching route
  useEffect(() => {
    clearHighlight();
  }, [pathname, clearHighlight]);

  // Global Escape key handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (modal) setModal(null);
        else if (a11yPanelOpen) setA11yPanelOpen(false);
        else if (helpOpen) setHelpOpen(false);
        else if (welcomeOpen) setWelcomeOpen(false);
        else if (tourActive) closeTour();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modal, a11yPanelOpen, helpOpen, welcomeOpen, tourActive, closeTour]);

  // Cleanup speechSynthesis & timers on unmount
  useEffect(() => {
    return () => {
      clearReadAloudTimer();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [clearReadAloudTimer]);

  const dismissHomeAnnouncement = useCallback(() => {
    setHomeAnnouncementDismissed(true);
    try {
      localStorage.setItem('btcl_home_feature_dismissed', '1');
    } catch {
      // ignore
    }
  }, []);

  const dismissNoticeAnnouncement = useCallback(() => {
    setNoticeAnnouncementDismissed(true);
    try {
      localStorage.setItem('btcl_notice_feature_dismissed', '1');
    } catch {
      // ignore
    }
  }, []);

  const openModal = useCallback((m: ActiveModalState) => setModal(m), []);
  const closeModal = useCallback(() => setModal(null), []);

  return (
    <PortalContext.Provider
      value={{
        lang,
        setLang,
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
        resetAllA11y,
        readAloudOpen,
        setReadAloudOpen,
        readAloudLang,
        readAloudSpeed,
        setReadAloudSpeed,
        readAloudProgress,
        readAloudStatus,
        readAloudPlay,
        readAloudPause,
        readAloudResume,
        readAloudStop,
        helpOpen,
        setHelpOpen,
        welcomeOpen,
        setWelcomeOpen,
        tourActive,
        tourSteps,
        tourIndex,
        startTour,
        startWalkthrough,
        stepTour,
        closeTour,
        homeAnnouncementDismissed,
        dismissHomeAnnouncement,
        noticeAnnouncementDismissed,
        dismissNoticeAnnouncement,
        modal,
        openModal,
        closeModal,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used within PortalProvider');
  return ctx;
}
