import type { ReactElement } from "react";
import styles from "./RecordSummary.module.css";

interface RecordSummaryProps {
  metal?: string | null;
  diamondType?: string | null;
  totalCarat?: number | null;
}

export function RecordSummary({ metal, diamondType, totalCarat }: RecordSummaryProps): ReactElement {
  return (
    <section className={styles.record} aria-label="The Record">
      <div className={styles.heading}>
        <h3>The Record</h3>
        <span className={styles.sampleTag}>Sample — issued at sale</span>
      </div>
      <p className={styles.note}>
        Every piece ships with its own record: diamond report, certification, and manufacturing detail. Numbers
        below are illustrative until an order is placed.
      </p>
      <dl className={styles.rows}>
        <li>
          <dt>Diamond Report</dt>
          <dd>Issued with order</dd>
        </li>
        <li>
          <dt>Certification</dt>
          <dd>GIA / IGI, where applicable</dd>
        </li>
        <li>
          <dt>HUID</dt>
          <dd>Issued at hallmarking</dd>
        </li>
        <li>
          <dt>Metal</dt>
          <dd>{metal ?? "Confirmed at order"}</dd>
        </li>
        <li>
          <dt>Diamond Type</dt>
          <dd>{diamondType ?? "Confirmed at order"}</dd>
        </li>
        <li>
          <dt>Total Carat</dt>
          <dd>{totalCarat !== undefined && totalCarat !== null ? `${totalCarat} ct` : "Confirmed at order"}</dd>
        </li>
        <li>
          <dt>Manufacturing</dt>
          <dd>Hand-finished to order</dd>
        </li>
        <li>
          <dt>Service &amp; Delivery</dt>
          <dd>Tracked, with appraisal</dd>
        </li>
      </dl>
    </section>
  );
}
