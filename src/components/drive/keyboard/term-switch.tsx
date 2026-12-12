import { useCallback } from "react";
import type { KeyRow } from "@/lib/drive/course-keys";

interface TermSwitchProps {
  isSelected: boolean;
  onSelect: (id: string) => void;
  row: KeyRow;
}
export function TermSwitch({ isSelected, onSelect, row }: TermSwitchProps) {
  const handleSelect = useCallback(() => onSelect(row.id), [onSelect, row.id]);
  return (
    <button
      aria-pressed={isSelected}
      className="term-switch"
      onClick={handleSelect}
      style={{ backgroundColor: row.color }}
      type="button"
    >
      <span className="text-[11px] font-bold uppercase">{row.label}</span>
      <span className="font-head text-sm">{row.season}</span>
    </button>
  );
}
