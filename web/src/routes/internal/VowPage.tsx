import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const SECTIONS: readonly StepListItem[] = [
  {
    number: "Wedding Bands",
    title: "Wedding Bands",
    body: "Clean, considered bands designed for the part nobody photographs as much: wearing them every day."
  },
  {
    number: "Diamond Bands",
    title: "Diamond Bands",
    body: "More light, without competing with the engagement ring."
  },
  {
    number: "Couple Rings",
    title: "Couple Rings",
    body: "Related rather than identical. Two rings can belong together without forcing two people to have the same taste."
  },
  {
    number: "Pairing",
    title: "Designed Beside Your Ring",
    body: "Show us the engagement ring — Bare Brilliant or otherwise. We will consider its profile, height and proportions when designing the band beside it."
  }
];

export function VowPage(): ReactElement {
  useDocumentMeta(
    "The Vow",
    "Natural diamond wedding bands and couple rings for everything that begins after the proposal."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Vow" }]} />
      <PageHero eyebrow="The Vow" title="The yes becomes every day.">
        Natural diamond wedding bands and couple rings for everything that begins after the proposal.
      </PageHero>
      <HeroActions
        page="the-vow"
        primary={{
          ctaId: "design-your-bands",
          to: buildChatHref({ intent: "wedding-bands", source: "the-vow" }),
          label: "Design Your Bands",
          intent: "wedding-bands"
        }}
        secondary={{ ctaId: "explore-the-vow", to: "/the-vow#designs", label: "Explore The Vow" }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={SECTIONS} id="designs" />
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <p className={layout.sectionIntro}>
          <strong>FOREVER IS A VERB.</strong> A wedding band does not promise that nothing will change. It marks
          the choice to keep meeting each other through everything that does.
        </p>
      </SectionReveal>

      <ConsultationCTA
        title="Show Us Your Engagement Ring"
        body="Send a photo of the ring — Bare Brilliant or otherwise — and we'll design the band to sit beside it."
        to={buildChatHref({ intent: "band-pairing", upload: "engagement-ring" })}
        label="Show Us Your Engagement Ring"
        source="the-vow"
        ctaId="show-us-your-engagement-ring"
        intent="band-pairing"
      />
    </main>
  );
}
