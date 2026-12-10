import { THESIS_NAV_GROUP } from "@/config/navigation";
import { THESIS_PARTS } from "@/config/thesis";

const PART_CODES = THESIS_PARTS.map((part) => part.code).join(" and ");

export function ThesisSectionBar() {
  return (
    <p className="font-head flex items-center gap-2 text-sm">
      <span
        aria-hidden="true"
        className="size-2.5 rounded-[1px] border-2 border-black"
        style={{ backgroundColor: `var(--${THESIS_NAV_GROUP.color})` }}
      />
      {THESIS_NAV_GROUP.label}
      <span className="text-muted-foreground font-sans">{PART_CODES}</span>
    </p>
  );
}
