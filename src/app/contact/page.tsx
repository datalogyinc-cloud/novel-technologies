import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { company } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Novel Technologies for IT consulting, project inquiries, and partnership opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We look forward to hearing from you"
        description="Whether you have a project in mind or want to learn more about our services, our team is ready to assist."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Get in touch
                </h2>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  For business inquiries, RFP submissions, or general questions,
                  please use the form or contact details below.
                </p>
              </div>

              <ul className="space-y-5">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-1 block text-primary font-medium hover:underline"
                  >
                    {company.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Contact Number
                  </p>
                  <p className="mt-1 text-foreground">{company.phone}</p>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Headquarters
                  </p>
                  <p className="mt-1 text-foreground">{company.address}</p>
                </li>
              </ul>

              <div className="card-corporate p-6">
                <h3 className="font-bold text-foreground">Business Hours</h3>
                <p className="mt-2 text-sm text-muted">
                  Monday – Friday, 9:00 AM – 6:00 PM (IST)
                </p>
                <p className="mt-4 text-sm text-muted">
                  For urgent matters, please email with &quot;URGENT&quot; in the
                  subject line.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 card-corporate p-8 md:p-10">
              <h2 className="mb-6 text-xl font-bold text-foreground">
                Send us a message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
