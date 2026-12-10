import { Link } from "@tanstack/react-router";
import { THESIS_KIT_PATH } from "@/config/thesis";
import { skillAnchorId } from "@/lib/thesis-kit/skill-anchor";

interface ThesisKitSkillLinkProps {
  command: string;
  name: string;
}

/** A skill's command, linked to its card further down the page. */
export function ThesisKitSkillLink({ command, name }: ThesisKitSkillLinkProps) {
  return (
    <Link
      className="bg-muted hover:bg-primary hover:text-primary-foreground inline-flex rounded border-2 px-1.5 py-0.5 font-mono text-xs transition"
      hash={skillAnchorId(name)}
      to={THESIS_KIT_PATH}
    >
      {command}
    </Link>
  );
}
