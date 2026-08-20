import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function BuybackExchangePage(): ReactElement {
  useDocumentMeta("Lifetime Buyback & Exchange", "Clear value, clear calculation — based on prevailing assessed material value, not the original invoice total.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Buyback & Exchange" }]} />
      <PageHero eyebrow="Client Care" title="Clear value. Clear calculation.">
        Lifetime exchange and buyback are based on prevailing assessed material value at the time of request — not
        the original invoice total.
      </PageHero>
      <HeroActions
        page="buyback-exchange"
        primary={{
          ctaId: "check-my-exchange-value",
          to: buildChatHref({ intent: "exchange", source: "buyback-exchange" }),
          label: "Check My Exchange Value",
          intent: "exchange"
        }}
        secondary={{
          ctaId: "check-my-buyback-value",
          to: buildChatHref({ intent: "buyback", source: "buyback-exchange" }),
          label: "Check My Buyback Value",
          intent: "buyback"
        }}
      />

      <SectionReveal>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="Exchange"
            title="Lifetime Exchange"
            body="100% of prevailing assessed precious-metal value + 90% of prevailing assessed natural-diamond value."
            to={buildChatHref({ intent: "exchange", source: "buyback-exchange" })}
            linkLabel="Check My Exchange Value"
          />
          <LinkCard
            eyebrow="Buyback"
            title="Cash Buyback"
            body="100% of prevailing assessed precious-metal value + 80% of prevailing assessed natural-diamond value."
            to={buildChatHref({ intent: "buyback", source: "buyback-exchange" })}
            linkLabel="Check My Buyback Value"
          />
        </div>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Excluded From Material Value</h2>
        <p className={layout.sectionIntro}>Making charges, GST, original discounts and non-recoverable service costs.</p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Eligibility</h2>
        <p className={layout.sectionIntro}>
          Subject to inspection, verification of the piece, original certification / documentation where
          applicable, and confirmation that the jewellery has not been materially altered in a way that prevents
          reliable valuation.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Customer-Facing Calculation</h2>
        <p className={layout.sectionIntro}>
          We show the assessed metal value, assessed natural-diamond value, applicable percentage and resulting
          offer line-by-line. We do not hide the calculation in a single number.
        </p>
        <p className={layout.legalNote}>
          Business-approved commercial policy. Final contractual wording should be reviewed before public launch.
        </p>
      </SectionReveal>
    </main>
  );
}
