import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const SERVICES: readonly StepListItem[] = [
  { number: "Resizing", title: "Resizing", body: "One complimentary resize is available once within 90 days, subject to whether the design can be safely resized and the permitted adjustment range." },
  { number: "Cleaning", title: "Cleaning & Inspection", body: "Jewellery changes as it is worn. An inspection can check setting security, finish and general condition." },
  { number: "Repair", title: "Repair", body: "Send photographs and tell us what happened. We will inspect the piece and explain what should be repaired before beginning work." },
  { number: "History", title: "Service History", body: "Bare Brilliant service performed on the piece can remain attached to its record." }
];

export function AftercarePage(): ReactElement {
  useDocumentMeta("Aftercare", "Made to be lived with — resizing, cleaning, inspection and service, kept simple after the proposal.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Aftercare" }]} />
      <PageHero eyebrow="Client Care" title="Made to be lived with.">
        Resizing, cleaning, inspection and service should stay simple long after the proposal.
      </PageHero>
      <HeroActions
        page="aftercare"
        primary={{
          ctaId: "request-aftercare",
          to: buildChatHref({ intent: "aftercare", source: "aftercare" }),
          label: "Request Aftercare",
          intent: "aftercare"
        }}
        secondary={{
          ctaId: "view-your-record",
          to: buildChatHref({ intent: "aftercare", source: "aftercare", type: "view-record" }),
          label: "View Your Record"
        }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={SERVICES} />
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <p className={layout.sectionIntro}>
          Verified manufacturing defects are covered by the lifetime manufacturing warranty; normal wear and
          accidental damage are handled separately — see{" "}
          <a href="/warranty-resizing">Lifetime Manufacturing Warranty &amp; Resizing</a>.
        </p>
      </SectionReveal>
    </main>
  );
}
