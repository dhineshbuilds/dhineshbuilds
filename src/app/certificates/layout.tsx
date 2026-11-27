import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Verified Certifications & Technical Credentials — Dhinesh",
  description:
    "Verified course certificates and technical credentials of Dhinesh, including myGyan Python Foundations for SDE-1 Interviews and Corizo Web Development.",
  alternates: {
    canonical: `${SITE_URL}/certificates`,
  },
  openGraph: {
    title: "Dhinesh — Verified Certifications & Learning Credentials",
    description:
      "Record of verified technical completions in Python, Data Structures, Algorithms, and Web Development.",
    url: `${SITE_URL}/certificates`,
    images: ["/profile.webp"],
  },
};

export default function CertificatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
