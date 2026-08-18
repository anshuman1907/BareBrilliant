import { useState, type ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { GuidedFlow, type GuidedFlowStepMeta } from "../../components/internal/GuidedFlow.js";
import { ChipSelect } from "../../components/internal/ChipSelect.js";
import { ConfirmationScreen } from "../../components/internal/ConfirmationScreen.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import fieldStyles from "../../components/internal/FlowFields.module.css";
import layout from "../../components/internal/EditorialLayout.module.css";

const STEPS: GuidedFlowStepMeta[] = [
  { id: "about", label: "Tell us about her" },
  { id: "style", label: "Style" },
  { id: "metal", label: "Metal" },
  { id: "diamond", label: "Diamond Preference" },
  { id: "budget", label: "Budget" },
  { id: "context", label: "Proposal Context" }
];

const STYLE_OPTIONS = [
  { label: "Solitaire", value: "Solitaire" },
  { label: "Halo", value: "Halo" },
  { label: "Hidden Halo", value: "Hidden Halo" },
  { label: "Three Stone", value: "Three Stone" },
  { label: "Vintage", value: "Vintage" },
  { label: "Modern", value: "Modern" }
];

const METAL_OPTIONS = [
  { label: "Platinum", value: "Platinum" },
  { label: "Yellow Gold", value: "Yellow Gold" },
  { label: "White Gold", value: "White Gold" },
  { label: "Rose Gold", value: "Rose Gold" }
];

const DIAMOND_OPTIONS = [
  { label: "Round", value: "Round" },
  { label: "Oval", value: "Oval" },
  { label: "Cushion", value: "Cushion" },
  { label: "Emerald", value: "Emerald" },
  { label: "Pear", value: "Pear" },
  { label: "No Strong Preference", value: "No Preference" }
];

const BUDGET_OPTIONS = [
  { label: "Under $2,500", value: "Under $2,500" },
  { label: "$2,500 – $5,000", value: "$2,500–$5,000" },
  { label: "$5,000 – $10,000", value: "$5,000–$10,000" },
  { label: "$10,000+", value: "$10,000+" }
];

interface CustomSolitaireForm {
  about: string;
  style?: string;
  metal?: string;
  diamond?: string;
  budget?: string;
  context: string;
}

export function CustomSolitairePage(): ReactElement {
  useDocumentMeta(
    "Custom Solitaires",
    "A guided consultation for a custom natural-diamond solitaire — built around her, not a catalogue."
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [form, setForm] = useState<CustomSolitaireForm>({ about: "", context: "" });

  function update<Key extends keyof CustomSolitaireForm>(key: Key, value: CustomSolitaireForm[Key]): void {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const canGoNext =
    [
      form.about.trim().length > 0,
      Boolean(form.style),
      Boolean(form.metal),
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
      <Breadcrumb trail={[{ label: "The Proposal", to: "/proposal" }, { label: "Custom Solitaires" }]} />

      {completed ? (
        <ConfirmationScreen
          eyebrow="Custom Solitaire"
          title="Here's what we heard."
          body="This is a preview of your consultation — nothing has been submitted yet. Book a consultation and we'll bring a real natural-diamond shortlist to the conversation."
          summary={[
            { label: "About Her", value: form.about || "—" },
            { label: "Style", value: form.style ?? "—" },
            { label: "Metal", value: form.metal ?? "—" },
            { label: "Diamond Shape", value: form.diamond ?? "—" },
            { label: "Budget", value: form.budget ?? "—" }
          ]}
        />
      ) : (
        <>
          <PageHero eyebrow="The Proposal" title="Custom Solitaires">
            A short conversation, not a form. Six steps, and you can change your mind on any of them.
          </PageHero>

          <GuidedFlow
            steps={STEPS}
            currentStepIndex={stepIndex}
            onBack={handleBack}
            onNext={handleNext}
            canGoNext={canGoNext}
          >
            {stepIndex === 0 && (
              <div className={fieldStyles.fieldGroup}>
                <label className={fieldStyles.fieldLabel} htmlFor="about-her">
                  In a few words, what's she like?
                </label>
                <p className={fieldStyles.helpText}>Understated or bold, classic or unexpected — whatever comes to mind.</p>
                <textarea
                  id="about-her"
                  className={fieldStyles.textArea}
                  value={form.about}
                  onChange={(event) => update("about", event.target.value)}
                  placeholder="e.g. Minimal, wears gold every day, loves anything vintage."
                />
              </div>
            )}
            {stepIndex === 1 && (
              <ChipSelect label="Which style is closest?" options={STYLE_OPTIONS} value={form.style} onChange={(value) => update("style", value)} />
            )}
            {stepIndex === 2 && (
              <ChipSelect label="Metal" options={METAL_OPTIONS} value={form.metal} onChange={(value) => update("metal", value)} />
            )}
            {stepIndex === 3 && (
              <ChipSelect label="Diamond shape" options={DIAMOND_OPTIONS} value={form.diamond} onChange={(value) => update("diamond", value)} />
            )}
            {stepIndex === 4 && (
              <ChipSelect label="Budget" options={BUDGET_OPTIONS} value={form.budget} onChange={(value) => update("budget", value)} />
            )}
            {stepIndex === 5 && (
              <div className={fieldStyles.fieldGroup}>
                <label className={fieldStyles.fieldLabel} htmlFor="proposal-context">
                  Anything about the proposal itself we should know?
                </label>
                <p className={fieldStyles.helpText}>Timing, sizing constraints, whether it needs to stay a secret — optional.</p>
                <textarea
                  id="proposal-context"
                  className={fieldStyles.textArea}
                  value={form.context}
                  onChange={(event) => update("context", event.target.value)}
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
