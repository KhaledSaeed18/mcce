import type { StackBook } from "@/lib/stack/books";

interface BookCoverProps {
  book: StackBook["book"];
}
export function BookCover({ book }: BookCoverProps) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full overflow-visible"
      fill="none"
      stroke="#171310"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="5"
      viewBox="0 0 480 104"
    >
      <path d="M14 32L89 3H474V65L402 97H17Z" fill={book.shade} />
      <path d="M14 32L89 2H474L404 33Z" fill={book.cover} />
      <path d="M402 38L470 10Q461 32 470 58L400 88Z" fill="#fff7e8" />
      <path
        d="M409 46L460 24M414 54L438 44M420 68L459 51M449 39L461 34"
        stroke="#a7977e"
        strokeWidth="2"
      />
      <path
        d="M440 54L462 45L480 68L464 65L454 77Z"
        fill={book.ribbon}
        strokeWidth="3"
      />
      <path
        d="M404 32H17Q1 32 1 49V80Q1 97 17 97H404Q393 62 404 32Z"
        fill={book.cover}
      />
      <path d="M9 80Q10 91 24 91H397" stroke={book.shade} strokeWidth="7" />
      <path
        d="M10 52Q11 40 22 40H394"
        opacity=".58"
        stroke="white"
        strokeWidth="5"
      />
      <path d="M64 33V95M335 33V95M345 33V95" strokeWidth="3" />
      <path d="M78 17H378M65 22H248" stroke={book.shade} strokeWidth="3" />
    </svg>
  );
}
