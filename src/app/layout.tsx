import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import ContentProtection from "@/components/ContentProtection";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const BASE_URL = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "DhineshBuilds",
    template: "%s | DhineshBuilds",
  },
  description:
    "Full-stack engineer, cross-platform mobile developer (React Native, Next.js, Python), and AI video creator in Chennai, India. Creator of MPNMJEC Bus Tracker on Google Play Store, VANYA Luxury E-commerce with AI Virtual Try-On, and Strategy 360 commercial AI video ads.",
  keywords: [
    "Dhinesh",
    "Dhinesh V",
    "dhineshdevtech",
    "Full Stack Developer Chennai",
    "Web Application Developer Chennai",
    "React Native Developer India",
    "Next.js 16 Expert",
    "Mobile App Developer Chennai",
    "AI Video Creator",
    "Commercial AI Video Ads",
    "Strategy 360",
    "Python Developer",
    "SDE-1",
    "Google Play Store Bus Tracker",
    "MPNMJEC Bus Tracker",
    "VANYA Luxury E-commerce",
    "AI Virtual Try-On",
    "Bubbleworks POS",
    "Tailwind CSS",
    "Firebase Firestore",
    "TypeScript Developer",
  ],
  authors: [{ name: "Dhinesh", url: BASE_URL }],
  creator: "Dhinesh",
  publisher: "Dhinesh",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Dhinesh — Engineering Portfolio & AI Creative Pipeline",
    title: "Dhinesh — Web & Mobile Application Developer • AI Video Creator",
    description:
      "Full-stack engineer and AI video creator building scalable web & mobile applications and directing high-converting realistic AI video commercials.",
    images: [
      {
        url: "/profile.webp",
        width: 1254,
        height: 1254,
        alt: "Dhinesh — Software Engineer & AI Video Creator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhinesh — Web & Mobile Application Developer • AI Video Creator",
    description:
      "Full-stack engineer, cross-platform mobile developer, and AI video creator based in Chennai, India.",
    images: ["/profile.webp"],
    creator: "@dhineshbuilds",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "uuAvcfu6evriuRkbVp8iOoDnabO0uKvP5jzmxhOfUVE",
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Chennai, Tamil Nadu, India",
    "geo.position": "13.0827;80.2707",
    ICBM: "13.0827, 80.2707",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Dhinesh",
      alternateName: ["Dhinesh V", "dhineshdevtech"],
      jobTitle: [
        "Full-Stack Software Engineer",
        "Mobile Application Developer",
        "AI Video Creator",
      ],
      description:
        "Full-stack engineer, cross-platform mobile developer, and AI creative technologist based in Chennai, India. Specializing in Next.js, React Native, Python, Firebase, and commercial generative AI video pipelines.",
      url: BASE_URL,
      image: `${BASE_URL}/profile.webp`,
      email: "mailto:dhineshbuilder@gmail.com",
      telephone: "+919025873422",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Erode" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Website & Mobile Engineer and AI Video Creator",
        occupationLocation: [
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: "Erode" },
        ],
        skills: "Next.js, React, Flutter, TypeScript, Python, Java, Firebase, Generative AI Video, Antigravity, Claude, Codex",
      },
      sameAs: [
        "https://github.com/dhineshbuilds",
        "https://www.linkedin.com/in/dhineshbuilds/",
        "https://www.instagram.com/dhinesh.builds/",
        "https://www.facebook.com/dhinesh.builds/",
        "https://whatsapp.com/channel/0029VbEhCplJkK7AZnzByg3c",
        "https://www.youtube.com/@Dhineshbuilds",
        "https://x.com/dhineshbuilds",
        "https://substack.com/@dhineshbuilds",
        "https://www.reddit.com/user/dhineshbuilds/",
        "https://t.me/dhineshbuilds",
        BASE_URL,
      ],
      worksFor: {
        "@type": "Organization",
        name: "Strategy 360",
        location: "Chennai, Tamil Nadu, India",
      },
      knowsAbout: [
        "Next.js",
        "React",
        "Flutter",
        "TypeScript",
        "JavaScript",
        "Python",
        "Java",
        "Firebase Firestore",
        "Supabase",
        "REST APIs",
        "Mobile App Development",
        "E-Commerce Architecture",
        "AI Video Generation",
        "Gemini Veo",
        "Google Vids",
        "Claude",
        "Antigravity",
        "Codex",
        "Generative AI",
        "Point of Sale (POS) Systems",
        "Real-Time GPS Tracking",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${BASE_URL}/#organization`,
      name: "DhineshBuilds",
      url: BASE_URL,
      logo: `${BASE_URL}/icon.svg`,
      image: `${BASE_URL}/profile.webp`,
      founder: { "@id": `${BASE_URL}/#person` },
      email: "mailto:dhineshbuilder@gmail.com",
      telephone: "+919025873422",
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Erode" },
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      serviceType: [
        "Custom Software Development",
        "Web Application Development",
        "Mobile App Development",
        "Offline-First POS & Billing Systems",
        "Commercial AI Video Production",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Dhinesh — Engineering Portfolio & AI Studio",
      description:
        "Portfolio of Dhinesh: Full-Stack Web & Mobile Developer and Commercial AI Video Creator.",
      publisher: {
        "@id": `${BASE_URL}/#person`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${BASE_URL}/#profilepage`,
      url: BASE_URL,
      name: "Dhinesh — Engineering Portfolio & AI Studio",
      isPartOf: {
        "@id": `${BASE_URL}/#website`,
      },
      about: {
        "@id": `${BASE_URL}/#person`,
      },
      mainEntity: {
        "@id": `${BASE_URL}/#person`,
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ContentProtection />
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
