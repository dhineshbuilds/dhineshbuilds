import type { Metadata } from "next";
import ComingSoonSection from "@/components/ComingSoonSection";

export const metadata: Metadata = {
  title: "DhineshBuilds Media — Coming Soon",
  description:
    "Social media posts, build reels, commercial AI video showcases, and studio updates from DhineshBuilds. Launching soon.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function MediaComingSoonPage() {
  return (
    <ComingSoonSection
      title="DhineshBuilds Media"
      description="Our media hub — featuring social posts, build reels, AI commercial videos, and behind-the-scenes updates — is launching soon."
      primaryHref="/builds?category=ai-videos"
      primaryLabel="Watch AI Video Builds"
      secondaryHref="/builds"
      secondaryLabel="Explore Builds"
    />
  );
}
