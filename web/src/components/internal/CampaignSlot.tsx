import type { ReactElement } from "react";
import type { CampaignSlotConfig } from "../../lib/campaigns.js";
import { CTA } from "./CTA.js";
import styles from "./CampaignSlot.module.css";

interface CampaignSlotProps {
  config: CampaignSlotConfig | null;
  ctaId: string;
  page: string;
  variant?: "bar" | "inline";
}

// Renders nothing when config is null/inactive — campaigns are CMS-driven and must
// never fall back to a hard-coded default banner or countdown.
export function CampaignSlot({ config, ctaId, page, variant = "bar" }: CampaignSlotProps): ReactElement | null {
  if (!config || !config.active) {
    return null;
  }

  return (
    <div className={variant === "inline" ? `${styles.slot} ${styles.inline}` : styles.slot}>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>{config.eyebrow}</span>
        <span className={styles.title}>{config.title}</span>
      </div>
      <CTA ctaId={ctaId} page={page} variant="tertiary" to={config.href} className={styles.action}>
        {config.ctaLabel} &rarr;
      </CTA>
    </div>
  );
}
