"use client";

import { useState } from "react";

interface ContactCTAProps {
  headingPrefix?: string;
  headingHighlight?: string;
}

const PHONE_DISPLAY = "+91 90258 73422";
const PHONE_RAW = "+919025873422";
const WHATSAPP_URL = `https://wa.me/919025873422?text=${encodeURIComponent(
  "Hi DhineshBuilds, I'd like to discuss a project."
)}`;
const EMAIL = "dhineshbuilder@gmail.com";

export default function ContactCTA({
  headingPrefix = "Let's Build",
  headingHighlight = "Something Real.",
}: ContactCTAProps) {
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  const handleCopy = (type: "phone" | "email", value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-14 sm:py-20 px-6 sm:px-8 lg:px-12 bg-[#f8fafc] border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Compact Header */}
        <div className="max-w-2xl space-y-3 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-slate-600">
              Direct Contact • No Forms
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
            {headingPrefix}{" "}
            <span className="text-[#10b981]">{headingHighlight}</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Skip the forms — reach out directly on WhatsApp, phone, or email for
            a fast reply from Erode, Tamil Nadu – 638009.
          </p>
        </div>

        {/* 3 Direct Redirect Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* WhatsApp Direct (Primary Highlight) */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-[#0f172a] text-[#f8fafc] border border-[#0f172a] hover:border-[#10b981] p-6 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-[#10b981] text-[#0f172a] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3-1.297-4.969-4.328-5.125-4.531-.141-.203-1.219-1.625-1.219-3.094s.766-2.203 1.047-2.5c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.219.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.313.156.531.234.609.359.078.125.078.734-.172 1.438z" />
                </svg>
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#34d399]">
                Fastest ↗
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                WhatsApp Chat
              </p>
              <p className="font-heading text-lg sm:text-xl font-bold text-white">
                {PHONE_DISPLAY}
              </p>
              <p className="text-xs text-slate-300 pt-1 group-hover:text-[#34d399] transition-colors">
                Open WhatsApp chat →
              </p>
            </div>
          </a>

          {/* Phone Call Direct */}
          <div className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0f172a] p-6 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-[#0f172a] flex items-center justify-center shrink-0 group-hover:bg-[#0f172a] group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", PHONE_DISPLAY)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600 hover:text-[#0f172a] hover:border-slate-300 transition-colors cursor-pointer"
              >
                {copied === "phone" ? "Copied!" : "Copy"}
              </button>
            </div>

            <a href={`tel:${PHONE_RAW}`} className="space-y-1 block">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Phone Call
              </p>
              <p className="font-heading text-lg sm:text-xl font-bold text-[#0f172a]">
                {PHONE_DISPLAY}
              </p>
              <p className="text-xs text-slate-600 pt-1 group-hover:text-[#059669] transition-colors">
                Call directly →
              </p>
            </a>
          </div>

          {/* Email Direct */}
          <div className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0f172a] p-6 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-[#0f172a] flex items-center justify-center shrink-0 group-hover:bg-[#0f172a] group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", EMAIL)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600 hover:text-[#0f172a] hover:border-slate-300 transition-colors cursor-pointer"
              >
                {copied === "email" ? "Copied!" : "Copy"}
              </button>
            </div>

            <a href={`mailto:${EMAIL}`} className="space-y-1 block min-w-0">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Email
              </p>
              <p className="font-heading text-base sm:text-lg font-bold text-[#0f172a] truncate">
                {EMAIL}
              </p>
              <p className="text-xs text-slate-600 pt-1 group-hover:text-[#059669] transition-colors">
                Send an email →
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
