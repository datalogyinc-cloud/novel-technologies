import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { services } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cloud, AI, product engineering, cybersecurity, and digital transformation services from Novel Technologies.",
};

const process = [
  {
    step: "01",
    title: "Assess & Strategize",
    description:
      "We evaluate your current state, define objectives, and develop a technology roadmap aligned to business goals.",
  },
  {
    step: "02",
    title: "Design & Plan",
    description:
      "Architecture, solution design, and project planning with clear milestones, governance, and risk mitigation.",
  },
  {
    step: "03",
    title: "Implement & Deliver",
    description:
      "Agile execution with transparent reporting, quality assurance, and stakeholder engagement throughout.",
  },
  {
    step: "04",
    title: "Optimize & Support",
    description:
      "Continuous improvement, managed services, and knowledge transfer for long-term operational excellence.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-end technology services for the enterprise"
        description="From advisory and implementation to managed operations, we provide the full spectrum of IT capabilities your organization needs."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <article key={service.title} className="card-corporate p-8">
                <span className="text-sm font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
                <Link href="/contact" className="link-arrow mt-5 text-sm">
                  Discuss this service
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Delivery Methodology"
            title="A structured approach to every engagement"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div key={item.step} className="relative border-t-4 border-primary pt-6">
                <span className="text-3xl font-bold text-primary/20">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Button href="/contact">Schedule a Discovery Call</Button>
          </div>
        </div>
      </section>
    </>
  );
}
