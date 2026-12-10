import { ThesisSection } from "@/components/thesis/thesis-section";
import { ThesisKitSkillLinks } from "@/components/thesis-kit/thesis-kit-skill-links";
import { ThesisKitStageRow } from "@/components/thesis-kit/thesis-kit-stage-row";
import {
  THESIS_KIT_ANYTIME_NOTE,
  THESIS_KIT_ANYTIME_SKILLS,
  THESIS_KIT_SECTIONS,
  THESIS_KIT_STAGES,
} from "@/config/thesis-kit";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitStageMapProps {
  kit: ThesisKitData;
}

export function ThesisKitStageMap({ kit }: ThesisKitStageMapProps) {
  const section = THESIS_KIT_SECTIONS.stages;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <ol className="flex flex-col gap-3">
        {THESIS_KIT_STAGES.map((stage, index) => (
          <ThesisKitStageRow
            key={stage.title}
            kit={kit}
            order={index + 1}
            stage={stage}
          />
        ))}
      </ol>
      <p className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">{THESIS_KIT_ANYTIME_NOTE}</span>
        <ThesisKitSkillLinks kit={kit} names={THESIS_KIT_ANYTIME_SKILLS} />
      </p>
    </ThesisSection>
  );
}
