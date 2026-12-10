import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon } from "lucide-react";
import { ThesisKitSkillLinks } from "@/components/thesis-kit/thesis-kit-skill-links";
import { Badge } from "@/components/ui/badge";
import { THESIS_GUIDE_PATH } from "@/config/thesis";
import { THESIS_KIT_GUIDE_LINK_PREFIX } from "@/config/thesis-kit";
import type { ThesisKitData, ThesisKitStage } from "@/lib/thesis-kit/types";

interface ThesisKitStageRowProps {
  kit: ThesisKitData;
  order: number;
  stage: ThesisKitStage;
}

export function ThesisKitStageRow({
  kit,
  order,
  stage,
}: ThesisKitStageRowProps) {
  return (
    <li className="bg-card grid gap-3 rounded border-2 p-4 shadow-sm md:grid-cols-[2.5rem_1fr_auto] md:items-start">
      <span
        aria-hidden="true"
        className="bg-primary text-primary-foreground font-head flex size-8 items-center justify-center rounded border-2 text-sm"
      >
        {order}
      </span>
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-head text-base">{stage.title}</h3>
          <Badge variant="outline">{stage.part}</Badge>
        </div>
        <p className="text-muted-foreground text-sm">{stage.note}</p>
        <ThesisKitSkillLinks kit={kit} names={stage.skills} />
      </div>
      <Link
        className="hover:text-primary inline-flex items-center gap-1 text-sm whitespace-nowrap underline underline-offset-2"
        hash={stage.guideSection.id}
        to={THESIS_GUIDE_PATH}
      >
        {THESIS_KIT_GUIDE_LINK_PREFIX} {stage.guideSection.label}
        <ArrowUpRightIcon className="size-3.5" />
      </Link>
    </li>
  );
}
