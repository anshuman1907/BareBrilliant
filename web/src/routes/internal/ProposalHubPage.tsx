import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function ProposalHubPage(): ReactElement {
  useDocumentMeta(
    "The Proposal",
    "Engagement rings, ONE OF ONE custom rings, proposal rings and secret proposal guidance from Bare Brilliant."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal" }]} />
      <PageHero eyebrow="The Proposal" title="One question. One person. A ring that should feel just as specific.">
        Explore natural-diamond engagement rings, create one from the first sketch, or plan the proposal privately
        with us.
      </PageHero>
      <HeroActions
        page="proposal-hero"
        primary={{
          ctaId: "start-your-ring",
          to: buildChatHref({ intent: "proposal", source: "proposal-hero" }),
          label: "Start Your Ring",
          intent: "proposal"
        }}
        secondary={{ ctaId: "explore-designs", to: "/the-proposal/engagement-rings", label: "Explore Designs" }}
      />

      <SectionReveal>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="Shop"
            title="Engagement Rings"
            body="Start with a Bare Brilliant design. Change the diamond, proportion, setting or details until it feels right."
            to="/the-proposal/engagement-rings"
            linkLabel="Explore"
          />
          <LinkCard
            eyebrow="Design-Led"
            title="ONE OF ONE — Custom Rings"
            body="No catalogue starting point. We begin with the person, the story and how the ring should feel. Then we design it. Only when the form is right do we find the natural diamond it deserves."
            to="/the-proposal/custom-rings"
            linkLabel="Create One"
          />
          <LinkCard
            eyebrow="Ask Now"
            title="Proposal Rings"
            body="Ask now. Make the final design decision together after yes."
            to="/the-proposal/proposal-rings"
            linkLabel="Explore"
          />
          <LinkCard
            eyebrow="Discreet"
            title="Secret Proposal Guidance"
            body="Keep the surprise. Let us reduce everything you should not have to guess."
            to="/the-proposal/secret-guidance"
            linkLabel="Plan Privately"
          />
        </div>
      </SectionReveal>
    </main>
  );
}
