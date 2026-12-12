import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon } from "lucide-react";
import type { CurriculumCourse } from "@/lib/curriculum/types";
import { getCourseIcon } from "@/lib/drive/courses";

interface SemesterCourseProps {
  course: CurriculumCourse;
}
export function SemesterCourse({ course }: SemesterCourseProps) {
  const Icon = getCourseIcon(course.code, course.name);
  return (
    <li>
      <Link
        className="group hover:bg-accent focus-visible:bg-accent grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-0.5 rounded px-2 py-2.5 sm:grid-cols-[auto_6rem_1fr_auto]"
        params={{ code: course.code }}
        to="/course/$code"
      >
        <Icon aria-hidden="true" className="row-span-2 size-5 sm:row-span-1" />
        <span className="font-head text-xs sm:text-sm">{course.code}</span>
        <span className="col-start-2 text-sm font-semibold sm:col-start-3">
          {course.name}
        </span>
        <span className="col-start-3 row-span-2 row-start-1 flex items-center gap-2 sm:col-start-4 sm:row-span-1">
          <span className="text-muted-foreground text-xs tabular-nums">
            {course.credits} cr
          </span>
          <ArrowUpRightIcon className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </span>
      </Link>
    </li>
  );
}
