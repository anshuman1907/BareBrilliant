import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { ConsultationCTA } from "../../components/internal/ConsultationCTA.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const STAGES: readonly StepListItem[] = [
  { number: "01", title: "Final Confirmation", body: "Your approved design, natural diamond, ring size and order value are locked before production begins." },
  { number: "02", title: "Creation", body: "Standard made-to-order pieces currently target approximately 15 days after final confirmation. Complex custom and high-jewellery commissions receive a separate timeline." },
  { number: "03", title: "Final QC", body: "The piece is checked against its approved specification before dispatch." },
  { number: "04", title: "The Record", body: "Certification, HUID and order documentation are prepared with the finished piece." },
  { number: "05", title: "Insured Dispatch", body: "Your order travels through approved high-value insured logistics after the remaining 50% balance is paid." },
  { number: "06", title: "Delivery", body: "Tracking and client communication continue through final handover." }
];

export function ShippingDeliveryPage(): ReactElement {
  useDocumentMeta("Shipping & Delivery", "Creation time and transit time, shown separately, so you always know what stage your piece is in.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Shipping & Delivery" }]} />
      <PageHero eyebrow="Shipping & Delivery" title="From our hands to yours. Insured.">
        Creation time and transit time are shown separately so you always know what stage your piece is in.
      </PageHero>
      <HeroActions
        page="shipping-delivery"
        primary={{
          ctaId: "talk-about-my-timeline",
          to: buildChatHref({ intent: "timeline", source: "shipping" }),
          label: "Talk About My Timeline",
          intent: "timeline"
        }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={STAGES} />
      </SectionReveal>

      <ConsultationCTA
        title="Planning a specific date?"
        body="Tell us before we promise anything."
        to={buildChatHref({ intent: "timeline", source: "shipping" })}
        label="Talk About My Timeline"
        source="shipping"
        ctaId="planning-a-specific-date"
        intent="timeline"
      />
    </main>
  );
}
