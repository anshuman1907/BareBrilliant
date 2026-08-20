// Reusable campaign/drop config. The developer owns this shape and the slot components
// that render it; a future CMS can populate the same shape without touching layout code.
// Every slot is hidden when its config is null/inactive — no default countdowns, no
// fake urgency, per the Campaigns, Drops & Sales spec.

export interface CampaignSlotConfig {
  active: boolean;
  eyebrow: string;
  title: string;
  body?: string;
  ctaLabel: string;
  href: string;
}

// No campaign is live by default. Populate via CMS/config when a real drop, house
// notice or private week is approved — never ship a hard-coded one-off banner here.
export const HOUSE_NOTICE: CampaignSlotConfig | null = null;
export const CURRENT_DROP: CampaignSlotConfig | null = null;
export const PRODUCT_LIST_CAMPAIGN: CampaignSlotConfig | null = null;
