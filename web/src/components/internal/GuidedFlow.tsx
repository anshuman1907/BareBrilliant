import type { ReactElement, ReactNode } from "react";
import styles from "./GuidedFlow.module.css";

export interface GuidedFlowStepMeta {
  id: string;
  label: string;
}

interface GuidedFlowProps {
  steps: ReadonlyArray<GuidedFlowStepMeta>;
  currentStepIndex: number;
  onBack: () => void;
  onNext: () => void;
  canGoNext: boolean;
  nextLabel?: string;
  children: ReactNode;
}

export function GuidedFlow({
  steps,
  currentStepIndex,
  onBack,
  onNext,
  canGoNext,
  nextLabel,
  children
}: GuidedFlowProps): ReactElement | null {
  const currentStep = steps[currentStepIndex];
  const isLastStep = currentStepIndex === steps.length - 1;

  if (!currentStep) {
    return null;
  }

  return (
    <div className={styles.flow}>
      <div className={styles.progress} role="progressbar" aria-valuenow={currentStepIndex + 1} aria-valuemin={1} aria-valuemax={steps.length}>
        {steps.map((step, index) => (
          <div key={step.id} className={styles.progressStep}>
            <div
              className={styles.progressStepFill}
              style={{ transform: index <= currentStepIndex ? "scaleX(1)" : "scaleX(0)" }}
            />
          </div>
        ))}
      </div>

      <div className={styles.stepMeta}>
        <span>
          Step {currentStepIndex + 1} of {steps.length}
        </span>
      </div>
      <h2 className={styles.stepLabel}>{currentStep.label}</h2>

      <div className={styles.stepBody}>{children}</div>

      <div className={styles.actions}>
        <button type="button" className={styles.backButton} onClick={onBack} disabled={currentStepIndex === 0}>
          &larr; Back
        </button>
        <button type="button" className={styles.nextButton} onClick={onNext} disabled={!canGoNext}>
          {nextLabel ?? (isLastStep ? "See My Shortlist" : "Continue")}
        </button>
      </div>
    </div>
  );
}
