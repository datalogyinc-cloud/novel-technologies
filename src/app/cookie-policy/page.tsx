import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import {
  LegalContent,
  LegalList,
  LegalSection,
  LegalSubsection,
} from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for Novel Technology — how we use cookies on our website.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        title="Cookie Policy"
        description="How Novel Technology uses cookies and similar technologies on our website."
      />

      <LegalContent lastUpdated="June 2026">
        <LegalSection title="1. What Are Cookies?">
          <p>
            Cookies are small text files stored on your device when you visit a website.
          </p>
          <p>They help us improve website functionality and user experience.</p>
        </LegalSection>

        <LegalSection title="2. Types of Cookies We Use">
          <LegalSubsection title="Essential Cookies">
            <p>These cookies are necessary for:</p>
            <LegalList
              items={[
                "Website operation",
                "Security",
                "User authentication",
                "Form submissions",
              ]}
            />
          </LegalSubsection>
          <LegalSubsection title="Analytics Cookies">
            <p>These help us understand:</p>
            <LegalList
              items={[
                "Visitor behavior",
                "Traffic sources",
                "Popular pages",
                "Website performance",
              ]}
            />
          </LegalSubsection>
          <LegalSubsection title="Functional Cookies">
            <p>These remember:</p>
            <LegalList
              items={[
                "User preferences",
                "Language settings",
                "Saved information",
              ]}
            />
          </LegalSubsection>
          <LegalSubsection title="Marketing Cookies">
            <p>These may be used to:</p>
            <LegalList
              items={[
                "Deliver relevant advertisements",
                "Measure advertising effectiveness",
              ]}
            />
          </LegalSubsection>
        </LegalSection>

        <LegalSection title="3. Managing Cookies">
          <p>Most browsers allow you to:</p>
          <LegalList
            items={[
              "View cookies",
              "Delete cookies",
              "Block cookies",
              "Receive notifications when cookies are used",
            ]}
          />
          <p>Disabling certain cookies may affect website functionality.</p>
        </LegalSection>

        <LegalSection title="4. Third-Party Cookies">
          <p>We may use third-party services such as:</p>
          <LegalList
            items={[
              "Google Analytics",
              "Advertising platforms",
              "Social media integrations",
            ]}
          />
          <p>These services may place cookies on your device.</p>
        </LegalSection>

        <LegalSection title="5. Updates to This Policy">
          <p>We may update this Cookie Policy periodically.</p>
        </LegalSection>

        <LegalSection title="6. Contact Us">
          <p>Questions regarding cookies may be directed to:</p>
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
