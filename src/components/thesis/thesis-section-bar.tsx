import { Link } from "@tanstack/react-router";
import { THESIS_NAV_ENTRIES, THESIS_NAV_GROUP } from "@/config/navigation";
import { THESIS_PARTS } from "@/config/thesis";

const TAB_CLASSES =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded border-2 border-transparent px-3 py-1.5 font-head text-foreground/70 text-sm transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 data-[status=active]:border-border data-[status=active]:bg-primary data-[status=active]:text-primary-foreground data-[status=active]:shadow-sm";

const PART_CODES = THESIS_PARTS.map((part) => part.code).join(" and ");

export function ThesisSectionBar() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-head flex items-center gap-2 text-sm">
        <span
          aria-hidden="true"
          className="size-2.5 rounded-[1px] border-2 border-black"
          style={{ backgroundColor: `var(--${THESIS_NAV_GROUP.color})` }}
        />
        {THESIS_NAV_GROUP.label}
        <span className="text-muted-foreground font-sans">{PART_CODES}</span>
      </p>

      <nav
        aria-label={`${THESIS_NAV_GROUP.label} section`}
        className="-mx-1 overflow-x-auto px-1 py-1"
      >
        <ul className="bg-card inline-flex gap-1 rounded border-2 p-1 shadow-sm">
          {THESIS_NAV_ENTRIES.map((entry) => {
            const Icon = entry.icon;
            return (
              <li key={entry.to}>
                <Link
                  activeOptions={{ exact: true }}
                  className={TAB_CLASSES}
                  to={entry.to}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {entry.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
