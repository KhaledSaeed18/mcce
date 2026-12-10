import { ThesisSection } from "@/components/thesis/thesis-section";
import { ThesisKitSkillCard } from "@/components/thesis-kit/thesis-kit-skill-card";
import { THESIS_KIT_SECTIONS } from "@/config/thesis-kit";
import { formatSkillCommand } from "@/lib/thesis-kit/skill-command";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitSkillListProps {
  kit: ThesisKitData;
}

export function ThesisKitSkillList({ kit }: ThesisKitSkillListProps) {
  const section = THESIS_KIT_SECTIONS.skills;

  return (
    <ThesisSection
      description={`${kit.skills.length} skills in version ${kit.version}. ${section.description}`}
      id={section.id}
      title={section.title}
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {kit.skills.map((skill) => (
          <li className="flex *:flex-1" key={skill.name}>
            <ThesisKitSkillCard
              command={formatSkillCommand(kit, skill.name)}
              skill={skill}
            />
          </li>
        ))}
      </ul>
    </ThesisSection>
  );
}
