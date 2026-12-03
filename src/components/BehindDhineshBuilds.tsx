import Image from "next/image";
import Link from "next/link";

export default function BehindDhineshBuilds() {
  return (
    <section
      aria-labelledby="behind-dhineshbuilds-heading"
      className="py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-[#f8fafc] border-t border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xs p-5 sm:p-7">
          {/* Eyebrow */}
          <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#0066ff] flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
            <span>Behind DhineshBuilds</span>
          </div>

          <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-center md:items-start">
            {/* Portrait & Direct Contact Actions */}
            <div className="flex flex-col items-center gap-2.5 w-60 shrink-0">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs">
                <Image
                  src="/profile.webp"
                  alt="Dhinesh V — Software Developer & AI Creator"
                  fill
                  className="object-cover object-center"
                  sizes="240px"
                />
              </div>

              <div className="flex items-center gap-1.5 w-full">
                <a
                  href="tel:+919025873422"
                  aria-label="Call Dhinesh"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0066ff] hover:text-[#0066ff] hover:bg-[#f0f6fe] text-xs font-bold whitespace-nowrap transition-colors"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Call</span>
                </a>

                <a
                  href={`https://wa.me/919025873422?text=${encodeURIComponent("Hi Dhinesh, I visited DhineshBuilds and would like to connect.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Dhinesh"
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 text-xs font-bold whitespace-nowrap transition-colors"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3-1.297-4.969-4.328-5.125-4.531-.141-.203-1.219-1.625-1.219-3.094s.766-2.203 1.047-2.5c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.219.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.313.156.531.234.609.359.078.125.078.734-.172 1.438z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <a
                  href="mailto:dhineshbuilder@gmail.com"
                  aria-label="Email Dhinesh"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0066ff] hover:text-[#0066ff] hover:bg-[#f0f6fe] text-xs font-bold whitespace-nowrap transition-colors"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Mail</span>
                </a>
              </div>
            </div>

            {/* Grounded Bio & Single Portfolio CTA */}
            <div className="flex-1 space-y-3.5 text-center md:text-left">
              <div className="space-y-1">
                <h2
                  id="behind-dhineshbuilds-heading"
                  className="text-2xl sm:text-3xl font-black text-[#09172c] tracking-tight"
                >
                  Dhinesh V
                </h2>
                <p className="text-sm sm:text-base font-bold text-[#0066ff]">
                  Software Developer &amp; AI Creator
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                I&apos;m Dhinesh — a software developer and AI video creator from
                Tamil Nadu. Through DhineshBuilds, I work with local businesses
                in Erode and digital agencies in Chennai to build practical web
                platforms, mobile apps, POS billing systems, and commercial
                video ads.
              </p>

              <div className="pt-1 flex justify-center md:justify-start">
                <Link
                  href="/dhinesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#09172c] hover:bg-[#0066ff] shadow-xs transition-colors"
                >
                  <span>View Full Portfolio</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              {/* Personal Quote */}
              <blockquote className="mt-2 w-full rounded-xl bg-[#f0f6fe]/75 border border-[#dce8f8] border-l-4 border-l-[#0066ff] px-4 py-3 text-left">
                <p className="text-sm sm:text-[15px] font-bold italic text-[#09172c] leading-snug">
                  &ldquo;Driven by curiosity. Defined by what I build.&rdquo;
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
