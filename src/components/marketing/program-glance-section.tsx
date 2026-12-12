import "@/styles/program-tram.css";
import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { PROGRAM_STOPS, PROGRAM_TOTALS } from "@/config/program-tram";
import { useProgramTram } from "@/hooks/use-program-tram";
import { ProgramRide } from "./tram/program-ride";
import { SemesterTicket } from "./tram/semester-ticket";
import { TramStop } from "./tram/tram-stop";

export function ProgramGlanceSection() {
  const { car, handlers, index, handleSelect, progress } = useProgramTram();
  return (
    <section className="flex scroll-mt-24 flex-col gap-5" id="program">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-head text-2xl sm:text-3xl">
            The program at a glance
          </h2>
          <p className="text-muted-foreground text-sm font-semibold">
            {PROGRAM_TOTALS}
          </p>
        </div>
        <Link
          className="font-head hover:text-primary inline-flex items-center gap-1.5 text-sm underline underline-offset-2"
          to="/plan-of-study"
        >
          View full plan of study <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
      <div className="[container-type:inline-size] overflow-hidden rounded-lg border-2 shadow-lg">
        <ProgramRide
          car={car}
          handlers={handlers}
          index={index}
          progress={progress}
        />
        <div className="grid grid-cols-4 divide-x-2 border-y-2">
          {PROGRAM_STOPS.map((stop, position) => (
            <TramStop
              index={position}
              isSelected={index === position}
              key={stop.id}
              onSelect={handleSelect}
              stop={stop}
            />
          ))}
        </div>
        <SemesterTicket index={index} stop={PROGRAM_STOPS[index]} />
      </div>
    </section>
  );
}
