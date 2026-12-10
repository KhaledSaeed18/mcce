import type { MotionValue } from "motion/react";
import { m, useTransform } from "motion/react";
import {
  ABOUT_CENTER,
  ABOUT_NODE,
  ABOUT_NODE_WINDOW,
  ABOUT_SPOKE_WIDTH,
  ABOUT_SPOKE_WINDOW,
  ABOUT_SPOKES,
} from "@/config/about-mark";
import { useStaggeredEntry } from "@/hooks/use-staggered-entry";

interface AboutBrandSpokeProps {
  index: number;
  progress: MotionValue<number>;
}

/** One arm of the mark: the line reaches out from the hub, then its node lands
 * on the end of it. The line grows by moving its end point, not by pathLength:
 * pathLength draws with a dasharray that paints a stray cap at the far end
 * while the length is still 0. Butt caps keep a zero-length line invisible. */
export function AboutBrandSpoke({ index, progress }: AboutBrandSpokeProps) {
  const spoke = ABOUT_SPOKES[index];
  const reach = useStaggeredEntry(progress, index, ABOUT_SPOKE_WINDOW);
  const land = useStaggeredEntry(progress, index, ABOUT_NODE_WINDOW);
  const x2 = useTransform(reach, [0, 1], [ABOUT_CENTER, spoke.x]);
  const y2 = useTransform(reach, [0, 1], [ABOUT_CENTER, spoke.y]);

  return (
    <g>
      <m.line
        stroke="var(--border)"
        strokeLinecap="butt"
        strokeWidth={ABOUT_SPOKE_WIDTH}
        x1={ABOUT_CENTER}
        x2={x2}
        y1={ABOUT_CENTER}
        y2={y2}
      />
      <m.rect
        fill={`var(--${spoke.color})`}
        height={ABOUT_NODE.size}
        rx={ABOUT_NODE.rx}
        stroke="var(--border)"
        strokeWidth={ABOUT_NODE.stroke}
        style={{ opacity: land, scale: land }}
        width={ABOUT_NODE.size}
        x={spoke.x - ABOUT_NODE.size / 2}
        y={spoke.y - ABOUT_NODE.size / 2}
      />
    </g>
  );
}
