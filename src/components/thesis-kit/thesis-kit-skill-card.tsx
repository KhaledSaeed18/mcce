import { Card, CardContent } from "@/components/ui/card";
import { THESIS_KIT_SKILL_LABELS } from "@/config/thesis-kit";
import { skillAnchorId } from "@/lib/thesis-kit/skill-anchor";
import type { ThesisKitSkill } from "@/lib/thesis-kit/types";

interface ThesisKitSkillCardProps {
  command: string;
  skill: ThesisKitSkill;
}

/** Skills missing a README row fall back to their own description. */
export function ThesisKitSkillCard({
  command,
  skill,
}: ThesisKitSkillCardProps) {
  const hasSummary = skill.startsFrom !== null && skill.givesYou !== null;

  return (
    <Card className="scroll-mt-20" id={skillAnchorId(skill.name)} size="sm">
      <CardContent className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-head text-base capitalize">{skill.name}</h3>
          <code className="bg-muted rounded border-2 px-1.5 py-0.5 font-mono text-xs">
            {command}
          </code>
        </div>
        {hasSummary ? (
          <dl className="flex flex-col gap-1.5 text-sm">
            <div>
              <dt className="font-head text-xs tracking-wide uppercase">
                {THESIS_KIT_SKILL_LABELS.startsFrom}
              </dt>
              <dd className="text-muted-foreground">{skill.startsFrom}</dd>
            </div>
            <div>
              <dt className="font-head text-xs tracking-wide uppercase">
                {THESIS_KIT_SKILL_LABELS.givesYou}
              </dt>
              <dd className="text-muted-foreground">{skill.givesYou}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-muted-foreground text-sm">{skill.description}</p>
        )}
      </CardContent>
    </Card>
  );
}
