import { useNavigate } from "@tanstack/react-router";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { useCallback, useMemo, useRef, useState } from "react";
import { findCourseKeys, groupCourseKeys } from "@/lib/drive/course-keys";
import type { CourseSummary } from "@/lib/drive/types";

export function useCourseKeyboard(courses: CourseSummary[]) {
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const [index, setIndex] = useState(0);
  const rows = useMemo(() => groupCourseKeys(courses), [courses]);
  const matches = useMemo(() => findCourseKeys(rows, query), [rows, query]);
  const active = matches[index] ?? matches[0];
  const isFiltering = query.trim().length > 0;
  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setIndex(0);
  }, []);
  const handleTerm = useCallback((id: string) => {
    setTerm(id);
    setQuery("");
    setIndex(0);
  }, []);
  const handleReset = useCallback(() => {
    setQuery("");
    setIndex(0);
    input.current?.focus();
  }, []);
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleReset();
        return;
      }
      if (
        !(
          matches.length &&
          isFiltering &&
          (event.key === "ArrowDown" || event.key === "ArrowUp")
        )
      ) {
        return;
      }
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setIndex((value) => (value + matches.length + step) % matches.length);
    },
    [matches.length, isFiltering, handleReset]
  );
  const handleSubmit = useCallback(
    async (event: FormEvent) => {
      event.preventDefault();
      if (isFiltering && active) {
        await navigate({ to: "/course/$code", params: { code: active.code } });
      } else {
        input.current?.focus();
      }
    },
    [active, isFiltering, navigate]
  );
  return {
    input,
    rows,
    term: term || rows[0]?.id,
    handleTerm,
    matches,
    query,
    active: isFiltering ? active : undefined,
    isFiltering,
    handleChange,
    handleKeyDown,
    handleReset,
    handleSubmit,
  };
}
