import type { ReactElement } from "react";
import fieldStyles from "./FlowFields.module.css";

interface ChipSelectProps {
  label: string;
  help?: string;
  options: ReadonlyArray<{ label: string; value: string }>;
  value: string | undefined;
  onChange: (value: string) => void;
}

export function ChipSelect({ label, help, options, value, onChange }: ChipSelectProps): ReactElement {
  return (
    <div className={fieldStyles.fieldGroup}>
      <span className={fieldStyles.fieldLabel}>{label}</span>
      {help && <p className={fieldStyles.helpText}>{help}</p>}
      <div className={fieldStyles.optionGrid}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${fieldStyles.optionChip} ${value === option.value ? fieldStyles.optionChipActive : ""}`}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
