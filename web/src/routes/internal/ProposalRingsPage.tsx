import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function ProposalRingsPage(): ReactElement {
  useDocumentMeta(
    "Proposal Rings",
    "How to think about the ring you propose with — placeholder, heirloom, or the final ring itself."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal", to: "/proposal" }, { label: "Proposal Rings" }]} />
      <PageHero eyebrow="The Proposal" title="The ring you propose with doesn't have to be the last one.">
        Some proposals happen with the final ring already chosen. Others happen with a placeholder, a family
        piece, or nothing at all until afterward. All three are normal.
      </PageHero>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Three honest ways to do it</h2>
        <div className={layout.proseGrid}>
          <div>
            <h3>Propose with the final ring</h3>
            <p>
              You already know her style, size and preference. We build the ring in advance, sized and ready, so
              the moment and the ring happen together.
            </p>
          </div>
          <div>
            <h3>Propose with a placeholder</h3>
            <p>
              A simple band stands in for the moment. The real ring — sized, set, considered — gets chosen
              together afterward, without pressure or a countdown.
            </p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <div className={layout.cardGrid}>
          <LinkCard
            title="Shop Engagement Rings"
            body="Browse natural-diamond settings, ready to be built to size."
            to="/proposal/engagement-rings"
            linkLabel="Shop the collection"
          />
          <LinkCard
            title="Buying Without Her?"
            body="Guidance for choosing well when the wearer isn't in the room."
            to="/proposal/secret-proposal"
            linkLabel="Read the guidance"
          />
        </div>
      </SectionReveal>

      <ConsultationCTA />
    </main>
  );
}
