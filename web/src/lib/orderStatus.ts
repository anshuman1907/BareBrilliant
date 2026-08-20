export interface OrderStatusStage {
  key: string;
  label: string;
}

// The seven-stage creation timeline. "placed" is the legacy status value from the
// original cart checkout flow and maps to the first stage for backward compatibility.
export const ORDER_STATUS_STAGES: readonly OrderStatusStage[] = [
  { key: "order_confirmed", label: "Order Confirmed" },
  { key: "in_creation", label: "In Creation" },
  { key: "diamond_setting", label: "Diamond Setting" },
  { key: "final_qc_huid", label: "Final QC + HUID" },
  { key: "record_prepared", label: "The Record Prepared" },
  { key: "insured_dispatch", label: "Insured Dispatch" },
  { key: "delivered", label: "Delivered" }
];

const LEGACY_STATUS_ALIASES: Record<string, string> = {
  placed: "order_confirmed"
};

export function currentStageIndex(status: string): number {
  const normalized = LEGACY_STATUS_ALIASES[status] ?? status;
  const index = ORDER_STATUS_STAGES.findIndex((stage) => stage.key === normalized);
  return index === -1 ? 0 : index;
}
