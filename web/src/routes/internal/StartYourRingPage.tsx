import { useEffect, useState, type ReactElement } from "react";
import { useSearchParams } from "react-router-dom";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { GuidedFlow, type GuidedFlowStepMeta } from "../../components/internal/GuidedFlow.js";
import { ChipSelect } from "../../components/internal/ChipSelect.js";
import { ConfirmationScreen } from "../../components/internal/ConfirmationScreen.js";
import { RecordSummary } from "../../components/internal/RecordSummary.js";
import { ProductCard } from "../../components/ProductCard.js";
import { fetchJson } from "../../lib/apiClient.js";
import type { CatalogResponseDTO, ProductListItemDTO } from "../../lib/catalogTypes.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import fieldStyles from "../../components/internal/FlowFields.module.css";
import layout from "../../components/internal/EditorialLayout.module.css";
import styles from "./StartYourRingPage.module.css";

const STEPS: GuidedFlowStepMeta[] = [
  { id: "buyer", label: "Who Are You Buying For?" },
  { id: "context", label: "Proposal or Together?" },
  { id: "about", label: "Tell Us About The Person" },
  { id: "style", label: "Style" },
  { id: "diamond", label: "Diamond Preference" },
  { id: "budget", label: "Budget" },
  { id: "notes", label: "Proposal Context" }
];

const BUYER_OPTIONS = [
  { label: "A Partner", value: "A partner" },
  { label: "Myself", value: "Myself" },
  { label: "Someone Else", value: "Someone else" }
];

const CONTEXT_OPTIONS = [
  { label: "This Is A Proposal", value: "Proposal" },
  { label: "We're Choosing Together", value: "Together" }
];

const STYLE_OPTIONS = [
  { label: "Solitaire", value: "solitaire" },
  { label: "Halo", value: "halo" },
  { label: "Hidden Halo", value: "hidden-halo" },
  { label: "Three Stone", value: "three-stone" },
  { label: "Vintage", value: "vintage" },
  { label: "Not Sure Yet", value: "not-sure" }
];

const DIAMOND_OPTIONS = [
  { label: "Round", value: "Round" },
  { label: "Oval", value: "Oval" },
  { label: "Cushion", value: "Cushion" },
  { label: "Emerald", value: "Emerald" },
  { label: "No Strong Preference", value: "No preference" }
];

const BUDGET_OPTIONS = [
  { label: "Under $2,500", value: "Under $2,500" },
  { label: "$2,500 – $5,000", value: "$2,500–$5,000" },
  { label: "$5,000 – $10,000", value: "$5,000–$10,000" },
  { label: "$10,000+", value: "$10,000+" }
];

interface StartYourRingForm {
  buyer?: string;
  context?: string;
  about: string;
  style?: string;
  diamond?: string;
  budget?: string;
  notes: string;
}

function styleLabel(value: string | undefined): string {
  return STYLE_OPTIONS.find((option) => option.value === value)?.label ?? "—";
}

export function StartYourRingPage(): ReactElement {
  useDocumentMeta(
    "Start Your Ring",
    "A short, guided consultation — the person, the style, the budget — ending in a real natural-diamond shortlist."
  );

  const [searchParams] = useSearchParams();
  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [form, setForm] = useState<StartYourRingForm>(() => ({
    about: "",
    notes: "",
    style: searchParams.get("style") ?? undefined,
    budget: searchParams.get("budget") ?? undefined
  }));
  const [shortlist, setShortlist] = useState<ProductListItemDTO[]>([]);
  const [shortlistStatus, setShortlistStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!completed) return;
    let cancelled = false;
    setShortlistStatus("loading");

    fetchJson<CatalogResponseDTO>("/api/categories/engagement-rings/products?pageSize=3")
      .then((response) => {
        if (cancelled) return;
        setShortlist(response.items.slice(0, 3));
        setShortlistStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setShortlistStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [completed]);

  function update<Key extends keyof StartYourRingForm>(key: Key, value: StartYourRingForm[Key]): void {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const canGoNext =
    [
      Boolean(form.buyer),
      Boolean(form.context),
      form.about.trim().length > 0,
      Boolean(form.style),
      Boolean(form.diamond),
      Boolean(form.budget),
      true
    ][stepIndex] ?? false;

  function handleNext(): void {
    if (stepIndex === STEPS.length - 1) {
      setCompleted(true);
      return;
    }
    setStepIndex((index) => index + 1);
  }

  function handleBack(): void {
    setStepIndex((index) => Math.max(0, index - 1));
  }

  return (
    <main className={layout.page}>
      <Breadcrumb trail={[{ label: "Start Your Ring" }]} />

      {completed ? (
        <ConfirmationScreen
          eyebrow="Your Natural Shortlist"
          title="Here's what we'd genuinely consider."
          body="This is a preview built from your answers — nothing has been submitted yet. Book a consultation and we'll bring real availability, sizing and pricing to the conversation."
          summary={[
            { label: "Buying For", value: form.buyer ?? "—" },
            { label: "Context", value: form.context ?? "—" },
            { label: "About The Person", value: form.about || "—" },
            { label: "Style", value: styleLabel(form.style) },
            { label: "Diamond Shape", value: form.diamond ?? "—" },
            { label: "Budget", value: form.budget ?? "—" }
          ]}
        >
          {shortlistStatus === "loading" && <p className={styles.shortlistLoading}>Building your shortlist…</p>}
          {shortlistStatus === "ready" && shortlist.length > 0 && (
            <div className={styles.shortlistGrid}>
              {shortlist.map((item) => (
                <ProductCard key={item.itemId} item={item} categorySlug="engagement-rings" />
              ))}
            </div>
          )}
          <RecordSummary metal={undefined} diamondType={form.diamond} totalCarat={undefined} />
        </ConfirmationScreen>
      ) : (
        <>
          <PageHero eyebrow="Start Your Ring" title="You don't need to know diamonds to buy one well.">
            Seven short steps. Nothing you enter is submitted until you tell us it's ready — you can change any
            answer by going back.
          </PageHero>

          <GuidedFlow
            steps={STEPS}
            currentStepIndex={stepIndex}
            onBack={handleBack}
            onNext={handleNext}
            canGoNext={canGoNext}
          >
            {stepIndex === 0 && (
              <ChipSelect label="Who are you buying for?" options={BUYER_OPTIONS} value={form.buyer} onChange={(value) => update("buyer", value)} />
            )}
            {stepIndex === 1 && (
              <ChipSelect label="Is this a proposal, or are you choosing together?" options={CONTEXT_OPTIONS} value={form.context} onChange={(value) => update("context", value)} />
            )}
            {stepIndex === 2 && (
              <div className={fieldStyles.fieldGroup}>
                <label className={fieldStyles.fieldLabel} htmlFor="about-person">
                  Tell us about them.
                </label>
                <p className={fieldStyles.helpText}>Style, personality, how they wear jewellery day to day.</p>
                <textarea
                  id="about-person"
                  className={fieldStyles.textArea}
                  value={form.about}
                  onChange={(event) => update("about", event.target.value)}
                  placeholder="e.g. Understated, wears silver more than gold, loves being outdoors."
                />
              </div>
            )}
            {stepIndex === 3 && (
              <ChipSelect label="Which style is closest?" options={STYLE_OPTIONS} value={form.style} onChange={(value) => update("style", value)} />
            )}
            {stepIndex === 4 && (
              <ChipSelect label="Diamond shape preference" options={DIAMOND_OPTIONS} value={form.diamond} onChange={(value) => update("diamond", value)} />
            )}
            {stepIndex === 5 && (
              <ChipSelect label="Budget" options={BUDGET_OPTIONS} value={form.budget} onChange={(value) => update("budget", value)} />
            )}
            {stepIndex === 6 && (
              <div className={fieldStyles.fieldGroup}>
                <label className={fieldStyles.fieldLabel} htmlFor="ring-notes">
                  Anything about timing or the proposal itself?
                </label>
                <textarea
                  id="ring-notes"
                  className={fieldStyles.textArea}
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  placeholder="Optional"
                />
              </div>
            )}
          </GuidedFlow>
        </>
      )}
    </main>
  );
}
