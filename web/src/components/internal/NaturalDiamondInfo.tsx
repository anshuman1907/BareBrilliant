import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import styles from "./NaturalDiamondInfo.module.css";

export function NaturalDiamondInfo(): ReactElement {
  return (
    <section className={styles.section} aria-label="On natural diamonds">
      <h2 className={styles.heading}>On Natural Origin</h2>
      <div className={styles.grid}>
        <div className={styles.item}>
          <h3>Formed, Not Made</h3>
          <p>Every natural diamond formed in the earth over deep time, long before anyone chose to give it as a promise.</p>
        </div>
        <div className={styles.item}>
          <h3>No Two Alike</h3>
          <p>Natural origin means the stone carries its own history — not a specification repeated on demand.</p>
        </div>
        <div className={styles.item}>
          <h3>A Considered Choice</h3>
          <p>We work exclusively in natural diamonds because origin is part of what this house values — not a judgment on other choices.</p>
        </div>
      </div>
      <Link to="/why-natural" className={styles.link}>
        Why we work only in natural diamonds &rarr;
      </Link>
    </section>
  );
}
