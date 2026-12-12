import "@/styles/study-stack.css";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useStackSwipe } from "@/hooks/use-stack-swipe";
import { useStudyStack } from "@/hooks/use-study-stack";
import type { CourseSummary } from "@/lib/drive/types";
import { CourseBook } from "./course-book";
import { StackRobot } from "./stack-robot";

interface StudyStackProps {
  courses: CourseSummary[];
}
const STEP_STYLE =
  "bg-card grid size-10 cursor-pointer place-items-center rounded-full border-2 shadow-sm hover:bg-primary hover:text-black active:translate-y-0.5 active:shadow-none";
export function StudyStack({ courses }: StudyStackProps) {
  const { books, handleNext, handlePrevious, direction, page, pages } =
    useStudyStack(courses);
  const swipe = useStackSwipe(handleNext, handlePrevious);
  if (!books.length) {
    return null;
  }
  return (
    <div className="mx-auto w-full max-w-[590px]">
      <div className="[container-type:inline-size] relative aspect-[600/575]">
        <div className="absolute bottom-[4.5%] left-[10%] h-[7%] w-[82%] -rotate-1 rounded-[50%] bg-[#171310]" />
        <nav
          aria-atomic="true"
          aria-label="Course stack"
          aria-live="polite"
          className="absolute inset-0 overflow-clip"
          {...swipe}
        >
          <AnimatePresence custom={direction} initial={false}>
            {books.map(({ book, course }, order) => (
              <CourseBook
                book={book}
                course={course}
                direction={direction}
                key={`${book.y}-${course.code}`}
                order={order}
              />
            ))}
          </AnimatePresence>
        </nav>
        <StackRobot course={books[0].course.code} onNext={handleNext} />
      </div>
      <div className="flex items-center justify-center gap-4">
        <button
          aria-label="Previous courses"
          className={STEP_STYLE}
          onClick={handlePrevious}
          type="button"
        >
          <ArrowLeftIcon className="size-4" />
        </button>
        <span className="font-head text-sm">
          Stack {page} of {pages}
        </span>
        <button
          aria-label="Next courses"
          className={STEP_STYLE}
          onClick={handleNext}
          type="button"
        >
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
