import { ThesisSection } from "@/components/thesis/thesis-section";
import { ThesisKitSkillLinks } from "@/components/thesis-kit/thesis-kit-skill-links";
import { ThesisKitStepText } from "@/components/thesis-kit/thesis-kit-step-text";
import { Card, CardContent } from "@/components/ui/card";
import {
  THESIS_KIT_SECTIONS,
  THESIS_KIT_START_NOTE,
  THESIS_KIT_START_POINTS,
} from "@/config/thesis-kit";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitStartPointsProps {
  kit: ThesisKitData;
}

export function ThesisKitStartPoints({ kit }: ThesisKitStartPointsProps) {
  const section = THESIS_KIT_SECTIONS.start;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {THESIS_KIT_START_POINTS.map((point) => (
          <li className="flex *:flex-1" key={point.entry}>
            <Card size="sm">
              <CardContent className="flex flex-col gap-2">
                <h3 className="font-head text-sm">"{point.entry}"</h3>
                <p className="text-muted-foreground text-sm">{point.detail}</p>
                <ThesisKitSkillLinks kit={kit} names={point.skills} />
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
      <ThesisKitStepText text={THESIS_KIT_START_NOTE} />
    </ThesisSection>
  );
}
