import type { Metadata } from "next";
import ComingSoonSection from "@/components/ComingSoonSection";

export const metadata: Metadata = {
  title: "DhineshBuilds Products — Coming Soon",
  description:
    "DhineshBuilds POS, DhineshBuilds Billing, and DhineshBuilds Inventory cloud software products. Launching soon.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ProductsComingSoonPage() {
  return (
    <ComingSoonSection
      title="DhineshBuilds Products"
      description="Our flagship software suite — including DhineshBuilds POS, DhineshBuilds Billing, and DhineshBuilds Inventory — is launching soon."
      primaryHref="/contact"
      primaryLabel="Request Early Access"
      secondaryHref="/projects"
      secondaryLabel="Explore Our Work"
    />
  );
}
