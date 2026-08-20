import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./WhyNaturalPage.module.css";

export function WhyNaturalPage(): ReactElement {
  useDocumentMeta(
    "Why Natural",
    "Why Bare Brilliant works exclusively in natural diamonds — origin, certification and an honest comparison with lab-grown."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Why Natural" }]} />
      <PageHero eyebrow="Why Natural" title="Some things can't be made.">
        This is the belief the house is built on. Here's what it actually means, and why it shapes every stone
        we choose.
      </PageHero>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>What is a natural diamond?</h2>
        <p className={layout.sectionIntro}>
          A natural diamond formed in the earth, over deep geological time, long before it was found, cut or
          chosen. Nobody designed it. Nobody scheduled it. It exists because of a process no one supervised.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Natural origin</h2>
        <p className={layout.sectionIntro}>
          Origin is the one thing about a natural diamond that can't be replicated, sped up, or ordered to
          specification. It's the part of the stone that was never a decision.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Why origin matters to Bare Brilliant</h2>
        <p className={layout.sectionIntro}>
          Our house belief is that some things can't be made — that the most meaningful part of a relationship
          isn't engineered. We choose natural diamonds because that belief should extend to the stone that
          marks it, not just the moment itself. It's a considered choice about what this house stands for, not
          a claim about anyone else's.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Natural vs. laboratory-grown diamonds</h2>
        <div className={styles.compareGrid}>
          <div className={styles.compareCard}>
            <h3>Natural</h3>
            <p>Formed in the earth over deep time. Each stone carries a history that predates the decision to buy it.</p>
          </div>
          <div className={styles.compareCard}>
            <h3>Laboratory-Grown</h3>
            <p>
              Grown under controlled conditions to a specification. A real, valid choice for many buyers — just not
              the one that fits what this house is built around.
            </p>
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Certification</h2>
        <p className={layout.sectionIntro}>
          Where applicable, natural diamonds are accompanied by independent grading documentation (such as GIA
          or IGI reports) that records the stone's characteristics. This documentation is part of what we hand
          over with every piece — see{" "}
          <a href="/the-record">The Record</a>.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Diamond documentation</h2>
        <p className={layout.sectionIntro}>
          Every order includes its own record — the diamond report, metal details, and manufacturing
          information kept together, the way a trustworthy record should be. We call this{" "}
          <a href="/the-proposal/engagement-rings">The Record</a>.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Explore natural diamonds</h2>
        <p className={layout.sectionIntro}>
          Every setting in <a href="/the-proposal/engagement-rings">The Proposal</a> is available in natural diamond.
          If you'd rather talk it through first, <a href="/chat?intent=diamond-question&source=why-natural">Talk to Bare Brilliant</a> is
          a shorter way in.
        </p>
      </SectionReveal>

      <ConsultationCTA
        title="Want to talk about origin before you choose a stone?"
        body="We're glad to walk through it — no pressure, no scorecard for what you decide."
      />
    </main>
  );
}
