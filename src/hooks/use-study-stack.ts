import { useCallback, useMemo, useState } from "react";
import { BOOKS } from "@/config/study-stack";
import type { CourseSummary } from "@/lib/drive/types";
import type { StackDirection } from "@/lib/stack/books";
import { advanceStack, stackCourses } from "@/lib/stack/books";

interface StackState {
  direction: StackDirection;
  start: number;
}

export function useStudyStack(courses: CourseSummary[]) {
  const available = useMemo(
    () => courses.filter((course) => course.fileCount > 0),
    [courses]
  );
  const [{ start, direction }, setStack] = useState<StackState>({
    start: 0,
    direction: 1,
  });
  const count = available.length;
  const move = useCallback(
    (step: StackDirection) => {
      setStack((current) => ({
        start: advanceStack(current.start, count, step),
        direction: step,
      }));
    },
    [count]
  );
  const handleNext = useCallback(() => move(1), [move]);
  const handlePrevious = useCallback(() => move(-1), [move]);
  return {
    books: stackCourses(available, start),
    direction,
    handleNext,
    handlePrevious,
    page: Math.floor(start / BOOKS.length) + 1,
    pages: Math.ceil(count / BOOKS.length),
  };
}
