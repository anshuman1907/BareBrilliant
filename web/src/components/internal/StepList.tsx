import type { ReactElement } from "react";
import styles from "./StepList.module.css";

export interface StepListItem {
  number: string;
  title: string;
  body: string;
}

// A numbered, non-clickable process list — used for ONE OF ONE's journey, How It
// Works, Craftsmanship and similar "here's the sequence" sections across the site.
export function StepList({ steps, id }: { steps: readonly StepListItem[]; id?: string }): ReactElement {
  return (
    <div className={styles.list} id={id}>
      {steps.map((step) => (
        <div key={step.number} className={styles.step}>
          <span className={styles.number}>{step.number}</span>
          <h3 className={styles.title}>{step.title}</h3>
          <p className={styles.body}>{step.body}</p>
        </div>
      ))}
    </div>
  );
}
