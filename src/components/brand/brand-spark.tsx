import { THESIS_KIT_SPARK_PATH } from "@/config/thesis-kit-mark";

/** The thesis kit's corner mark: a spark for the agents, in the mark's 512 grid. */
export function BrandSpark() {
  return (
    <path
      d={THESIS_KIT_SPARK_PATH}
      fill="var(--chart-3)"
      stroke="var(--border)"
      strokeLinejoin="round"
      strokeWidth={10}
    />
  );
}
