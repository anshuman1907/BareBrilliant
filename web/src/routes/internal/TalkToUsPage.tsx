import type { ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { LinkCard } from "../../components/internal/LinkCard.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildWhatsAppHref, WHATSAPP_NUMBER } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";

export function TalkToUsPage(): ReactElement {
  useDocumentMeta("Talk to Bare Brilliant", "No pressure. No obligation. Just a useful first conversation.");

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Talk to Bare Brilliant" }]} />
      <PageHero eyebrow="Connect" title="Tell us what you're planning.">
        No pressure. No obligation. Just a useful first conversation.
      </PageHero>
      <HeroActions
        page="talk-to-us"
        primary={{ ctaId: "open-whatsapp", to: buildWhatsAppHref("Hi Bare Brilliant, I'd like to talk something through."), label: "Open WhatsApp" }}
        secondary={{ ctaId: "book-a-consultation", to: "/book-consultation", label: "Book A Consultation" }}
      />

      <SectionReveal>
        <div className={layout.cardGrid}>
          <LinkCard
            eyebrow="WhatsApp"
            title="WhatsApp"
            body="Best for sending screenshots, reference images, designs and quick questions."
            to={buildWhatsAppHref("Hi Bare Brilliant, I'd like to talk something through.")}
            linkLabel="Open WhatsApp"
          />
          <LinkCard
            eyebrow="Call"
            title="Call"
            body="Best when you want to talk through budget, timing or a diamond decision directly."
            to={`tel:${WHATSAPP_NUMBER}`}
            linkLabel="Call Bare Brilliant"
          />
          <LinkCard
            eyebrow="Virtual"
            title="Virtual Consultation"
            body="Compare designs or diamonds together on screen and ask as many questions as you need."
            to="/book-consultation"
            linkLabel="Book A Time"
          />
        </div>
      </SectionReveal>
    </main>
  );
}
