'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  Phone,
  Printer,
  User,
  X,
} from 'lucide-react';
import { usePortal } from '@/components/portal-context';
import {
  REGIONAL_OFFICES,
  SEAT_PLAN_ROWS,
  TO_ENGLISH_DIGITS,
  URGENT_NOTICE,
  triggerNoticeDocumentDownload,
  noticeCategoryLabel,
} from '@/lib/portal-data';

function ComplaintFormContent({ onClose }: { onClose: () => void }) {
  const { lang, showToast } = usePortal();
  const [name, setName] = useState('');
  const [connectionNo, setConnectionNo] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('broadband');
  const [details, setDetails] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `BTCL-GRV-${String(Math.floor(100000 + Math.random() * 899999))}`;
    setTicketId(generated);
    showToast(lang === 'bn'
      ? `অভিযোগ সফলভাবে গ্রহণ করা হয়েছে • রেফারেন্স: ${generated}`
      : `Complaint submitted successfully • Reference: ${generated}`);
  };

  if (ticketId) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-6">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-light text-primary-dark">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="font-headline text-headline-md text-on-surface">
            {lang === 'bn' ? 'অভিযোগ সফলভাবে দাখিল হয়েছে' : 'Complaint Submitted Successfully'}
          </h3>
          <p className="font-body text-body-md text-on-surface-muted">
            {lang === 'bn'
              ? 'আপনার সেবা সংক্রান্ত অভিযোগ নিবন্ধিত হয়েছে। ফলো-আপের জন্য এই ট্র্যাকিং নম্বরটি সংরক্ষণ করুন।'
              : 'Your service complaint has been registered. Save this tracking number for follow-up.'}
          </p>
        </div>
        <div className="px-5 py-3 rounded-lg bg-primary-light border border-primary font-label text-title-md text-primary-dark tabular-nums">
          {ticketId}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 px-6 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark"
        >
          {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="grv-name" className="font-label text-label-md text-on-surface">
            {lang === 'bn' ? 'গ্রাহকের নাম *' : 'Full Name *'}
          </label>
          <input
            id="grv-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your name'}
            className="min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="grv-phone" className="font-label text-label-md text-on-surface">
            {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
          </label>
          <input
            id="grv-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={lang === 'bn' ? '০১XXXXXXXXX' : '01XXXXXXXXX'}
            className="min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface tabular-nums focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="grv-conn" className="font-label text-label-md text-on-surface">
            {lang === 'bn' ? 'সংযোগ / বিল নম্বর' : 'Connection / Bill Number'}
          </label>
          <input
            id="grv-conn"
            value={connectionNo}
            onChange={(e) => setConnectionNo(e.target.value)}
            placeholder={lang === 'bn' ? 'যেমন: ০২-৪৮৩১XXXX' : 'e.g. 02-4831XXXX'}
            className="min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface tabular-nums focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="grv-cat" className="font-label text-label-md text-on-surface">
            {lang === 'bn' ? 'সেবার ধরন' : 'Service Category'}
          </label>
          <select
            id="grv-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
          >
            <option value="broadband">
              {lang === 'bn' ? 'ব্রডব্যান্ড ইন্টারনেট (জিপন)' : 'Broadband Internet (GPON)'}
            </option>
            <option value="telephone">
              {lang === 'bn' ? 'টেলিফোন / ল্যান্ডলাইন' : 'Telephone / Landline'}
            </option>
            <option value="billing">
              {lang === 'bn' ? 'অনলাইন বিলিং / অ্যাকপে' : 'Online Billing / AkPay'}
            </option>
            <option value="domain">
              {lang === 'bn' ? '.bd / .বাংলা ডোমেইন' : '.bd / .বাংলা Domain'}
            </option>
            <option value="other">
              {lang === 'bn' ? 'অন্যান্য নাগরিক সেবা' : 'Other Citizen Service'}
            </option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="grv-details" className="font-label text-label-md text-on-surface">
          {lang === 'bn' ? 'সমস্যার বিবরণ *' : 'Complaint Details *'}
        </label>
        <textarea
          id="grv-details"
          required
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={lang === 'bn'
            ? 'আপনার সমস্যার সংক্ষিপ্ত বিবরণ ও এলাকার নাম লিখুন...'
            : 'Describe your issue briefly and include your area name...'}
          className="px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 px-4 py-2 rounded border border-border-strong bg-surface text-on-surface font-label text-label-md hover:bg-background"
        >
          {lang === 'bn' ? 'বাতিল' : 'Cancel'}
        </button>
        <button
          type="submit"
          className="min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-primary-dark"
        >
          {lang === 'bn' ? 'অভিযোগ জমা দিন' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
}

function MyBtclFormContent({ onClose }: { onClose: () => void }) {
  const { lang, showToast } = usePortal();
  const [accountId, setAccountId] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast(lang === 'bn'
      ? 'MyBTCL ডেমো পোর্টালে ওটিপি অনুরোধ পাঠানো হয়েছে।'
      : 'An OTP request has been sent to the MyBTCL demo portal.');
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-4">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-light text-primary-dark">
          <User className="w-6 h-6" aria-hidden="true" />
        </span>
        <p className="font-body text-body-md text-on-surface">
          {lang === 'bn' ? (
            <>
              <strong>{accountId}</strong> নম্বরের জন্য একটি ডেমো যাচাইকরণ বার্তা তৈরি করা হয়েছে। বাস্তব বিল পরিশোধ ও সংযোগ ব্যবস্থাপনার জন্য মূল বিটিসিএল MyBTCL পোর্টাল ব্যবহার করুন।
            </>
          ) : (
            <>
              A demo verification message has been generated for <strong>{accountId}</strong>. Use the official BTCL MyBTCL portal for real bill payment and connection management.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-dark"
        >
          {lang === 'bn' ? 'সম্পন্ন' : 'Done'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <p className="font-body text-body-md text-on-surface-muted">
        {lang === 'bn'
          ? 'আপনার টেলিফোন নম্বর, ইউজার আইডি অথবা নিবন্ধিত মোবাইল নম্বর দিয়ে MyBTCL নাগরিক অ্যাকাউন্টে প্রবেশ করুন।'
          : 'Sign in to your MyBTCL citizen account with your telephone number, user ID, or registered mobile number.'}
      </p>
      <div className="flex flex-col gap-1">
        <label htmlFor="mybtcl-id" className="font-label text-label-md text-on-surface">
          {lang === 'bn' ? 'মোবাইল বা সংযোগ নম্বর *' : 'Mobile or Subscriber ID *'}
        </label>
        <input
          id="mybtcl-id"
          required
          value={accountId}
          onChange={(e) => setAccountId(e.target.value)}
          placeholder={lang === 'bn' ? '০১XXXXXXXXX / ০২-XXXXXXXX' : '01XXXXXXXXX / 02-XXXXXXXX'}
          className="min-h-11 px-3 py-2 rounded bg-background border border-border-strong font-body text-body-md text-on-surface tabular-nums focus:bg-surface focus:border-primary focus:ring-2 focus:ring-focus-ring focus:outline-none"
        />
      </div>
      <div className="flex items-center justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 px-4 py-2 rounded border border-border-strong bg-surface text-on-surface font-label text-label-md hover:bg-background"
        >
          {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
        </button>
        <button
          type="submit"
          className="min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-primary-dark"
        >
          {lang === 'bn' ? 'এগিয়ে যান' : 'Continue'}
        </button>
      </div>
    </form>
  );
}

export function PortalModals() {
  const { modal, closeModal, lang, showToast, toastMessage } = usePortal();

  const handleDownload = (notice: typeof URGENT_NOTICE) => {
    triggerNoticeDocumentDownload(notice, lang);
    showToast(lang === 'bn'
      ? `নথি ডাউনলোড শুরু হয়েছে • ${notice.id}`
      : `Document download started • ${notice.id}`);
  };

  return (
    <>
      {modal && (
        <>
          <div
            onClick={closeModal}
            className="fixed inset-0 bg-on-surface/50 z-50 no-print"
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] max-w-[94vw] max-h-[90vh] bg-surface border-2 border-primary rounded-xl shadow-xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-page-margin-mobile lg:px-gutter-lg py-gutter-md bg-primary-light border-b border-border flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-label-sm font-semibold text-primary-dark">
                  {modal.type === 'notice' && (lang === 'bn' ? 'সরকারি বিজ্ঞপ্তি' : 'Official Notice')}
                  {modal.type === 'seatplan' && (lang === 'bn' ? 'জরুরি বিজ্ঞপ্তি' : 'Important Notice')}
                  {modal.type === 'service' && (lang === 'bn' ? 'সেবা নির্দেশিকা' : 'BTCL Service Details')}
                  {modal.type === 'complaint' && (lang === 'bn' ? 'অভিযোগ নিষ্পত্তি' : 'Online Grievance Form')}
                  {modal.type === 'offices' && (lang === 'bn' ? 'আঞ্চলিক কার্যালয়' : 'Regional Office Directory')}
                  {modal.type === 'mybtcl' && (lang === 'bn' ? 'নাগরিক অ্যাকাউন্ট' : 'MyBTCL Portal')}
                  {modal.type === 'about' && (lang === 'bn' ? 'প্রতিষ্ঠান পরিচিতি' : 'About BTCL')}
                </span>
                <h2 className="font-title text-title-md text-on-surface leading-snug">
                  {modal.type === 'notice' && (lang === 'bn' ? modal.notice.titleBn : modal.notice.titleEn)}
                  {modal.type === 'seatplan' && (lang === 'bn'
                    ? 'সহকারী ব্যবস্থাপক (কারিগরি) লিখিত পরীক্ষার সীটপ্ল্যান'
                    : 'Assistant Manager (Technical) Written Exam Seat Plan')}
                  {modal.type === 'service' && (lang === 'bn' ? modal.service.titleBn : modal.service.titleEn)}
                  {modal.type === 'complaint' && (lang === 'bn' ? 'অনলাইন অভিযোগ দাখিল করুন' : 'Submit an Online Complaint')}
                  {modal.type === 'offices' && (lang === 'bn' ? 'বিটিসিএল প্রধান ও আঞ্চলিক কার্যালয় তালিকা' : 'BTCL Head & Regional Offices Directory')}
                  {modal.type === 'mybtcl' && (lang === 'bn' ? 'MyBTCL নাগরিক পোর্টালে প্রবেশ করুন' : 'Sign In to MyBTCL Citizen Portal')}
                  {modal.type === 'about' && (lang === 'bn'
                    ? 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড'
                    : 'Bangladesh Telecommunications Company Limited')}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label={lang === 'bn' ? 'ডায়ালগ বন্ধ করুন' : 'Close dialog'}
                className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface border border-border-strong text-on-surface hover:bg-background shrink-0 no-print"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-page-margin-mobile lg:p-gutter-lg flex flex-col gap-gutter-md">
              {modal.type === 'notice' && (
                <>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-label-sm text-on-surface-muted border-b border-border pb-3 tabular-nums">
                    <span>
                      {lang === 'bn'
                        ? `স্মারক: ${modal.notice.referenceNo}`
                        : `Reference: ${TO_ENGLISH_DIGITS(modal.notice.referenceNo)}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'bn'
                        ? `ক্যাটাগরি: ${noticeCategoryLabel(modal.notice.category, 'bn')}`
                        : `Category: ${noticeCategoryLabel(modal.notice.category, 'en')}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'bn'
                        ? `প্রকাশ: ${modal.notice.dateBn}`
                        : `Published: ${modal.notice.isoDate}`}
                    </span>
                  </div>
                  <div className="bg-background border border-border rounded-lg p-gutter-md flex flex-col gap-2">
                    <span className="font-label text-label-sm font-semibold text-on-surface-muted">
                      {lang === 'bn' ? 'মূল সারসংক্ষেপ' : 'Official Summary'}
                    </span>
                    <p className="font-body text-body-md text-on-surface">
                      {lang === 'bn' ? modal.notice.summaryBn : modal.notice.summaryEn}
                    </p>
                  </div>
                  <div className="bg-primary-light border border-primary rounded-lg p-gutter-md flex flex-col gap-2">
                    <span className="font-label text-label-sm font-semibold text-primary-dark">
                      {lang === 'bn' ? 'সহজ ভাষায় নির্দেশনা' : 'Easy Read Key Points'}
                    </span>
                    <ol className="list-decimal pl-5 flex flex-col gap-1 font-body text-body-md text-on-surface">
                      {(lang === 'bn' ? modal.notice.easyStepsBn : modal.notice.easyStepsEn).map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <p className="font-label text-label-sm text-on-surface-muted">
                    {lang === 'bn'
                      ? `জারিকারী দপ্তর: ${modal.notice.issuedBy}`
                      : `Issued by: ${modal.notice.issuedByEn || 'BTCL Head Office'}`}
                  </p>
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-border no-print">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 min-h-11 px-4 py-2 rounded border border-border-strong bg-surface text-on-surface font-label text-label-md hover:bg-background"
                    >
                      <Printer className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'প্রিন্ট' : 'Print'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(modal.notice)}
                      className="inline-flex items-center gap-1.5 min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-primary-dark"
                    >
                      {modal.notice.hasPdf ? (
                        <Download className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <FileText className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {lang === 'bn'
                          ? (modal.notice.hasPdf ? 'নোটিশ ডাউনলোড করুন (পিডিএফ সারসংক্ষেপ)' : 'নোটিশের কপি ডাউনলোড করুন')
                          : (modal.notice.hasPdf ? 'Download Notice (PDF Summary)' : 'Download Notice Copy')}
                      </span>
                    </button>
                  </div>
                </>
              )}

              {modal.type === 'seatplan' && (
                <>
                  <p className="font-body text-body-md text-on-surface">
                    {lang === 'bn' ? URGENT_NOTICE.summaryBn : URGENT_NOTICE.summaryEn}
                  </p>
                  <div className="border border-border rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-background border-b border-border font-label text-label-sm text-on-surface-muted">
                            <th className="py-2.5 px-3">{lang === 'bn' ? 'রোল নম্বর' : 'Roll Number'}</th>
                            <th className="py-2.5 px-3">{lang === 'bn' ? 'পরীক্ষার কেন্দ্র' : 'Exam Center'}</th>
                            <th className="py-2.5 px-3">{lang === 'bn' ? 'কক্ষ ও সময়' : 'Room & Time'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border font-body text-body-md">
                          {SEAT_PLAN_ROWS.map((row) => (
                            <tr key={row.rollRange}>
                              <td className="py-3 px-3 font-semibold tabular-nums whitespace-nowrap text-on-surface">
                                {lang === 'bn' ? row.rollRange : row.rollRangeEn}
                              </td>
                              <td className="py-3 px-3">
                                <div className="text-on-surface">
                                  {lang === 'bn' ? row.centerBn : row.centerEn}
                                </div>
                              </td>
                              <td className="py-3 px-3 font-label text-label-sm text-on-surface-muted tabular-nums">
                                <div>{lang === 'bn' ? row.roomBn : row.roomEn}</div>
                                <div>{lang === 'bn' ? row.timeBn : row.timeEn}</div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-border no-print">
                    <button
                      type="button"
                      onClick={() => handleDownload(URGENT_NOTICE)}
                      className="inline-flex items-center gap-1.5 min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-primary-dark"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'সীটপ্ল্যান ডাউনলোড করুন' : 'Download Seat Plan'}</span>
                    </button>
                  </div>
                </>
              )}

              {modal.type === 'service' && (
                <>
                  {(lang === 'bn' ? modal.service.subtitleBn : modal.service.subtitleEn) && (
                    <p className="font-label text-label-md text-primary-dark font-semibold">
                      {lang === 'bn' ? modal.service.subtitleBn : modal.service.subtitleEn}
                    </p>
                  )}
                  <p className="font-body text-body-md text-on-surface">
                    {lang === 'bn' ? modal.service.easySummaryBn : modal.service.easySummaryEn}
                  </p>
                  <div className="bg-background border border-border rounded-lg p-gutter-md flex flex-col gap-2">
                    <span className="font-label text-label-sm font-semibold text-on-surface">
                      {lang === 'bn' ? 'প্রয়োজনীয় তথ্য ও কাগজপত্র' : 'Requirements'}
                    </span>
                    <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-body-md text-on-surface">
                      {(lang === 'bn' ? modal.service.requirementsBn : modal.service.requirementsEn).map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-primary-light border border-primary rounded-lg p-gutter-md flex flex-col gap-1">
                    <span className="font-label text-label-sm font-semibold text-primary-dark">
                      {lang === 'bn' ? 'আবেদনের মাধ্যম' : 'Service Channel'}
                    </span>
                    <p className="font-body text-body-md text-on-surface">
                      {lang === 'bn' ? modal.service.channelsBn : modal.service.channelsEn}
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="min-h-11 px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-primary-dark"
                    >
                      {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                    </button>
                  </div>
                </>
              )}

              {modal.type === 'complaint' && <ComplaintFormContent onClose={closeModal} />}

              {modal.type === 'offices' && (
                <div className="flex flex-col gap-3">
                  {REGIONAL_OFFICES.map((office) => (
                    <div
                      key={lang === 'bn' ? office.divisionBn : office.divisionEn}
                      className="bg-background border border-border rounded-lg p-gutter-md flex flex-col gap-1.5"
                    >
                      <h3 className="font-title text-label-lg text-on-surface">{lang === 'bn' ? office.divisionBn : office.divisionEn}</h3>
                      <p className="font-body text-body-md text-on-surface-muted flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-primary-dark shrink-0 mt-1" aria-hidden="true" />
                        <span>{lang === 'bn' ? office.addressBn : office.addressEn}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-label-sm text-on-surface tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-primary-dark" aria-hidden="true" />
                          {lang === 'bn' ? office.phoneBn : office.phoneEn}
                        </span>
                        <span className="text-on-surface-muted">{lang === 'bn' ? office.hoursBn : office.hoursEn}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {modal.type === 'mybtcl' && <MyBtclFormContent onClose={closeModal} />}

              {modal.type === 'about' && (
                <div className="flex flex-col gap-3">
                  <p className="font-body text-body-md text-on-surface">
                    {lang === 'bn'
                      ? 'ডাক ও টেলিযোগাযোগ বিভাগের অধীনস্থ রাষ্ট্রায়ত্ত টেলিযোগাযোগ সংস্থা হিসেবে বিটিসিএল (বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড) দেশব্যাপী আধুনিক ফাইবার অপটিক নেটওয়ার্ক, জিপন (GPON) ব্রডব্যান্ড ইন্টারনেট, ফিক্সড টেলিফোন, আইপিটিভি/টেলিসেবা এবং .bd ও .বাংলা ডোমেইন সেবা পরিচালনা করে আসছে।'
                      : 'Established as Bangladesh’s national telecommunications operator under the Posts and Telecommunications Division, BTCL delivers reliable broadband connectivity, enterprise data circuits, national domain infrastructure, and citizen-friendly digital services across all 64 districts.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="bg-primary-light border border-border rounded-lg p-3">
                      <div className="font-title text-title-md text-primary-dark tabular-nums">
                        {lang === 'bn' ? '৬৪ জেলা' : '64 Districts'}
                      </div>
                      <div className="font-label text-label-sm text-on-surface-muted">
                        {lang === 'bn' ? 'ফাইবার নেটওয়ার্ক কভারেজ' : 'Fiber Network Coverage'}
                      </div>
                    </div>
                    <div className="bg-primary-light border border-border rounded-lg p-3">
                      <div className="font-title text-title-md text-primary-dark tabular-nums">
                        {lang === 'bn' ? '৩৩৩' : '333'}
                      </div>
                      <div className="font-label text-label-sm text-on-surface-muted">
                        {lang === 'bn' ? 'সরকারি তথ্য ও সেবা' : 'National Information & Service'}
                      </div>
                    </div>
                    <div className="bg-primary-light border border-border rounded-lg p-3">
                      <div className="font-title text-title-md text-primary-dark tabular-nums">
                        {lang === 'bn' ? '১০০%' : '100%'}
                      </div>
                      <div className="font-label text-label-sm text-on-surface-muted">
                        {lang === 'bn' ? 'অনলাইন বিলিং ও OSS সেবা' : 'Online Billing & OSS Services'}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Non-intrusive Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] max-w-[92vw] px-5 py-3 rounded-lg bg-primary-dark text-on-primary-dark border border-primary shadow-lg font-label text-label-md text-center no-print"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
