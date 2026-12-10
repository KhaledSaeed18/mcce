import { Link } from "@tanstack/react-router";
import { THESIS_GUIDE_ORDER, THESIS_GUIDE_PATH } from "@/config/thesis";

export function ThesisGuideJump() {
  return (
    <nav aria-label="Jump to a section" className="flex flex-wrap gap-2">
      {THESIS_GUIDE_ORDER.map((section) => (
        <Link
          className="hover:bg-primary rounded border-2 px-2 py-1 text-xs font-medium transition"
          hash={section.id}
          key={section.id}
          to={THESIS_GUIDE_PATH}
        >
          {section.label}
        </Link>
      ))}
    </nav>
  );
}
