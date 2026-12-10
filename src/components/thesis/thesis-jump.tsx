import { Link } from "@tanstack/react-router";
import type { NavRoute } from "@/config/navigation";

interface ThesisJumpProps {
  sections: readonly { id: string; label: string }[];
  /** The page itself, so the links never resolve with a trailing slash. */
  to: NavRoute;
}

export function ThesisJump({ sections, to }: ThesisJumpProps) {
  return (
    <nav aria-label="Jump to a section" className="flex flex-wrap gap-2">
      {sections.map((section) => (
        <Link
          className="hover:bg-primary rounded border-2 px-2 py-1 text-xs font-medium transition"
          hash={section.id}
          key={section.id}
          to={to}
        >
          {section.label}
        </Link>
      ))}
    </nav>
  );
}
