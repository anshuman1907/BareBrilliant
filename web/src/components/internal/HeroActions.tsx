import type { ReactElement } from "react";
import { CTA } from "./CTA.js";
import styles from "./HeroActions.module.css";

interface HeroAction {
  ctaId: string;
  to: string;
  label: string;
  intent?: string;
}

interface HeroActionsProps {
  page: string;
  primary: HeroAction;
  secondary?: HeroAction;
}

// The primary/secondary button row that sits directly under a PageHero, per the
// Component Language spec: one filled primary action, one outlined secondary — always
// visible together, never competing.
export function HeroActions({ page, primary, secondary }: HeroActionsProps): ReactElement {
  return (
    <div className={styles.row}>
      <CTA ctaId={primary.ctaId} page={page} variant="primary" intent={primary.intent} to={primary.to} className={styles.primary}>
        {primary.label}
      </CTA>
      {secondary && (
        <CTA
          ctaId={secondary.ctaId}
          page={page}
          variant="secondary"
          intent={secondary.intent}
          to={secondary.to}
          className={styles.secondary}
        >
          {secondary.label}
        </CTA>
      )}
    </div>
  );
}
