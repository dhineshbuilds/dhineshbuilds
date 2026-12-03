import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work With Me — Contact & Project Commissions",
  description:
    "Work with Dhinesh and DhineshBuilds for custom web platforms, Flutter mobile apps, offline-first POS systems, and commercial AI video ads. Serving Chennai, Erode, and global remote clients.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Work With Me | DhineshBuilds",
    description:
      "Commission an AI commercial ad, discuss engineering roles, or build custom web, mobile, and POS software.",
    url: `${SITE_URL}/contact`,
    images: ["/profile.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work With Me | DhineshBuilds",
    description:
      "Commission an AI commercial ad, discuss engineering roles, or build custom web, mobile, and POS software.",
    images: ["/profile.webp"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
