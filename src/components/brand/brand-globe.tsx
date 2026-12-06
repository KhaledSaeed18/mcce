/** The site's corner mark: a globe, drawn in the mark's 512 grid. */
export function BrandGlobe() {
  return (
    <g fill="none" stroke="var(--border)" strokeWidth={10}>
      <circle cx={410} cy={102} fill="var(--chart-5)" r={42} />
      <ellipse cx={410} cy={102} rx={17} ry={42} />
      <line x1={368} x2={452} y1={102} y2={102} />
    </g>
  );
}
