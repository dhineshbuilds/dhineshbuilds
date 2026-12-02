"use client";

import { useState } from "react";

const HOME_FAQS = [
  {
    question: "What does DhineshBuilds specialize in?",
    answer:
      "We build custom web platforms and e-commerce stores, cross-platform mobile apps (Android & iOS), cloud and offline-first POS billing software, and commercial AI video campaigns for growing brands.",
  },
  {
    question: "Do you work with both direct businesses and digital agencies?",
    answer:
      "Yes. We partner directly with local and remote businesses (such as retail shops, laundries, and canteens) as well as digital marketing agencies that need reliable web engineering or AI video production for their client campaigns.",
  },
  {
    question: "Can your POS and billing software work offline and print thermal receipts?",
    answer:
      "Yes. We build offline-first Progressive Web Apps (PWAs) that keep billing smoothly even without internet, with direct 58mm and 80mm ESC/POS thermal receipt printing via USB or Web Bluetooth — no expensive proprietary hardware required.",
  },
  {
    question: "How long does a typical project take to launch?",
    answer:
      "Commercial AI video ads are typically delivered within 48 hours. Business websites usually take 1–2 weeks, while custom web platforms, POS systems, and mobile apps take 2–6 weeks depending on features and integrations.",
  },
  {
    question: "How does pricing work, and do I own my website or software?",
    answer:
      "Projects are quoted transparently based on your exact scope and milestones — no hidden retainers. Your site or application is deployed to your own domain and cloud accounts, and you retain full ownership of your brand assets and deliverables.",
  },
  {
    question: "Do you provide support and updates after launch?",
    answer:
      "Yes. Every launch includes post-delivery support for bug fixes and smooth handover, and we also offer ongoing maintenance whenever you need new features, UI updates, or scaling.",
  },
];

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="py-10 sm:py-14 px-6 sm:px-8 lg:px-12 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto space-y-7">
        {/* Header */}
        <div className="space-y-2 text-left">
          <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#0066ff] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2
            id="home-faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#09172c] tracking-tight"
          >
            Clear Answers Before We Start.
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {HOME_FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `home-faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "bg-[#f8fbff] border-[#0066ff]/40 shadow-2xs"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#09172c]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-[#0066ff] text-white rotate-180"
                        : "bg-slate-100 text-slate-600 rotate-0"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-4 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                  >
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
