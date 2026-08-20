import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function TermsPage(): ReactElement {
  useDocumentMeta("Terms & Conditions", "The commercial basics should never be hidden.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Terms & Conditions" }]} />
      <PageHero eyebrow="Legal" title="The commercial basics should never be hidden.">
        The live terms page summarises the important customer commitments first, then presents the formal legal
        text reviewed for Indian e-commerce and consumer requirements.
      </PageHero>
      <HeroActions
        page="terms"
        primary={{ ctaId: "contact-support", to: "/talk-to-us", label: "Contact Support" }}
        secondary={{ ctaId: "view-policies", to: "/client-care", label: "View Policies" }}
      />

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Order & Payment</h2>
        <p className={layout.sectionIntro}>50% advance to begin. Remaining 50% is due before insured dispatch.</p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Made-To-Order Work</h2>
        <p className={layout.sectionIntro}>
          Final design, specific diamond, ring size / specification, order value and target timeline are approved
          before creation begins.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Price</h2>
        <p className={layout.sectionIntro}>
          Taxes and price breakup are shown transparently. Dynamic made-to-order pricing is based on the approved
          final configuration.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Returns / Service</h2>
        <p className={layout.sectionIntro}>
          These policies form part of the customer terms: <a href="/returns">Returns</a>,{" "}
          <a href="/warranty-resizing">Warranty &amp; Resizing</a>,{" "}
          <a href="/buyback-exchange">Buyback &amp; Exchange</a> and{" "}
          <a href="/shipping-delivery">Shipping &amp; Delivery</a>.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Required Legal Disclosures</h2>
        <p className={layout.sectionIntro}>
          Legal seller entity · registered / business address · support and grievance contact · payment and
          order-acceptance terms · cancellation terms · returns and custom-order exclusions · shipping · warranty
          · buyback/exchange · privacy · dispute / jurisdiction clauses.
        </p>
        <p className={layout.legalNote}>
          Cancellation/refund procedural wording, grievance details, legal entity disclosures and formal
          jurisdiction language must be approved by Indian e-commerce counsel before this page is published as
          final legal text.
        </p>
      </SectionReveal>
    </main>
  );
}
