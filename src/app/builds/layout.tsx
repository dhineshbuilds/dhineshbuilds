import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Builds — Client, Agency & Prototype Directory",
  description:
    "Explore production applications, web platforms, mobile apps, and offline-first POS systems engineered by DhineshBuilds.",
  alternates: {
    canonical: `${SITE_URL}/builds`,
  },
  openGraph: {
    title: "Builds | DhineshBuilds",
    description:
      "Client production apps, interactive prototypes, web platforms, and POS systems.",
    url: `${SITE_URL}/builds`,
    images: ["/profile.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Builds | DhineshBuilds",
    description:
      "Explore production applications, web platforms, mobile apps, and offline-first POS systems engineered by DhineshBuilds.",
    images: ["/profile.webp"],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
