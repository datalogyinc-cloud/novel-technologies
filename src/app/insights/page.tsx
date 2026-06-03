import type { Metadata } from "next";
import { InsightsContent } from "@/components/InsightsContent";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Thought leadership on cloud, AI, security, and enterprise technology from Novel Technologies.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Research and perspectives from our experts"
        description="Browse by topic—Cloud, AI, Security, Engineering—or explore all of our latest thinking in one place."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsContent />
        </div>
      </section>
    </>
  );
}
