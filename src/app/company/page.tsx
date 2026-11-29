import type { Metadata } from "next";
import ComingSoonSection from "@/components/ComingSoonSection";

export const metadata: Metadata = {
  title: "Company — DhineshBuilds (Coming Soon)",
  description:
    "Learn about DhineshBuilds, our founder, vision, mission, and engineering insights. Full company page launching soon.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CompanyComingSoonPage() {
  return (
    <ComingSoonSection
      title="About DhineshBuilds"
      description="Our dedicated company profile — covering our story, vision & mission, leadership, and engineering insights — is launching soon."
      primaryHref="/contact"
      primaryLabel="Get a Quote"
      secondaryHref="/projects"
      secondaryLabel="View Our Work"
    />
  );
}
