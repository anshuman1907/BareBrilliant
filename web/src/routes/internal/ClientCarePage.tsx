import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const POLICIES: ReadonlyArray<{ title: string; body: string; to: string }> = [
  { title: "Talk to Bare Brilliant", body: "No pressure. No obligation. Just a useful first conversation.", to: "/talk-to-us" },
  { title: "Private Consultation", body: "Choose the conversation that fits what you need right now.", to: "/book-consultation" },
  { title: "Aftercare", body: "Resizing, cleaning, inspection and service, kept simple.", to: "/aftercare" },
  { title: "Shipping & Delivery", body: "Creation time and transit time, shown separately.", to: "/shipping-delivery" },
  { title: "Returns", body: "A 7-day confidence window for eligible standard pieces.", to: "/returns" },
  { title: "Lifetime Manufacturing Warranty & Resizing", body: "Made carefully. Supported for the long term.", to: "/warranty-resizing" },
  { title: "Lifetime Buyback & Exchange", body: "Clear value. Clear calculation.", to: "/buyback-exchange" },
  { title: "Privacy", body: "Your story is not ours to misuse.", to: "/privacy" },
  { title: "Terms & Conditions", body: "The commercial basics should never be hidden.", to: "/terms" }
];

// An optional index of every client-care and policy page, linked from Terms &
// Conditions per the PDF's "VIEW POLICIES" CTA.
export function ClientCarePage(): ReactElement {
  useDocumentMeta("Client Care", "Every Bare Brilliant client-care and policy page in one place.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Client Care" }]} />
      <PageHero eyebrow="Client Care" title="Everything after the yes.">
        Consultation, aftercare, shipping and the policies behind them — all in one place.
      </PageHero>

      <SectionReveal>
        <div className={layout.cardGrid}>
          {POLICIES.map((policy) => (
            <LinkCard key={policy.to} title={policy.title} body={policy.body} to={policy.to} />
          ))}
        </div>
      </SectionReveal>
    </main>
  );
}
