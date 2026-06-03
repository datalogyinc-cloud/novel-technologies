import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import {
  LegalContent,
  LegalList,
  LegalSection,
} from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for the Novel Technology website and services.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <PageHero
        title="Terms of Use"
        description="Terms and conditions governing your use of the Novel Technology website."
      />

      <LegalContent lastUpdated="June 2026">
        <LegalSection title="1. Acceptance of Terms">
          <p>
            By accessing or using the Novel Technology website, you agree to be bound by these
            Terms of Use.
          </p>
          <p>If you do not agree, please do not use the website.</p>
        </LegalSection>

        <LegalSection title="2. Use of Website">
          <p>You agree to:</p>
          <LegalList
            items={[
              "Use the website lawfully",
              "Provide accurate information",
              "Respect intellectual property rights",
              "Avoid unauthorized access to systems",
            ]}
          />
          <p>You must not:</p>
          <LegalList
            items={[
              "Upload malicious software",
              "Attempt to hack the website",
              "Interfere with website functionality",
              "Use the website for illegal activities",
            ]}
          />
        </LegalSection>

        <LegalSection title="3. Intellectual Property">
          <p>All content on this website, including:</p>
          <LegalList
            items={[
              "Text",
              "Graphics",
              "Logos",
              "Images",
              "Software",
              "Designs",
            ]}
          />
          <p>
            is owned by or licensed to Novel Technology and protected by applicable intellectual
            property laws.
          </p>
        </LegalSection>

        <LegalSection title="4. Service Information">
          <p>
            Information on this website is provided for general informational purposes only.
          </p>
          <p>
            We reserve the right to modify or discontinue services without notice.
          </p>
        </LegalSection>

        <LegalSection title="5. Disclaimer">
          <p>The website is provided &quot;as is&quot; and &quot;as available.&quot;</p>
          <p>Novel Technology makes no warranties regarding:</p>
          <LegalList
            items={[
              "Accuracy of information",
              "Availability of services",
              "Error-free operation",
            ]}
          />
        </LegalSection>

        <LegalSection title="6. Limitation of Liability">
          <p>
            To the maximum extent permitted by law, Novel Technology shall not be liable for:
          </p>
          <LegalList
            items={[
              "Indirect damages",
              "Loss of profits",
              "Data loss",
              "Business interruption",
            ]}
          />
          <p>arising from use of the website or services.</p>
        </LegalSection>

        <LegalSection title="7. Indemnification">
          <p>
            You agree to indemnify and hold harmless Novel Technology from claims resulting from
            your violation of these Terms.
          </p>
        </LegalSection>

        <LegalSection title="8. Termination">
          <p>
            We reserve the right to suspend or terminate access to the website at our discretion.
          </p>
        </LegalSection>

        <LegalSection title="9. Governing Law">
          <p>These Terms shall be governed by the laws of India.</p>
          <p>
            Any disputes shall be subject to the jurisdiction of the courts located in India.
          </p>
        </LegalSection>

        <LegalSection title="10. Contact Information">
          <p className="font-semibold text-foreground">Novel Technology</p>
          <p>
            Email:{" "}
            <a
              href="mailto:noveltechnologies@yahoo.com"
              className="text-primary font-medium hover:underline"
            >
              noveltechnologies@yahoo.com
            </a>
          </p>
        </LegalSection>
      </LegalContent>
    </>
  );
}
