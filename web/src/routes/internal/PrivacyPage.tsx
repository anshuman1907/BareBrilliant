import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function PrivacyPage(): ReactElement {
  useDocumentMeta("Privacy", "Your story is not ours to misuse — what Bare Brilliant collects, why, and the choices you have.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Privacy" }]} />
      <PageHero eyebrow="Legal" title="Your story is not ours to misuse.">
        This page explains, in plain language, what Bare Brilliant collects, why it is needed, how it is used and
        the choices available to you.
      </PageHero>
      <HeroActions
        page="privacy"
        primary={{ ctaId: "contact-privacy", to: "mailto:privacy@barebrilliant.com", label: "Contact Privacy" }}
        secondary={{ ctaId: "read-full-policy", to: "/privacy#full-policy", label: "Read Full Policy" }}
      />

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>What We Collect</h2>
        <p className={layout.sectionIntro}>
          Contact details · enquiry context · product preferences · shortlist / consultation data · transaction
          and service data · necessary technical / analytics information.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Why We Use It</h2>
        <p className={layout.sectionIntro}>
          Respond to enquiries · personalise recommendations · fulfil and service orders · operate and improve
          the website · fraud/security · marketing only where permitted and appropriately notified.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Data-Minimisation Rule</h2>
        <p className={layout.sectionIntro}>
          We do not collect a third party's phone number simply to share a shortlist. We do not collect a full
          delivery address at the first enquiry stage.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Your Choices</h2>
        <p className={layout.sectionIntro}>
          We provide clear contact-preference controls and applicable mechanisms for correction, deletion or
          consent withdrawal. Contact us at{" "}
          <a href="mailto:privacy@barebrilliant.com">privacy@barebrilliant.com</a> for any of these.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section} id="full-policy">
        <h2 className={layout.sectionHeading}>Full Policy</h2>
        <p className={layout.sectionIntro}>
          The formal, counsel-reviewed privacy policy will be published here before launch.
        </p>
        <p className={layout.legalNote}>
          Final privacy policy must be reviewed against the Digital Personal Data Protection Act / Rules and the
          actual production data architecture before launch.
        </p>
      </SectionReveal>
    </main>
  );
}
