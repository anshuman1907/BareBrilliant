import { useState, type ReactElement } from "react";
import { Breadcrumb } from "../../components/internal/Breadcrumb.js";
import { PageHero } from "../../components/internal/PageHero.js";
import { GuidedFlow, type GuidedFlowStepMeta } from "../../components/internal/GuidedFlow.js";
import { ChipSelect } from "../../components/internal/ChipSelect.js";
import { ConfirmationScreen } from "../../components/internal/ConfirmationScreen.js";
import { SectionReveal } from "../../components/internal/SectionReveal.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import fieldStyles from "../../components/internal/FlowFields.module.css";
import layout from "../../components/internal/EditorialLayout.module.css";

const STEPS: GuidedFlowStepMeta[] = [
  { id: "about", label: "Tell Us About Them" },
  { id: "jewellery", label: "Existing Jewellery" },
  { id: "style", label: "Style & Lifestyle" },
  { id: "metal", label: "Metal Preference" },
  { id: "sizing", label: "Ring Size Help" },
  { id: "notes", label: "Anything Else" }
];

const JEWELLERY_OPTIONS = [
  { label: "Wears jewellery every day", value: "Everyday wearer" },
  { label: "Mostly minimal pieces", value: "Minimal" },
  { label: "Mostly statement pieces", value: "Statement" },
  { label: "Rarely wears jewellery", value: "Rare wearer" }
];

const STYLE_OPTIONS = [
  { label: "Classic", value: "Classic" },
  { label: "Modern", value: "Modern" },
  { label: "Vintage", value: "Vintage" },
  { label: "Understated", value: "Understated" }
];

const METAL_OPTIONS = [
  { label: "Platinum", value: "Platinum" },
  { label: "Yellow Gold", value: "Yellow Gold" },
  { label: "White Gold", value: "White Gold" },
  { label: "Rose Gold", value: "Rose Gold" },
  { label: "Not Sure", value: "Not Sure" }
];

const SIZING_OPTIONS = [
  { label: "I know their ring size", value: "Known size" },
  { label: "A trusted friend or sibling can help", value: "Trusted third party" },
  { label: "I'll need help figuring it out", value: "Needs guidance" }
];

interface SecretProposalForm {
  about: string;
  jewellery?: string;
  style?: string;
  metal?: string;
  sizing?: string;
  notes: string;
}

export function SecretProposalPage(): ReactElement {
  useDocumentMeta(
    "Secret Proposal Guidance",
    "Buying an engagement ring without her? Discreet, guided help choosing well without a guess."
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [form, setForm] = useState<SecretProposalForm>({ about: "", notes: "" });

  function update<Key extends keyof SecretProposalForm>(key: Key, value: SecretProposalForm[Key]): void {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const canGoNext =
    [
      form.about.trim().length > 0,
      Boolean(form.jewellery),
      Boolean(form.style),
      Boolean(form.metal),
      Boolean(form.sizing),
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
      <Breadcrumb trail={[{ label: "The Proposal", to: "/proposal" }, { label: "Secret Proposal Guidance" }]} />

      {completed ? (
        <ConfirmationScreen
          eyebrow="Secret Proposal"
          title="The ring can be a surprise. The decision doesn't have to be a guess."
          body="This is a preview of your consultation — nothing has been submitted yet. Book a discreet consultation and we'll talk through real options in confidence."
          summary={[
            { label: "About Them", value: form.about || "—" },
            { label: "Existing Jewellery", value: form.jewellery ?? "—" },
            { label: "Style", value: form.style ?? "—" },
            { label: "Metal", value: form.metal ?? "—" },
            { label: "Sizing", value: form.sizing ?? "—" }
          ]}
        />
      ) : (
        <>
          <PageHero eyebrow="The Proposal" title="Secret Proposal Guidance">
            For when the ring needs to be a surprise but the choice still needs to be right. Discreet, unhurried,
            and free of assumptions about who's buying or who's wearing it.
          </PageHero>

          <SectionReveal className={layout.section}>
            <GuidedFlow
              steps={STEPS}
              currentStepIndex={stepIndex}
              onBack={handleBack}
              onNext={handleNext}
              canGoNext={canGoNext}
            >
              {stepIndex === 0 && (
                <div className={fieldStyles.fieldGroup}>
                  <label className={fieldStyles.fieldLabel} htmlFor="about-them">
                    Tell us about the person you're buying for.
                  </label>
                  <p className={fieldStyles.helpText}>Whatever helps us picture them — their taste, not just their taste in rings.</p>
                  <textarea
                    id="about-them"
                    className={fieldStyles.textArea}
                    value={form.about}
                    onChange={(event) => update("about", event.target.value)}
                    placeholder="e.g. Practical day to day, loves getting dressed up for occasions."
                  />
                </div>
              )}
              {stepIndex === 1 && (
                <ChipSelect
                  label="How would you describe their existing jewellery?"
                  options={JEWELLERY_OPTIONS}
                  value={form.jewellery}
                  onChange={(value) => update("jewellery", value)}
                />
              )}
              {stepIndex === 2 && (
                <ChipSelect label="Which style feels closest?" options={STYLE_OPTIONS} value={form.style} onChange={(value) => update("style", value)} />
              )}
              {stepIndex === 3 && (
                <ChipSelect label="Metal preference" options={METAL_OPTIONS} value={form.metal} onChange={(value) => update("metal", value)} />
              )}
              {stepIndex === 4 && (
                <ChipSelect
                  label="How should we approach ring size?"
                  help="A trusted friend or sibling can help without giving anything away — we'll guide the conversation."
                  options={SIZING_OPTIONS}
                  value={form.sizing}
                  onChange={(value) => update("sizing", value)}
                />
              )}
              {stepIndex === 5 && (
                <div className={fieldStyles.fieldGroup}>
                  <label className={fieldStyles.fieldLabel} htmlFor="notes">
                    Ring references, timeline, or anything else we should know?
                  </label>
                  <textarea
                    id="notes"
                    className={fieldStyles.textArea}
                    value={form.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    placeholder="Optional"
                  />
                </div>
              )}
            </GuidedFlow>
          </SectionReveal>
        </>
      )}
    </main>
  );
}
