import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { stats, values } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Novel Technologies—our mission, values, leadership, and global presence in IT services and consulting.",
};

const team = [
  
];

const timeline = [
  { year: "2018", event: "Founded in Nagpur with a team of five engineers." },
  { year: "2020", event: "Expanded cloud and AI practices; reached 2+ enterprise clients." },
  { year: "2022", event: "Established global delivery centers across 2 countries." },
  { year: "2024", event: "Launched Landry and Arcari Online Shop for our International Clients." },
  { year: "2026", event: "Launched Indivites a luxury platform for South Asian weddings for our International Clients." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Building lasting partnerships through technology excellence"
        description="For over eight years, Novel Technologies has helped enterprises navigate complexity and unlock value through strategic IT consulting and delivery."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Who we are
              </h2>
              <div className="mt-6 space-y-4 text-muted leading-relaxed">
                <p>
                  Novel Technologies is an IT services and consulting
                  company headquartered in Nagpur. We partner with
                  organizations across banking, retail and manufacturing to deliver transformative technology
                  solutions.
                </p>
                <p>
                  Our approach combines deep industry knowledge with technical
                  excellence. We employ proven methodologies, global delivery
                  capabilities, and a commitment to quality that ensures every
                  engagement delivers measurable business outcomes.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/contact">Partner With Us</Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card-corporate p-6 text-center"
                >
                  <p className="text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="The principles that guide our work"
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="card-corporate p-8">
                <div className="h-1 w-12 bg-primary" />
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Experienced leaders driving our mission"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="card-corporate p-6 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center bg-primary-light text-xl font-bold text-primary">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our History" title="A track record of growth" />

          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`flex flex-col gap-4 border-b border-border py-8 sm:flex-row sm:items-center ${
                  i === 0 ? "border-t" : ""
                }`}
              >
                <span className="w-24 shrink-0 text-2xl font-bold text-primary">
                  {item.year}
                </span>
                <p className="text-muted leading-relaxed">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
