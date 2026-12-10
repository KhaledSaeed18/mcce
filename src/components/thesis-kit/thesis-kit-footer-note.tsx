import { THESIS_KIT_FOOTER_NOTE } from "@/config/thesis-kit";

export function ThesisKitFooterNote() {
  return (
    <p className="text-muted-foreground border-t-2 pt-4 text-xs">
      {THESIS_KIT_FOOTER_NOTE}
    </p>
  );
}
