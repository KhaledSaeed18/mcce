import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon } from "lucide-react";
import { m, useIsPresent, useReducedMotion } from "motion/react";
import {
  BOOK_HEIGHT,
  BOOK_LIFT,
  BOOK_SPRING,
  BOOK_WIDTH,
  BOOKS,
  SPINE_TITLES,
  STACK_HEIGHT,
  STACK_WIDTH,
} from "@/config/study-stack";
import { getCourseIcon } from "@/lib/drive/courses";
import { bookMotion } from "@/lib/stack/book-motion";
import type { StackBook, StackDirection } from "@/lib/stack/books";
import { BookCover } from "./book-cover";

interface CourseBookProps extends StackBook {
  direction: StackDirection;
  order: number;
}
export function CourseBook({
  book,
  course,
  order,
  direction,
}: CourseBookProps) {
  const reduced = useReducedMotion();
  const isPresent = useIsPresent();
  const Icon = getCourseIcon(course.code, course.name);
  const fileLabel =
    course.fileCount === 1 ? "1 file" : `${course.fileCount} files`;
  return (
    <m.div
      animate="settle"
      className="pointer-events-none absolute"
      custom={direction}
      exit={reduced ? undefined : "leave"}
      inert={!isPresent}
      initial={reduced ? false : "enter"}
      style={{
        width: `${(BOOK_WIDTH / STACK_WIDTH) * 100}%`,
        height: `${(BOOK_HEIGHT / STACK_HEIGHT) * 100}%`,
        left: `${(book.x / STACK_WIDTH) * 100}%`,
        top: `${((book.y - 30) / STACK_HEIGHT) * 100}%`,
        zIndex: BOOKS.length - order,
      }}
      variants={bookMotion(order)}
    >
      <m.div
        className="relative size-full"
        style={{ rotate: book.tilt }}
        transition={BOOK_SPRING}
        whileHover={reduced ? undefined : BOOK_LIFT}
      >
        <BookCover book={book} />
        <Link
          aria-label={`${course.code}, ${course.name}, ${fileLabel}`}
          className="group focus-visible:outline-primary pointer-events-auto absolute top-[30%] left-0 h-[64%] w-[84%] touch-pan-y rounded-[2cqw] text-[#171310] outline-offset-2 after:absolute after:inset-y-0 after:left-full after:w-[17%] focus-visible:outline-4"
          params={{ code: course.code }}
          title={course.name}
          to="/course/$code"
        >
          <span className="absolute top-1/2 left-[2.85%] grid size-[7.2cqw] -translate-y-1/2 place-items-center rounded-full border-[.45cqw] border-[#171310] bg-[#fff7e8] shadow-[.32cqw_.35cqw_#171310] group-focus-visible:scale-110 motion-safe:transition-transform motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-12">
            <Icon
              aria-hidden="true"
              className="size-[4.6cqw]"
              strokeWidth={2.5}
            />
          </span>
          <span className="absolute top-1/2 left-[18.2%] flex w-[63%] -translate-y-1/2 flex-col text-left leading-tight">
            <span className="flex items-baseline justify-between">
              <span className="font-head text-[3.7cqw] tracking-tight">
                {course.code}
              </span>
              <span className="text-[2.55cqw] font-bold">{fileLabel}</span>
            </span>
            <span className="truncate text-[2.75cqw] font-bold">
              {SPINE_TITLES[course.name] ?? course.name}
            </span>
          </span>
          <ArrowUpRightIcon
            className="absolute top-1/2 right-[4.6%] size-[4.5cqw] -translate-y-1/2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-[60%]"
            strokeWidth={3}
          />
        </Link>
      </m.div>
    </m.div>
  );
}
