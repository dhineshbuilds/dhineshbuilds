import type { Metadata } from "next";
import ComingSoonSection from "@/components/ComingSoonSection";

export const metadata: Metadata = {
  title: "DhineshBuilds Academy — Coming Soon",
  description:
    "Online courses, interactive books, learning roadmaps, hands-on projects, and workshops by DhineshBuilds. Launching soon.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function AcademyComingSoonPage() {
  return (
    <ComingSoonSection
      title="DhineshBuilds Academy"
      description="We're building practical online courses, interactive books, learning roadmaps, hands-on engineering projects, and live workshops. Stay tuned for the launch."
      primaryHref="/projects"
      primaryLabel="Explore Our Work"
      secondaryHref="/contact"
      secondaryLabel="Get in Touch"
    />
  );
}
