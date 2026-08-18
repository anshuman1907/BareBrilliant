import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./OurHousePage.module.css";

const VALUES = [
  "Truth over theatre",
  "Person before product",
  "Choice without pressure",
  "Origin with meaning",
  "Explain, don't overwhelm",
  "Make it worthy"
];

export function OurHousePage(): ReactElement {
  useDocumentMeta(
    "Our House",
    "Bare Brilliant is a modern natural-diamond engagement house, built on the belief that some things can't be made."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Our House" }]} />
      <PageHero eyebrow="Our House" title="A modern natural-diamond engagement house.">
        Human first, diamond second. Here's what that means in practice, not just in a tagline.
      </PageHero>

      <SectionReveal className={layout.section}>
        <div className={styles.pillars}>
          <div className={styles.pillar}>
            <h2>Some Things Can't Be Made</h2>
            <p>The most important part of a relationship can't be designed, optimised, or ordered to specification. It can only happen.</p>
          </div>
          <div className={styles.pillar}>
            <h2>Meant, Not Made</h2>
            <p>Our house signature. The ring is made — the reason you're giving it isn't. We build around that difference, not over it.</p>
          </div>
          <div className={styles.pillar}>
            <h2>Forever Is A Verb</h2>
            <p>Forever isn't a promise made once. It's chosen again, in small ways, for as long as it lasts. The ring is how you mark that you're choosing to.</p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Our philosophy</h2>
        <p className={layout.sectionIntro}>
          A ring can be designed. The reason you wanted to give it cannot. We build the part that can be
          designed — carefully, honestly — and leave the rest to you.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>How we work</h2>
        <div className={layout.proseGrid}>
          <div>
            <p>
              Every piece starts with a person, not a product code. We ask about the relationship before we ask
              about carat weight, and we're comfortable if the first answer is "I don't know yet."
            </p>
          </div>
          <div>
            <p>
              From there: a natural-diamond shortlist, a reason for each option, a design, and a build. Nothing
              moves forward without you understanding why.
            </p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Our values</h2>
        <ul className={styles.valuesList}>
          {VALUES.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Our standards</h2>
        <p className={layout.sectionIntro}>
          Natural diamonds only. Certification and documentation with every order. Manufacturing you can ask
          about. No fake urgency, no invented deadlines — a clear order, honestly fulfilled.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Consultation philosophy</h2>
        <p className={layout.sectionIntro}>
          You don't need to know diamonds to buy one well. Our job is to explain, not overwhelm — and to give
          you a genuine shortlist, not a sales script.
        </p>
      </SectionReveal>

      <ConsultationCTA />
    </main>
  );
}
