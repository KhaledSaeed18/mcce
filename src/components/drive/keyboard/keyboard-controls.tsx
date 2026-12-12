import { CornerDownLeftIcon, SearchIcon } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import {
  KEYBOARD_HINT,
  KEYBOARD_INPUT_ID,
  KEYBOARD_STATUS_ID,
} from "@/config/course-keyboard";
import type { useCourseKeyboard } from "@/hooks/use-course-keyboard";

interface KeyboardControlsProps {
  state: ReturnType<typeof useCourseKeyboard>;
}
export function KeyboardControls({ state }: KeyboardControlsProps) {
  const {
    active,
    handleChange,
    handleKeyDown,
    handleReset,
    handleSubmit,
    input,
    isFiltering,
    matches,
    query,
  } = state;
  return (
    <search aria-label="Find a course">
      <form className="keyboard-controls" onSubmit={handleSubmit}>
        <div aria-hidden="true" className="keyboard-plate">
          <LogoMark className="size-9" />
          <span className="font-head tracking-tight">MCCE</span>
        </div>
        <label className="keyboard-display" htmlFor={KEYBOARD_INPUT_ID}>
          <SearchIcon className="size-4 shrink-0" />
          <input
            aria-describedby={KEYBOARD_STATUS_ID}
            aria-label={KEYBOARD_HINT}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-current/75"
            id={KEYBOARD_INPUT_ID}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={KEYBOARD_HINT}
            ref={input}
            spellCheck={false}
            type="text"
            value={query}
          />
          <span aria-hidden="true" className="font-mono text-xs tabular-nums">
            {matches.length}
          </span>
        </label>
        <span className="sr-only" id={KEYBOARD_STATUS_ID} role="status">
          {matches.length} courses.{" "}
          {active
            ? `Enter opens ${active.code}. Use up and down arrows to change courses.`
            : null}
        </span>
        <button
          aria-label="Clear course search"
          className="course-switch reset-key"
          onClick={handleReset}
          type="button"
        >
          <span className="course-cap">Esc</span>
        </button>
        <button
          aria-label={active ? `Open ${active.code}` : "Focus course search"}
          className="course-switch enter-key"
          disabled={isFiltering && !active}
          type="submit"
        >
          <span className="course-cap">
            <span className="hidden sm:inline">Enter</span>
            <CornerDownLeftIcon className="size-4" />
          </span>
        </button>
      </form>
    </search>
  );
}
