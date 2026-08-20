import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const COVERAGE: readonly StepListItem[] = [
  { number: "Warranty", title: "Lifetime Manufacturing Warranty", body: "Bare Brilliant warrants the piece against verified manufacturing defects for its lifetime." },
  { number: "Not Covered", title: "What It Does Not Cover", body: "Normal wear · surface scratches · accidental impact · bent or damaged prongs caused by trauma · loss / theft · damage from improper handling · damage or alteration caused by third-party repair / modification." },
  { number: "Resizing", title: "One Complimentary Resize Within 90 Days", body: "Available once, subject to technical feasibility and the safe adjustment range of the design." },
  { number: "Disclosure", title: "Design Limits", body: "Every ring page states Resizable: Yes / Limited / No, with the permitted range where possible." }
];

export function WarrantyResizingPage(): ReactElement {
  useDocumentMeta("Lifetime Manufacturing Warranty & Resizing", "Made carefully. Supported for the long term.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Warranty & Resizing" }]} />
      <PageHero eyebrow="Client Care" title="Made carefully. Supported for the long term.">
        A lifetime manufacturing warranty and one complimentary resize within 90 days, subject to design
        feasibility.
      </PageHero>
      <HeroActions
        page="warranty-resizing"
        primary={{
          ctaId: "request-warranty-service",
          to: buildChatHref({ intent: "warranty", source: "warranty-resizing" }),
          label: "Request Warranty Service",
          intent: "warranty"
        }}
        secondary={{
          ctaId: "request-resize",
          to: buildChatHref({ intent: "resizing", source: "warranty-resizing" }),
          label: "Request Resize",
          intent: "resizing"
        }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={COVERAGE} />
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Manufacturing-Defect Process</h2>
        <p className={layout.sectionIntro}>
          Bare Brilliant inspects the piece before confirming whether the issue falls under warranty. Covered
          manufacturing defects are repaired without a manufacturing-repair charge under the final service policy.
        </p>
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <h2 className={layout.sectionHeading}>Additional Resizing</h2>
        <p className={layout.sectionIntro}>Additional or later resizing can be assessed and quoted case by case.</p>
        <p className={layout.legalNote}>
          Business-approved commercial policy; final warranty legal wording should be reviewed before public
          launch.
        </p>
      </SectionReveal>
    </main>
  );
}
