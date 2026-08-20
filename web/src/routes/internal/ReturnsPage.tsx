import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function ReturnsPage(): ReactElement {
  useDocumentMeta("Returns", "A 7-day confidence window for eligible standard pieces — without pretending bespoke commissions are ordinary stock.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Returns" }]} />
      <PageHero eyebrow="Client Care" title="7-Day Confidence Window.">
        Eligible standard Bare Brilliant pieces may be returned within 7 calendar days of delivery, subject to
        inspection.
      </PageHero>
      <HeroActions
        page="returns"
        primary={{ ctaId: "start-a-return", to: buildChatHref({ intent: "return", source: "returns" }), label: "Start A Return", intent: "return" }}
        secondary={{ ctaId: "talk-to-us", to: "/talk-to-us", label: "Talk To Us" }}
      />

      <SectionReveal className={layout.section}>
        <div className={layout.proseGrid}>
          <div>
            <h3>Eligible Standard Piece</h3>
            <p>
              A standard Bare Brilliant design without bespoke structural modification or engraving, returned
              unworn except reasonable try-on, unaltered, with original packaging, certification and
              documentation, and passing Bare Brilliant QA.
            </p>
          </div>
          <div>
            <h3>Not Eligible For Change-Of-Mind Return</h3>
            <p>
              ONE OF ONE custom rings · private commissions / high jewellery · engraved jewellery · pieces
              structurally modified to the customer brief · pieces resized after delivery · jewellery altered or
              worked on by a third party.
            </p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Refund</h2>
        <p className={layout.sectionIntro}>
          Eligible returns receive a full refund of the eligible order value after the returned piece is received
          and passes inspection, returned through the approved payment/refund process.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Separate Protection</h2>
        <p className={layout.sectionIntro}>
          Manufacturing defects, wrong-item delivery and transit damage are handled separately from
          change-of-mind returns.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Reverse Logistics</h2>
        <p className={layout.sectionIntro}>
          Bare Brilliant arranges insured reverse pickup for approved returns. Customers should not send
          high-value jewellery using an ordinary self-selected courier.
        </p>
        <p className={layout.legalNote}>
          Business-approved policy direction; final legal wording, refund timing and cancellation terms require
          legal review before publication.
        </p>
      </SectionReveal>
    </main>
  );
}
