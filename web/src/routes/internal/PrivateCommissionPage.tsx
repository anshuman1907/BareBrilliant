import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

const CATEGORIES: ReadonlyArray<{ eyebrow: string; title: string; body: string; type: string }> = [
  {
    eyebrow: "Earrings",
    title: "Earrings",
    body: "From restrained natural-diamond studs to one-off drops and statement pieces developed around a person, stone or occasion.",
    type: "earrings"
  },
  {
    eyebrow: "Bracelets",
    title: "Bracelets",
    body: "Tennis bracelets, line bracelets and fully bespoke forms developed around proportion, wearability and natural diamonds.",
    type: "bracelets"
  },
  {
    eyebrow: "Necklaces",
    title: "Necklaces",
    body: "Pendants, solitaire necklaces, line pieces and custom compositions designed from the neckline outward.",
    type: "necklaces"
  },
  {
    eyebrow: "High Jewellery",
    title: "High Jewellery",
    body: "Exceptional natural diamonds, ambitious scale and pieces that require their own design process.",
    type: "high-jewellery"
  }
];

export function PrivateCommissionPage(): ReactElement {
  useDocumentMeta(
    "Private Commission",
    "One person. One purpose. One piece developed privately with Bare Brilliant — earrings, bracelets, necklaces and high jewellery."
  );

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Private Commission" }]} />
      <PageHero eyebrow="Private Commission" title="When the piece does not belong in a category.">
        One person. One purpose. One piece developed privately with Bare Brilliant.
      </PageHero>
      <HeroActions
        page="private-commission"
        primary={{
          ctaId: "begin-a-private-commission",
          to: buildChatHref({ intent: "private-commission", source: "private-commission" }),
          label: "Begin A Private Commission",
          intent: "private-commission"
        }}
      />

      <SectionReveal>
        <div className={layout.cardGrid}>
          {CATEGORIES.map((category) => (
            <LinkCard
              key={category.type}
              eyebrow={category.eyebrow}
              title={category.title}
              body={category.body}
              to={buildChatHref({ intent: "private-commission", type: category.type })}
              linkLabel={category.type === "high-jewellery" ? "Begin" : "Explore"}
            />
          ))}
        </div>
      </SectionReveal>
    </main>
  );
}
