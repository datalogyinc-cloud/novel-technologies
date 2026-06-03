import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import {
  clients,
  company,
  homeImages,
  industries,
  insights,
  services,
  stats,
} from "@/lib/constants";

const teamGallery = [
  {
    ...homeImages.teamMeeting,
    caption: "Collaborative consulting sessions",
  },
  {
    ...homeImages.developer,
    caption: "Expert engineers at work",
  },
  {
    ...homeImages.aiInnovation,
    caption: "AI and machine learning solutions",
  },
  {
    ...homeImages.remoteTeam,
    caption: "Global delivery centers",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Global IT Services & Consulting
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Transforming enterprises through technology and innovation
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {company.name} helps organizations navigate digital transformation
              with proven expertise in cloud, AI, cybersecurity, and enterprise
              software engineering.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Request a Consultation</Button>
              <Button href="/services" variant="outline">
                Explore Our Services
              </Button>
            </div>
          </div>

          <div className="relative min-h-[320px] sm:min-h-[400px] lg:min-h-[520px]">
            <Image
              src={homeImages.hero.src}
              alt={homeImages.hero.alt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-12">
              <blockquote className="border-l-4 border-white/50 pl-5 text-white">
                <p className="text-base font-medium leading-relaxed sm:text-lg">
                  &ldquo;Technology is at the heart of every business
                  transformation. We help you lead with confidence.&rdquo;
                </p>
                <footer className="mt-3 text-sm text-white/75">
                  — {company.name} Leadership
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="section-primary">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-3xl font-bold text-white md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our people */}
      <section className="section-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Our People"
                title="15+ IT professionals driving client success"
                description="Our consultants, engineers, and architects bring deep technical expertise and industry knowledge to every engagement—on-site, remote, and across global delivery centers."
              />
              <Button href="/careers" variant="secondary">
                Join Our Team
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {teamGallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="group relative overflow-hidden border border-border bg-white"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 25vw"
                    />
                  </div>
                  <figcaption className="border-t border-border px-3 py-2 text-xs font-medium text-muted sm:px-4 sm:py-3 sm:text-sm">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Comprehensive technology solutions for enterprise growth"
            description="We deliver end-to-end services across the technology stack, from strategy and design to implementation and managed operations."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <article
                key={service.title}
                className="card-corporate group p-6 md:p-8"
              >
                <span className="text-2xl font-bold text-primary/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <Link href="/services" className="link-arrow mt-5 text-sm">
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries"
            title="Deep domain expertise across sectors"
            description="We understand the unique challenges of your industry and deliver tailored solutions that meet regulatory, operational, and customer demands."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div
                key={industry.title}
                className="card-corporate border-l-4 border-l-primary p-6"
              >
                <h3 className="font-bold text-foreground">{industry.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-y border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-muted">
            Trusted by leading organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {clients.map((client) => (
              <span
                key={client}
                className="text-lg font-semibold text-foreground/40"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with background image */}
      <section className="relative overflow-hidden">
        <Image
          src={homeImages.teamMeeting.src}
          alt=""
          fill
          aria-hidden
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-white md:text-3xl">
                Partner with us to accelerate your digital journey
              </h2>
              <p className="mt-4 text-white/85">
                Connect with our consultants to discuss your business objectives
                and explore how we can help you achieve them.
              </p>
            </div>
            <Button href="/contact" variant="white">
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Insights"
              title="Latest perspectives"
              description="Research, thought leadership, and practical guidance from our experts."
            />
            <Link href="/insights" className="link-arrow mb-10 shrink-0 text-sm">
              View all insights
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {insights.map((post) => (
              <article key={post.title} className="card-corporate flex flex-col">
                <div className="border-b border-border bg-surface px-6 py-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-bold text-foreground leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm text-muted leading-relaxed">
                    {post.excerpt}
                  </p>
                  <time className="mt-4 text-xs text-muted">{post.date}</time>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
