import { CableCarIcon } from "lucide-react";
import type { PROGRAM_STOPS } from "@/config/program-tram";
import { TicketCourse } from "./ticket-course";

interface SemesterTicketProps {
  index: number;
  stop: (typeof PROGRAM_STOPS)[number];
}
export function SemesterTicket({ stop, index }: SemesterTicketProps) {
  return (
    <div className="bg-card grid md:grid-cols-[27%_1fr]">
      <div className="bg-muted relative flex items-center justify-between gap-2 border-b-2 border-dashed px-4 py-4 sm:px-6 md:flex-col md:items-start md:border-r-2 md:border-b-0 md:py-6">
        <div className="flex items-center gap-2">
          <CableCarIcon className="size-6" />
          <span className="font-mono text-xs font-bold tracking-wider">
            MCCE / 0{index + 1}
          </span>
        </div>
        <div
          aria-atomic="true"
          aria-live="polite"
          className="text-right md:text-left"
        >
          <h3 className="font-head text-base md:text-2xl">
            {stop.season} · Year {stop.year}
          </h3>
          <span className="text-sm font-bold">{stop.credits} credits</span>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-9 w-full bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_5px,currentColor_5px_6px,transparent_6px_9px,currentColor_9px_13px,transparent_13px_16px,currentColor_16px_17px,transparent_17px_19px)] md:block"
        />
      </div>
      <ul className="divide-foreground/25 divide-y divide-dashed self-center px-2 py-2 sm:px-5">
        {stop.courses.map((course) => (
          <TicketCourse course={course} key={course.code} />
        ))}
      </ul>
    </div>
  );
}
