import { ThesisKitSkillLink } from "@/components/thesis-kit/thesis-kit-skill-link";
import { formatSkillCommand } from "@/lib/thesis-kit/skill-command";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitSkillLinksProps {
  kit: ThesisKitData;
  names: readonly string[];
}

/** Skills the synced data no longer lists are left out rather than linked to nothing. */
export function ThesisKitSkillLinks({ kit, names }: ThesisKitSkillLinksProps) {
  const known = new Set(kit.skills.map((skill) => skill.name));

  return (
    <span className="flex flex-wrap gap-1.5">
      {names
        .filter((name) => known.has(name))
        .map((name) => (
          <ThesisKitSkillLink
            command={formatSkillCommand(kit, name)}
            key={name}
            name={name}
          />
        ))}
    </span>
  );
}
