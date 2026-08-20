import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const GUIDANCE: readonly StepListItem[] = [
  {
    number: "The Clues",
    title: "The Clues You Already Have",
    body: "Jewellery she wears. Screenshots she has saved. A ring she once pointed at. The metal she chooses most. Her wardrobe. Her Pinterest board. Small clues are often enough to find a direction."
  },
  {
    number: "Sizing",
    title: "Size Without Asking",
    body: "An existing ring worn on the same finger is the best clue. If that is not available, we will work through safer ways to estimate and tell you how much resizing freedom the design allows."
  },
  {
    number: "One Person",
    title: "The One Friend",
    body: "If someone close to her genuinely knows her taste, use one person — not five. We will tell you the useful questions to ask."
  },
  {
    number: "Discreet Contact",
    title: "Keeping Communication Discreet",
    body: "Tell us how and when we can contact you. We will not send proposal-breaking messages at the wrong moment."
  },
  {
    number: "Timing",
    title: "Work Backwards From The Date",
    body: "Proposal dates matter because design, diamond sourcing, production, QC and insured delivery all need room."
  },
  {
    number: "Starting Point",
    title: "I Know Nothing",
    body: "Start there. Tell us about her, your comfortable budget and when you are planning to ask."
  }
];

export function SecretProposalPage(): ReactElement {
  useDocumentMeta(
    "Secret Proposal Guidance",
    "Keep the secret. Keep the decision intelligent — discreet, practical guidance for buying without her."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal", to: "/the-proposal" }, { label: "Secret Proposal Guidance" }]} />
      <PageHero eyebrow="The Proposal" title="Keep the secret. Keep the decision intelligent.">
        You do not need to know everything. Small clues are often enough to find a direction.
      </PageHero>
      <HeroActions
        page="secret-guidance"
        primary={{
          ctaId: "plan-it-privately",
          to: buildChatHref({ intent: "secret-proposal", source: "secret-guidance" }),
          label: "Plan It Privately",
          intent: "secret-proposal"
        }}
        secondary={{
          ctaId: "see-what-we-need",
          to: "/the-proposal/secret-guidance#what-we-need",
          label: "See What We Need"
        }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={GUIDANCE} id="what-we-need" />
      </SectionReveal>
    </main>
  );
}
