import FadeUp from "@/components/FadeUp";

interface SocialItem {
  name: string;
  handle: string;
  href: string;
  hoverBorder: string;
  iconColor: string;
  hoverIconBg: string;
  hoverText: string;
  icon: React.ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    name: "LinkedIn",
    handle: "@dhineshbuilds",
    href: "https://www.linkedin.com/in/dhineshbuilds/",
    hoverBorder: "hover:border-[#0070f3] hover:shadow-[0_8px_25px_rgba(0,112,243,0.12)]",
    iconColor: "text-[#0070f3]",
    hoverIconBg: "group-hover:bg-[#0070f3] group-hover:text-white",
    hoverText: "group-hover:text-[#0070f3]",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 0 0 1.54-1.54 1.54 1.54 0 0 0-3.08 0c0 .85.69 1.54 1.54 1.54m1.39 9.74v-8.37H5.07v8.37h2.78z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    handle: "@dhineshbuilds",
    href: "https://github.com/dhineshbuilds",
    hoverBorder: "hover:border-[#0070f3] hover:shadow-[0_8px_25px_rgba(0,112,243,0.12)]",
    iconColor: "text-slate-900",
    hoverIconBg: "group-hover:bg-slate-900 group-hover:text-white",
    hoverText: "group-hover:text-[#0070f3]",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    handle: "+91 90258 73422",
    href: "https://wa.me/919025873422?text=Hi%20Dhinesh,%20I%20viewed%20your%20portfolio",
    hoverBorder: "hover:border-emerald-500 hover:shadow-[0_8px_25px_rgba(16,185,129,0.15)]",
    iconColor: "text-emerald-600",
    hoverIconBg: "group-hover:bg-emerald-600 group-hover:text-white",
    hoverText: "group-hover:text-emerald-600",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 01-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.01-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.62.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.53.61.2 1.16.17 1.6-.1.48-.3 1.47-1.2 1.67-1.78.21-.57.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3" />
      </svg>
    ),
  },
  {
    name: "Direct Email",
    handle: "Compose ↗",
    href: "mailto:dhineshbuilder@gmail.com",
    hoverBorder: "hover:border-[#0070f3] hover:shadow-[0_8px_25px_rgba(0,112,243,0.12)]",
    iconColor: "text-[#0070f3]",
    hoverIconBg: "group-hover:bg-[#0070f3] group-hover:text-white",
    hoverText: "group-hover:text-[#0070f3]",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@dhinesh.builds",
    href: "https://www.instagram.com/dhinesh.builds/",
    hoverBorder: "hover:border-pink-500 hover:shadow-[0_8px_25px_rgba(236,72,153,0.15)]",
    iconColor: "text-pink-600",
    hoverIconBg: "group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:via-rose-500 group-hover:to-purple-600 group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-pink-600",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    name: "Facebook",
    handle: "@dhinesh.builds",
    href: "https://www.facebook.com/dhinesh.builds/",
    hoverBorder: "hover:border-[#1877f2] hover:shadow-[0_8px_25px_rgba(24,119,242,0.15)]",
    iconColor: "text-[#1877f2]",
    hoverIconBg: "group-hover:bg-[#1877f2] group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-[#1877f2]",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp Channel",
    handle: "Follow Updates ↗",
    href: "https://whatsapp.com/channel/0029VbEhCplJkK7AZnzByg3c",
    hoverBorder: "hover:border-emerald-500 hover:shadow-[0_8px_25px_rgba(16,185,129,0.15)]",
    iconColor: "text-emerald-600",
    hoverIconBg: "group-hover:bg-emerald-600 group-hover:text-white",
    hoverText: "group-hover:text-emerald-600",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 01-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.01-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.62.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.53.61.2 1.16.17 1.6-.1.48-.3 1.47-1.2 1.67-1.78.21-.57.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "@Dhineshbuilds",
    href: "https://www.youtube.com/@Dhineshbuilds",
    hoverBorder: "hover:border-red-500 hover:shadow-[0_8px_25px_rgba(239,68,68,0.15)]",
    iconColor: "text-red-600",
    hoverIconBg: "group-hover:bg-red-600 group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-red-600",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    handle: "@dhineshbuilds",
    href: "https://x.com/dhineshbuilds",
    hoverBorder: "hover:border-slate-900 hover:shadow-[0_8px_25px_rgba(15,23,42,0.12)]",
    iconColor: "text-slate-900",
    hoverIconBg: "group-hover:bg-slate-900 group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-slate-900",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Substack",
    handle: "@dhineshbuilds",
    href: "https://substack.com/@dhineshbuilds",
    hoverBorder: "hover:border-[#ff6719] hover:shadow-[0_8px_25px_rgba(255,103,25,0.15)]",
    iconColor: "text-[#ff6719]",
    hoverIconBg: "group-hover:bg-[#ff6719] group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-[#ff6719]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
      </svg>
    ),
  },
  {
    name: "Reddit",
    handle: "u/dhineshbuilds",
    href: "https://www.reddit.com/user/dhineshbuilds/",
    hoverBorder: "hover:border-[#ff4500] hover:shadow-[0_8px_25px_rgba(255,69,0,0.15)]",
    iconColor: "text-[#ff4500]",
    hoverIconBg: "group-hover:bg-[#ff4500] group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-[#ff4500]",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    handle: "@dhineshbuilds",
    href: "https://t.me/dhineshbuilds",
    hoverBorder: "hover:border-[#26A5E4] hover:shadow-[0_8px_25px_rgba(38,165,228,0.15)]",
    iconColor: "text-[#26A5E4]",
    hoverIconBg: "group-hover:bg-[#26A5E4] group-hover:text-white group-hover:border-transparent",
    hoverText: "group-hover:text-[#26A5E4]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

export default function SocialMediaSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const content = (
    <div className="pt-8 sm:pt-10 border-t border-[#d8e6f7] space-y-8 sm:space-y-10 text-center">
      <FadeUp delay={0}>
        <div className="space-y-2 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            Connect on{" "}
            <span className="bg-gradient-to-r from-[#0070f3] to-[#00c2ff] bg-clip-text text-transparent">
              Social Media
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Follow me on developer platforms for source code releases, technical updates, and engineering discussions.
          </p>
        </div>
      </FadeUp>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {SOCIAL_ITEMS.map((item, idx) => (
          <FadeUp key={item.name} delay={(idx + 1) * 50} className="h-full">
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`h-full group rounded-2xl border-2 border-[#bfd8f6] ring-1 ring-slate-900/5 bg-[#f8fbfe] p-6 ${item.hoverBorder} hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center text-center gap-3`}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-white border border-[#bfd8f6] ${item.iconColor} flex items-center justify-center group-hover:scale-110 ${item.hoverIconBg} transition-all shadow-2xs`}
              >
                {item.icon}
              </div>
              <div>
                <span
                  className={`text-sm font-bold text-slate-900 ${item.hoverText} transition-colors block`}
                >
                  {item.name}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {item.handle}
                </span>
              </div>
            </a>
          </FadeUp>
        ))}
      </div>
    </div>
  );

  if (!standalone) return content;

  return (
    <section
      aria-label="Connect on Social Media"
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-6xl mx-auto">{content}</div>
    </section>
  );
}
