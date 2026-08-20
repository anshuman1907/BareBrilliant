import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const STAGES: readonly StepListItem[] = [
  { number: "01", title: "The Brief", body: "First, we understand the person, the occasion, the budget and what you already know." },
  { number: "02", title: "The Design", body: "We establish the ring's direction before allowing a certificate to dominate the decision." },
  { number: "03", title: "The Natural Diamond", body: "We then source centre stones whose shape, proportion and value make sense inside that design." },
  { number: "04", title: "The Reason", body: "We explain our recommendation and the trade-offs between the strongest options." },
  { number: "05", title: "The Creation", body: "Approved design. Approved diamond. Then making begins." },
  { number: "06", title: "The Record", body: "Final specifications, certification, HUID, price information and service details stay clear." }
];

export function HowItWorksPage(): ReactElement {
  useDocumentMeta(
    "How It Works",
    "Six deliberate stages that turn a high-stakes purchase into a clear decision."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "How It Works" }]} />
      <PageHero eyebrow="How It Works" title="We don't start with rings. We start with you.">
        Six deliberate stages turn a high-stakes purchase into a clear decision.
      </PageHero>
      <HeroActions
        page="how-it-works"
        primary={{ ctaId: "start-a-conversation", to: buildChatHref({ source: "how-it-works" }), label: "Start A Conversation" }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={STAGES} />
      </SectionReveal>
    </main>
  );
}
