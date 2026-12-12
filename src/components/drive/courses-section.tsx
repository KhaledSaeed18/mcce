import { KeyboardCord } from "./keyboard/keyboard-cord";
import { TermSwitch } from "./keyboard/term-switch";
import "@/styles/course-keyboard.css";
import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { KeyboardControls } from "@/components/drive/keyboard/keyboard-controls";
import { KeyboardRow } from "@/components/drive/keyboard/keyboard-row";
import { useCourseKeyboard } from "@/hooks/use-course-keyboard";
import type { CourseSummary } from "@/lib/drive/types";

interface CoursesSectionProps {
  courses: CourseSummary[];
}

export function CoursesSection({ courses }: CoursesSectionProps) {
  const state = useCourseKeyboard(courses);
  if (!courses.length) {
    return null;
  }
  return (
    <section className="flex scroll-mt-24 flex-col gap-5" id="courses">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-head text-2xl sm:text-3xl">Courses</h2>
          <p className="text-muted-foreground text-sm">
            Press a key to open a course, or type to light up matches.
          </p>
        </div>
        <Link
          className="font-head bg-card hover:bg-primary relative ml-auto inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-2 text-sm shadow-sm hover:text-black lg:mb-1"
          to="/course"
        >
          <KeyboardCord />
          All courses
          <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
      <div className="course-keyboard">
        <KeyboardControls state={state} />
        <div className="keyboard-tray" data-filtering={state.isFiltering}>
          <div className="term-switches">
            {state.rows.map((row) => (
              <TermSwitch
                isSelected={!state.isFiltering && row.id === state.term}
                key={row.id}
                onSelect={state.handleTerm}
                row={row}
              />
            ))}
          </div>
          {state.matches.length === 0 ? (
            <p className="py-4 text-center font-semibold text-white">
              No courses found. Try another code or name.
            </p>
          ) : null}
          {state.rows.map((row) => (
            <KeyboardRow key={row.id} row={row} state={state} />
          ))}
        </div>
      </div>
    </section>
  );
}
