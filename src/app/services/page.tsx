import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesHero from "@/components/ServicesHero";
import ServicesGrid from "@/components/ServicesGrid";
import DeliveryProcess from "@/components/DeliveryProcess";
import ServicesFAQ from "@/components/ServicesFAQ";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Custom Software, Web, Mobile, AI & Video",
  description:
    "Explore DhineshBuilds services: Custom Software Development, Web Development, Mobile App Development, AI & Business Automation, AI Video Production, E-commerce Development, and Maintenance & Support.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Services | DhineshBuilds",
    description:
      "Custom software, web & mobile apps, AI automation, e-commerce, and commercial AI video production.",
    url: `${SITE_URL}/services`,
    images: ["/profile.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | DhineshBuilds",
    description:
      "Custom software, web & mobile apps, AI automation, e-commerce, and commercial AI video production.",
    images: ["/profile.webp"],
  },
};

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-slate-900">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Animated Services Hero */}
        <ServicesHero />

        {/* Animated Mini-UI Services Grid */}
        <ServicesGrid />

        {/* Animated 5-Step Delivery Process */}
        <DeliveryProcess />

        {/* Frequently Asked Questions */}
        <ServicesFAQ />

        {/* Bottom CTA */}
        <section className="py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-white border-t border-slate-200/80 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Ready to build your next product or campaign?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Tell us what you&apos;re building and we&apos;ll reply with a clear scope and timeline.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors"
              >
                <span>Get a Free Quote</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/builds"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:border-[#0066ff] hover:text-[#0066ff] transition-colors"
              >
                <span>Explore Builds</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
