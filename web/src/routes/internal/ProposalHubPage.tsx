import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function ProposalHubPage(): ReactElement {
  useDocumentMeta(
    "The Proposal",
    "Engagement rings, custom solitaires, proposal rings and secret proposal guidance from Bare Brilliant."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal" }]} />
      <PageHero eyebrow="The Proposal" title="The moment you get to choose on purpose.">
        Nobody plans the timing of a relationship. The ring is the part you get to design. Here's where that
        starts — whichever way you're approaching it.
      </PageHero>

      <SectionReveal>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="Shop"
            title="Engagement Rings"
            body="Solitaire, halo, three stone and more — natural diamonds, built to order."
            to="/proposal/engagement-rings"
            linkLabel="Shop the collection"
          />
          <LinkCard
            eyebrow="Consultation"
            title="Custom Solitaires"
            body="Tell us about her. We'll shortlist the natural diamonds we'd genuinely consider."
            to="/proposal/custom-solitaires"
            linkLabel="Start a consultation"
          />
          <LinkCard
            eyebrow="Guidance"
            title="Proposal Rings"
            body="Not every proposal starts with the final ring. Here's how to think about the first one."
            to="/proposal/proposal-rings"
            linkLabel="Read the guidance"
          />
          <LinkCard
            eyebrow="Discreet"
            title="Secret Proposal Guidance"
            body="Buying without her? The ring can be a surprise — the decision doesn't have to be a guess."
            to="/proposal/secret-proposal"
            linkLabel="Get guidance"
          />
        </div>
      </SectionReveal>

      <ConsultationCTA />
    </main>
  );
}
