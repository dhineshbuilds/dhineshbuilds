"use client";

import { useState, useEffect, useRef } from "react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: (cls?: string) => React.ReactNode;
}

const servicesList: ServiceItem[] = [
  {
    id: "flutter-mobile",
    title: "Mobile Apps",
    description:
      "Play Store Flutter & Android apps built for speed, live GPS, and offline reliability.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "fullstack-web",
    title: "Full-Stack Web & POS",
    description:
      "Next.js platforms, e-commerce checkouts, dashboards, and thermal-print POS systems.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "ai-video-ads",
    title: "AI Video Ads",
    description:
      "High-converting 9:16 vertical product commercials engineered to drive real sales.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "backend-cloud",
    title: "Real-Time Cloud & APIs",
    description:
      "Scalable Node.js APIs, WebSockets, and instant Firebase/Supabase data sync.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-slate-50/60 text-slate-900 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6">
        {/* Compact Section Header */}
        <div
          className={`space-y-1.5 text-left transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#0066ff] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
            <span>CORE CAPABILITIES</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Software Development &amp; AI Video Creation
          </h2>
        </div>

        {/* Ultra-Slim 4-Column Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {servicesList.map((service, index) => (
            <div
              key={service.id}
              style={{ transitionDelay: `${index * 60}ms` }}
              className={`h-full transition-all duration-500 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="group h-full p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-[#0066ff] shadow-2xs hover:shadow-sm transition-[border-color,box-shadow] duration-200 flex flex-col gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0066ff] group-hover:bg-[#0066ff] group-hover:text-white transition-[background-color,color] duration-200">
                  {service.icon("w-4.5 h-4.5")}
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900 tracking-tight group-hover:text-[#0066ff] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
