import type { ReactElement } from "react";
import { CTA } from "./CTA.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import styles from "./ConsultationCTA.module.css";

interface ConsultationCTAProps {
  title?: string;
  body?: string;
  to?: string;
  label?: string;
  source?: string;
  ctaId?: string;
  intent?: string;
}

export function ConsultationCTA({
  title = "You don't need to know diamonds to buy one well.",
  body = "Tell us about her, the style, the moment. We'll shortlist two or three stones we'd genuinely consider — no forms that feel like paperwork.",
  to,
  label = "Start Your Ring",
  source = "consultation-cta",
  ctaId = "consultation-cta",
  intent = "proposal"
}: ConsultationCTAProps): ReactElement {
  const href = to ?? buildChatHref({ intent, source });

  return (
    <section className={styles.cta} aria-label="Consultation">
      <div className={styles.copy}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.body}>{body}</p>
      </div>
      <CTA ctaId={ctaId} page={source} variant="primary" intent={intent} to={href} className={styles.button}>
        {label}
      </CTA>
    </section>
  );
}
