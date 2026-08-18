import type { ReactElement, ReactNode } from "react";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, children }: PageHeroProps): ReactElement {
  return (
    <header className={styles.hero}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.title}>{title}</h1>
      {children && <p className={styles.intro}>{children}</p>}
    </header>
  );
}
