import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const RECORDS: readonly StepListItem[] = [
  { number: "Diamond", title: "The Diamond Report", body: "Independent grading for the applicable natural centre diamond." },
  { number: "HUID", title: "The HUID", body: "The traceable hallmark identity for your gold jewellery." },
  { number: "Design", title: "The Design Record", body: "Final ring size, metal, design specifications and approved custom details." },
  { number: "Price", title: "The Price Record", body: "What went into the price: diamond, metal, making and applicable tax." },
  { number: "Delivery", title: "The Delivery Record", body: "Order timeline and insured dispatch information." },
  { number: "Service", title: "The Service Record", body: "Resizing, repairs or future Bare Brilliant service can stay connected to the piece." }
];

export function TheRecordPage(): ReactElement {
  useDocumentMeta("The Record", "Proof should be as clear as the promise — every order's diamond, HUID, design, price and service record.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "The Record" }]} />
      <PageHero eyebrow="The Record" title="Proof should be as clear as the promise.">
        Our recommendation is ours. Independent certification remains independent.
      </PageHero>
      <HeroActions
        page="the-record"
        primary={{
          ctaId: "ask-about-certification",
          to: buildChatHref({ intent: "certification-question", source: "the-record" }),
          label: "Ask About Certification",
          intent: "certification-question"
        }}
        secondary={{ ctaId: "see-how-it-works", to: "/how-it-works", label: "See How It Works" }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={RECORDS} />
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Invoice Requirement</h2>
        <p className={layout.sectionIntro}>
          Invoice should clearly state each hallmarked article description, net precious-metal weight, purity /
          fineness and other required details; Bare Brilliant additionally shows diamond and making / tax
          components for transparency.
        </p>
      </SectionReveal>
    </main>
  );
}
