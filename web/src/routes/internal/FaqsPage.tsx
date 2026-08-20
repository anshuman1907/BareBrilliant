import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { Accordion } from "../../components/Accordion.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { trackEvent } from "../../lib/analytics.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./FaqsPage.module.css";

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

interface FaqGroup {
  heading: string;
  entries: FaqEntry[];
}

const GROUPS: readonly FaqGroup[] = [
  {
    heading: "Choosing The Ring",
    entries: [
      {
        id: "ring-size",
        question: "Do I need to know the ring size?",
        answer:
          "No. If you can borrow a ring worn on the same finger, that is the best clue. If not, we can help estimate and tell you whether the design has a generous or limited resizing range."
      },
      {
        id: "dont-know-style",
        question: "What if I do not know her style?",
        answer:
          "Start with what you do know: jewellery she already wears, screenshots she has saved, the metal she reaches for, her wardrobe, or one trusted friend. We can translate those clues into ring directions."
      },
      {
        id: "secret-proposal-help",
        question: "Can you help with a secret proposal?",
        answer:
          "Yes. Secret Proposal Guidance is built for exactly this: style clues, discreet contact, ring-size strategy, proposal timing and design choices without involving too many people."
      },
      {
        id: "customise-design",
        question: "Can I customise a design?",
        answer:
          "Yes. Any Bare Brilliant engagement design can be adapted within technical limits. If you want no catalogue starting point at all, ONE OF ONE begins from the story and the design."
      }
    ]
  },
  {
    heading: "Natural Diamonds",
    entries: [
      {
        id: "only-natural",
        question: "Do you sell only natural diamonds?",
        answer: "Yes. Bare Brilliant works exclusively with natural diamonds."
      },
      {
        id: "certified",
        question: "Are the diamonds certified?",
        answer:
          "Applicable centre solitaires are independently graded, with GIA used for centre solitaires in the current House standard. Smaller diamonds may use other applicable independent documentation as specified on the order."
      },
      {
        id: "why-gia",
        question: "Why GIA?",
        answer:
          "Because an independent report creates a common factual language for characteristics such as carat, colour and clarity. We still judge whether the actual stone and price make sense for the ring."
      },
      {
        id: "see-diamond-before-setting",
        question: "Can I see the diamond before setting?",
        answer:
          "Where sourcing and availability allow, yes. We can share detailed images/video and the independent report before final approval; physical viewing may not always be practical for every sourced stone."
      }
    ]
  },
  {
    heading: "Ordering",
    entries: [
      {
        id: "how-long",
        question: "How long does it take?",
        answer:
          "Standard made-to-order pieces currently target approximately 15 days after final design, diamond and specification approval. Complex ONE OF ONE and high-jewellery commissions receive a separate timeline."
      },
      {
        id: "payment-structure",
        question: "What is the payment structure?",
        answer: "50% of the approved order value is paid to begin the order. The remaining 50% is due before insured dispatch."
      },
      {
        id: "ship-across-india",
        question: "Do you ship across India?",
        answer: "Yes. Bare Brilliant ships PAN India using insured high-value logistics."
      },
      {
        id: "jewellery-insured",
        question: "How is the jewellery insured?",
        answer: "Orders travel through approved insured jewellery logistics. Tracking and client communication continue until handover."
      }
    ]
  },
  {
    heading: "Aftercare",
    entries: [
      {
        id: "resizing",
        question: "Resizing",
        answer:
          "One complimentary resize is available once within 90 days, subject to the design's safe resizing range. Designs with limited or no resize range must say so before purchase."
      },
      {
        id: "repairs",
        question: "Repairs",
        answer:
          "Send photographs and tell us what happened. Bare Brilliant will inspect the piece and explain the appropriate repair and any charge before work begins. Verified manufacturing defects are covered by the lifetime manufacturing warranty."
      },
      {
        id: "buyback",
        question: "Buyback",
        answer:
          "Lifetime cash buyback: 100% of prevailing assessed precious-metal value + 80% of prevailing assessed natural-diamond value, subject to inspection, eligibility and documentation. Making charges, GST, original discounts and non-recoverable service costs are excluded from material value."
      },
      {
        id: "exchange",
        question: "Exchange",
        answer:
          "Lifetime exchange: 100% of prevailing assessed precious-metal value + 90% of prevailing assessed natural-diamond value, subject to inspection, eligibility and documentation."
      }
    ]
  }
];

export function FaqsPage(): ReactElement {
  useDocumentMeta("FAQs", "Questions worth asking before you choose — organised by the decision you're making.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "FAQs" }]} />
      <PageHero eyebrow="FAQs" title="Questions worth asking before you choose.">
        Formal policy pages remain the source of truth if a short answer here and a policy ever conflict.
      </PageHero>
      <HeroActions
        page="faqs"
        primary={{ ctaId: "ask-us-directly", to: buildChatHref({ intent: "question", source: "faq" }), label: "Ask Us Directly", intent: "question" }}
      />

      <SectionReveal className={layout.section}>
        <div className={styles.groups}>
          {GROUPS.map((group) => (
            <div key={group.heading} className={styles.group}>
              <h2 className={styles.groupHeading}>{group.heading}</h2>
              {group.entries.map((entry) => (
                <Accordion
                  key={entry.id}
                  title={entry.question}
                  onToggle={(isOpen) => isOpen && trackEvent("faq_expand", { faqId: entry.id, page: "faqs" })}
                >
                  <p>{entry.answer}</p>
                </Accordion>
              ))}
            </div>
          ))}
        </div>
      </SectionReveal>
    </main>
  );
}
