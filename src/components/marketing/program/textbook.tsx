import { SUBJECTS } from "@/config/program-steps";
import { stackTop } from "@/lib/curriculum/semester";

interface TextbookProps {
  isTop: boolean;
  level: number;
}
export function Textbook({ level, isTop }: TextbookProps) {
  const subject = SUBJECTS[level];
  return (
    <g
      fill={subject.color}
      transform={`translate(${level % 2 ? 5 : -4} ${stackTop(level)})`}
    >
      <path d="M-110 5L-82-12H107L111-9V35L92 42H-99Q-118 42-118 22Q-118 10-110 5Z" />
      <path d="M92 9l17-12v34L92 39Z" fill="#fff5d5" strokeWidth="3" />
      <path d="M98 18l10-7M100 26l8-6" stroke="#af9771" strokeWidth="2" />
      <path d="M-102 1H93V42H-102Q-116 42-116 22Q-116 1-102 1Z" />
      <path
        d="M-107 32H91V40H-102Z"
        fill="#261433"
        opacity=".2"
        stroke="none"
      />
      <path d="M-105 8H87" opacity=".52" stroke="#fff" strokeWidth="3" />
      <path d="M-101 4V39M-94 4V39M78 4V39M85 4V39" strokeWidth="3" />
      {isTop ? (
        <text
          className="font-head"
          fill="#191721"
          fontSize="24"
          stroke="none"
          textAnchor="middle"
          x="-8"
          y="30"
        >
          {subject.title}
        </text>
      ) : (
        <g strokeWidth="3">
          <rect fill="#fff7e8" height="19" rx="3" width="61" x="-73" y="12" />
          <path d="M-65 21H-24M38 16H56M38 25H56" />
          <path
            d="M8 4V32L17 25L26 32V4"
            fill="#fff2ae"
            transform={`translate(${-level * 20} 0)`}
          />
        </g>
      )}
    </g>
  );
}
