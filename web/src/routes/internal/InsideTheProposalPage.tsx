import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./InsideTheProposalPage.module.css";

const TOPICS: ReadonlyArray<{ title: string; body: string }> = [
  { title: "Planning The Proposal", body: "There's no single right way to plan one. Start with what feels true to the two of you before you start with logistics." },
  { title: "Buying Without Her", body: "Choosing well without the wearer in the room is possible — it just needs a different process." },
  { title: "Understanding Her Style", body: "Look at what she already wears, not just what she says she likes. The two aren't always the same." },
  { title: "Ring Selection", body: "Setting first, stone second, or the other way around — either order works if you're honest about what matters most." },
  { title: "Proposal Day", body: "The ring is one part of the day. The rest is worth planning with as much care." },
  { title: "After The Yes", body: "Sizing, insurance, and the paperwork nobody thinks about until it's needed — we'll walk you through it." }
];

export function InsideTheProposalPage(): ReactElement {
  useDocumentMeta(
    "Inside The Proposal",
    "Planning a proposal, buying without her, ring selection and what happens after the yes — guidance from Bare Brilliant."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Inside The Proposal" }]} />
      <PageHero eyebrow="Inside The Proposal" title="Everything around the ring, explained.">
        The ring is one decision among many. This is where we talk through the rest — planning, timing, and
        what happens once she says yes.
      </PageHero>

      <SectionReveal className={layout.section}>
        <div className={layout.proseGrid}>
          {TOPICS.map((topic) => (
            <div key={topic.title}>
              <h2 className={styles.topicTitle}>{topic.title}</h2>
              <p className={styles.topicBody}>{topic.body}</p>
            </div>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="Discreet"
            title="Secret Proposal Guidance"
            body="Buying without her? Start here for a guided, reassuring process."
            to="/the-proposal/secret-guidance"
            linkLabel="Get guidance"
          />
          <LinkCard
            eyebrow="What's Next"
            title="The Vow"
            body="Once the proposal becomes an engagement, here's where the story continues."
            to="/the-vow"
            linkLabel="See The Vow"
          />
        </div>
      </SectionReveal>

      <ConsultationCTA />
    </main>
  );
}
