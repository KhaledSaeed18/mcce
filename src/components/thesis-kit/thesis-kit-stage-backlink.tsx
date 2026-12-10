import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { THESIS_KIT_PATH } from "@/config/thesis";
import {
  THESIS_KIT_SECTIONS,
  THESIS_KIT_STAGE_BACKLINK,
} from "@/config/thesis-kit";

/** Closes a guide section with a link to the kit's stage map. */
export function ThesisKitStageBacklink() {
  return (
    <Link
      className="hover:text-primary inline-flex w-fit items-center gap-1.5 text-sm underline underline-offset-2"
      hash={THESIS_KIT_SECTIONS.stages.id}
      to={THESIS_KIT_PATH}
    >
      {THESIS_KIT_STAGE_BACKLINK}
      <ArrowRightIcon className="size-3.5" />
    </Link>
  );
}
