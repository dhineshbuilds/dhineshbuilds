import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Builds — Client, Agency & Prototype Directory",
  description:
    "Explore 15 production applications, agency builds, prototypes, and commercial AI video campaigns engineered by DhineshBuilds.",
  alternates: {
    canonical: `${SITE_URL}/builds`,
  },
  openGraph: {
    title: "Builds | DhineshBuilds",
    description:
      "Client & agency production apps, interactive prototypes, web platforms, POS systems, and commercial AI video campaigns.",
    url: `${SITE_URL}/builds`,
    images: ["/profile.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Builds | DhineshBuilds",
    description:
      "Explore 15 production applications, agency builds, prototypes, and commercial AI video campaigns engineered by DhineshBuilds.",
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
