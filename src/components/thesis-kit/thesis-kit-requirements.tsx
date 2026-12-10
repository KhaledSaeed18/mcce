import { THESIS_KIT_HERO, THESIS_KIT_REQUIREMENTS } from "@/config/thesis-kit";

export function ThesisKitRequirements() {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-muted-foreground text-xs tracking-wide uppercase">
        {THESIS_KIT_HERO.requirementsLabel}
      </p>
      <ul className="flex flex-wrap gap-2">
        {THESIS_KIT_REQUIREMENTS.map((requirement) => (
          <li
            className="bg-card rounded border-2 px-2 py-1 text-xs font-medium"
            key={requirement}
          >
            {requirement}
          </li>
        ))}
      </ul>
    </div>
  );
}
