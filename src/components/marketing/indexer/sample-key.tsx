import {
  FileIcon,
  FileTextIcon,
  FileVideoIcon,
  PresentationIcon,
} from "lucide-react";
import { useCallback } from "react";
import type { IndexSample } from "@/lib/drive/index-samples";

const SYMBOLS = {
  pdf: FileIcon,
  slides: PresentationIcon,
  video: FileVideoIcon,
  doc: FileTextIcon,
};
interface SampleKeyProps {
  format: IndexSample["format"];
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
}
export function SampleKey({
  format,
  index,
  isSelected,
  onSelect,
}: SampleKeyProps) {
  const handleSelect = useCallback(() => onSelect(index), [index, onSelect]);
  const Icon = SYMBOLS[format.kind];
  return (
    <button
      aria-pressed={isSelected}
      className="index-key font-head"
      onClick={handleSelect}
      style={{ backgroundColor: format.color }}
      type="button"
    >
      <Icon aria-hidden="true" className="size-4 sm:size-5" />
      {format.label}
    </button>
  );
}
