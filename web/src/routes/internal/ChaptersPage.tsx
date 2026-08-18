import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function ChaptersPage(): ReactElement {
  useDocumentMeta(
    "The Chapters",
    "Jewellery for anniversaries and relationship milestones — because the relationship continues after the first promise."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Chapters" }]} />
      <PageHero eyebrow="The Chapters" title="The relationship continues after the first promise.">
        The proposal is one chapter. The years after it write the rest — anniversaries, milestones, the
        ordinary days that turn out to matter. Choose a moment below.
      </PageHero>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Choose a moment</h2>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="Anniversary"
            title="Necklaces"
            body="For the years that deserve something worn close, every day."
            to="/necklaces"
            linkLabel="Explore necklaces"
          />
          <LinkCard
            eyebrow="Milestone"
            title="Bracelets"
            body="A quieter kind of marker — for a new job, a new home, a new chapter."
            to="/bracelets"
            linkLabel="Explore bracelets"
          />
          <LinkCard
            eyebrow="Milestone"
            title="Earrings"
            body="For the moments that call for something you'll notice in the mirror, not just the jewellery box."
            to="/earrings"
            linkLabel="Explore earrings"
          />
          <LinkCard
            eyebrow="Occasion"
            title="Gifts"
            body="When the moment matters but the category doesn't need to be fixed in advance."
            to="/gifts"
            linkLabel="Explore gifts"
          />
        </div>
      </SectionReveal>

      <ConsultationCTA
        title="Marking a specific chapter?"
        body="Tell us what you're celebrating and we'll help you find or build the right piece for it."
        to="/private-commission"
        label="Start a Commission"
      />
    </main>
  );
}
