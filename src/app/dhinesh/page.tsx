import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactCTA from "@/components/ContactCTA";
import CountUpNumber from "@/components/CountUpNumber";
import DhineshNavbar from "@/components/DhineshNavbar";
import FadeUp from "@/components/FadeUp";
import SocialMediaSection from "@/components/SocialMediaSection";
import { PROJECTS_DATA, TOTAL_PROJECTS_COUNT } from "@/data/projectsData";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Dhinesh V",
  },
  description:
    "Personal portfolio of Dhinesh V — Website & Mobile Engineer and AI Video Creator.",
  alternates: {
    canonical: `${SITE_URL}/dhinesh`,
  },
  openGraph: {
    title: "Dhinesh V",
    description:
      "Website & Mobile Engineer • AI Video Creator based in India.",
    url: `${SITE_URL}/dhinesh`,
    images: ["/profile.webp"],
  },
  icons: {
    icon: "/profile.webp",
    shortcut: "/profile.webp",
    apple: "/profile.webp",
  },
};

const PROFILE_DETAILS = [
  { label: "Birthday", value: "01 September 2005" },
  { label: "Website", value: "dhineshbuilds.com", href: "https://www.dhineshbuilds.com" },
  { label: "Place", value: "India" },
  { label: "Phone", value: "+91 90258 73422", href: "tel:+919025873422" },
  { label: "Email", value: "dhineshbuilder@gmail.com", href: "mailto:dhineshbuilder@gmail.com" },
  { label: "Focus", value: "Web, Mobile, POS & AI Video" },
];

const HERO_FACTS = [
  { value: TOTAL_PROJECTS_COUNT, label: "Projects" },
  { value: 11, label: "Client Builds" },
  { value: 2, label: "Play Store Apps" },
];

const TOOL_ICONS: Record<string, React.ReactNode> = {
  Antigravity: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L4.5 20h3.6l1.8-4.2h4.2l1.8 4.2h3.6L12 3zm-1.1 9.8L12 10l1.1 2.8h-2.2z" fill="#4285F4" />
      <path d="M12 3l3.9 8.8-2.8 1L12 10V3z" fill="#34A853" />
      <path d="M6.3 15.8L4.5 20h3.6l1.8-4.2H6.3z" fill="#EA4335" />
      <path d="M14.1 15.8L15.9 20h3.6l-1.8-4.2h-3.6z" fill="#FBBC05" />
    </svg>
  ),
  Claude: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="#D97757" aria-hidden="true">
      <path d="M12 2l1.6 6.1L18.5 4l-2.6 5.8L22 10l-5.8 2.6L20 17.5l-6.1-1.6L12 22l-1.9-6.1L4 17.5l3.8-4.9L2 10l6.1-.2L5.5 4l4.9 4.1L12 2z" />
    </svg>
  ),
  Codex: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#09172c" strokeWidth="1.75" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a4.5 4.5 0 00-3.9 2.25L4.5 11.5a4.5 4.5 0 002.25 6.15M12 3a4.5 4.5 0 013.9 2.25l3.6 6.25a4.5 4.5 0 01-2.25 6.15M8.1 5.25L15.9 9.75M15.9 5.25L8.1 9.75M12 21a4.5 4.5 0 003.9-2.25l3.6-6.25M12 21a4.5 4.5 0 01-3.9-2.25L4.5 12.5M8.1 18.75l7.8-4.5M15.9 18.75l-7.8-4.5" />
    </svg>
  ),
  Python: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v2.3h3.1v.7H6.8S4 6.1 4 9.3s2.4 3.1 2.4 3.1h1.4v-1.7s-.1-2.4 2.4-2.4h3.9s2.2 0 2.2-2.1V3.9S16.6 2 11.9 2zm-1.4 1.3a.65.65 0 110 1.3.65.65 0 010-1.3z" fill="#3776AB" />
      <path d="M12.1 22c3.2 0 3-1.4 3-1.4v-2.3H12v-.7h5.2s2.8.3 2.8-2.9-2.4-3.1-2.4-3.1h-1.4v1.7s.1 2.4-2.4 2.4H9.9s-2.2 0-2.2 2.1v2.3S7.4 22 12.1 22zm1.4-1.3a.65.65 0 110-1.3.65.65 0 010 1.3z" fill="#FFD43B" />
    </svg>
  ),
  Java: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9.5 17.5c-2.6.7 1.6 2.2 4.9 1.6.9-.2 1.8-.5 2.4-.9-.6.1-1.3.2-2.1.2-2.2 0-4.2-.5-5.2-.9zm-.8-2.3c-2 .6 1.2 1.8 4.4 1.4.8-.1 1.6-.4 2.2-.7-.7.1-1.4.2-2.1.2-1.8 0-3.5-.4-4.5-.9z" fill="#5382A1" />
      <path d="M13.2 11.5c1.1 1.2-.3 2.3-.3 2.3s2.8-1.4 1.5-3.2c-1.2-1.7-2.1-2.5 2.8-5.4 0 0-7.7 1.9-4 6.3z" fill="#E76F00" />
      <path d="M17.2 19.6c-3.5.9-7.8.8-10.3-.2-1-.4.4-1.1 1.4-1.3-.9-.2-2.9.5-1.5 1.5 2.4 1.7 8.4 1.3 10.4 0zm.8-6.4c.8-.5 1.9-.2 1.9.7 0 1-1.1 1.8-2.4 2.1.4-.5.6-1.2.5-2.8z" fill="#5382A1" />
    </svg>
  ),
  "Google Vids": (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="3" fill="#7B4DFF" />
      <path d="M10 9.2v5.6l5-2.8-5-2.8z" fill="#ffffff" />
    </svg>
  ),
  Veo: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5C12 7.7 7.7 12 2.5 12 7.7 12 12 16.3 12 21.5c0-5.2 4.3-9.5 9.5-9.5-5.2 0-9.5-4.3-9.5-9.5z" fill="#1A73E8" />
    </svg>
  ),
};

const SKILL_PILLARS = [
  {
    eyebrow: "AI Development",
    title: "Vibe Coding",
    description:
      "Rapidly architecting, building, and shipping production websites, mobile apps, and POS systems using AI-native coding workflows.",
    tools: ["Antigravity", "Claude", "Codex"],
  },
  {
    eyebrow: "Programming",
    title: "Core Languages",
    description:
      "Object-oriented programming, data structures, problem-solving, and backend scripting foundations.",
    tools: ["Python", "Java"],
  },
  {
    eyebrow: "AI Video",
    title: "AI Ad Video Creation",
    description:
      "Scripting, directing, and producing commercial and performance marketing video ads for brands and agencies.",
    tools: ["Google Vids", "Veo", "Claude"],
  },
];

interface JourneyItem {
  year: string;
  badge: string;
  title: string;
  institution: string;
  location: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  iconType?: "education" | "work";
}

const JOURNEY_ITEMS: JourneyItem[] = [
  {
    year: "Oct 2026 – Present",
    badge: "Remote • Chennai",
    title: "Developer & AI Video Creator — Strategy 360",
    institution: "Strategy 360 Agency",
    location: "Chennai (Remote)",
    summary:
      "Working remotely for Strategy 360 clients — building dynamic websites, Flutter mobile apps, domain integration & deployment, Google Play Store app launches, and AI commercial video ads.",
    iconType: "work",
  },
  {
    year: "22 Jun – 24 Jul 2026",
    badge: "Internship • Remote & Chennai",
    title: "Full-Stack Developer Intern — Zapple Digital",
    institution: "Zapple Digital Agency",
    location: "Choolaimedu, Chennai",
    summary:
      "Completed remote & Chennai internship at Zapple Digital Agency — built Bubbleworks POS for their client, developed landing pages and dynamic web applications, and contributed to digital marketing campaign works.",
    image: "/journey/zapple-digital-internship-2026.webp",
    imageAlt: "Dhinesh V at Zapple Digital Agency in Choolaimedu, Chennai",
  },
  {
    year: "16 – 18 Apr 2026",
    badge: "National Clinic • CMTI",
    title: "Design & Innovation Clinic 2026 — SEED AI",
    institution: "Central Manufacturing Technology Institute (CMTI)",
    location: "Bengaluru, Karnataka",
    summary:
      "Participated and presented \"SEED AI: A Smart Ecosystem for Enhanced Agricultural Decision Support\" at CMTI Campus, Bengaluru (Ministry of Heavy Industries). Team: Dhinesh V, Dileep V, with seniors Mythili P and Hariharan J.",
    image: "/journey/cmti-design-innovation-clinic-2026.webp",
    imageAlt: "Dhinesh V, Dileep V, Mythili P, and Hariharan J at CMTI Design and Innovation Clinic 2026 in Bengaluru",
  },
  {
    year: "25 – 26 Feb 2026",
    badge: "Best Innovation Award",
    title: "Best Innovation Award — Hack Fusion 1.0 (24-Hour Hackathon)",
    institution: "Jeppiaar Institute of Technology",
    location: "Sriperumbudur, Tamil Nadu",
    summary:
      "Awarded Best Innovation at Hack Fusion 1.0 (24-hour hackathon) in association with Jeppiaar Foundation, IETE & IEEE. Team: Dhinesh V, Dileep V, Prabhakar, and Anandh.",
    image: "/journey/hack-fusion-2026-jit.webp",
    imageAlt: "Team receiving Best Innovation Award at Hack Fusion 1.0, Jeppiaar Institute of Technology",
  },
  {
    year: "21 – 22 Feb 2026",
    badge: "3rd Prize",
    title: "III Prize — 24-Hours Makeathon (GARUDA '26)",
    institution: "Nandha Engineering College (Autonomous)",
    location: "Erode, Tamil Nadu",
    summary:
      "Secured III Prize in the 24-Hours Makeathon during GARUDA '26 National Level Techno Cultural Fest held on 21.02.2026 & 22.02.2026.",
    image: "/journey/garuda-26-makeathon.webp",
    imageAlt: "Team at Nandha Engineering College GARUDA '26 National Level Techno Cultural Fest",
  },
  {
    year: "24 – 25 Jan 2026",
    badge: "1st Runner Up • ₹15,000",
    title: "1st Runner Up — Hackfest 2026 (24-Hour Hackathon)",
    institution: "Gojan School of Business and Technology",
    location: "Redhills, Alamathi, Chennai",
    summary:
      "Won 1st Runner Up (₹15,000 prize) in the 24-hour Inter-College Hackathon. Team: Dhinesh V, Dileep V, Sathish S, Prabhakar, and Pradeepa — mentored by Kameswaran Sir (Asst. Prof., MPNMJEC).",
    image: "/journey/hackfest-2026-gojan.webp",
    imageAlt: "Team receiving 1st Runner Up ₹15,000 prize at Hackfest 2026, Gojan School of Business and Technology, Chennai",
  },
  {
    year: "19 Jan 2026",
    badge: "Winner • 1st Prize",
    title: "Winner — AI Nexus Hackathon (1st Prize)",
    institution: "CogentAI (An AI Venture by VY Ventures) & WTCDC",
    location: "Certificate of Excellence",
    summary:
      "Secured First Prize at the AI Nexus Hackathon on 19 January 2026 in recognition of innovation, technical excellence, and impactful problem-solving.",
    image: "/journey/ai-nexus-hackathon.webp",
    imageAlt: "Dhinesh V receiving First Prize Certificate of Excellence at AI Nexus Hackathon",
  },
  {
    year: "Jan 2026",
    badge: "Client Project",
    title: "Appu Canteen — Offline-First POS",
    institution: "JKKM College Canteen (Appu Canteen)",
    location: "Erode, Tamil Nadu",
    summary:
      "Built and deployed an offline-first bilingual POS billing and item management system for Appu Canteen at JKKM College Canteen.",
    image: "/projects/canteen/canteen_pos_counter_tab.webp",
    imageAlt: "Appu Canteen Offline-First POS Counter for JKKM College Canteen",
  },
  {
    year: "Dec 2025",
    badge: "Lead Mentor • 1 Week",
    title: "1-Week Embedded & IoT Internship Program",
    institution: "Surya Engineering College",
    location: "Erode, Tamil Nadu",
    summary:
      "Led the team (Dhinesh V, Dileep V, Prabhakar, Nithish Kumar, Anandh, Sathish) conducting a 1-week Basic Embedded & IoT internship for 1st and 2nd year B.E. ECE students.",
    image: "/journey/surya-internship-dec-2025.webp",
    imageAlt: "Team at Surya Engineering College, Erode after conducting 1-week Embedded and IoT internship",
  },
  {
    year: "Nov 2025",
    badge: "Lead Mentor • 2 Weeks",
    title: "2-Week Internship Program for Juniors",
    institution: "M.P. Nachimuthu M. Jaganathan Engineering College",
    location: "Chennimalai, Erode",
    summary:
      "Led the team (Dhinesh V, Dileep V, Prabhakar, Nithish Kumar, Anandh, Sathish) conducting a 2-week internship for juniors in Basic Embedded & IoT, Basic PCB Design, and Basic Web Development — leading and teaching Web Development.",
    image: "/journey/mpnmjec-junior-internship-nov-2025.webp",
    imageAlt: "Conducting 2-week junior internship program at M.P. Nachimuthu M. Jaganathan Engineering College",
  },
  {
    year: "15 Oct 2025",
    badge: "First Prize",
    title: "First Prize — Paper Presentation",
    institution: "PPG Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    summary:
      "Dhinesh V and Dileep V won First Prize on 15/10/2025 for presenting our College Bus Tracking System platform idea.",
    image: "/journey/ppg-paper-presentation.webp",
    imageAlt: "Dhinesh V receiving First Prize at PPG Institute of Technology Paper Presentation",
  },
  {
    year: "10 Oct 2025",
    badge: "First Prize",
    title: "First Prize — Paper Presentation",
    institution: "Nandha Engineering College",
    location: "Erode, Tamil Nadu",
    summary:
      "Dhinesh V and Dileep V won First Prize on 10/10/2025 for presenting our College Bus Tracking System platform idea.",
    image: "/journey/nandha-paper-presentation.webp",
    imageAlt: "Dhinesh V and Dileep V receiving First Prize at Nandha Engineering College Paper Presentation",
  },
  {
    year: "Sep 2025",
    badge: "Client Project",
    title: "Vela Dry Wash — Laundry Billing POS",
    institution: "Vela Dry Wash",
    location: "Uthukuli, Erode",
    summary:
      "Built and deployed a production laundry billing POS and 80mm thermal receipt system with Firebase Cloud Firestore ledger and accounting exports for Vela Dry Wash in Uthukuli, Erode.",
    image: "/projects/laundry-pos/laundry_dashboard_ledger_laptop.webp",
    imageAlt: "Vela Dry Wash Laundry Billing POS Dashboard",
  },
  {
    year: "2023 – 2027",
    badge: "Undergraduate",
    title: "B.E. — Electronics and Communication Engineering",
    institution: "M.P. Nachimuthu M. Jaganathan Engineering College",
    location: "Chennimalai, Erode",
    summary:
      "Pursuing B.E. in Electronics and Communication Engineering while building production web platforms, campus transit mobile apps, and AI-assisted systems.",
  },
  {
    year: "2023",
    badge: "Education",
    title: "HSC (Higher Secondary)",
    institution: "Railway Colony Municipal Higher Secondary School",
    location: "Kollampalayam, Erode",
    summary:
      "Completed Higher Secondary schooling in Erode, building the academic foundation before stepping into software and AI.",
  },
];

const WORK_SLUGS = [
  "mpnmjec-bus-tracker",
  "vanya-ecommerce",
  "bubbleworks-pos",
  "appu-canteen-pos",
  "aletheia-compliance",
  "strategy360-commercial-production-ad",
] as const;

const COURSE_CREDENTIALS = [
  {
    title: "Python Foundations for SDE-1 Interviews",
    issuer: "myGyan",
    date: "October 29, 2026",
    credentialId: "12b34760-ecec-4460-a334-43b6ae07bcf9",
    image: "/certificates/mygyan-python-foundations.webp",
  },
  {
    title: "Web Development Course",
    issuer: "Corizo",
    date: "05-Jun-25 to 05-Jul-25",
    credentialId: "CRZ103775",
    image: "/certificates/corizo-web-development.webp",
  },
];

export default function DhineshPortfolioPage() {
  const workProjects = WORK_SLUGS.map((slug) => PROJECTS_DATA[slug]).filter(Boolean);
  return (
    <div className="min-h-screen bg-white text-[#09172c] selection:bg-[#0066ff]/20 selection:text-slate-900">
      <DhineshNavbar />

      <main id="main-content">
        <section
          id="about"
          aria-labelledby="dhinesh-hero-heading"
          className="scroll-mt-24 pt-32 sm:pt-36 pb-10 sm:pb-12 px-6 sm:px-8 lg:px-12 bg-[#f8fafc]/70 bg-tech-grid"
        >
          <div className="max-w-6xl mx-auto w-full">
            {/* Combined Details + Portrait Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-6">
                <FadeUp delay={0} duration={600} yOffset={16}>
                  <div className="space-y-2">
                    <h1
                      id="dhinesh-hero-heading"
                      className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#09172c] leading-[1.06]"
                    >
                      Dhinesh V
                    </h1>
                    <p className="text-lg sm:text-xl font-bold text-[#0066ff]">
                      Website &amp; Mobile Engineer &bull; AI Video Creator
                    </p>
                  </div>
                </FadeUp>

                <FadeUp delay={80} duration={600} yOffset={16}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-sm sm:text-base">
                    {PROFILE_DETAILS.map((item) => (
                      <div key={item.label} className="flex items-center gap-2 min-w-0">
                        <span className="text-[#0066ff] font-bold shrink-0" aria-hidden="true">
                          &rsaquo;
                        </span>
                        <span className="font-bold text-[#09172c] shrink-0">
                          {item.label}:
                        </span>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-slate-600 hover:text-[#0066ff] truncate transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-slate-600 truncate">{item.value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </FadeUp>

                <FadeUp delay={140} duration={600} yOffset={16}>
                  <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                    I build production Next.js web platforms, Google Play Store Flutter mobile apps, offline-first POS billing systems, and commercial AI video ads for direct businesses in Erode and digital agencies in Chennai.
                  </p>
                </FadeUp>

                {/* Left-Aligned Facts Row */}
                <FadeUp delay={200} duration={600} yOffset={16}>
                  <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg pt-3">
                    {HERO_FACTS.map((fact) => (
                      <div key={fact.label}>
                        <p className="text-3xl sm:text-4xl font-black text-[#0066ff] tracking-tight leading-none">
                          <CountUpNumber target={fact.value} />
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1.5 whitespace-nowrap">
                          {fact.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeUp>
              </div>

              {/* Right Portrait */}
              <div className="lg:col-span-5 order-first lg:order-last flex justify-center lg:justify-end">
                <FadeUp delay={100} duration={650} yOffset={20} className="w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[380px]">
                  <div className="rounded-3xl bg-white border border-slate-200 p-3 shadow-xs">
                    <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100">
                      <Image
                        src="/profile.webp"
                        alt="Dhinesh V — Website & Mobile Engineer, AI Video Creator"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 380px"
                      />
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-24 py-10 sm:py-12 px-6 sm:px-8 lg:px-12 bg-white border-t border-slate-200/80"
        >
          <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
            <FadeUp delay={0} duration={600} yOffset={16}>
              <div className="space-y-2">
                <p className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0066ff]">
                  Skills
                </p>
                <h2
                  id="skills-heading"
                  className="text-3xl sm:text-4xl font-black tracking-tight text-[#09172c]"
                >
                  What I Build With
                </h2>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILL_PILLARS.map((pillar, idx) => (
                <FadeUp key={pillar.title} delay={idx * 90} duration={600} yOffset={20} className="h-full">
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-2xs hover:border-[#0066ff]/50 hover:-translate-y-0.5 transition-all duration-300">
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0066ff]">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#09172c]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#09172c]"
                      >
                        {TOOL_ICONS[tool]}
                        <span>{tool}</span>
                      </span>
                    ))}
                  </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Journey Section */}
        <section
          id="journey"
          aria-labelledby="journey-heading"
          className="scroll-mt-24 py-10 sm:py-12 px-6 sm:px-8 lg:px-12 bg-[#f8fafc]/70 border-t border-slate-200/80"
        >
          <div className="max-w-6xl mx-auto space-y-8">
            <FadeUp delay={0} duration={600} yOffset={16}>
              <div className="space-y-2 md:text-center">
                <p className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0066ff]">
                  Journey
                </p>
                <h2
                  id="journey-heading"
                  className="text-3xl sm:text-4xl font-black tracking-tight text-[#09172c]"
                >
                  My Path So Far
                </h2>
              </div>
            </FadeUp>

            {/* Vertical Center Timeline */}
            <div className="relative space-y-10">
              {/* Center Line (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2"
              />

              {JOURNEY_ITEMS.map((item, idx) => (
                <FadeUp key={`${item.year}-${item.title}`} delay={Math.min(idx * 40, 160)} duration={650} yOffset={24}>
                  <div className="group relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center">
                    {/* Center Timeline Node (Desktop) */}
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0066ff] ring-4 ring-white shadow-xs z-10 group-hover:scale-125 transition-transform duration-300"
                    />

                    {/* Left Side: Visual Card or Photo */}
                    <div className="md:pr-4">
                      {item.image ? (
                        <div className="max-w-md md:ml-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs group-hover:border-[#0066ff]/40 transition-colors duration-300">
                          <div className="relative h-56 sm:h-64 w-full rounded-xl overflow-hidden bg-slate-100">
                            <Image
                              src={item.image}
                              alt={item.imageAlt || item.title}
                              fill
                              loading="eager"
                              className="object-cover object-[50%_30%] group-hover:scale-[1.02] transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 448px"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs flex items-center gap-5 group-hover:border-[#0066ff]/40 transition-colors duration-300">
                        <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#f0f6fe] border border-[#dce8f8] text-[#0066ff] flex items-center justify-center">
                          {item.iconType === "work" ? (
                            <svg
                              className="w-7 h-7"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                              />
                            </svg>
                          ) : (
                            <svg
                              className="w-7 h-7"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 14l9-5-9-5-9 5 9 5z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                              />
                            </svg>
                          )}
                        </div>
                        <div className="space-y-1 min-w-0">
                          <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider text-[#0066ff]">
                            {item.badge}
                          </span>
                          <p className="text-2xl sm:text-3xl font-black text-[#09172c] tracking-tight leading-none">
                            {item.year}
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-slate-500">
                            {item.location}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Side: Text & Details */}
                  <div className="md:pl-4 space-y-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0066ff]">
                      {item.year}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#09172c] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-slate-700">
                      {item.institution}
                    </p>
                    <p className="text-sm text-slate-500 font-medium">
                      {item.location}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                      {item.summary}
                    </p>
                  </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="scroll-mt-24 py-10 sm:py-12 px-6 sm:px-8 lg:px-12 bg-white border-t border-slate-200/80"
        >
          <div className="max-w-6xl mx-auto space-y-8">
            <FadeUp delay={0} duration={600} yOffset={16}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0066ff]">
                    Work
                  </p>
                  <h2
                    id="work-heading"
                    className="text-3xl sm:text-4xl font-black tracking-tight text-[#09172c]"
                  >
                    Selected Builds
                  </h2>
                </div>

                <Link
                  href="/builds"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066ff] hover:text-[#0052cc] transition-colors"
                >
                  <span>View all {TOTAL_PROJECTS_COUNT} builds</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workProjects.map((project, idx) => (
                <FadeUp key={project.slug} delay={(idx % 3) * 80} duration={600} yOffset={22} className="h-full">
                  <article className="h-full group rounded-2xl border border-slate-200 bg-[#f8fafc] overflow-hidden flex flex-col justify-between shadow-2xs hover:border-[#0066ff]/50 hover:-translate-y-1 transition-all duration-300">
                    <div>
                      <div className="relative aspect-16/10 w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                        <Image
                          src={project.thumbnail}
                          alt={project.title}
                          fill
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0066ff]">
                          {project.subcategoryTitle}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 truncate">
                          {project.details.status}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#09172c] leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {project.overview.solution}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-white border-t border-slate-200/80 flex flex-wrap items-center gap-4 text-xs font-bold">
                    {project.links.playStore && (
                      <a
                        href={project.links.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 hover:text-emerald-800 transition-colors"
                      >
                        Play Store ↗
                      </a>
                    )}
                    {project.links.liveUrl && (
                      <a
                        href={project.links.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0066ff] hover:text-[#0052cc] transition-colors"
                      >
                        {project.categoryKey === "ai-videos" ? "Watch Ad ↗" : "Live App ↗"}
                      </a>
                    )}
                  </div>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section
          id="certificates"
          aria-labelledby="certificates-heading"
          className="scroll-mt-24 py-10 sm:py-12 px-6 sm:px-8 lg:px-12 bg-[#f8fafc]/70 border-t border-slate-200/80"
        >
          <div className="max-w-6xl mx-auto space-y-8">
            <FadeUp delay={0} duration={600} yOffset={16}>
              <div className="space-y-1.5">
                <p className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0066ff]">
                  Certificates
                </p>
                <h2
                  id="certificates-heading"
                  className="text-3xl sm:text-4xl font-black tracking-tight text-[#09172c]"
                >
                  Course Certificates
                </h2>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COURSE_CREDENTIALS.map((cert, idx) => (
                <FadeUp key={cert.credentialId} delay={idx * 100} duration={600} yOffset={20} className="h-full">
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row items-center gap-5 shadow-2xs hover:border-[#0066ff]/50 hover:-translate-y-0.5 transition-all duration-300">
                  <div className="relative w-full sm:w-40 aspect-4/3 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-[#f8fafc]">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} — ${cert.issuer}`}
                      fill
                      className="object-contain p-1.5"
                      sizes="(max-width: 640px) 100vw, 160px"
                    />
                  </div>

                  <div className="min-w-0 w-full space-y-1.5 text-left">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0066ff]">
                      {cert.issuer}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#09172c] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-600">
                      {cert.date}
                    </p>
                    <p className="font-mono text-xs text-slate-500 break-all pt-0.5">
                      ID: {cert.credentialId}
                    </p>
                  </div>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactCTA headingPrefix="Work With" headingHighlight="Me" />

        {/* Connect on Social Media */}
        <SocialMediaSection standalone />
      </main>

      <footer className="border-t border-slate-200/80 bg-[#f8fafc] py-6 px-6 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; 2026 Dhinesh V</p>
          <Link
            href="/"
            className="font-semibold text-[#0066ff] hover:text-[#0052cc] transition-colors"
          >
            ← DhineshBuilds Studio
          </Link>
        </div>
      </footer>
    </div>
  );
}
