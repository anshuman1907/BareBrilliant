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

export function LinkCard({ eyebrow, title, body, to, linkLabel = "Explore" }: LinkCardProps): ReactElement {
  return (
    <Link to={to} className={styles.card}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
      <span className={styles.arrow}>{linkLabel} &rarr;</span>
    </Link>
  );
}
