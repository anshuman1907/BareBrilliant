import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const POINTS: readonly StepListItem[] = [
  {
    number: "Now",
    title: "The Question Now",
    body: "Something considered and beautiful for the moment you ask — without pretending you already know every preference."
  },
  {
    number: "After",
    title: "The Decision After Yes",
    body: "Once you have celebrated, come back together. We will design the final engagement ring around both of you."
  },
  {
    number: "No Guessing",
    title: "No Guessing The Biggest Details",
    body: "You do not need to secretly decide the final carat, setting height, band profile and every other preference alone."
  },
  {
    number: "Keep It",
    title: "Keep The First Ring",
    body: "The proposal ring does not have to disappear. Keep it as the ring from the actual moment, wear it separately or make it part of your story another way."
  }
];

export function ProposalRingsPage(): ReactElement {
  useDocumentMeta(
    "Proposal Rings",
    "Ask now. Choose forever together — a proposal ring that doesn't force you to guess every detail of the final engagement ring."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal", to: "/the-proposal" }, { label: "Proposal Rings" }]} />
      <PageHero eyebrow="The Proposal" title="Ask now. Choose forever together.">
        A proposal ring keeps the question yours without forcing you to guess every detail of the final engagement
        ring.
      </PageHero>
      <HeroActions
        page="proposal-rings"
        primary={{ ctaId: "explore-proposal-rings", to: "/the-proposal/proposal-rings#designs", label: "Explore Proposal Rings" }}
        secondary={{
          ctaId: "talk-it-through",
          to: buildChatHref({ intent: "proposal-ring", source: "proposal-rings" }),
          label: "Talk It Through",
          intent: "proposal-ring"
        }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={POINTS} />
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <div className={layout.cardGrid} id="designs">
          <LinkCard
            title="Shop Engagement Rings"
            body="Browse natural-diamond settings, ready to be built to size."
            to="/the-proposal/engagement-rings"
            linkLabel="Explore Proposal Rings"
          />
          <LinkCard
            title="Plan It Secretly"
            body="Buying without her? Guidance for choosing well when the wearer isn't in the room."
            to="/the-proposal/secret-guidance"
            linkLabel="Plan It Secretly"
          />
        </div>
      </SectionReveal>
    </main>
  );
}
