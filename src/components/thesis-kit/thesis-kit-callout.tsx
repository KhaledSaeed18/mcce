import { Link } from "@tanstack/react-router";
import { ArrowRightIcon, SquareTerminalIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { THESIS_KIT_PATH } from "@/config/thesis";
import { THESIS_KIT_CALLOUT } from "@/config/thesis-kit";

export function ThesisKitCallout() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        <span className="bg-chart-2 flex size-10 shrink-0 items-center justify-center rounded border-2 border-black text-black">
          <SquareTerminalIcon aria-hidden="true" className="size-5" />
        </span>
        <div className="flex flex-col gap-2">
          <h2 className="font-head text-lg">{THESIS_KIT_CALLOUT.title}</h2>
          <p className="max-w-3xl text-sm">{THESIS_KIT_CALLOUT.text}</p>
          <Link
            className="hover:text-primary inline-flex w-fit items-center gap-1.5 text-sm underline underline-offset-2"
            to={THESIS_KIT_PATH}
          >
            {THESIS_KIT_CALLOUT.linkLabel}
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
