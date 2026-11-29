"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How much does a website, app, or custom software cost?",
    answer:
      "Pricing depends on the features you need. Once we understand your idea, we give you a clear, fixed quote upfront with no hidden charges.",
  },
  {
    question: "How long does it take to build and launch?",
    answer:
      "AI video ads take around 48 hours, business websites take 1–2 weeks, and custom mobile apps or POS/billing software usually take 2–6 weeks.",
  },
  {
    question: "Will it work properly on mobile phones and tablets?",
    answer:
      "Yes — everything we build is tested to look sharp and run fast on phones, tablets, laptops, and desktops.",
  },
  {
    question: "Will I own my website, domain, and code?",
    answer:
      "Yes — 100%. Upon completion, your domain, hosting account, and project source code belong completely to you.",
  },
  {
    question: "Can you help with updates and support after launch?",
    answer:
      "Yes — we handle ongoing bug fixes, new feature updates, hosting, and backups whenever you need.",
  },
  {
    question: "How do we get started?",
    answer:
      "Click Get a Quote, share a few lines about what you need, and we'll get back to you within 24 hours with a clear plan and timeline.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-white border-t border-slate-200/80">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto space-y-2.5 text-center">
          <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#0066ff] inline-flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
            <span>GOT QUESTIONS?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09172c] tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Clear answers about pricing, timelines, ownership, and ongoing support.
          </p>
        </div>

        {/* Centered Accordion List */}
        <div className="max-w-5xl mx-auto space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-[#f8fbfe] border-[#0066ff]/50 shadow-xs"
                    : "bg-white border-slate-200 hover:border-[#0066ff]/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base font-bold transition-colors ${
                      isOpen ? "text-[#0066ff]" : "text-[#09172c]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-[#0066ff] text-white rotate-180"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
