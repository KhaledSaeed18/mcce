import { MARK_WINDOW_DOTS_X } from "@/config/brand-mark";

/** The site's hub: a browser window, drawn in the mark's 512 grid. */
export function BrandWindow() {
  return (
    <g>
      <rect
        fill="var(--chart-1)"
        height={128}
        rx={16}
        stroke="var(--border)"
        strokeWidth={14}
        width={144}
        x={184}
        y={192}
      />
      <line
        stroke="var(--border)"
        strokeWidth={12}
        x1={184}
        x2={328}
        y1={230}
        y2={230}
      />
      <g fill="var(--border)">
        {MARK_WINDOW_DOTS_X.map((cx) => (
          <circle cx={cx} cy={211} key={cx} r={6} />
        ))}
      </g>
      <g stroke="var(--border)" strokeLinecap="round" strokeWidth={12}>
        <line x1={206} x2={306} y1={260} y2={260} />
        <line x1={206} x2={270} y1={290} y2={290} />
      </g>
    </g>
  );
}
