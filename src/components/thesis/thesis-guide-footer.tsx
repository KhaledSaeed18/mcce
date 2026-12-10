import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { THESIS_CHECK_NOTE, THESIS_RESOURCES_PATH } from "@/config/thesis";

export function ThesisGuideFooter() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <h2 className="font-head text-lg">The tools for each stage</h2>
        <p className="text-sm">
          The thesis resources page lists a first pick and alternates for every
          step above, from the database search to the final presentation.
        </p>
        <Link
          className="hover:text-primary inline-flex w-fit items-center gap-1.5 text-sm underline underline-offset-2"
          to={THESIS_RESOURCES_PATH}
        >
          Open thesis resources
          <ArrowRightIcon className="size-3.5" />
        </Link>
        <p className="text-muted-foreground text-xs">{THESIS_CHECK_NOTE}</p>
      </CardContent>
    </Card>
  );
}
