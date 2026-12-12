import { GraduationCapIcon } from "lucide-react";
import type { PROGRAM_STOPS } from "@/config/program-steps";
import { PROGRAM_CREDITS, SUBJECTS } from "@/config/program-steps";
import { SemesterCourse } from "./semester-course";

interface SemesterDetailsProps {
  index: number;
  stop: (typeof PROGRAM_STOPS)[number];
}
export function SemesterDetails({ stop, index }: SemesterDetailsProps) {
  const { cumulative } = stop;
  return (
    <div className="bg-card grid md:grid-cols-[minmax(245px,27%)_1fr]">
      <div
        aria-atomic="true"
        aria-live="polite"
        className="bg-muted flex flex-col justify-center gap-3 border-b-2 px-4 py-4 sm:px-6 md:gap-5 md:border-r-2 md:border-b-0"
      >
        <div className="flex items-center gap-2 text-sm font-bold">
          <GraduationCapIcon aria-hidden="true" className="size-6" /> Semester{" "}
          {index + 1}
          <span className="ml-auto">{stop.credits} credits</span>
        </div>
        <h3 className="font-head text-lg md:text-xl">
          {stop.season} · Year {stop.year}
        </h3>
        <div>
          <div className="mb-1 flex justify-between text-xs font-bold">
            Cumulative credits
            <span>
              {cumulative} / {PROGRAM_CREDITS}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="bg-card h-3 overflow-hidden rounded-sm border-2"
          >
            <div
              className="h-full motion-safe:transition-[width] motion-safe:duration-500"
              style={{
                width: `${(100 * cumulative) / PROGRAM_CREDITS}%`,
                backgroundColor: SUBJECTS[index].color,
              }}
            />
          </div>
        </div>
      </div>
      <ul className="divide-foreground/25 divide-y divide-dashed self-center px-2 py-2 sm:px-5">
        {stop.courses.map((course) => (
          <SemesterCourse course={course} key={course.code} />
        ))}
      </ul>
    </div>
  );
}
