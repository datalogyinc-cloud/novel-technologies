import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { jobs } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Novel Technologies. Explore career opportunities in engineering, consulting, design, and more.",
};

const perks = [
  { title: "Global Opportunities", description: "Work with teams across 2 countries in a collaborative, inclusive environment." },
  { title: "Learning & Development", description: "$3,000 annual budget for certifications, courses, and professional conferences." },
  { title: "Comprehensive Benefits", description: "Medical, dental, vision, life insurance, and mental health support for you and your family." },
  { title: "Performance Rewards", description: "Competitive compensation, annual bonuses, and equity participation for full-time roles." },
  { title: "Flexible Work", description: "Remote-first culture with flexible schedules and hybrid options where applicable." },
  { title: "Modern Workplace", description: "Latest tools, equipment stipends, and ergonomic home office support." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career at the forefront of enterprise technology"
        description="Join a team of 15+ professionals who are shaping the future of IT services and consulting for global organizations."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Novel Technologies"
            title="An employer of choice for technology professionals"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => (
              <div key={perk.title} className="card-corporate p-6">
                <h3 className="font-bold text-foreground">{perk.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Open Positions"
            title="Current opportunities"
            description="Explore our open roles below. For general inquiries, visit our contact page."
          />

          <div className="overflow-hidden border border-border bg-white">
            <div className="hidden grid-cols-[1fr_auto] gap-4 border-b border-border bg-surface px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted sm:grid">
              <span>Position</span>
              <span>Action</span>
            </div>

            {jobs.map((job, i) => (
              <div
                key={job.title}
                className={`flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between ${
                  i !== jobs.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div>
                  <h3 className="font-bold text-foreground">{job.title}</h3>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    <span>{job.department}</span>
                    <span>{job.location}</span>
                    <span className="font-medium text-primary">{job.type}</span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="shrink-0 rounded-sm border border-primary px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white text-center"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 border border-dashed border-border bg-white p-8 text-center">
            <p className="text-muted">
              Don&apos;t see a role that fits? We welcome speculative applications.
            </p>
            <div className="mt-4">
              <Button href="/contact" variant="secondary">
                Submit Your Resume
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
