import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import styles from "./LinkCard.module.css";

interface LinkCardProps {
  eyebrow?: string;
  title: string;
  body: string;
  to: string;
  linkLabel?: string;
}

function isExternalHref(to: string): boolean {
  return to.startsWith("http") || to.startsWith("tel:") || to.startsWith("mailto:");
}

export function LinkCard({ eyebrow, title, body, to, linkLabel = "Explore" }: LinkCardProps): ReactElement {
  const content = (
    <>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
      <span className={styles.arrow}>{linkLabel} &rarr;</span>
    </>
  );

  if (isExternalHref(to)) {
    return (
      <a href={to} className={styles.card} target={to.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={styles.card}>
      {content}
    </Link>
  );
}
