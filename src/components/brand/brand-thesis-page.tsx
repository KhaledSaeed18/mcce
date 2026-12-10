import {
  THESIS_KIT_PAGE_FOLD_PATH,
  THESIS_KIT_PAGE_LINES,
  THESIS_KIT_PAGE_PATH,
} from "@/config/thesis-kit-mark";

/** The thesis kit's hub: a page with a folded corner, in the mark's 512 grid. */
export function BrandThesisPage() {
  return (
    <g strokeLinejoin="round">
      <path
        d={THESIS_KIT_PAGE_PATH}
        fill="var(--chart-1)"
        stroke="var(--border)"
        strokeWidth={14}
      />
      <path
        d={THESIS_KIT_PAGE_FOLD_PATH}
        fill="var(--background)"
        stroke="var(--border)"
        strokeWidth={12}
      />
      <g stroke="var(--border)" strokeLinecap="round" strokeWidth={12}>
        {THESIS_KIT_PAGE_LINES.map((line) => (
          <line
            key={line.y}
            x1={line.x1}
            x2={line.x2}
            y1={line.y}
            y2={line.y}
          />
        ))}
      </g>
    </g>
  );
}
