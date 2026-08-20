import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

// ONE OF ONE is design-first, on purpose: the natural diamond is introduced only in
// step 05, after the form is resolved. There is no questionnaire here — /chat is
// where the actual conversation happens, per the PDF's Bare-Brief-is-out-of-scope rule.
const STEPS: readonly StepListItem[] = [
  {
    number: "01",
    title: "The Story",
    body: "Tell us who it is for, what she wears, what you have noticed and what you never want the ring to feel like."
  },
  {
    number: "02",
    title: "The Direction",
    body: "References are welcome. Screenshots, old jewellery, architecture, another ring, a texture, even something unrelated. We look for the pattern behind what you like."
  },
  {
    number: "03",
    title: "The Sketch",
    body: "We begin shaping silhouette, proportion, setting, band and profile before asking a diamond to solve the design for us."
  },
  {
    number: "04",
    title: "The Design",
    body: "The chosen direction becomes a refined technical design. We adjust what looks beautiful and what needs to work physically every day."
  },
  {
    number: "05",
    title: "The Natural Diamond",
    body: "Only now do we search for the centre stone. We look for natural diamonds whose shape, measurements, visual spread and character actually belong in the design — then explain why one earns our recommendation."
  },
  {
    number: "06",
    title: "The Creation",
    body: "Once everything is approved, the ring moves into making, setting, finishing and final inspection."
  }
];

export function CustomSolitairePage(): ReactElement {
  useDocumentMeta(
    "ONE OF ONE — Custom Rings",
    "Start with the ring, not the stone. A design-first custom natural-diamond ring, built around the person and the story."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Proposal", to: "/the-proposal" }, { label: "ONE OF ONE" }]} />
      <PageHero eyebrow="The Proposal · ONE OF ONE" title="Start with the ring. Not the stone.">
        A custom Bare Brilliant ring begins with how it should feel on the hand, what it should say about the
        person wearing it and the details that make it theirs. Once the design is right, we find the natural
        diamond that belongs in it.
      </PageHero>
      <HeroActions
        page="one-of-one"
        primary={{
          ctaId: "design-a-ring-with-us",
          to: buildChatHref({ intent: "custom-ring", source: "one-of-one" }),
          label: "Design A Ring With Us",
          intent: "custom-ring"
        }}
        secondary={{ ctaId: "see-the-process", to: "/the-proposal/custom-rings#process", label: "See The Process" }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={STEPS} id="process" />
      </SectionReveal>

      <ConsultationCTA
        title="Have a screenshot? That's enough to start."
        body="Screenshots, old jewellery, architecture, a texture, another ring — references are raw material, not rules."
        to={buildChatHref({ intent: "custom-ring", upload: "reference", source: "one-of-one" })}
        label="Send Us The Idea"
        source="one-of-one"
        ctaId="send-us-the-idea"
        intent="custom-ring"
      />
    </main>
  );
}
