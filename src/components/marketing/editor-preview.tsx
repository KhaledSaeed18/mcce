export function EditorPreview() {
  return (
    <svg
      aria-hidden="true"
      className="w-14 sm:row-span-3 sm:w-24 lg:row-span-2"
      fill="none"
      stroke="#191721"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      viewBox="0 0 108 102"
    >
      <g transform="rotate(-8 45 51)">
        <rect fill="#191721" height="78" rx="5" width="60" x="18" y="17" />
        <rect fill="#01ffcc" height="78" rx="5" width="60" x="15" y="14" />
      </g>
      <g transform="rotate(5 53 46)">
        <path d="M23 8H67L84 25V86H23Z" fill="#fffef8" />
        <path d="M67 8V25H84" fill="#ffdc58" />
        <text
          className="font-head"
          fill="#191721"
          fontSize="14"
          stroke="none"
          x="32"
          y="27"
        >
          PDF
        </text>
        <path d="M33 38H73M33 46H62M33 72H55" stroke="#a4a09e" />
        <path d="M33 59q5-17 10 0t10 0t10 0" strokeWidth="2.5" />
        <path
          d="M55 49C19 45 17 72 51 69S79 43 43 50"
          stroke="#e63946"
          strokeWidth="2.5"
        />
      </g>
      <g
        className="motion-safe:transition-transform motion-safe:group-hover/card:-translate-y-1"
        transform="rotate(35 82 57)"
      >
        <path
          d="M75 25Q75 21 79 21H85Q89 21 89 25V77L82 92L75 77Z"
          fill="#ff9f1c"
        />
        <path d="M75 31V25Q75 21 79 21H85Q89 21 89 25V31Z" fill="#ff7973" />
        <path d="M75 31H89V38H75ZM75 77H89L82 92Z" fill="#fff0c8" />
        <path d="M80 44V71" stroke="#ffe486" />
        <path d="M80 87H84L82 92Z" fill="#191721" />
      </g>
    </svg>
  );
}
