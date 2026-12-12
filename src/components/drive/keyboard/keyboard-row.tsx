import type { CSSProperties } from "react";
import type { useCourseKeyboard } from "@/hooks/use-course-keyboard";
import type { KeyRow } from "@/lib/drive/course-keys";
import { CourseKey } from "./course-key";

interface KeyboardRowProps {
  row: KeyRow;
  state: ReturnType<typeof useCourseKeyboard>;
}
export function KeyboardRow({ row, state }: KeyboardRowProps) {
  const { active, matches } = state;
  const hasMatches = row.courses.some((course) => matches.includes(course));
  return (
    <div
      className="keyboard-row"
      data-match={hasMatches}
      data-selected={row.id === state.term}
      style={{ "--term": row.color } as CSSProperties}
    >
      <h3 className="term-key">
        <span className="text-xs font-bold uppercase">{row.label}</span>
        <span className="font-head">{row.season}</span>
      </h3>
      <div className="key-bank">
        {row.courses.map((course) => (
          <CourseKey
            course={course}
            isActive={course.code === active?.code}
            isMatch={matches.includes(course)}
            key={course.code}
          />
        ))}
      </div>
    </div>
  );
}
