import { useState, type FormEvent, type ReactElement } from "react";
import { useNavigate } from "react-router-dom";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { HeroActions } from "../../components/internal/HeroActions.js";
import { StepList, type StepListItem } from "../../components/internal/StepList.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { submitMicroLead } from "../../lib/leadsApi.js";
import { trackEvent } from "../../lib/analytics.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./DiamondGuidePage.module.css";

const TOPICS: readonly StepListItem[] = [
  { number: "Cut", title: "Cut & Proportion", body: "Start with what you can see. How a diamond handles light and how its proportions work together matter more than memorising labels." },
  { number: "Carat", title: "Carat", body: "Carat is weight, not visual size. Two diamonds with the same carat weight can face up differently." },
  { number: "Colour", title: "Colour", body: "Shape and metal change what colour looks like in the finished ring." },
  { number: "Clarity", title: "Clarity", body: "Higher grade is not automatically a better buying decision. The useful question is whether the inclusion is visible or affects durability." },
  { number: "Shape", title: "Shape", body: "Two stones of the same weight can wear completely differently because length-to-width ratio and spread change presence." },
  { number: "Certification", title: "Certification", body: "Evidence, not a recommendation. A report describes the stone; it does not tell you whether the price and visual trade-offs are right for your ring." },
  { number: "Fluorescence", title: "Fluorescence", body: "A factor, not an automatic problem. Evaluate the actual stone rather than rejecting a report line in isolation." }
];

export function DiamondGuidePage(): ReactElement {
  useDocumentMeta("Diamond Guide", "You don't need to become a gemologist to buy well — the decisions that actually matter.");
  const navigate = useNavigate();

  const [budgetInput, setBudgetInput] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleShowAllocation(): void {
    trackEvent("cta_click", { ctaId: "show-me-how-youd-allocate-it", page: "diamond-guide" });
    setResponse(
      "At this budget, we would first protect the design, diamond cut and visual proportion. Then we would look for places where colour or clarity can move without creating a difference you are likely to notice. The exact answer depends on shape and live diamond availability."
    );
  }

  async function handleSendOptions(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!name.trim() || !whatsapp.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      const budget = Number(budgetInput);
      await submitMicroLead({
        name: name.trim(),
        whatsapp: whatsapp.trim(),
        budget: Number.isFinite(budget) && budget > 0 ? budget : undefined,
        source: "diamond-guide"
      });
      trackEvent("micro_lead_created", { budget: budgetInput, source: "diamond-guide" });
      setSubmitted(true);
      navigate(buildChatHref({ intent: "budget-diamond-options", source: "diamond-guide" }));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Diamond Guide" }]} />
      <PageHero eyebrow="Diamond Guide" title="You don't need to become a gemologist to buy well.">
        The decisions that actually change what you see and what you pay — nothing else.
      </PageHero>
      <HeroActions
        page="diamond-guide"
        primary={{
          ctaId: "ask-a-diamond-question",
          to: buildChatHref({ intent: "diamond-question", source: "diamond-guide" }),
          label: "Ask A Diamond Question",
          intent: "diamond-question"
        }}
      />

      <SectionReveal className={layout.section}>
        <StepList steps={TOPICS} />
      </SectionReveal>

      <SectionReveal className={layout.section}>
        <div className={styles.questionBlock}>
          <h2 className={styles.questionTitle}>What should I compromise on for my budget?</h2>

          <div className={styles.budgetRow}>
            <label className={layout.srOnly} htmlFor="ring-budget">
              My total ring budget is
            </label>
            <input
              id="ring-budget"
              type="number"
              min="0"
              placeholder="My total ring budget is ₹"
              value={budgetInput}
              onChange={(event) => setBudgetInput(event.target.value)}
            />
            <button type="button" onClick={handleShowAllocation}>
              Show Me How You'd Allocate It
            </button>
          </div>

          {response && <p className={styles.response}>{response}</p>}

          {submitted ? (
            <p className={styles.confirmation}>Thank you — we'll apply this to real natural diamonds and follow up on WhatsApp.</p>
          ) : (
            <form className={styles.captureRow} onSubmit={(event) => void handleSendOptions(event)}>
              <p className={styles.captureLabel}>Want us to apply this to real natural diamonds?</p>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="WhatsApp"
                value={whatsapp}
                onChange={(event) => setWhatsapp(event.target.value)}
                required
              />
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send Me The Options"}
              </button>
            </form>
          )}
        </div>
      </SectionReveal>
    </main>
  );
}
