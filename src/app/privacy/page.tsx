import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import {
  LegalContent,
  LegalList,
  LegalSection,
  LegalSubsection,
} from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Novel Technology — how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="How Novel Technology collects, uses, and safeguards your personal information."
      />

      <LegalContent lastUpdated="June 2026">
        <LegalSection title="1. Introduction">
          <p>
            Welcome to Novel Technology (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or
            &quot;us&quot;). We respect your privacy and are committed to protecting your personal
            information.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, disclose, and safeguard your
            information when you visit our website and use our services.
          </p>
        </LegalSection>

        <LegalSection title="2. Information We Collect">
          <p>We may collect the following information:</p>
          <LegalSubsection title="Personal Information">
            <LegalList
              items={[
                "Full name",
                "Email address",
                "Phone number",
                "Company name",
                "Address",
                "Any information submitted through contact forms",
              ]}
            />
          </LegalSubsection>
          <LegalSubsection title="Technical Information">
            <LegalList
              items={[
                "IP address",
                "Browser type",
                "Device information",
                "Operating system",
                "Website usage statistics",
              ]}
            />
          </LegalSubsection>
        </LegalSection>

        <LegalSection title="3. How We Use Your Information">
          <p>We use your information to:</p>
          <LegalList
            items={[
              "Provide our services",
              "Respond to inquiries",
              "Improve website performance",
              "Communicate with clients",
              "Send service updates",
              "Enhance user experience",
              "Maintain website security",
            ]}
          />
        </LegalSection>

        <LegalSection title="4. Sharing of Information">
          <p>Novel Technology does not sell or rent your personal information.</p>
          <p>We may share information with:</p>
          <LegalList
            items={[
              "Service providers",
              "Payment processors",
              "Legal authorities when required by law",
              "Business partners involved in service delivery",
            ]}
          />
        </LegalSection>

        <LegalSection title="5. Data Security">
          <p>
            We implement appropriate security measures to protect your information from
            unauthorized access, alteration, disclosure, or destruction.
          </p>
        </LegalSection>

        <LegalSection title="6. Third-Party Services">
          <p>
            Our website may contain links to third-party websites. We are not responsible for
            their privacy practices.
          </p>
        </LegalSection>

        <LegalSection title="7. Your Rights">
          <p>Depending on your location, you may have the right to:</p>
          <LegalList
            items={[
              "Access your personal data",
              "Correct inaccurate information",
              "Request deletion of your data",
              "Withdraw consent",
              "Object to processing",
            ]}
          />
        </LegalSection>

        <LegalSection title="8. Changes to This Policy">
          <p>
            We may update this Privacy Policy periodically. Changes will be posted on this page.
          </p>
        </LegalSection>

        <LegalSection title="9. Contact Us">
          <p>For privacy-related questions, contact:</p>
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
