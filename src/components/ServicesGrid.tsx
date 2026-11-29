import Image from "next/image";
import Link from "next/link";

const serviceCards = [
  {
    title: "Custom Software Development",
    description:
      "Tailored POS, billing, inventory, and internal business systems engineered around your exact daily operations and reporting needs.",
    tags: ["POS & Billing", "Inventory", "Dashboards", "Cloud Sync"],
    ctaLabel: "INQUIRE SOFTWARE",
    image: "/services/custom-software.jpg",
    alt: "Custom POS and business analytics software dashboard mockup",
  },
  {
    title: "Web Development",
    description:
      "Fast, responsive web applications and corporate websites built with modern architecture, high SEO readiness, and clean admin portals.",
    tags: ["Next.js", "React", "TypeScript", "Technical SEO"],
    ctaLabel: "INQUIRE WEB DEV",
    image: "/services/web-development.jpg",
    alt: "Modern corporate web platform interface mockup",
  },
  {
    title: "Mobile App Development",
    description:
      "High-performance cross-platform Android & mobile apps featuring live GPS tracking, offline-first sync, and Google Play Store publishing.",
    tags: ["Flutter", "Android", "Play Store", "Real-Time GPS"],
    ctaLabel: "INQUIRE MOBILE APP",
    image: "/services/mobile-apps.jpg",
    alt: "Dual smartphone mobile application UI with live map and analytics",
  },
  {
    title: "AI & Business Automation",
    description:
      "Smart AI workflows, custom assistants, and API integrations that eliminate repetitive manual tasks and speed up data processing.",
    tags: ["AI Agents", "REST APIs", "Webhooks", "Workflows"],
    ctaLabel: "INQUIRE AI SERVICE",
    image: "/services/ai-automation.jpg",
    alt: "3D AI workflow automation and API integration illustration",
  },
  {
    title: "AI Video Production",
    description:
      "Commercial-grade 9:16 vertical product ads, brand reels, and promotional video campaigns designed to drive real customer conversions.",
    tags: ["Product Ads", "9:16 Reels", "Gemini Veo", "48h Delivery"],
    ctaLabel: "INQUIRE AI VIDEO",
    image: "/services/ai-video.jpg",
    alt: "Dark-mode AI video editing studio and commercial reel preview",
  },
  {
    title: "E-commerce Development",
    description:
      "Full-stack online storefronts with product catalogs, secure Razorpay checkout, automated order tracking, and atomic stock locking.",
    tags: ["Storefronts", "Razorpay", "Order Tracking", "Stock Sync"],
    ctaLabel: "INQUIRE E-COMMERCE",
    image: "/services/ecommerce.jpg",
    alt: "Modern online storefront with product cards and checkout button",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services-grid" className="py-8 sm:py-10 px-6 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5 text-left">
          <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#0066ff] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
            <span>WHAT WE DELIVER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Engineering solutions. Built for growth.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            From business software and mobile apps to AI automation and video ads, we turn complex requirements into reliable digital products.
          </p>
        </div>

        {/* 6 Detailed Service Cards with Realistic Mockups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {serviceCards.map((service) => (
            <div
              key={service.title}
              className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0066ff] shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
            >
              {/* Top Realistic Image */}
              <div className="relative w-full h-44 rounded-xl bg-[#f0f6fe] border border-[#e0ecfb] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Card Body: Title, Description, Tech Pills */}
              <div className="flex-1 flex flex-col justify-between space-y-4 px-0.5">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#0066ff] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase text-slate-800 bg-slate-100/90 group-hover:bg-[#09172c] group-hover:text-white transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 7th Service: Maintenance & Support Full-Width Horizontal Card */}
        <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0066ff] shadow-2xs hover:shadow-md transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
          {/* Left Realistic Image */}
          <div className="lg:col-span-4 relative w-full h-44 rounded-xl bg-[#f0f6fe] border border-[#e0ecfb] overflow-hidden">
            <Image
              src="/services/maintenance.jpg"
              alt="System security, uptime monitoring, and cloud backup support mockup"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>

          {/* Right Content & CTA */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-4 px-0.5">
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-[#0066ff] transition-colors">
                Maintenance &amp; Support
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                Keep your live applications fast, secure, and always online with proactive bug fixes, automated backups, dependency updates, hosting/DNS care, and performance tuning.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {["Security Patches", "Cloud Backups", "Hosting & DNS", "Speed Tuning"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase text-slate-800 bg-slate-100/90 group-hover:bg-[#09172c] group-hover:text-white transition-colors shrink-0"
              >
                <span>INQUIRE SUPPORT</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
