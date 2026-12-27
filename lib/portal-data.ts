export type NoticeCategory = 'সাধারণ' | 'বিভিন্ন আদেশ' | 'অফিস আদেশ';


export const noticeCategoryLabel = (
  category: NoticeCategory,
  lang: 'bn' | 'en'
): string => {
  if (lang === 'bn') return category;
  switch (category) {
    case 'সাধারণ':
      return 'General';
    case 'বিভিন্ন আদেশ':
      return 'Office Order';
    case 'অফিস আদেশ':
      return 'Posting';
  }
};

export interface NoticeItem {
  id: string;
  titleBn: string;
  titleEn: string;
  category: NoticeCategory;
    dateBn: string;
  isoDate: string;
  hasPdf: boolean;
  pdfFileName?: string;
  referenceNo: string;
  issuedBy: string;
  issuedByEn?: string;
  summaryBn: string;
  summaryEn: string;
  easyStepsBn: string[];
  easyStepsEn: string[];
  isUrgent?: boolean;
  showOnHome?: boolean;
}

export interface ServiceItem {
  id: string;
  group: 'quick' | 'popular';
  iconName:
    | 'router'
    | 'call'
    | 'payments'
    | 'support_agent'
    | 'language'
    | 'assignment'
    | 'lan'
    | 'dns'
    | 'fact_check'
    | 'policy';
  titleBn: string;
  titleEn: string;
  subtitleBn?: string;
  subtitleEn?: string;
  descriptionBn: string;
  descriptionEn: string;
  ctaLabelBn: string;
  ctaLabelEn: string;
  href: string;
  easySummaryBn: string;
  easySummaryEn: string;
  requirementsBn: string[];
  requirementsEn: string[];
  channelsBn: string;
  channelsEn: string;
}

export interface GuidedActionItem {
  id: string;
  iconName: 'wifi' | 'payments' | 'report_problem' | 'campaign' | 'support_agent';
  titleBn: string;
  titleEn: string;
  target: 'internet' | 'bill' | 'complaint' | 'notices' | 'support';
}

export interface GuideStep {
  selector: string;
  title: { bn: string; en: string };
  body: { bn: string; en: string };
  easy: { bn: string; en: string };
}

export const TOTAL_ARCHIVE_ENTRIES = 152;
export const TOTAL_ARCHIVE_PAGES = 16;

export const TO_BANGLA_DIGITS = (input: string | number): string => {
  const map: Record<string, string> = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };
  return String(input).replace(/[0-9]/g, (d) => map[d] ?? d);
};

export const TO_ENGLISH_DIGITS = (input: string | number): string => {
  const map: Record<string, string> = {
    '০': '0',
    '১': '1',
    '২': '2',
    '৩': '3',
    '৪': '4',
    '৫': '5',
    '৬': '6',
    '৭': '7',
    '৮': '8',
    '৯': '9',
  };
  return String(input).replace(/[০-৯]/g, (d) => map[d] ?? d);
};

export const URGENT_NOTICE: NoticeItem = {
  id: 'seatplan-2026',
  titleBn:
    'বিটিসিএল-এর ৭ম গ্রেডভুক্ত সহকারী ব্যবস্থাপক (কারিগরি) পদে সরাসরি জনবল নিয়োগের লক্ষ্যে আগামী ১৮/১২/২০২৬ খ্রি. তারিখ অনুষ্ঠিতব্য লিখিত পরীক্ষার সীটপ্ল্যান প্রকাশ করা হয়েছে।',
  titleEn:
    'Written Exam Seat Plan — Assistant Manager (Technical), Grade 7 Direct Recruitment (18 December 2026)',
  category: 'সাধারণ',
  dateBn: '১৮-১২-২০২৬',
  isoDate: '2026-12-18',
  hasPdf: true,
  pdfFileName: 'BTCL-Assistant-Manager-Technical-Seat-Plan-2026.pdf',
  referenceNo: '১৪.৩৩.০০০০.৩১১.১১.০৪২.২৬-৯১৮',
  issuedBy: 'ব্যবস্থাপনা ও প্রশাসন বিভাগ, বিটিসিএল প্রধান কার্যালয়, ঢাকা',
  issuedByEn: 'Management & Administration Division, BTCL Head Office, Dhaka',
  summaryBn:
    'আগামী ১৮ ডিসেম্বর ২০২৬ তারিখে অনুষ্ঠিতব্য সহকারী ব্যবস্থাপক (কারিগরি) পদের লিখিত পরীক্ষার কেন্দ্র ও আসন বিন্যাস প্রকাশ করা হয়েছে। পরীক্ষার্থীদের প্রবেশপত্র ও জাতীয় পরিচয়পত্রসহ সকাল ৯:০০ ঘটিকার মধ্যে কেন্দ্রে উপস্থিত থাকার অনুরোধ করা হলো।',
  summaryEn:
    'The written exam centers and seat allocation for Assistant Manager (Technical) Grade 7 on 18 December 2026 have been published. Candidates must bring their admit card and NID and report by 9:00 AM.',
  easyStepsBn: [
    'নিচের আসন বিন্যাস তালিকা বা পিডিএফ ফাইলটি ডাউনলোড করুন।',
    'আপনার রোল নম্বর অনুযায়ী পরীক্ষার কেন্দ্র ও কক্ষ নম্বর খুঁজে নিন।',
    'পরীক্ষার দিন রঙিন প্রবেশপত্র ও মূল জাতীয় পরিচয়পত্র সাথে নিয়ে আসুন।',
  ],
  easyStepsEn: [
    'Review the center table below or download the official PDF.',
    'Match your roll number to find your exam center and room.',
    'Bring your printed admit card and original NID on exam day.',
  ],
  isUrgent: true,
};

export const SEAT_PLAN_ROWS = [
  {
    rollRange: '১০০০০১ – ১০২৫০০',
    rollRangeEn: '100001 – 102500',
    centerBn: 'ঢাকা প্রকৌশল ও প্রযুক্তি কেন্দ্র, তেজগাঁও, ঢাকা',
    centerEn: 'Dhaka Engineering & Technical Center, Tejgaon, Dhaka',
    roomBn: 'ভবন-ক, কক্ষ ১০১ – ১১৮',
    roomEn: 'Building K, Rooms 101–118',
    timeBn: 'সকাল ১০:০০ – দুপুর ১২:০০',
    timeEn: '10:00 AM–12:00 PM',
  },
  {
    rollRange: '১০২৫০১ – ১০৫০০০',
    rollRangeEn: '102501 – 105000',
    centerBn: 'টেলিকমিউনিকেশন স্টাফ কলেজ, গাজীপুর',
    centerEn: 'Telecommunication Staff College, Gazipur',
    roomBn: 'একাডেমিক ভবন-১, কক্ষ ২০১ – ২২০',
    roomEn: 'Academic Building 1, Rooms 201–220',
    timeBn: 'সকাল ১০:০০ – দুপুর ১২:০০',
    timeEn: '10:00 AM–12:00 PM',
  },
  {
    rollRange: '১০৫০০১ – ১০৭২৪০',
    rollRangeEn: '105001 – 107240',
    centerBn: 'বিটিসিএল প্রশিক্ষণ কেন্দ্র, শেরেবাংলা নগর, ঢাকা',
    centerEn: 'BTCL Training Center, Sher-e-Bangla Nagar, Dhaka',
    roomBn: 'মূল ভবন, কক্ষ ৩০১ – ৩১৫',
    roomEn: 'Main Building, Rooms 301–315',
    timeBn: 'সকাল ১০:০০ – দুপুর ১২:০০',
    timeEn: '10:00 AM–12:00 PM',
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    titleBn: 'মোঃ আবুল কালাম এর বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুর সংক্রান্ত।',
    titleEn: 'Ex-Bangladesh Earned Leave Grant Order — Md. Abul Kalam',
    category: 'বিভিন্ন আদেশ',
    dateBn: '০৩-১২-২০২৬',
    isoDate: '2026-12-03',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১২.০৮.১০৯.২৬-৭৪২',
    issuedBy: 'মানবসম্পদ ও প্রশাসন অনুবিভাগ, বিটিসিএল',
    issuedByEn: 'Human Resources & Administration Sub-division, BTCL',
    summaryBn:
      'জনাব মোঃ আবুল কালাম-এর অনুকূলে ব্যক্তিগত প্রয়োজনে নির্ধারিত শর্ত সাপেক্ষে বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুর করা হলো। ছুটির মেয়াদ শেষে যথাসময়ে নিজ কর্মস্থলে যোগদান করতে হবে।',
    summaryEn:
      'Ex-Bangladesh earned leave has been granted to Md. Abul Kalam subject to standard government service rules and timely joining upon return.',
    easyStepsBn: [
      'এই অফিস আদেশটি শুধুমাত্র সংশ্লিষ্ট কর্মকর্তা/কর্মচারীর ছুটি অনুমোদনের জন্য প্রযোজ্য।',
      'ছুটির সময়কালে সরকারের কোনো আর্থিক সংশ্লেষ থাকবে না।',
    ],
    easyStepsEn: [
      'This office order applies to the named employee’s approved leave.',
      'No government financial liability applies during the leave period.',
    ],
    showOnHome: true,
  },
  {
    id: 'n2',
    titleBn:
      'জনাব মোঃ নাজমুল হোসেন, কনিষ্ঠ লাইনম্যান এর বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুর সংক্রান্ত।',
    titleEn: 'Ex-Bangladesh Earned Leave Grant Order — Md. Nazmul Hossain, Junior Lineman',
    category: 'বিভিন্ন আদেশ',
    dateBn: '০৩-১২-২০২৬',
    isoDate: '2026-12-03',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১২.০৮.১০৮.২৬-৭৪১',
    issuedBy: 'মানবসম্পদ ও প্রশাসন অনুবিভাগ, বিটিসিএল',
    issuedByEn: 'Human Resources & Administration Sub-division, BTCL',
    summaryBn:
      'জনাব মোঃ নাজমুল হোসেন, কনিষ্ঠ লাইনম্যান, এর অনুকূলে চিকিৎসা/পারিবারিক প্রয়োজনে বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুরের অফিস আদেশ জারি করা হয়েছে।',
    summaryEn:
      'Official order granting Ex-Bangladesh earned leave to Md. Nazmul Hossain, Junior Lineman, for approved personal reasons.',
    easyStepsBn: [
      'এই অফিস আদেশে ছুটির তারিখ ও শর্তাবলি উল্লেখ করা হয়েছে।',
      'প্রস্থানের পূর্বে দায়িত্ব হস্তান্তর সম্পন্ন করতে হবে।',
    ],
    easyStepsEn: [
      'The office order specifies leave dates and service conditions.',
      'Charge handover must be completed before departure.',
    ],
    showOnHome: true,
  },
  {
    id: 'n3',
    titleBn:
      'বিটিসিএল-এর ৭ম গ্রেডভুক্ত সহকারী ব্যবস্থাপক (কারিগরি) পদে সরাসরি জনবল নিয়োগের লক্ষ্যে প্রাক-নির্বাচনী পরীক্ষার সংশোধিত সময়সূচি সংক্রান্ত।',
    titleEn: 'Revised Preliminary Exam Schedule — Assistant Manager (Technical)',
    category: 'সাধারণ',
    dateBn: '৩০-১১-২০২৬',
    isoDate: '2026-11-30',
    hasPdf: true,
    pdfFileName: 'BTCL-Revised-Preliminary-Exam-Schedule-2026.pdf',
    referenceNo: '১৪.৩৩.০০০০.৩১১.১১.০৪২.২৬-৭১৫',
    issuedBy: 'নিয়োগ ও প্রশিক্ষণ শাখা, বিটিসিএল প্রধান কার্যালয়',
    issuedByEn: 'Recruitment & Training Branch, BTCL Head Office',
    summaryBn:
      'বিটিসিএল-এর সহকারী ব্যবস্থাপক (কারিগরি) পদের প্রাথমিক পরীক্ষার তারিখ পরিবর্তন করা হয়েছে। নতুন সময়সূচি ও পরীক্ষার নির্দেশনা সংযুক্ত বিজ্ঞপ্তিতে দেওয়া আছে।',
    summaryEn:
      'The preliminary examination schedule for BTCL Assistant Manager (Technical) Grade 7 direct recruitment has been revised. See the official document for updated dates.',
    easyStepsBn: [
      'নতুন সময়সূচি জানতে নিচের পিডিএফ ফাইলটি ডাউনলোড করুন।',
      'আপনার রোল নম্বর ও পরীক্ষার কেন্দ্র মিলিয়ে নিন।',
      'পরীক্ষার দিন প্রবেশপত্র সাথে নিয়ে নির্ধারিত সময়ে উপস্থিত থাকুন।',
    ],
    easyStepsEn: [
      'Download the official PDF file below to view the revised dates.',
      'Verify your roll number and exam center carefully.',
      'Arrive on time on exam day with your printed admit card.',
    ],
    showOnHome: true,
  },
  {
    id: 'n4',
    titleBn: 'মোঃ মনিরুজ্জামান মোল্লা এর বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুর সংক্রান্ত।',
    titleEn: 'Ex-Bangladesh Earned Leave Grant — Md. Moniruzzaman Molla',
    category: 'বিভিন্ন আদেশ',
    dateBn: '১০-১১-২০২৬',
    isoDate: '2026-11-10',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১২.০৮.০৯৫.২৬-৬৮৯',
    issuedBy: 'মানবসম্পদ ও প্রশাসন অনুবিভাগ, বিটিসিএল',
    issuedByEn: 'Human Resources & Administration Sub-division, BTCL',
    summaryBn:
      'জনাব মোঃ মনিরুজ্জামান মোল্লা-এর অনুকূলে নির্ধারিত শর্ত সাপেক্ষে বহিঃ বাংলাদেশ অর্জিত ছুটি অনুমোদন করা হয়েছে।',
    summaryEn:
      'Ex-Bangladesh earned leave has been sanctioned for Md. Moniruzzaman Molla under standard departmental conditions.',
    easyStepsBn: [
      'ছুটির অনুমোদিত মেয়াদ শেষে স্বীয় কর্মস্থলে যোগদান করতে হবে।',
      'এ আদেশ যথাযথ কর্তৃপক্ষের অনুমোদনক্রমে জারি করা হলো।',
    ],
    easyStepsEn: [
      'Must rejoin duty immediately after the sanctioned leave period.',
      'Issued with the approval of the competent authority.',
    ],
  },
  {
    id: 'n5',
    titleBn: 'বিটিসিএল এর ১৮তম বার্ষিক সাধারণ সভা',
    titleEn: '18th Annual General Meeting (AGM) of BTCL',
    category: 'সাধারণ',
    dateBn: '০১-১১-২০২৬',
    isoDate: '2026-11-01',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩০১.০৬.০১৮.২৬-৬৫০',
    issuedBy: 'কোম্পানি সচিবালয়, বিটিসিএল, ইস্কাটন, ঢাকা',
    issuedByEn: 'Company Secretariat, BTCL, Eskaton, Dhaka',
    summaryBn:
      'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)-এর ১৮তম বার্ষিক সাধারণ সভা (AGM) সংক্রান্ত সরকারি বিজ্ঞপ্তি ও আলোচ্যসূচি সংশ্লিষ্ট শেয়ারহোল্ডারদের অবগতির জন্য প্রকাশ করা হলো।',
    summaryEn:
      'Official notice and agenda regarding the 18th Annual General Meeting (AGM) of Bangladesh Telecommunications Company Limited (BTCL).',
    easyStepsBn: [
      'এটি বিটিসিএল-এর ১৮তম বার্ষিক সাধারণ সভার আনুষ্ঠানিক বিজ্ঞপ্তি।',
      'সংশ্লিষ্ট সদস্য ও প্রতিনিধিবৃন্দকে নির্ধারিত সময়ে উপস্থিত থাকার অনুরোধ করা হলো।',
    ],
    easyStepsEn: [
      'Formal notification for BTCL’s 18th Annual General Meeting.',
      'Authorized members and representatives are requested to attend on schedule.',
    ],
    showOnHome: true,
  },
  {
    id: 'n6',
    titleBn: 'মোঃ নাহিদ হাসানের বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুর সংক্রান্ত অফিস আদেশ',
    titleEn: 'Ex-Bangladesh Earned Leave Grant — Mr. Nahid Hasan, Junior Assistant Manager (Technical)',
    category: 'বিভিন্ন আদেশ',
    dateBn: '১৮-০৬-২০২৬',
    isoDate: '2026-06-18',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১২.০৮.০৫৪.২৬-৪১২',
    issuedBy: 'মানবসম্পদ ও প্রশাসন বিভাগ, বিটিসিএল প্রধান কার্যালয়',
    issuedByEn: 'Administration & HR Division, BTCL Head Office',
    summaryBn:
      'বিটিসিএলের প্রযোজ্য কর্তৃপক্ষ চাকরি বিধি সাপেক্ষে জুনিয়র সহকারী ব্যবস্থাপক (কারিগরি) মোঃ নাহিদ হাসানের বহিঃ বাংলাদেশ অর্জিত ছুটি মঞ্জুর করেছেন।',
    summaryEn:
      'Ex-Bangladesh earned leave sanctioned for Mr. Nahid Hasan, Junior Assistant Manager (Technical), BTCL.',
    easyStepsBn: [
      'এটি একটি ইংরেজি ভাষায় প্রকাশিত অফিস আদেশ।',
      'সংশ্লিষ্ট কর্মকর্তার ছুটি অনুমোদনের তথ্য এতে অন্তর্ভুক্ত রয়েছে।',
    ],
    easyStepsEn: [
      'This office order is published in English for administrative use.',
      'It documents leave approval and reporting instructions.',
    ],
  },
  {
    id: 'n7',
    titleBn: 'টেকনিক্যাল অ্যাসিস্ট্যান্ট পদে পদায়ন সংক্রান্ত।',
    titleEn: 'Posting Order for Technical Assistant Position',
    category: 'অফিস আদেশ',
    dateBn: '১৫-০৪-২০২৬',
    isoDate: '2026-04-15',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১৩.০২.০৩১.২৬-২৮৮',
    issuedBy: 'সংস্থাপন ও পদায়ন শাখা, বিটিসিএল',
    issuedByEn: 'Establishment & Posting Branch, BTCL',
    summaryBn:
      'নবনিয়োগপ্রাপ্ত/বদলিকৃত টেকনিক্যাল অ্যাসিস্ট্যান্টগণকে সংশ্লিষ্ট আঞ্চলিক ও এক্সচেঞ্জ অফিসে পদায়নের অফিস আদেশ জারি করা হয়েছে।',
    summaryEn:
      'Posting and transfer orders issued for Technical Assistant staff assigned to regional and exchange offices across Bangladesh.',
    easyStepsBn: [
      'নির্ধারিত তারিখের মধ্যে নতুন কর্মস্থলে যোগদান করতে হবে।',
      'যোগদানের অনুলিপি প্রধান কার্যালয়ে প্রেরণ করতে হবে।',
    ],
    easyStepsEn: [
      'Assigned personnel must report to their new posting within the stated deadline.',
      'A joining report copy must be forwarded to Head Office.',
    ],
  },
  // Archive Page 2+ entries (shown when paginating beyond page 1)
  {
    id: 'n8',
    titleBn: 'জিপন (GPON) ব্রডব্যান্ড ইন্টারনেট প্যাকেজ হালনাগাদ ও সেবার মান সংক্রান্ত পরিপত্র।',
    titleEn: 'Circular on Updated GPON Broadband Packages and Service Standards',
    category: 'সাধারণ',
    dateBn: '০২-০৪-২০২৬',
    isoDate: '2026-04-02',
    hasPdf: true,
    pdfFileName: 'BTCL-GPON-Package-Circular-2026.pdf',
    referenceNo: '১৪.৩৩.০০০০.৪০১.১৬.০১২.২৬-২৪০',
    issuedBy: 'বিপণন ও জনসংযোগ বিভাগ, বিটিসিএল',
    issuedByEn: 'Marketing & Public Relations Division, BTCL',
    summaryBn:
      'গ্রাহক সেবার মানোন্নয়নে বিটিসিএল-এর জিপন (GPON) ব্রডব্যান্ড ইন্টারনেট প্যাকেজের হালনাগাদ গতি ও মাসিক চার্জ সংক্রান্ত নির্দেশনা প্রকাশ করা হয়েছে।',
    summaryEn:
      'Updated speeds, pricing tiers, and service quality benchmarks for BTCL GPON broadband packages.',
    easyStepsBn: [
      'নতুন প্যাকেজ তালিকা জানতে পিডিএফ ডাউনলোড করুন।',
      'MyBTCL বা OSS পোর্টাল থেকে প্যাকেজ পরিবর্তন করা যাবে।',
    ],
    easyStepsEn: [
      'Download the PDF to review updated broadband speeds and fees.',
      'Switch packages anytime through MyBTCL or the OSS portal.',
    ],
  },
  {
    id: 'n9',
    titleBn: '.bd ও .বাংলা ডোমেইন নবায়ন ও নিরাপত্তা নির্দেশিকা সংক্রান্ত বিজ্ঞপ্তি।',
    titleEn: 'Notice on .bd and .বাংলা Domain Renewal & DNS Security Guidelines',
    category: 'সাধারণ',
    dateBn: '১৯-০৩-২০২৬',
    isoDate: '2026-03-19',
    hasPdf: true,
    pdfFileName: 'BTCL-Domain-Renewal-Guidelines-2026.pdf',
    referenceNo: '১৪.৩৩.০০০০.৫০২.০৪.০২৭.২৬-২০১',
    issuedBy: 'ডোমেইন ও ইন্টারনেট সার্ভিসেস উইং, বিটিসিএল',
    issuedByEn: 'Domain & Internet Services Wing, BTCL',
    summaryBn:
      'সকল সরকারি ও বেসরকারি .bd এবং .বাংলা ডোমেইন গ্রাহকদের মেয়াদ শেষ হওয়ার পূর্বে অনলাইনে নবায়ন করার অনুরোধ করা হলো।',
    summaryEn:
      'Reminder and DNSSEC guidance for .bd and .বাংলা domain registrants to renew online before expiration.',
    easyStepsBn: [
      'ডোমেইনের মেয়াদ যাচাই করুন এবং নির্ধারিত সময়ের আগে নবায়ন করুন।',
      'সহায়তার জন্য বিটিসিএল ডোমেইন পোর্টালে লগইন করুন।',
    ],
    easyStepsEn: [
      'Verify domain expiry dates and renew online before the deadline.',
      'Sign in to the BTCL domain portal for technical assistance.',
    ],
  },
  {
    id: 'n10',
    titleBn: 'উপ-সহকারী প্রকৌশলী (টেলিকম) পদে বদলি ও পদায়ন আদেশ।',
    titleEn: 'Transfer and Posting Order — Sub-Assistant Engineer (Telecom)',
    category: 'অফিস আদেশ',
    dateBn: '০৫-০৩-২০২৬',
    isoDate: '2026-03-05',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১৩.০২.০১৯.২৬-১৫৮',
    issuedBy: 'সংস্থাপন ও পদায়ন শাখা, বিটিসিএল',
    issuedByEn: 'Establishment & Posting Branch, BTCL',
    summaryBn:
      'জনস্বার্থে এবং দাপ্তরিক কাজের গতিশীলতা আনয়নের লক্ষ্যে নিম্নবর্ণিত উপ-সহকারী প্রকৌশলীগণকে বদলি ও পদায়ন করা হলো।',
    summaryEn:
      'Administrative transfer and posting order issued in public interest for Sub-Assistant Engineers (Telecom).',
    easyStepsBn: [
      'সংশ্লিষ্ট কর্মকর্তাদের ৭ কার্যদিবসের মধ্যে ছাড়পত্র গ্রহণ করতে হবে।',
    ],
    easyStepsEn: ['Concerned officers must complete clearance within 7 working days.'],
  },
  {
    id: 'n11',
    titleBn: 'অনলাইন বিল পরিশোধ ব্যবস্থায় নতুন পেমেন্ট চ্যানেল সংযোজন সংক্রান্ত।',
    titleEn: 'Notice on Additional Online Payment Channels for BTCL Billing',
    category: 'সাধারণ',
    dateBn: '২১-০২-২০২৬',
    isoDate: '2026-02-21',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৬০১.০৯.০০৮.২৬-১২৩',
    issuedBy: 'রাজস্ব ও বিলিং বিভাগ, বিটিসিএল',
    issuedByEn: 'Revenue & Billing Division, BTCL',
    summaryBn:
      'গ্রাহকগণ এখন বিটিসিএল অনলাইন বিলিং পোর্টাল, একপে (AkPay) এবং মোবাইল ব্যাংকিং চ্যানেলের মাধ্যমে তাৎক্ষণিক বিল পরিশোধ করতে পারবেন।',
    summaryEn:
      'Subscribers can now settle monthly broadband and landline bills instantly via Online Billing, AkPay, and authorized mobile banking channels.',
    easyStepsBn: [
      'MyBTCL বা একপে (AkPay) থেকে আপনার বিল নম্বর দিয়ে পরিশোধ করুন।',
      'রশিদ সংরক্ষণ করে রাখুন।',
    ],
    easyStepsEn: [
      'Enter your bill number on MyBTCL or AkPay to pay online.',
      'Save the digital receipt for your records.',
    ],
  },
  {
    id: 'n12',
    titleBn: 'জাতীয় টেলিযোগাযোগ নেটওয়ার্ক রক্ষণাবেক্ষণ সংক্রান্ত সাময়িক বিজ্ঞপ্তি।',
    titleEn: 'Scheduled Optical Fiber Maintenance Notice',
    category: 'সাধারণ',
    dateBn: '১০-০২-২০২৬',
    isoDate: '2026-02-10',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.২০৩.১৫.০৪৪.২৬-০৯২',
    issuedBy: 'অপটিক্যাল ফাইবার রক্ষণাবেক্ষণ বিভাগ, বিটিসিএল',
    issuedByEn: 'Optical Fiber Maintenance Division, BTCL',
    summaryBn:
      'ঢাকা-চট্টগ্রাম রুটে অপটিক্যাল ফাইবার নেটওয়ার্কের মানোন্নয়ন কাজের জন্য রাত ২:০০টা থেকে ভোর ৪:০০টা পর্যন্ত সাময়িক সেবা ব্যাহত হতে পারে।',
    summaryEn:
      'Planned fiber backbone upgrade on the Dhaka–Chattogram corridor between 2:00 AM and 4:00 AM may cause brief intermittent interruption.',
    easyStepsBn: [
      'এই কাজটি রাতে সম্পন্ন হবে যাতে দিনের ব্যবহারকারীদের কোনো অসুবিধা না হয়।',
      'সমস্যায় পড়লে ৩৩৩ অথবা গ্রাহক সেবায় জানান।',
    ],
    easyStepsEn: [
      'Maintenance is scheduled overnight to minimize daytime disruption.',
      'Call 333 or Customer Support if service does not resume automatically.',
    ],
  },
  {
    id: 'n13',
    titleBn: 'আঞ্চলিক কার্যালয়সমূহে গ্রাহক সেবা সপ্তাহ পালনের অফিস আদেশ।',
    titleEn: 'Office Order — Citizen Service Week at Regional BTCL Offices',
    category: 'অফিস আদেশ',
    dateBn: '২৮-০১-২০২৬',
    isoDate: '2026-01-28',
    hasPdf: false,
    referenceNo: '১৪.৩৩.০০০০.৩১০.০৫.০০৭.২৬-০৬১',
    issuedBy: 'সদস্য (অপারেশন ও মেইনটেন্যান্স), বিটিসিএল',
    issuedByEn: 'Member (Operations & Maintenance), BTCL',
    summaryBn:
      'সকল আঞ্চলিক ও জেলা পর্যায়ে দ্রুত সংযোগ প্রদান এবং অভিযোগ নিষ্পত্তির জন্য বিশেষ গ্রাহক সেবা ডেস্ক চালুর নির্দেশনা দেওয়া হয়েছে।',
    summaryEn:
      'Directive to operate dedicated citizen help desks across all regional and district BTCL offices during Service Week.',
    easyStepsBn: [
      'নিকটস্থ বিটিসিএল অফিসে গিয়ে সরাসরি সংযোগ ও বিল সংক্রান্ত সেবা নিন।',
    ],
    easyStepsEn: ['Visit your nearest BTCL office for direct service and billing support.'],
  },
  {
    id: 'n14',
    titleBn: '২০২৫-২০২৬ অর্থবছরের বার্ষিক ক্রয় পরিকল্পনা (APP) প্রকাশ সংক্রান্ত।',
    titleEn: 'Publication of Annual Procurement Plan (APP) FY 2025–2026',
    category: 'সাধারণ',
    dateBn: '১২-০১-২০২৬',
    isoDate: '2026-01-12',
    hasPdf: true,
    pdfFileName: 'BTCL-Annual-Procurement-Plan-2025-2026.pdf',
    referenceNo: '১৪.৩৩.০০০০.৭০১.০৭.০১১.২৬-০১৯',
    issuedBy: 'ক্রয় ও সরবরাহ বিভাগ, বিটিসিএল প্রধান কার্যালয়',
    issuedByEn: 'Procurement & Supply Division, BTCL Head Office',
    summaryBn:
      'তথ্য অধিকার আইন অনুযায়ী বিটিসিএল-এর ২০২৫-২০২৬ অর্থবছরের অনুমোদিত বার্ষিক ক্রয় পরিকল্পনা জনসাধারণের অবগতির জন্য প্রকাশ করা হলো।',
    summaryEn:
      'Approved Annual Procurement Plan (APP) for FY 2025–2026 published under the Right to Information Act.',
    easyStepsBn: ['পিডিএফ ডাউনলোড করে বিস্তারিত ক্রয় পরিকল্পনা দেখুন।'],
    easyStepsEn: ['Download the PDF to view the full approved procurement plan.'],
  },
];

export const GUIDED_ACTIONS: GuidedActionItem[] = [
  {
    id: 'g-internet',
    iconName: 'wifi',
    titleBn: 'ইন্টারনেট সংযোগ নিন',
    titleEn: 'Get an Internet Connection',
    target: 'internet',
  },
  {
    id: 'g-bill',
    iconName: 'payments',
    titleBn: 'বিল পরিশোধ করুন',
    titleEn: 'Pay My Bill',
    target: 'bill',
  },
  {
    id: 'g-complaint',
    iconName: 'report_problem',
    titleBn: 'অভিযোগ জানান',
    titleEn: 'Submit a Complaint',
    target: 'complaint',
  },
  {
    id: 'g-notice',
    iconName: 'campaign',
    titleBn: 'বিজ্ঞপ্তি খুঁজুন',
    titleEn: 'Find a Notice',
    target: 'notices',
  },
  {
    id: 'g-support',
    iconName: 'support_agent',
    titleBn: 'গ্রাহক সহায়তা নিন',
    titleEn: 'Get Customer Support',
    target: 'support',
  },
];

export const QUICK_SERVICES: ServiceItem[] = [
  {
    id: 'broadband',
    group: 'quick',
    iconName: 'router',
    titleBn: 'ব্রডব্যান্ড ইন্টারনেট',
    titleEn: 'Broadband Internet',
    subtitleBn: 'ইন্টারনেট সেবা (Jibon / GPON)',
    subtitleEn: 'Internet Service (Jibon / GPON)',
    descriptionBn:
      'উচ্চগতির ফাইবার ব্রডব্যান্ডের জন্য আবেদন করুন, এলাকার কভারেজ দেখুন এবং সক্রিয় সংযোগ ব্যবস্থাপনা করুন।',
    descriptionEn:
      'Apply for high-speed fiber broadband, check area coverage, and manage active connections.',
    ctaLabelBn: 'ব্রডব্যান্ড দেখুন',
    ctaLabelEn: 'Explore Broadband',
    href: '#broadband',
    easySummaryBn:
      'বাসা বা অফিসের জন্য বিটিসিএল-এর জিপন (GPON) ফাইবার ব্রডব্যান্ড সংযোগ এখন সাশ্রয়ী মূল্যে পাওয়া যাচ্ছে।',
    easySummaryEn:
      'Fast, affordable BTCL GPON fiber broadband connections are available for both homes and offices.',
    requirementsBn: [
      'আবেদনকারীর জাতীয় পরিচয়পত্র (এনআইডি) নম্বর',
      'পাসপোর্ট সাইজের ছবি ও সচল মোবাইল নম্বর',
      'সংযোগের পূর্ণ ঠিকানা',
    ],
    requirementsEn: [
      'Applicant National ID (NID) number',
      'Passport-size photo and active mobile number',
      'Complete installation address',
    ],
    channelsBn: 'অনলাইনে সেবার আবেদন (OSS) পোর্টাল অথবা নিকটস্থ বিটিসিএল অফিস।',
    channelsEn: 'One Stop Service (OSS) portal or your nearest BTCL regional office.',
  },
  {
    id: 'telephone',
    group: 'quick',
    iconName: 'call',
    titleBn: 'টেলিফোন সেবা',
    titleEn: 'Telephone Services',
    subtitleBn: 'টেলিফোন ও টেলিসেবা',
    subtitleEn: 'Telephone & TeleSeba',
    descriptionBn:
      'নতুন ল্যান্ডলাইন সংযোগের আবেদন, নম্বর স্থানান্তর ও টেলিসেবা অ্যাপের মাধ্যমে কলিং সুবিধা পরিচালনা করুন।',
    descriptionEn:
      'New landline connection requests, number shifting, and TeleSeba user guides.',
    ctaLabelBn: 'টেলিফোন সেবা দেখুন',
    ctaLabelEn: 'Manage Telephone',
    href: '#telephone',
    easySummaryBn:
      'নতুন ল্যান্ডলাইন টেলিফোন সংযোগ, নম্বর স্থানান্তর ও টেলিসেবা অ্যাপের মাধ্যমে কলিং সুবিধা পরিচালনা করুন।',
    easySummaryEn:
      'Request new landline telephone connections, shift existing numbers, and use TeleSeba calling features.',
    requirementsBn: [
      'জাতীয় পরিচয়পত্র (এনআইডি) ও ঠিকানার প্রমাণপত্র',
      'নম্বর স্থানান্তরের ক্ষেত্রে পূর্ববর্তী বিলের কপি',
    ],
    requirementsEn: [
      'National ID (NID) and proof of address',
      'Latest paid bill copy (for number shifting requests)',
    ],
    channelsBn: 'MyBTCL পোর্টাল, টেলিসেবা হেল্পডেস্ক অথবা এক্সচেঞ্জ অফিস।',
    channelsEn: 'MyBTCL portal, TeleSeba helpdesk, or local exchange office.',
  },
  {
    id: 'billing',
    group: 'quick',
    iconName: 'payments',
    titleBn: 'বিল পরিশোধ',
    titleEn: 'Bill Payment',
    subtitleBn: 'মাসিক বিল সংগ্রহ ও অনলাইন বিলিং',
    subtitleEn: 'Monthly Billing & Online Payment',
    descriptionBn:
      'অনলাইন বিলিং বা একপে (AkPay)-এর মাধ্যমে মাসিক টেলিফোন ও ব্রডব্যান্ড বিল নিরাপদে পরিশোধ করুন।',
    descriptionEn:
      'Pay monthly telephone and broadband bills securely via Online Billing or AkPay.',
    ctaLabelBn: 'মাসিক বিল পরিশোধ',
    ctaLabelEn: 'Pay Monthly Bill',
    href: '#billing',
    easySummaryBn:
      'লাইনে না দাঁড়িয়েই ঘরে বসে আপনার মাসিক টেলিফোন ও ইন্টারনেট বিল নিরাপদে অনলাইনে পরিশোধ করুন।',
    easySummaryEn:
      'Pay your monthly landline and broadband bills securely from home without waiting in queues.',
    requirementsBn: [
      'টেলিফোন নম্বর অথবা ব্রডব্যান্ড ইউজার আইডি',
      'মাসিক বিল নম্বর (অনলাইন বিলিং / একপে)',
    ],
    requirementsEn: [
      'Landline number or broadband subscriber ID',
      'Monthly bill reference number (Online Billing / AkPay)',
    ],
    channelsBn: 'বিটিসিএল অনলাইন বিলিং, একপে (AkPay) এবং অনুমোদিত ব্যাংক/মোবাইল ব্যাংকিং।',
    channelsEn: 'BTCL Online Billing, AkPay, and authorized banks/mobile wallets.',
  },
  {
    id: 'support',
    group: 'quick',
    iconName: 'support_agent',
    titleBn: 'গ্রাহক সহায়তা',
    titleEn: 'Customer Support',
    subtitleBn: 'অভিযোগ গ্রহণ ও নিষ্পত্তি',
    subtitleEn: 'Complaints & Grievance Support',
    descriptionBn:
      'সেবা সংক্রান্ত অভিযোগ দাখিল করুন, নিষ্পত্তির অবস্থা জানুন এবং আঞ্চলিক কার্যালয় খুঁজে নিন।',
    descriptionEn:
      'Submit service complaints, track grievance status, and locate regional offices.',
    ctaLabelBn: 'সহায়তা নিন',
    ctaLabelEn: 'Get Support',
    href: '#citizen-assistance',
    easySummaryBn:
      'ইন্টারনেট বা টেলিফোনে কোনো সমস্যা হলে অনলাইনে অভিযোগ জানান এবং রেফারেন্স নম্বর দিয়ে সমাধান ট্র্যাক করুন।',
    easySummaryEn:
      'Report internet or telephone faults online and track resolution progress with your reference number.',
    requirementsBn: ['সংযোগ নম্বর বা ইউজার আইডি', 'সমস্যার সংক্ষিপ্ত বিবরণ ও যোগাযোগের মোবাইল নম্বর'],
    requirementsEn: ['Connection number or user ID', 'Brief description of the issue and phone number'],
    channelsBn: 'অনলাইন অভিযোগ ফর্ম, আঞ্চলিক অফিস অথবা সরকারি তথ্য সেবা ৩৩৩।',
    channelsEn: 'Online grievance form, regional BTCL office, or national helpline 333.',
  },
];

export const POPULAR_SERVICES: ServiceItem[] = [
  {
    id: 'domain',
    group: 'popular',
    iconName: 'language',
    titleBn: '.bd ও .বাংলা ডোমেইন',
    titleEn: '.bd and .বাংলা Domains',
    descriptionBn:
      'অফিসিয়াল .bd ও .বাংলা ডোমেইন নাম অনলাইনে নিবন্ধন ও নবায়ন করুন।',
    descriptionEn: 'Register and renew official .bd and .বাংলা domain names online.',
    ctaLabelBn: 'ডোমেইন তথ্য দেখুন',
    ctaLabelEn: 'Open Domain Info',
    href: '#domain',
    easySummaryBn: 'ব্যক্তিগত, বাণিজ্যিক বা সরকারি ওয়েবসাইটের জন্য অনুমোদিত .bd ও .বাংলা ডোমেইন নিবন্ধন করুন।',
    easySummaryEn: 'Register and renew official .bd and .বাংলা country-code domains online.',
    requirementsBn: ['বৈধ এনআইডি/ট্রেড লাইসেন্স', 'সক্রিয় ইমেইল ঠিকানা ও নেমসার্ভার তথ্য'],
    requirementsEn: ['Valid NID or trade license', 'Active email and DNS nameserver details'],
    channelsBn: 'বিটিসিএল ডোমেইন নিবন্ধন পোর্টাল।',
    channelsEn: 'Official BTCL Domain Registration Portal.',
  },
  {
    id: 'oss',
    group: 'popular',
    iconName: 'assignment',
    titleBn: 'অনলাইনে সেবার আবেদন (OSS)',
    titleEn: 'Online Service Application (OSS)',
    descriptionBn:
      'নতুন সংযোগ ও সেবার অবস্থান যাচাইয়ের জন্য ওয়ান স্টপ সার্ভিস পোর্টাল।',
    descriptionEn: 'One Stop Service portal for new connections and service tracking.',
    ctaLabelBn: 'OSS নির্দেশিকা দেখুন',
    ctaLabelEn: 'Open OSS Guide',
    href: '#oss',
    easySummaryBn: 'নতুন সংযোগের আবেদন, অনুমোদন ও অবস্থান যাচাই এখন এক ঠিকানায় ওয়ান স্টপ সার্ভিসের মাধ্যমে।',
    easySummaryEn: 'Submit new connection applications and track approvals through one unified portal.',
    requirementsBn: ['এনআইডি নম্বর ও যাচাইকৃত মোবাইল নম্বর'],
    requirementsEn: ['NID number and verified mobile phone number'],
    channelsBn: 'বিটিসিএল ওয়ান স্টপ সার্ভিস (OSS) পোর্টাল।',
    channelsEn: 'BTCL One Stop Service (OSS) portal.',
  },
  {
    id: 'leased-line',
    group: 'popular',
    iconName: 'lan',
    titleBn: 'লিজড লাইন ও ভিপিএন',
    titleEn: 'Leased Lines & VPN',
    descriptionBn:
      'প্রতিষ্ঠানের জন্য ডেডিকেটেড ডেটা সংযোগ, আইপি ঠিকানা ও NIX সেবা।',
    descriptionEn: 'Dedicated enterprise data connectivity, IP addresses, and NIX.',
    ctaLabelBn: 'এন্টারপ্রাইজ তথ্য দেখুন',
    ctaLabelEn: 'View Enterprise Info',
    href: '#leased-line',
    easySummaryBn: 'ব্যাংক, অফিস ও শিক্ষা প্রতিষ্ঠানের জন্য নিরবচ্ছিন্ন ডেডিকেটেড ইন্টারনেট ও ভিপিএন সেবা।',
    easySummaryEn: 'Dedicated high-uptime data circuits, IP allocation, and VPN for institutions.',
    requirementsBn: ['প্রতিষ্ঠানের অনুমোদনপত্র ও কারিগরি চাহিদাপত্র'],
    requirementsEn: ['Institutional authorization letter and technical requirements'],
    channelsBn: 'বিটিসিএল কর্পোরেট ও এন্টারপ্রাইজ উইং।',
    channelsEn: 'BTCL Corporate & Enterprise Division.',
  },
  {
    id: 'colocation',
    group: 'popular',
    iconName: 'dns',
    titleBn: 'কো-লোকেশন ও আইপিএলসি',
    titleEn: 'Co-location & IPLC',
    descriptionBn:
      'ব্যাকহল, আন্তর্জাতিক প্রাইভেট লিজড সার্কিট ও জাহাজের MMSI বরাদ্দ সেবা।',
    descriptionEn: 'Backhaul, international private leased circuits, and MMSI ship allocation.',
    ctaLabelBn: 'অবকাঠামো তথ্য দেখুন',
    ctaLabelEn: 'View Infrastructure Info',
    href: '#colocation',
    easySummaryBn: 'ডেটা সেন্টার কো-লোকেশন, ব্যাকহল, আন্তর্জাতিক লিজড সার্কিট ও নৌযানের MMSI নম্বর সেবা।',
    easySummaryEn: 'Data center co-location, backhaul transmission, IPLC, and maritime MMSI allocation.',
    requirementsBn: ['নিয়ন্ত্রক সংস্থার প্রযোজ্য অনুমোদনপত্র'],
    requirementsEn: ['Applicable regulatory clearance documents'],
    channelsBn: 'বিটিসিএল ট্রান্সমিশন ও ইন্টারন্যাশনাল উইং।',
    channelsEn: 'BTCL Transmission & International Wing.',
  },
  {
    id: 'charter',
    group: 'popular',
    iconName: 'fact_check',
    titleBn: 'সেবা প্রদান প্রতিশ্রুতি (সিটিজেনস চার্টার)',
    titleEn: "Citizen's Charter",
    descriptionBn:
      'সেবা প্রদানের মান, সময়সীমা এবং সরকারি হার ও চার্জের তালিকা।',
    descriptionEn: 'Service delivery standards, timelines, and official rate & charge schedules.',
    ctaLabelBn: 'মানদণ্ড দেখুন',
    ctaLabelEn: 'View Standards',
    href: '#charter',
    easySummaryBn: 'কোন সেবা কত দিনে পাবেন এবং সরকারি নির্ধারিত ফি কত তা এখানে স্পষ্টভাবে উল্লেখ রয়েছে।',
    easySummaryEn: 'Published delivery timelines, citizen commitments, and official rate schedules.',
    requirementsBn: ['কোনো পূর্বশর্ত নেই — সবার জন্য উন্মুক্ত তথ্য।'],
    requirementsEn: ['No prerequisites — publicly accessible information.'],
    channelsBn: 'বিটিসিএল ডিজিটাল পোর্টাল ও সকল আঞ্চলিক অফিস।',
    channelsEn: 'BTCL Digital Portal and all regional offices.',
  },
  {
    id: 'rti',
    group: 'popular',
    iconName: 'policy',
    titleBn: 'তথ্য অধিকার ও ক্রয়',
    titleEn: 'Right to Information & Procurement',
    descriptionBn:
      'তথ্য অধিকার আবেদন ফরম, দরপত্র এবং বার্ষিক ক্রয় পরিকল্পনা দেখুন।',
    descriptionEn: 'Right to Information forms, tenders, and annual procurement plans.',
    ctaLabelBn: 'RTI তথ্য দেখুন',
    ctaLabelEn: 'View RTI Info',
    href: '#rti',
    easySummaryBn: 'তথ্য অধিকার আইনে তথ্য প্রাপ্তির ফরম, দরপত্র বিজ্ঞপ্তি এবং বার্ষিক ক্রয় পরিকল্পনা।',
    easySummaryEn: 'Access RTI request forms, active tenders, and approved annual procurement plans.',
    requirementsBn: ['নির্ধারিত তথ্য অধিকার আবেদন ফরম (প্রযোজ্য ক্ষেত্রে)'],
    requirementsEn: ['Standard RTI request form (where applicable)'],
    channelsBn: 'দায়িত্বপ্রাপ্ত কর্মকর্তা (তথ্য অধিকার), বিটিসিএল।',
    channelsEn: 'Designated RTI Officer, BTCL Head Office.',
  },
];

export const REGIONAL_OFFICES = [
  {
    divisionBn: 'ঢাকা প্রধান কার্যালয়', divisionEn: 'Dhaka Head Office',
    addressBn: 'টেলিযোগাযোগ ভবন, ৩৭/ই, ইস্কাটন গার্ডেন, ঢাকা-১০০০', addressEn: 'Telecommunication Bhaban, 37/E Eskaton Garden, Dhaka-1000',
    phoneBn: '০২-৪৮৩১১৫০০', phoneEn: '02-48311500',
    hoursBn: 'রবি – বৃহস্পতি, সকাল ৯:০০ – বিকাল ৫:০০', hoursEn: 'Sun–Thu, 9:00 AM–5:00 PM',
  },
  {
    divisionBn: 'চট্টগ্রাম আঞ্চলিক কার্যালয়', divisionEn: 'Chattogram Regional Office',
    addressBn: 'টেলিযোগাযোগ ভবন, নন্দনকানন, চট্টগ্রাম-৪০০০', addressEn: 'Telecommunication Bhaban, Nandan Kanan, Chattogram-4000',
    phoneBn: '০৩১-৬১১১১১', phoneEn: '031-611111',
    hoursBn: 'রবি – বৃহস্পতি, সকাল ৯:০০ – বিকাল ৫:০০', hoursEn: 'Sun–Thu, 9:00 AM–5:00 PM',
  },
  {
    divisionBn: 'রাজশাহী আঞ্চলিক কার্যালয়', divisionEn: 'Rajshahi Regional Office',
    addressBn: 'সাহেব বাজার টেলিফোন ভবন, রাজশাহী-৬১০০', addressEn: 'Shaheb Bazar Telephone Bhaban, Rajshahi-6100',
    phoneBn: '০৭২১-৭৭৪২২২', phoneEn: '0721-774222',
    hoursBn: 'রবি – বৃহস্পতি, সকাল ৯:০০ – বিকাল ৫:০০', hoursEn: 'Sun–Thu, 9:00 AM–5:00 PM',
  },
  {
    divisionBn: 'খুলনা আঞ্চলিক কার্যালয়', divisionEn: 'Khulna Regional Office',
    addressBn: 'টেলিফোন ভবন, কেডিএ এভিনিউ, খুলনা-৯১০০', addressEn: 'Telephone Bhaban, KDA Avenue, Khulna-9100',
    phoneBn: '০৪১-৭২০৩৩৩', phoneEn: '041-720333',
    hoursBn: 'রবি – বৃহস্পতি, সকাল ৯:০০ – বিকাল ৫:০০', hoursEn: 'Sun–Thu, 9:00 AM–5:00 PM',
  },
  {
    divisionBn: 'সিলেট আঞ্চলিক কার্যালয়', divisionEn: 'Sylhet Regional Office',
    addressBn: 'তালতলা টেলিফোন এক্সচেঞ্জ, সিলেট-৩১০০', addressEn: 'Taltola Telephone Exchange, Sylhet-3100',
    phoneBn: '০৮২১-৭১৬৫৫৫', phoneEn: '0821-716555',
    hoursBn: 'রবি – বৃহস্পতি, সকাল ৯:০০ – বিকাল ৫:০০', hoursEn: 'Sun–Thu, 9:00 AM–5:00 PM',
  },
];

export const HOME_TOUR_STEPS: GuideStep[] = [
  {
    selector: 'header',
    title: {
      bn: 'ধাপ ১: বিটিসিএল ও প্রধান নেভিগেশন',
      en: 'Step 1: Welcome to BTCL & Main Navigation',
    },
    body: {
      bn: 'এখান থেকে আপনি বিটিসিএল-এর প্রধান বিভাগ—সেবা, নোটিশ, প্রকাশনা ও যোগাযোগ পাতায় সহজে যেতে পারবেন।',
      en: 'Use the main header to quickly jump to Services, Notices, Publications, and Contact information.',
    },
    easy: {
      bn: 'উপরের মেনু থেকে সেবা, নোটিশ ও যোগাযোগ পাতায় যান।',
      en: 'Use the top menu to open Services, Notices, or Contact.',
    },
  },
  {
    selector: '#quick-services',
    title: { bn: 'ধাপ ২: নাগরিক সেবা অনুসন্ধান', en: 'Step 2: Service Discovery Area' },
    body: {
      bn: 'ব্রডব্যান্ড ইন্টারনেট, টেলিফোন, বিল পরিশোধ এবং গ্রাহক সহায়তার মতো গুরুত্বপূর্ণ সেবাগুলো এখানে সাজানো আছে।',
      en: 'Important services like Broadband Internet, Telephone, Bill Payment, and Customer Support are organized here.',
    },
    easy: {
      bn: 'এখান থেকে ইন্টারনেট, টেলিফোন ও বিল দেওয়ার সেবা বেছে নিন।',
      en: 'Pick Internet, Telephone, or Bill Payment from these cards.',
    },
  },
  {
    selector: '#latest-notices',
    title: { bn: 'ধাপ ৩: সরকারি নোটিশ বোর্ড', en: 'Step 3: Official Notice Board' },
    body: {
      bn: 'সর্বশেষ সরকারি বিজ্ঞপ্তি, অফিস আদেশ ও নিয়োগ সংক্রান্ত তথ্য এখানে পাবেন এবং পিডিএফ ডাউনলোড করতে পারবেন।',
      en: 'Find the latest official announcements, office orders, and recruitment notices, with PDF downloads.',
    },
    easy: {
      bn: 'এখানে বিটিসিএল-এর নতুন নোটিশ পড়ুন ও পিডিএফ ডাউনলোড করুন।',
      en: 'Read official BTCL notices and download PDF files here.',
    },
  },
  {
    selector: '#citizen-assistance',
    title: {
      bn: 'ধাপ ৪: গ্রাহক সহায়তা ও অ্যাক্সেসিবিলিটি',
      en: 'Step 4: Customer Support & Accessibility',
    },
    body: {
      bn: 'যেকোনো অভিযোগ জানাতে গ্রাহক সহায়তা বিভাগ এবং পড়ার সুবিধার জন্য উপরের অ্যাক্সেসিবিলিটি প্যানেল ব্যবহার করুন।',
      en: 'Use Customer Support for complaints and helplines, and the Accessibility menu at the top to customize reading.',
    },
    easy: {
      bn: 'সমস্যার জন্য সহায়তা নম্বর দেখুন অথবা উপরের অ্যাক্সেসিবিলিটি বাটন চাপুন।',
      en: 'Check support numbers here or open Accessibility at the top.',
    },
  },
];

export const NOTICE_TOUR_STEPS: GuideStep[] = [
  {
    selector: 'header',
    title: { bn: 'ধাপ ১: বিটিসিএল প্রধান নেভিগেশন', en: 'Step 1: Main Navigation' },
    body: {
      bn: 'উপরের মেনু ব্যবহার করে হোম, সেবা, নোটিশ ও যোগাযোগ পাতায় যান।',
      en: 'Use the top navigation to switch between Home, Services, Notices, and Contact.',
    },
    easy: {
      bn: 'উপরের মেনু থেকে অন্য পাতায় যান।',
      en: 'Use the top menu to move between pages.',
    },
  },
  {
    selector: '#notice-filter-section',
    title: { bn: 'ধাপ ২: নোটিশ সার্চ ও ফিল্টার', en: 'Step 2: Search & Filter Notices' },
    body: {
      bn: 'কীওয়ার্ড, ক্যাটাগরি অথবা তারিখ দিয়ে নির্দিষ্ট সরকারি নোটিশ দ্রুত খুঁজে বের করুন।',
      en: 'Find specific official notices quickly by keyword, category, or publication date.',
    },
    easy: {
      bn: 'নাম বা তারিখ লিখে খুঁজুন বাটন চাপুন।',
      en: 'Type a title or date and press Search.',
    },
  },
  {
    selector: '#easy-read-example-section',
    title: { bn: 'ধাপ ৩: সহজ পাঠ নোটিশ উদাহরণ', en: 'Step 3: Easy Read Notice Summary' },
    body: {
      bn: 'জটিল সরকারি বিজ্ঞপ্তি সহজ ভাষায় বুঝতে সহজ পাঠ (Easy Read) অংশটি দেখুন।',
      en: 'Use the Easy Read summary to understand official notices in plain language.',
    },
    easy: {
      bn: 'সহজ ভাষায় নোটিশ পড়তে এই অংশ দেখুন।',
      en: 'Read the simple summary of the notice here.',
    },
  },
  {
    selector: '#notice-list-section',
    title: { bn: 'ধাপ ৪: নোটিশ দেখা ও পিডিএফ ডাউনলোড', en: 'Step 4: View & Download PDF' },
    body: {
      bn: 'তালিকার ডানপাশে থাকা দেখুন বা পিডিএফ বাটনে ক্লিক করে মূল সরকারি নথি ডাউনলোড করুন।',
      en: 'Click View or PDF on the right of any row to open or download the official document.',
    },
    easy: {
      bn: 'ডানপাশের দেখুন বা পিডিএফ বাটনে ক্লিক করুন।',
      en: 'Click View or PDF on the right.',
    },
  },
];

export const HOME_WALKTHROUGHS: Record<string, GuideStep[]> = {
  search: [
    {
      selector: '#hero-search-form',
      title: { bn: 'ধাপ ১: সার্চ বক্সে লিখুন', en: 'Step 1: Type in the Search Box' },
      body: {
        bn: 'ব্রডব্যান্ড, বিল, ডোমেইন বা যেকোনো সেবার নাম লিখে খুঁজুন বাটনে ক্লিক করুন।',
        en: 'Type a service name such as broadband, bill, or domain, then press Search.',
      },
      easy: {
        bn: 'বক্সে সেবার নাম লিখুন এবং খুঁজুন চাপুন।',
        en: 'Type what you need and press Search.',
      },
    },
    {
      selector: '#guided-citizen',
      title: { bn: 'ধাপ ২: সহজ নির্দেশনা কার্ড দেখুন', en: 'Step 2: Use Guided Quick Actions' },
      body: {
        bn: 'সার্চ না করেও আপনি "আপনি কী করতে চান?" অংশ থেকে সরাসরি কাজের কার্ড বেছে নিতে পারেন।',
        en: 'You can also pick a goal directly from the "What would you like to do?" cards.',
      },
      easy: {
        bn: 'নিচের সহজ কার্ড থেকে আপনার কাজ বেছে নিন।',
        en: 'Or pick a simple card below.',
      },
    },
  ],
  internet: [
    {
      selector: '#quick-services',
      title: {
        bn: 'ধাপ ১: ব্রডব্যান্ড ইন্টারনেট কার্ড খুঁজুন',
        en: 'Step 1: Locate Broadband Internet',
      },
      body: {
        bn: 'দ্রুত নাগরিক সেবা অংশে "ব্রডব্যান্ড ইন্টারনেট" কার্ডটি দেখুন।',
        en: 'Find the "Broadband Internet (Jibon / GPON)" card in Quick Access Services.',
      },
      easy: {
        bn: '"ব্রডব্যান্ড ইন্টারনেট" কার্ডটি দেখুন।',
        en: 'Find the "Broadband Internet" card.',
      },
    },
    {
      selector: '#quick-services',
      title: { bn: 'ধাপ ২: প্যাকেজ ও কভারেজ জানুন', en: 'Step 2: Check Packages & Coverage' },
      body: {
        bn: 'ব্রডব্যান্ড দেখুন লিংকে গিয়ে আপনার এলাকায় জিপন (GPON) ফাইবার সংযোগের সুবিধা ও প্যাকেজ তথ্য দেখুন।',
        en: 'Open Explore Broadband to review available packages and check area coverage.',
      },
      easy: {
        bn: 'আপনার এলাকায় ইন্টারনেট আছে কিনা এবং প্যাকেজের দাম দেখুন।',
        en: 'Check if your area has coverage and view packages.',
      },
    },
    {
      selector: '#quick-services',
      title: {
        bn: 'ধাপ ৩: প্রয়োজনীয় কাগজপত্র ও আবেদন',
        en: 'Step 3: Requirements & Application Channel',
      },
      body: {
        bn: 'জাতীয় পরিচয়পত্র ও ঠিকানার তথ্য প্রস্তুত রেখে অনলাইনে সেবার আবেদন (OSS) অথবা নিকটস্থ বিটিসিএল অফিসে যোগাযোগ করুন।',
        en: 'Prepare your NID and address details, then apply via the One Stop Service (OSS) portal or local BTCL office.',
      },
      easy: {
        bn: 'এনআইডি কার্ড নিয়ে অনলাইনে (OSS) বা বিটিসিএল অফিসে আবেদন করুন।',
        en: 'Use your NID to apply via OSS or your local BTCL office.',
      },
    },
  ],
  notice: [
    {
      selector: '#latest-notices',
      title: { bn: 'ধাপ ১: নোটিশ বোর্ডে যান', en: 'Step 1: Open the Notice Board' },
      body: {
        bn: 'সর্বশেষ নোটিশগুলো এখানে দেখুন অথবা "সব দেখুন" বাটনে ক্লিক করে পূর্ণাঙ্গ নোটিশ বোর্ডে যান।',
        en: 'Browse recent notices here or click "View All Notices" to open the full Notice Board.',
      },
      easy: {
        bn: 'সব নোটিশ দেখতে "সব দেখুন" বাটনে চাপুন।',
        en: 'Press "View All Notices" to see all notices.',
      },
    },
    {
      selector: '#latest-notices',
      title: { bn: 'ধাপ ২: নোটিশ ও পিডিএফ ডাউনলোড', en: 'Step 2: View & Download Official PDF' },
      body: {
        bn: 'যেকোনো নোটিশের পাশে থাকা "দেখুন" বা "পিডিএফ ডাউনলোড" বাটনে ক্লিক করে মূল সরকারি নথি সংগ্রহ করুন।',
        en: 'Click "View" or "Download PDF" beside any notice to read or save the official document.',
      },
      easy: {
        bn: 'নোটিশ পড়তে দেখুন বা পিডিএফ ডাউনলোড চাপুন।',
        en: 'Press View or Download PDF to read the notice.',
      },
    },
  ],
  bill: [
    {
      selector: '#quick-services',
      title: { bn: 'ধাপ ১: বিল পরিশোধ সেবা খুঁজুন', en: 'Step 1: Locate Bill Payment' },
      body: {
        bn: 'দ্রুত নাগরিক সেবা অংশে "বিল পরিশোধ" কার্ডে ক্লিক করে মাসিক বিল পরিশোধের নির্দেশনা দেখুন।',
        en: 'Locate the "Bill Payment" card under Quick Access Services.',
      },
      easy: { bn: '"বিল পরিশোধ" কার্ডে যান।', en: 'Go to the "Bill Payment" card.' },
    },
    {
      selector: '#quick-services',
      title: {
        bn: 'ধাপ ২: অনুমোদিত পেমেন্ট মাধ্যম ও সহায়তা',
        en: 'Step 2: Payment Channels & Assistance',
      },
      body: {
        bn: 'বিটিসিএল অনলাইন বিলিং পোর্টাল অথবা AkPay-এর মাধ্যমে টেলিফোন ও ব্রডব্যান্ড বিল পরিশোধের নিয়ম অনুসরণ করুন। সহায়তার জন্য ৩৩৩ বা গ্রাহক সেবায় যোগাযোগ করুন।',
        en: 'Follow official Online Billing or AkPay instructions for telephone and broadband bills. Contact 333 or Customer Support if you need help.',
      },
      easy: {
        bn: 'অনলাইন বিলিং বা একপে (AkPay) দিয়ে বিল দেওয়ার নিয়ম দেখুন। সাহায্যের জন্য ৩৩৩ নম্বরে কল করুন।',
        en: 'Follow Online Billing or AkPay instructions. Call 333 for help.',
      },
    },
  ],
  complaint: [
    {
      selector: '#citizen-assistance',
      title: { bn: 'ধাপ ১: গ্রাহক সহায়তা বিভাগ খুঁজুন', en: 'Step 1: Locate Customer Support' },
      body: {
        bn: 'পাতার নিচের "সহায়তা, অভিযোগ ও জরুরি যোগাযোগ" বিভাগে যান।',
        en: 'Scroll to the "Citizen Assistance" section near the bottom of the page.',
      },
      easy: {
        bn: 'নিচের "সহায়তা ও যোগাযোগ" অংশে যান।',
        en: 'Go to the "Citizen Assistance" section.',
      },
    },
    {
      selector: '#citizen-assistance',
      title: { bn: 'ধাপ ২: অভিযোগ দাখিল ও ট্র্যাকিং', en: 'Step 2: Submit & Track Complaint' },
      body: {
        bn: 'আপনার সংযোগ নম্বর ও সমস্যার বিবরণ দিয়ে "অনলাইন অভিযোগ দাখিল করুন" নির্দেশনা অনুসরণ করুন এবং প্রাপ্ত রেফারেন্স নম্বর দিয়ে অবস্থান জানুন।',
        en: 'Have your connection number and issue details ready, follow "Submit Online Complaint", and use your reference number to track status.',
      },
      easy: {
        bn: 'আপনার ফোন/সংযোগ নম্বর দিয়ে অভিযোগ জানান এবং নম্বরটি সংরক্ষণ করুন।',
        en: 'Submit your issue with your connection number and save the reference.',
      },
    },
  ],
};

export const NOTICE_WALKTHROUGHS: Record<string, GuideStep[]> = {
  notice: [
    {
      selector: '#notice-filter-section',
      title: { bn: 'ধাপ ১: কীওয়ার্ড লিখুন', en: 'Step 1: Enter a Keyword' },
      body: {
        bn: 'নোটিশের শিরোনাম বা বিষয় যেমন "নিয়োগ" বা "ছুটি" লিখে খুঁজুন চাপুন।',
        en: 'Type a keyword such as "Recruitment" or "Leave" in the search box.',
      },
      easy: { bn: 'বক্সে নোটিশের নাম লিখুন।', en: 'Type the notice topic in the box.' },
    },
    {
      selector: '#notice-category',
      title: { bn: 'ধাপ ২: ক্যাটাগরি বা তারিখ বাছুন', en: 'Step 2: Filter by Category or Date' },
      body: {
        bn: 'নির্দিষ্ট ধরনের নোটিশ পেতে ক্যাটাগরি ড্রপডাউন বা প্রকাশের তারিখ নির্বাচন করুন।',
        en: 'Select a category or publication date to narrow down the list.',
      },
      easy: { bn: 'ক্যাটাগরি বা তারিখ বেছে নিন।', en: 'Pick a category or date.' },
    },
    {
      selector: '#notice-list-section',
      title: {
        bn: 'ধাপ ৩: নোটিশ খুলুন ও পিডিএফ ডাউনলোড করুন',
        en: 'Step 3: Open Notice & Download Official PDF',
      },
      body: {
        bn: 'সংশ্লিষ্ট নোটিশের সারিতে থাকা "দেখুন" বা "পিডিএফ" বাটনে ক্লিক করে মূল সরকারি নথি দেখুন ও ডাউনলোড করুন।',
        en: 'Click "View" or "PDF" in the notice row to read and download the official document.',
      },
      easy: {
        bn: 'দেখুন বা পিডিএফ বাটন চেপে নথি ডাউনলোড করুন।',
        en: 'Press View or PDF to download the file.',
      },
    },
  ],
  internet: HOME_WALKTHROUGHS.internet,
  bill: HOME_WALKTHROUGHS.bill,
  complaint: HOME_WALKTHROUGHS.complaint,
};

export function triggerNoticeDocumentDownload(notice: NoticeItem, lang: 'bn' | 'en' = 'bn') {
  const filename = notice.pdfFileName || `BTCL-Notice-${notice.id}.txt`;
  const category = noticeCategoryLabel(notice.category, lang);
  const lines = lang === 'bn' ? [
    'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
    'ডাক ও টেলিযোগাযোগ বিভাগ, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
    '============================================================',
    `স্মারক নম্বর: ${notice.referenceNo}`,
    `প্রকাশের তারিখ: ${notice.dateBn}`,
    `ক্যাটাগরি: ${category}`,
    `জারিকারী দপ্তর: ${notice.issuedBy}`,
    '', 'শিরোনাম:', notice.titleBn,
    '', 'সারসংক্ষেপ:', notice.summaryBn,
    '', 'সহজ নির্দেশনা:',
    ...notice.easyStepsBn.map((s, i) => `${i + 1}. ${s}`),
    '', '© ২০২৬ বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (বিটিসিএল)',
  ] : [
    'Bangladesh Telecommunications Company Limited (BTCL)',
    'Posts and Telecommunications Division, Government of Bangladesh',
    '============================================================',
    `Reference: ${TO_ENGLISH_DIGITS(notice.referenceNo)}`,
    `Published: ${notice.isoDate}`,
    `Category: ${category}`,
    `Issued by: ${notice.issuedByEn || 'BTCL Head Office'}`,
    '', 'Title:', notice.titleEn,
    '', 'Summary:', notice.summaryEn,
    '', 'Easy Read Steps:',
    ...notice.easyStepsEn.map((s, i) => `${i + 1}. ${s}`),
    '', '© 2026 Bangladesh Telecommunications Company Limited (BTCL)',
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.replace(/\.pdf$/i, '.txt');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
