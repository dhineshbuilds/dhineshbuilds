"use client";

import { useState, useEffect, useRef } from "react";

const deliverySteps = [
  {
    id: "discovery",
    title: "Discovery & Scope",
    description:
      "Clear consultation to map your business goals, feature requirements, and realistic project timeline.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    id: "architecture",
    title: "Architecture & UI",
    description:
      "Clean system architecture, database schema planning, and modern user interface design before coding.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: "build",
    title: "Build & Live Demos",
    description:
      "Iterative engineering sprints with regular staging previews so you can test progress at every step.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    id: "launch",
    title: "Security & Launch",
    description:
      "Thorough QA testing, cloud deployment on Vercel or VPS, custom domain DNS, and SSL setup.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: "support",
    title: "Ongoing Support",
    description:
      "Post-launch updates, automated backups, performance monitoring, and direct technical support.",
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
];

export default function DeliveryProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % deliverySteps.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      ref={sectionRef}
      className="py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-[#f8fafc] bg-tech-grid border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Left-Aligned Header */}
        <div
          className={`max-w-2xl space-y-2.5 text-left transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#10b981] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            <span>PROVEN DELIVERY PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
            How We Deliver Your Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A transparent, step-by-step engineering workflow designed to avoid surprises, ship on time, and keep your software reliable.
          </p>
        </div>

        {/* 5 Process Cards with Vector Icons & Animated Directional Arrows */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4 items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {deliverySteps.map((item, idx) => {
            const isActive = idx === activeStep;
            const hasNext = idx < deliverySteps.length - 1;

            return (
              <div
                key={item.id}
                style={{ transitionDelay: `${idx * 110}ms` }}
                className={`relative flex transition-all duration-600 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <div
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`group w-full p-5 rounded-2xl bg-white border transition-all duration-300 flex flex-col gap-4 ${
                    isActive
                      ? "border-[#10b981] -translate-y-1 shadow-[0_12px_30px_rgba(16,185,129,0.14)]"
                      : "border-[#dbeafe] hover:border-[#10b981] shadow-2xs hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(16,185,129,0.1)]"
                  }`}
                >
                  {/* Vector Icon Badge & Indicator */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-300 ${
                        isActive
                          ? "bg-[#0f172a] text-[#f8fafc] border-[#0f172a]"
                          : "bg-slate-100 text-[#0f172a] border-slate-200 group-hover:bg-[#10b981] group-hover:text-white group-hover:border-[#10b981]"
                      }`}
                    >
                      {item.icon("w-5 h-5")}
                    </div>
                    <span
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-[#10b981] animate-pulse" : "bg-[#34d399]/60"
                      }`}
                    />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3
                      className={`text-sm sm:text-base font-bold tracking-tight transition-colors ${
                        isActive
                          ? "text-[#10b981]"
                          : "text-[#0f172a] group-hover:text-[#10b981]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Animated Directional Arrow Connector (Desktop) */}
                {hasNext && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-5 h-5 rounded-full bg-white border border-slate-200 shadow-xs pointer-events-none"
                  >
                    <svg
                      className={`w-3 h-3 transition-transform duration-300 ${
                        isActive
                          ? "text-[#10b981] translate-x-0.5 scale-110"
                          : "text-slate-400"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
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
