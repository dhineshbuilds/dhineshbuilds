import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Products — DhineshBuilds",
  description:
    "Software products built by DhineshBuilds, including NeshCRM for multi-workspace B2B & B2C CRM and NeshDM for Instagram autoposting & Auto-DM automation, plus DhineshBuilds POS, Billing, and Inventory.",
};

const FEATURED_PRODUCTS = [
  {
    id: "neshcrm",
    name: "NeshCRM",
    status: "Live",
    subtitle: "neshcrm.vercel.app",
    icon: "/neshcrm-icon.svg",
    iconAlt: "NeshCRM",
    description:
      "Lightweight multi-workspace CRM for managing B2B & B2C lead pipelines, follow-ups, Google Calendar & Meet scheduling, notes, feedback, and daily execution logs.",
    features: [
      "B2B & B2C lead pipelines",
      "Google OAuth & Calendar sync",
      "Team workspaces & invites",
    ],
    primaryLabel: "Open NeshCRM",
    primaryHref: "https://neshcrm.vercel.app/",
    secondaryLabel: "Custom Setup",
    secondaryHref: "/contact",
  },
  {
    id: "neshdm",
    name: "NeshDM",
    status: "Live",
    subtitle: "neshdm.vercel.app",
    icon: "/neshdm-icon.png",
    iconAlt: "NeshDM",
    description:
      "24/7 serverless dashboard for Instagram autoposting, Google Drive media picking, and keyword comment-to-DM automation built on Meta's official Graph API with follow-gate checks.",
    features: [
      "Comment & keyword Auto-DMs",
      "Follow-gate verification",
      "Google Drive media picker",
    ],
    primaryLabel: "Open NeshDM",
    primaryHref: "https://neshdm.vercel.app/",
    secondaryLabel: "Custom Setup",
    secondaryHref: "/contact",
  },
];

const UPCOMING_PRODUCTS = [
  {
    name: "DhineshBuilds POS",
    description:
      "Fast offline-first point-of-sale register with thermal receipt printing and multi-counter sync.",
  },
  {
    name: "DhineshBuilds Billing",
    description:
      "GST-ready invoicing, recurring billing, and instant payment tracking for small businesses.",
  },
  {
    name: "DhineshBuilds Inventory",
    description:
      "Real-time stock alerts, supplier purchase orders, and barcode-ready warehouse tracking.",
  },
];

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#f8fafc] text-slate-900">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-32 pb-20 px-6 sm:px-8 lg:px-12 bg-[#f0f6fe]/50 bg-tech-grid"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Page Header */}
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066ff]">
              Products
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Software built by DhineshBuilds
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              SaaS tools and business software engineered for creators, teams, and growing brands.
            </p>
          </div>

          {/* Featured Products */}
          <div className="space-y-6">
            {FEATURED_PRODUCTS.map((product) => (
              <section
                key={product.id}
                aria-labelledby={`${product.id}-product-title`}
                className="rounded-3xl bg-white border border-slate-200 shadow-sm p-7 sm:p-10"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.icon}
                        alt={product.iconAlt}
                        className="h-11 w-11 rounded-xl object-contain border border-slate-200 bg-white p-1"
                      />
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h2
                            id={`${product.id}-product-title`}
                            className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
                          >
                            {product.name}
                          </h2>
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                            {product.status}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-slate-500 mt-0.5">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {product.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-medium text-slate-700 pt-1">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="rounded-xl bg-[#f8fafc] border border-slate-200 px-3 py-2"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                    <a
                      href={product.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors"
                    >
                      <span>{product.primaryLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link
                      href={product.secondaryHref}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:border-[#0066ff] hover:text-[#0066ff] transition-colors"
                    >
                      {product.secondaryLabel}
                    </Link>
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Upcoming Suite */}
          <section className="space-y-4">
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-500">
              In Development
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {UPCOMING_PRODUCTS.map((product) => (
                <div
                  key={product.name}
                  className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">{product.name}</h3>
                      <span className="rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[11px] font-semibold text-[#0066ff]">
                        Soon
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0066ff] hover:underline pt-2"
                  >
                    <span>Request early access</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
