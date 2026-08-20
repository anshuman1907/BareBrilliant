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

const MOMENTS: readonly StepListItem[] = [
  {
    number: "Anniversaries",
    title: "Anniversaries",
    body: "Not because another year passed. Because of everything that happened inside it."
  },
  {
    number: "New Home",
    title: "The New Home",
    body: "The first place with both names on the door deserves its own memory."
  },
  {
    number: "Shared Wins",
    title: "Shared Wins",
    body: "The business worked. The move happened. The difficult year ended. Something finally became yours."
  },
  {
    number: "Next Chapter",
    title: "The Next Chapter",
    body: "Some milestones do not fit a category. Tell us what happened. We will help decide what should mark it."
  }
];

export function ChaptersPage(): ReactElement {
  useDocumentMeta(
    "The Chapters",
    "Anniversaries, new beginnings, shared wins — the things that become part of your story after yes."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Chapters" }]} />
      <PageHero eyebrow="The Chapters" title="Not every milestone needs a ceremony to matter.">
        Anniversaries. New beginnings. Shared wins. The things that become part of your story after yes.
      </PageHero>
      <HeroActions
        page="the-chapters"
        primary={{
          ctaId: "mark-a-chapter",
          to: buildChatHref({ intent: "milestone", source: "the-chapters" }),
          label: "Mark A Chapter",
          intent: "milestone"
        }}
        secondary={{ ctaId: "explore-the-chapters", to: "/the-chapters#stories", label: "Explore The Chapters" }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={MOMENTS} id="stories" />
      </SectionReveal>

      <ConsultationCTA
        title="What chapter are you in?"
        body="Tell us what you're celebrating and we'll help you find or build the right piece for it."
        to={buildChatHref({ intent: "milestone", source: "the-chapters" })}
        label="Mark A Chapter"
        source="the-chapters"
        ctaId="mark-a-chapter-closing"
        intent="milestone"
      />
    </main>
  );
}
