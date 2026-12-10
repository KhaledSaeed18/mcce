import { Link } from "@tanstack/react-router";
import { BookOpenTextIcon, RouteIcon, SquareTerminalIcon } from "lucide-react";
import { ThesisPartCard } from "@/components/thesis/thesis-part-card";
import { Button } from "@/components/ui/button";
import {
  THESIS_GUIDE_PATH,
  THESIS_KIT_PATH,
  THESIS_PARTS,
  THESIS_RESOURCES_PATH,
} from "@/config/thesis";
import { THESIS_KIT_LINK_LABEL } from "@/config/thesis-kit";

interface CourseThesisPanelProps {
  code: string;
}

export function CourseThesisPanel({ code }: CourseThesisPanelProps) {
  const part = THESIS_PARTS.find((candidate) => candidate.code === code);

  if (!part) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-muted-foreground text-xs tracking-wide uppercase">
        What this part delivers
      </h2>
      <ThesisPartCard part={part} />
      <div className="flex flex-wrap gap-2">
        <Button nativeButton={false} render={<Link to={THESIS_GUIDE_PATH} />}>
          <BookOpenTextIcon data-icon="inline-start" />
          Thesis guide
        </Button>
        <Button
          nativeButton={false}
          render={<Link to={THESIS_RESOURCES_PATH} />}
          variant="outline"
        >
          <RouteIcon data-icon="inline-start" />
          Thesis resources
        </Button>
        <Button
          nativeButton={false}
          render={<Link to={THESIS_KIT_PATH} />}
          variant="outline"
        >
          <SquareTerminalIcon data-icon="inline-start" />
          {THESIS_KIT_LINK_LABEL}
        </Button>
      </div>
    </div>
  );
}
