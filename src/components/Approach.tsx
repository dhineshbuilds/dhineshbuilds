"use client";

import { useState, useEffect, useRef } from "react";

interface PracticeItem {
  id: string;
  title: string;
  icon: (cls?: string) => React.ReactNode;
}

const engineeringPractices: PracticeItem[] = [
  {
    id: "clean-architecture",
    title: "Clean Architecture",
    icon: (cls = "w-6 h-6") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    ),
  },
  {
    id: "scalable-systems",
    title: "Scalable Systems",
    icon: (cls = "w-6 h-6") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <circle cx="6" cy="6" r="3" strokeWidth={2} />
        <circle cx="18" cy="6" r="3" strokeWidth={2} />
        <circle cx="12" cy="18" r="3" strokeWidth={2} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.5 7.5l4 7M15.5 7.5l-4 7M9 6h6" />
      </svg>
    ),
  },
  {
    id: "api-integration",
    title: "API Integration",
    icon: (cls = "w-6 h-6") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 3v4M15 3v4M7 7h10a2 2 0 012 2v4a6 6 0 01-6 6h-2a6 6 0 01-6-6V9a2 2 0 012-2zM12 19v4"
        />
      </svg>
    ),
  },
  {
    id: "testing",
    title: "Testing & Reliability",
    icon: (cls = "w-6 h-6") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 7H9L8 4z"
        />
      </svg>
    ),
  },
  {
    id: "performance",
    title: "Performance & UX",
    icon: (cls = "w-6 h-6") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l2.5 2.5M12 2a10 10 0 100 20 10 10 0 000-20z"
        />
      </svg>
    ),
  },
  {
    id: "cicd",
    title: "CI/CD & Releases",
    icon: (cls = "w-6 h-6") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    ),
  },
];

export default function Approach() {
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
        threshold: 0.1,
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
      id="approach"
      className="relative py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-white text-slate-900 border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-6 sm:space-y-8">
          <div
            className={`space-y-3 max-w-2xl mx-auto transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0066ff] flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
              <span>ENGINEERING RIGOR</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              How I Engineer Software
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Beyond building screens — the architectural disciplines and engineering standards behind every app I ship.
            </p>
          </div>

          {/* 6 Practices in a Single Responsive Row */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6 justify-items-center items-start pt-2 transition-all duration-700 delay-150 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {engineeringPractices.map((practice, index) => (
              <div
                key={practice.id}
                style={{ transitionDelay: `${index * 50}ms` }}
                className="group flex flex-col items-center gap-3 cursor-default"
              >
                {/* Node Container */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-[#0066ff] group-hover:bg-blue-50/50 group-hover:border-[#0066ff]/40 transition-[background-color,border-color,color] duration-200 shadow-2xs">
                  {practice.icon("w-6 h-6 sm:w-7 sm:h-7")}
                </div>

                {/* Practice Label */}
                <span className="text-xs sm:text-sm font-semibold text-slate-800 text-center tracking-tight group-hover:text-[#0066ff] transition-colors leading-snug">
                  {practice.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
