import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import styles from "./ConsultationCTA.module.css";

interface ConsultationCTAProps {
  title?: string;
  body?: string;
  to?: string;
  label?: string;
}

export function ConsultationCTA({
  title = "You don't need to know diamonds to buy one well.",
  body = "Tell us about her, the style, the moment. We'll shortlist two or three stones we'd genuinely consider — no forms that feel like paperwork.",
  to = "/start-your-ring",
  label = "Start Your Ring"
}: ConsultationCTAProps): ReactElement {
  return (
    <section className={styles.cta} aria-label="Consultation">
      <div className={styles.copy}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.body}>{body}</p>
      </div>
      <Link to={to} className={styles.button}>
        {label}
      </Link>
    </section>
  );
}
