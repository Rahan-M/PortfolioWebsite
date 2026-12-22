'use client';

import React, { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';

interface EnquiryContextValue {
  openEnquiry: (initialBrief?: string) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

const DIRECT_EMAIL = 'contact@rahan.dev';

const BUDGET_OPTIONS = [
  'Under ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000 – ₹50,000',
  // '₹1,00,000+',
  // 'Hourly Consultation / Not sure yet',
  'Other',
];

const TIMELINE_OPTIONS = [
  'ASAP (1–2 weeks)',
  '2–4 weeks',
  '1–2 months',
  'Flexible / Ongoing',
  'Other',
];

const OPEN_ENQUIRY_EVENT = 'portfolio:open-enquiry';

const FALLBACK_CONTEXT: EnquiryContextValue = {
  openEnquiry: (initialBrief?: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(OPEN_ENQUIRY_EVENT, { detail: { initialBrief } })
      );
    }
  },
  closeEnquiry: () => {},
};

export function useEnquiry() {
  return useContext(EnquiryContext) ?? FALLBACK_CONTEXT;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [customBudget, setCustomBudget] = useState('');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [customTimeline, setCustomTimeline] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const openEnquiry = useCallback((initialBrief?: string) => {
    setSubmitted(false);
    setCopied(false);
    if (typeof initialBrief === 'string' && initialBrief.trim()) {
      setDetails(initialBrief);
    }
    setOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onOpenEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ initialBrief?: string }>).detail;
      openEnquiry(detail?.initialBrief);
    };
    window.addEventListener(OPEN_ENQUIRY_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_ENQUIRY_EVENT, onOpenEvent);
  }, [openEnquiry]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const resolvedBudget = budget === 'Other' ? customBudget.trim() || 'Other' : budget;
  const resolvedTimeline = timeline === 'Other' ? customTimeline.trim() || 'Other' : timeline;

  const formattedSummary = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Approximate Budget: ${resolvedBudget}`,
    `Expected Timeline: ${resolvedTimeline}`,
    '',
    'Project Details:',
    details,
  ].join('\n');

  const mailtoUrl = `mailto:${DIRECT_EMAIL}?subject=${encodeURIComponent(
    `Project Enquiry from ${name || 'Client'}`
  )}&body=${encodeURIComponent(formattedSummary)}`;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setDetails('');
    setBudget(BUDGET_OPTIONS[1]);
    setCustomBudget('');
    setTimeline(TIMELINE_OPTIONS[1]);
    setCustomTimeline('');
    setSubmitted(false);
    setCopied(false);
  };

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B132B]/55 p-4 backdrop-blur-xs"
          onClick={closeEnquiry}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#1C2541]/15 bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1C2541]/10 pb-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
                  Project Enquiry
                </div>
                <h2
                  id="enquiry-modal-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-[#0B132B]"
                >
                  Tell me about your project
                </h2>
                <p className="mt-1 text-xs text-[#3A506B]">
                  Share a few details below and I&apos;ll get back to you within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1C2541]/15 text-[#3A506B] transition hover:border-[#5BC0BE] hover:text-[#0B132B]"
                aria-label="Close enquiry form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-[#5BC0BE]/40 bg-[#5BC0BE]/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B132B]">
                    <Check className="h-4 w-4 text-[#5BC0BE]" />
                    Your email draft is ready to send
                  </div>
                  <p className="mt-1.5 text-xs text-[#1C2541]/85 leading-relaxed">
                    Your mail app should open with this enquiry pre-filled to{' '}
                    <span className="font-semibold text-[#0B132B]">{DIRECT_EMAIL}</span>. If it
                    didn&apos;t open automatically, copy the summary below or use the direct email link.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap rounded-xl border border-[#1C2541]/10 bg-[#5BC0BE]/5 p-4 text-xs font-mono text-[#1C2541]">
                  {formattedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5BC0BE] hover:text-[#0B132B]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1C2541]/20 bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0B132B] transition hover:border-[#5BC0BE] hover:text-[#5BC0BE]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#5BC0BE]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied Summary' : 'Copy Summary'}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="ml-auto text-xs font-medium text-[#3A506B] hover:text-[#0B132B] transition-colors"
                  >
                    Edit / New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#3A506B]/60 outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#3A506B]/60 outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                  >
                    What do you want built?
                  </label>
                  <textarea
                    id="enquiry-details"
                    required
                    rows={4}
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    placeholder="Describe your website, web app, AI integration, or technical consultation goals..."
                    className="w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#3A506B]/60 outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20 resize-y"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                    >
                      Approximate budget
                    </label>
                    <select
                      id="enquiry-budget"
                      value={budget}
                      onChange={(event) => setBudget(event.target.value)}
                      className="w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {budget === 'Other' && (
                      <input
                        id="enquiry-budget-custom"
                        type="text"
                        required
                        value={customBudget}
                        onChange={(event) => setCustomBudget(event.target.value)}
                        placeholder="Enter your approximate budget (e.g. ₹60,000)"
                        aria-label="Custom approximate budget"
                        className="mt-2 w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#3A506B]/60 outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20"
                      />
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-timeline"
                      className="block text-xs font-semibold text-[#0B132B] mb-1.5"
                    >
                      Expected timeline
                    </label>
                    <select
                      id="enquiry-timeline"
                      value={timeline}
                      onChange={(event) => setTimeline(event.target.value)}
                      className="w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20"
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {timeline === 'Other' && (
                      <input
                        id="enquiry-timeline-custom"
                        type="text"
                        required
                        value={customTimeline}
                        onChange={(event) => setCustomTimeline(event.target.value)}
                        placeholder="Enter your timeline (e.g. By March 2027)"
                        aria-label="Custom expected timeline"
                        className="mt-2 w-full rounded-xl border border-[#1C2541]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#3A506B]/60 outline-none transition focus:border-[#5BC0BE] focus:ring-2 focus:ring-[#5BC0BE]/20"
                      />
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#1C2541]/10 pt-5 mt-6">
                  <a
                    href={`mailto:${DIRECT_EMAIL}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3A506B] hover:text-[#5BC0BE] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Or email {DIRECT_EMAIL}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B132B] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0B132B]/15 transition hover:bg-[#5BC0BE] hover:text-[#0B132B]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
