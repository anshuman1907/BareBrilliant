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
  { id: "story", label: "Tell Us Your Story" },
  { id: "what", label: "What Are You Creating?" },
  { id: "inspiration", label: "Inspiration & References" },
  { id: "budget", label: "Budget" }
];

const CREATING_OPTIONS = [
  { label: "Earrings", value: "Earrings" },
  { label: "Bracelet", value: "Bracelet" },
  { label: "Necklace", value: "Necklace" },
  { label: "High Jewellery", value: "High Jewellery" },
  { label: "A One-Off Personal Piece", value: "One-off personal piece" }
];

const BUDGET_OPTIONS = [
  { label: "Under $5,000", value: "Under $5,000" },
  { label: "$5,000 – $15,000", value: "$5,000–$15,000" },
  { label: "$15,000 – $50,000", value: "$15,000–$50,000" },
  { label: "$50,000+", value: "$50,000+" }
];

interface CommissionForm {
  story: string;
  creating?: string;
  inspiration: string;
  budget?: string;
}

export function PrivateCommissionPage(): ReactElement {
  useDocumentMeta(
    "Private Commission",
    "Bespoke, high-value jewellery commissions — earrings, bracelets, necklaces and one-off personal pieces."
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [form, setForm] = useState<CommissionForm>({ story: "", inspiration: "" });

  function update<Key extends keyof CommissionForm>(key: Key, value: CommissionForm[Key]): void {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const canGoNext =
    [form.story.trim().length > 0, Boolean(form.creating), true, Boolean(form.budget)][stepIndex] ?? false;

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
      <Breadcrumb trail={[{ label: "Private Commission" }]} />

      {completed ? (
        <ConfirmationScreen
          eyebrow="Private Commission"
          title="This is where a commission starts."
          body="This is a preview, not a submission. Book a consultation and we'll take your story, references and budget into an actual concept — CAD design, manufacturing and quality control follow from there."
          summary={[
            { label: "Story", value: form.story || "—" },
            { label: "Creating", value: form.creating ?? "—" },
            { label: "References", value: form.inspiration || "—" },
            { label: "Budget", value: form.budget ?? "—" }
          ]}
        />
      ) : (
        <>
          <PageHero eyebrow="Private Commission" title="Bespoke work, built around a story, not a category.">
            Earrings, bracelets, necklaces, high jewellery, or a one-off piece that doesn't fit a category at
            all. This isn't a product listing — it's the start of a conversation.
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
                <label className={fieldStyles.fieldLabel} htmlFor="story">
                  What's the story behind this piece?
                </label>
                <p className={fieldStyles.helpText}>An occasion, a person, a piece you inherited and want reimagined — whatever started this.</p>
                <textarea
                  id="story"
                  className={fieldStyles.textArea}
                  value={form.story}
                  onChange={(event) => update("story", event.target.value)}
                  placeholder="Tell us what's on your mind."
                />
              </div>
            )}
            {stepIndex === 1 && (
              <ChipSelect
                label="What are you creating?"
                options={CREATING_OPTIONS}
                value={form.creating}
                onChange={(value) => update("creating", value)}
              />
            )}
            {stepIndex === 2 && (
              <div className={fieldStyles.fieldGroup}>
                <label className={fieldStyles.fieldLabel} htmlFor="inspiration">
                  Any inspiration or references?
                </label>
                <p className={fieldStyles.helpText}>Optional — a description is enough if you don't have images handy.</p>
                <textarea
                  id="inspiration"
                  className={fieldStyles.textArea}
                  value={form.inspiration}
                  onChange={(event) => update("inspiration", event.target.value)}
                  placeholder="Optional"
                />
              </div>
            )}
            {stepIndex === 3 && (
              <ChipSelect label="Budget" options={BUDGET_OPTIONS} value={form.budget} onChange={(value) => update("budget", value)} />
            )}
          </GuidedFlow>
        </>
      )}
    </main>
  );
}
