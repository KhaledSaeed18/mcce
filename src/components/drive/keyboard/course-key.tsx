import { Link } from "@tanstack/react-router";
import { getCourseIcon } from "@/lib/drive/courses";
import { formatCount, formatSemesterLabel } from "@/lib/drive/format";
import type { CourseSummary } from "@/lib/drive/types";

interface CourseKeyProps {
  course: CourseSummary;
  isActive: boolean;
  isMatch: boolean;
}

export function CourseKey({ course, isActive, isMatch }: CourseKeyProps) {
  const Icon = getCourseIcon(course.code, course.name);
  return (
    <Link
      className="course-switch course-key"
      data-active={isActive}
      data-match={isMatch}
      params={{ code: course.code }}
      tabIndex={isMatch ? 0 : -1}
      title={formatSemesterLabel(course.semester) || undefined}
      to="/course/$code"
    >
      <span className="course-cap">
        <span className="flex items-center justify-between gap-1">
          <Icon
            aria-hidden="true"
            className="course-symbol"
            strokeWidth={2.25}
          />
          <span className="key-files">
            {formatCount(course.fileCount, "file")}
          </span>
        </span>
        <span className="font-head key-code">{course.code}</span>
        <span className="key-title">{course.name}</span>
      </span>
    </Link>
  );
}
