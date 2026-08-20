import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./OurHousePage.module.css";

const WHAT_THAT_CHANGES = [
  "We work only with natural diamonds.",
  "We make around the person, not around inventory.",
  "We explain trade-offs instead of hiding behind grades.",
  "We do not create urgency that is not real.",
  "We show you what you are paying for.",
  "We make only after the decision is clear."
];

export function OurHousePage(): ReactElement {
  useDocumentMeta(
    "Our House",
    "Meant, not made — why Bare Brilliant exists, what that changes, and why the founder has the right to advise you."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Our House" }]} />
      <PageHero eyebrow="Our House" title="Meant, Not Made.">
        Some things can be designed perfectly. The reason you are here is not one of them.
      </PageHero>
      <HeroActions
        page="our-house"
        primary={{
          ctaId: "start-a-conversation",
          to: buildChatHref({ source: "our-house" }),
          label: "Start A Conversation"
        }}
        secondary={{ ctaId: "why-natural", to: "/why-natural", label: "Why Natural" }}
      />

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>The Problem We Saw</h2>
        <p className={layout.sectionIntro}>
          Buying an engagement ring became strangely impersonal. One of the most emotional purchases people make
          is often reduced to inventory, grades, discount percentages and a salesperson asking how quickly they
          can close the order. The customer is given more information than ever and somehow feels less certain.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>What We Believe</h2>
        <p className={layout.sectionIntro}>
          You can manufacture an image. You can manufacture urgency. You can manufacture a perfect proposal for
          Instagram. You can even manufacture a diamond. What you cannot manufacture is chemistry, timing or the
          moment one person becomes different from everybody else.
        </p>
        <p className={styles.signature}>Meant, Not Made.</p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>What That Changes</h2>
        <ul className={styles.valuesList}>
          {WHAT_THAT_CHANGES.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <div className={styles.pillars}>
          <div className={styles.pillar}>
            <h2>Bare</h2>
            <p>
              Strip away the pressure, jargon, fake urgency and things someone is trying to make you want. Start
              with what matters.
            </p>
          </div>
          <div className={styles.pillar}>
            <h2>Brilliant</h2>
            <p>
              The diamond, literally. But also clarity: knowing what matters, understanding the decision and
              seeing it clearly.
            </p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Why Bare Brilliant Exists</h2>
        <p className={layout.sectionIntro}>
          Buying a diamond has never come with more information. More certificates. More grades. More
          comparisons. More opinions. And yet, for something this meaningful, people often walk away with
          surprisingly little clarity.
        </p>
        <p className={layout.sectionIntro}>
          Bare Brilliant began with a simple observation: the customer making one of the most important purchases
          of their life should never be the least confident person in the room.
        </p>
        <p className={layout.sectionIntro}>
          So we built the experience differently. Start with the person. Understand the ring. Explain the
          diamond. Show the trade-offs. Recommend only what earns its place.
        </p>
        <p className={layout.sectionIntro}>
          No inventory to push. No manufactured urgency. No pressure to spend more simply because you can. Just
          better decisions around something that means a great deal.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <div className={styles.founderCard}>
          <p className={styles.founderEyebrow}>A Note From Harsh</p>
          <p className={styles.founderQuote}>
            Buying a diamond has never come with more information. And yet, for something this meaningful, people
            often walk away with surprisingly little clarity.
          </p>
          <p className={styles.founderName}>Harsh Pandey, Founder, Bare Brilliant</p>
          <a href="/founder-note" className={styles.founderLink}>
            A Note From Harsh &rarr;
          </a>
        </div>
      </SectionReveal>
    </main>
  );
}
