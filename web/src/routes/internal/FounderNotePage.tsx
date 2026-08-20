import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { CTA } from "../../components/internal/CTA.js";
import { buildChatHref } from "../../lib/chatGateway.js";
import { useDocumentMeta } from "../../lib/useDocumentMeta.js";
import styles from "./FounderNotePage.module.css";

// Uses the founder's own voice to make the promise tangible — deliberately without
// inflated titles, former-employer logos or unsupported gemological credentials.
export function FounderNotePage(): ReactElement {
  useDocumentMeta(
    "A Note From Harsh",
    "A personal note from Bare Brilliant's founder on why the house exists and what it promises."
  );

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>A Note From Harsh</p>
      <h1 className={styles.title}>
        If you're here because you're planning to propose, there is a good chance you've already spent hours
        looking at rings and somehow feel less certain than when you started.
      </h1>

      <div className={styles.body}>
        <p>That is normal.</p>
        <p>You do not need to know diamonds before speaking to us.</p>
        <p>
          You do not need to know whether F is better than G, whether VS1 is worth paying for, or whether 0.90 ct
          will look noticeably different from 1.00 ct.
        </p>
        <p>That is our job.</p>
        <p>
          Your job is to tell us about the person you are choosing, what you are comfortable spending and
          anything you have already noticed about what she likes.
        </p>
        <p>We will help with the rest.</p>
        <p>And if something costs more without making the ring meaningfully better, I will tell you that too.</p>
        <p>That is the kind of company I wanted Bare Brilliant to be.</p>
      </div>

      <div className={styles.signature}>
        <p className={styles.signatureName}>Harsh Pandey</p>
        <p className={styles.signatureTitle}>Founder, Bare Brilliant</p>
      </div>

      <div className={styles.actions}>
        <Link to="/our-house" className={styles.secondary}>
          Back To Our House
        </Link>
        <CTA
          ctaId="talk-to-bare-brilliant"
          page="founder-note"
          variant="primary"
          to={buildChatHref({ source: "founder-note" })}
          className={styles.primary}
        >
          Talk To Bare Brilliant
        </CTA>
      </div>
    </main>
  );
}
