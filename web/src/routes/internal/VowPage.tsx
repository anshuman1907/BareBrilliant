import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function VowPage(): ReactElement {
  useDocumentMeta(
    "The Vow",
    "Wedding bands and couple rings from Bare Brilliant — the proposal becomes mutual commitment."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Vow" }]} />
      <PageHero eyebrow="The Vow" title="The proposal becomes mutual commitment.">
        One promise made a proposal. The Vow is the ring that makes it a marriage — worn by both, chosen
        together, meant to survive daily life rather than a single moment.
      </PageHero>

      <SectionReveal className={layout.section}>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="Shop"
            title="Wedding Bands"
            body="Natural-diamond and plain metal bands, built to be worn every day for the rest of your life."
            to="/wedding-rings"
            linkLabel="Shop wedding bands"
          />
          <LinkCard
            eyebrow="Together"
            title="Couple Rings"
            body="Matched or intentionally mismatched — we'll help you design a pair that makes sense for both of you."
            to="/rings"
            linkLabel="Start exploring"
          />
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Customization</h2>
        <p className={layout.sectionIntro}>
          Bands can be matched to your engagement ring's metal and profile, engraved, or built as a pair from
          scratch. None of this needs to be decided before you talk to us.
        </p>
      </SectionReveal>

      <ConsultationCTA
        title="Ready to talk through The Vow?"
        body="Book a consultation and we'll walk through metal, fit and pairing — for one ring or two."
      />
    </main>
  );
}
