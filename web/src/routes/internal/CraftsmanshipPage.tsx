import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const STAGES: readonly StepListItem[] = [
  { number: "01", title: "Design Approval", body: "No production begins while the ring is still an idea." },
  { number: "02", title: "CAD & Engineering", body: "The approved direction becomes a buildable ring with proportions, stone dimensions and setting geometry resolved." },
  { number: "03", title: "Metal Work", body: "The ring body moves into casting and preparation in the chosen precious metal." },
  { number: "04", title: "Diamond Setting", body: "Centre and accent diamonds are positioned and secured according to the final design." },
  { number: "05", title: "Finishing", body: "Surface, edges, polish and small details are refined by hand." },
  { number: "06", title: "Quality Control", body: "Alignment, security, finish, dimensions and specification are checked before release." },
  { number: "07", title: "HUID & Documentation", body: "Applicable hallmarking and order documentation are assembled." },
  { number: "08", title: "Insured Dispatch", body: "The finished piece leaves only after the final check." }
];

export function CraftsmanshipPage(): ReactElement {
  useDocumentMeta("Craftsmanship", "The real creation process — design approval through insured dispatch.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Craftsmanship" }]} />
      <PageHero eyebrow="Craftsmanship" title="Crafted only after you choose it.">
        No production begins while the ring is still an idea.
      </PageHero>
      <HeroActions
        page="craftsmanship"
        primary={{
          ctaId: "start-a-custom-ring",
          to: buildChatHref({ intent: "custom-ring", source: "craftsmanship" }),
          label: "Start A Custom Ring",
          intent: "custom-ring"
        }}
        secondary={{ ctaId: "the-record", to: "/the-record", label: "The Record" }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={STAGES} />
      </SectionReveal>
    </main>
  );
}
