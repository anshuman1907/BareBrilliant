import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import styles from "./Breadcrumb.module.css";

export interface BreadcrumbTrailItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  trail: ReadonlyArray<BreadcrumbTrailItem>;
}

export function Breadcrumb({ trail }: BreadcrumbProps): ReactElement {
  return (
    <nav aria-label="breadcrumb" className={styles.breadcrumb}>
      <Link to="/">Home</Link>
      {trail.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {" / "}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
