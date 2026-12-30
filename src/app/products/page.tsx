import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Products — DhineshBuilds",
  description:
    "Software products built by DhineshBuilds, including DhineshBuilds POS, Billing, and Inventory.",
};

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
