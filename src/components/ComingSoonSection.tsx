import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ComingSoonSectionProps {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export default function ComingSoonSection({
  title,
  description,
  primaryHref = "/projects",
  primaryLabel = "Explore Our Work",
  secondaryHref = "/contact",
  secondaryLabel = "Get a Quote",
}: ComingSoonSectionProps) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#f8fafc] text-slate-900">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center pt-32 pb-16 px-6 sm:px-8 bg-[#f0f6fe]/50 bg-tech-grid"
      >
        <div className="max-w-2xl w-full text-center space-y-6 rounded-3xl bg-white border border-slate-200 shadow-sm p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase text-[#0066ff] bg-blue-50 border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-[#0066ff] animate-pulse" />
            <span>Coming Soon</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors"
            >
              <span>{primaryLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:border-[#0066ff] hover:text-[#0066ff] transition-colors"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
