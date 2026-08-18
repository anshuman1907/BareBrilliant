import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./ConfirmationScreen.module.css";

interface ConfirmationSummaryRow {
  label: string;
  value: string;
}

interface ConfirmationScreenProps {
  eyebrow: string;
  title: string;
  body: string;
  summary?: ReadonlyArray<ConfirmationSummaryRow>;
  primaryTo?: string;
  primaryLabel?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
  children?: ReactNode;
}

export function ConfirmationScreen({
  eyebrow,
  title,
  body,
  summary,
  primaryTo = "/book-appointment",
  primaryLabel = "Book a Consultation",
  secondaryTo = "/contact-us",
  secondaryLabel = "Contact Us",
  children
}: ConfirmationScreenProps): ReactElement {
  return (
    <div className={styles.screen}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.body}>{body}</p>

      {summary && summary.length > 0 && (
        <dl className={styles.summary}>
          {summary.map((row) => (
            <li key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </li>
          ))}
        </dl>
      )}

      {children}

      <div className={styles.actions}>
        <Link to={primaryTo} className={styles.primaryAction}>
          {primaryLabel}
        </Link>
        <Link to={secondaryTo} className={styles.secondaryAction}>
          {secondaryLabel}
        </Link>
      </div>
    </div>
  );
}
